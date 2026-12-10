const REPO_OWNER = 'vantzka';
const REPO_NAME = 'ai-daily';
const DATE_FILE_RE = /^(\d{4}-\d{2}-\d{2})\.md$/;
const WEEKDAYS_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

const state = {
  briefs: [],
  latestDate: null,
  currentRoute: { view: 'issue', date: null },
  markdownCache: new Map(),
};

const els = {
  headerIssueMeta: document.getElementById('header-issue-meta'),
  headerIssueNo: document.getElementById('header-issue-no'),
  headerIssueDate: document.getElementById('header-issue-date'),
  navLatest: document.getElementById('nav-latest'),
  navArchive: document.getElementById('nav-archive'),
  archiveCount: document.getElementById('archive-count'),
  themeToggle: document.getElementById('theme-toggle'),
  statusBanner: document.getElementById('status-banner'),
  issueView: document.getElementById('issue-view'),
  issueNumber: document.getElementById('issue-number'),
  issueDate: document.getElementById('issue-date'),
  latestTag: document.getElementById('latest-tag'),
  issueSwitcher: document.getElementById('issue-switcher'),
  btnPrev: document.getElementById('btn-prev-issue'),
  btnNext: document.getElementById('btn-next-issue'),
  issueTitle: document.getElementById('issue-title'),
  topStory: document.getElementById('top-story'),
  topStoryTag: document.getElementById('top-story-tag'),
  topStoryText: document.getElementById('top-story-text'),
  issueLead: document.getElementById('issue-lead'),
  sectionJumps: document.getElementById('section-jumps'),
  briefBody: document.getElementById('brief-body'),
  issueFooterNav: document.getElementById('issue-footer-nav'),
  footerPrev: document.getElementById('footer-prev'),
  footerNext: document.getElementById('footer-next'),
  footerPrevTitle: document.getElementById('footer-prev-title'),
  footerNextTitle: document.getElementById('footer-next-title'),
  archiveView: document.getElementById('archive-view'),
  archiveStats: document.getElementById('archive-stats'),
  archiveSearch: document.getElementById('archive-search'),
  archiveList: document.getElementById('archive-list'),
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  const trimmed = url.trim();
  if (/^(https?:|mailto:|#|\.\/|\/)/i.test(trimmed)) {
    return trimmed;
  }
  return '#';
}

function formatDateCompact(dateStr) {
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return dateStr;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  return `${dateStr} ${WEEKDAYS_ZH[d.getUTCDay()] || ''}`;
}

function formatDateZh(dateStr) {
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return dateStr;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  return `${year}年${month}月${day}日 ${WEEKDAYS_ZH[d.getUTCDay()] || ''}`;
}

function highlightSignedNumbers(htmlWithProtectedSlots) {
  // Highlight +X.XX% / -X.XX% outside HTML tags
  return htmlWithProtectedSlots.replace(/(<[^>]+>)|([+-]\d+(?:\.\d+)?%)/g, (match, tag, num) => {
    if (tag) return tag;
    if (num.startsWith('+')) return `<span class="num-up">${num}</span>`;
    if (num.startsWith('-')) return `<span class="num-down">${num}</span>`;
    return num;
  });
}

function renderInline(raw) {
  let text = escapeHtml(raw);
  const protectedSlots = [];

  text = text.replace(/`([^`]+)`/g, (_, code) => {
    const token = `@@SLOT_${protectedSlots.length}@@`;
    protectedSlots.push(`<code>${code}</code>`);
    return token;
  });

  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = escapeHtml(sanitizeUrl(href));
    const isExternal = /^https?:/i.test(safeHref);
    const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    const token = `@@SLOT_${protectedSlots.length}@@`;
    protectedSlots.push(`<a href="${safeHref}"${extra}>${label}</a>`);
    return token;
  });

  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  text = highlightSignedNumbers(text);

  text = text.replace(/@@SLOT_(\d+)@@/g, (_, idx) => protectedSlots[Number(idx)] || '');
  return text;
}

function isTableSeparator(line) {
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(line.trim());
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

function classifyCellValue(cellText) {
  const t = cellText.trim();
  if (/^\+\d+(\.\d+)?%$/.test(t)) return 'num-up';
  if (/^-\d+(\.\d+)?%$/.test(t)) return 'num-down';
  if (/^[\d,]+(\.\d+)?%?$/.test(t)) return 'num-flat';
  return '';
}

function parseBlocksToHtml(lines) {
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(escapeHtml(lines[i]));
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${codeLines.join('\n')}</code></pre>`);
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    const hMatch = trimmed.match(/^(#{3,6})\s+(.+)$/);
    if (hMatch) {
      const level = Math.min(hMatch[1].length, 4);
      out.push(`<h${level}>${renderInline(hMatch[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(`<blockquote><p>${quoteLines.map(renderInline).join('<br>')}</p></blockquote>`);
      continue;
    }

    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const thHtml = headers.map((h) => `<th>${renderInline(h)}</th>`).join('');
      const bodyHtml = rows
        .map((row) => {
          const cells = headers
            .map((_, idx) => {
              const cell = row[idx] ?? '';
              const cls = classifyCellValue(cell);
              return `<td${cls ? ` class="${cls}"` : ''}>${renderInline(cell)}</td>`;
            })
            .join('');
          return `<tr>${cells}</tr>`;
        })
        .join('');
      out.push(`<div class="table-wrap"><table><thead><tr>${thHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`);
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i += 1;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('#') ||
        cur.startsWith('>') ||
        cur.startsWith('```') ||
        /^[-*+]\s+/.test(cur) ||
        /^\d+\.\s+/.test(cur) ||
        /^(-{3,}|\*{3,}|_{3,})$/.test(cur) ||
        (cur.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(cur);
      i += 1;
    }
    if (paraLines.length > 0) {
      out.push(`<p>${paraLines.map(renderInline).join(' ')}</p>`);
    }
  }

  return out.join('\n');
}

function normalizeSectionTitle(rawTitle) {
  let clean = rawTitle.trim().replace(/^[一二三四五六七八九十百0-9]+[、.\s]+/, '').trim();
  let sub = '';

  const parenMatch = clean.match(/^(.*?)\s*[（(]([^（）()]+)[）)]\s*$/);
  if (parenMatch) {
    clean = parenMatch[1].trim();
    const inner = parenMatch[2].trim();
    // Keep only short date/city subtitle; drop long explanatory notes (>14 chars)
    if (inner.length <= 14) {
      sub = inner;
    }
  }

  if (clean.includes('上一交易日收盘')) clean = '上日收盘';
  else if (clean === '宏观块') clean = '宏观动态';

  return { title: clean, sub };
}

function splitSourceFoot(lines) {
  const bodyLines = [];
  const footLines = [];

  for (const raw of lines) {
    const t = raw.trim();
    if (
      /^(来源|注|参考行|说明|免责声明|不做投资建议)[：:]?/.test(t) ||
      /^[-*+]\s*不做投资建议$/.test(t) ||
      /^[-*+]\s*参考行[：:]/.test(t)
    ) {
      footLines.push(t.replace(/^[-*+]\s*/, ''));
    } else {
      bodyLines.push(raw);
    }
  }

  return { bodyLines, footLines };
}

function renderSourceFootHtml(footLines) {
  if (!footLines || footLines.length === 0) return '';
  return `<footer class="section-source-foot">${footLines
    .map((l) => `<p>${renderInline(l)}</p>`)
    .join('')}</footer>`;
}

/* =========================================================
   Specialized Section Renderers with Inline SVG Charts
   ========================================================= */

function renderCloseSection(bodyLines) {
  const indices = [];
  let turnover = null;
  let breadth = null;
  let limitStats = null;
  let leadUp = [];
  let leadDown = [];
  const remainLines = [];

  const indexRe = /([\u4e00-\u9fa5A-Za-z0-9]+?(?:指数|成指|指|300|500|50))\s+([\d,]+(?:\.\d+)?)\s*(?:点)?[，,\s]+([+-]\d+(?:\.\d+)?%)/g;

  for (const line of bodyLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const stripped = trimmed.replace(/^[-*+]\s*/, '');

    // 1. Index lines
    const lineMatches = [...stripped.matchAll(indexRe)];
    if (lineMatches.length > 0 && !stripped.startsWith('背景')) {
      for (const m of lineMatches) {
        indices.push({
          name: m[1].trim(),
          value: m[2].trim(),
          change: m[3].trim(),
          isUp: m[3].startsWith('+'),
          isDown: m[3].startsWith('-'),
        });
      }
      continue;
    }

    // 2. Turnover line
    if (/成交额/.test(stripped) && /\d/.test(stripped)) {
      const mMain = stripped.match(/([\d,.]+\s*(?:亿元|万亿))/);
      const mSub = stripped.match(/[（(]([^）)]+)[）)]/);
      const mDelta = stripped.match(/((?:较上个?交易日|环比)?(?:放量|缩量)[^，,。;；]+)/);
      turnover = {
        main: mSub ? mSub[1] : mMain ? mMain[1] : stripped,
        detail: mMain && mSub ? mMain[1] : '',
        delta: mDelta ? mDelta[1].trim() : '',
      };
      continue;
    }

    // 3. Breadth line (up/down/flat/limit)
    const mBreadth = stripped.match(/(\d+)\s*家?上涨[、,，\s]+(\d+)\s*家?下跌(?:[、,，\s]+(\d+)\s*家?平盘)?/);
    if (mBreadth) {
      breadth = {
        up: Number(mBreadth[1]),
        down: Number(mBreadth[2]),
        flat: mBreadth[3] ? Number(mBreadth[3]) : 0,
      };
      const mLimit = stripped.match(/涨停\s*(\d+)\s*家?[、,，\s]+跌停\s*(\d+)\s*家?/);
      if (mLimit) {
        limitStats = { up: Number(mLimit[1]), down: Number(mLimit[2]) };
      }
      continue;
    }

    // 4. Leading / lagging sectors
    if (/^领涨[：:]/.test(stripped)) {
      leadUp = stripped
        .replace(/^领涨[：:]\s*/, '')
        .split(/[、,，]/)
        .map((s) => s.trim())
        .filter(Boolean);
      continue;
    }

    if (/^领跌[：:]/.test(stripped)) {
      leadDown = stripped
        .replace(/^领跌[：:]\s*/, '')
        .split(/[、,，]/)
        .map((s) => s.trim())
        .filter(Boolean);
      continue;
    }

    remainLines.push(line);
  }

  const parts = [];

  // Primary 4 index cards
  if (indices.length > 0) {
    const primary = indices.slice(0, 4);
    const extra = indices.slice(4);

    const cardsHtml = primary
      .map((item) => {
        const cls = item.isUp ? 'is-up' : item.isDown ? 'is-down' : 'is-flat';
        const mag = Math.min(Math.abs(parseFloat(item.change)) / 3.5, 1);
        const barW = Math.max(Math.round(mag * 42), 8);
        const barColor = item.isUp ? 'var(--up)' : item.isDown ? 'var(--down)' : 'var(--ink-muted)';
        const arrow = item.isUp ? '▲' : item.isDown ? '▼' : '—';
        return `
          <div class="index-card ${cls}">
            <div class="index-card-top">
              <span class="index-card-name">${escapeHtml(item.name)}</span>
              <svg width="46" height="10" viewBox="0 0 46 10" aria-hidden="true">
                <rect x="0" y="3" width="46" height="4" rx="2" fill="var(--surface-subtle)"/>
                <rect x="0" y="3" width="${barW}" height="4" rx="2" fill="${barColor}"/>
              </svg>
            </div>
            <div class="index-card-value">${escapeHtml(item.value)}</div>
            <div class="index-card-foot">
              <span class="chg-pill ${cls}">${arrow} ${escapeHtml(item.change)}</span>
            </div>
          </div>`;
      })
      .join('');

    parts.push(`<div class="index-cards-grid">${cardsHtml}</div>`);

    if (extra.length > 0) {
      const extraHtml = extra
        .map((item) => {
          const cls = item.isUp ? 'num-up' : item.isDown ? 'num-down' : 'num-flat';
          return `<span class="extra-index-item"><span class="extra-index-name">${escapeHtml(
            item.name
          )}</span><span class="extra-index-val">${escapeHtml(item.value)}</span><span class="${cls}">${escapeHtml(
            item.change
          )}</span></span>`;
        })
        .join('');
      parts.push(`<div class="extra-indices-bar">${extraHtml}</div>`);
    }
  }

  // Stats strip: turnover + breadth SVG bar + limit up/down
  if (turnover || breadth) {
    let turnoverHtml = '';
    if (turnover) {
      turnoverHtml = `
        <div class="stat-pair">
          <span class="stat-label">两市成交额</span>
          <span class="stat-value">${escapeHtml(turnover.main)}</span>
          ${turnover.delta ? `<span class="stat-delta">${escapeHtml(turnover.delta)}</span>` : ''}
        </div>`;
    }

    let breadthHtml = '';
    if (breadth) {
      const total = Math.max(breadth.up + breadth.down + breadth.flat, 1);
      const upW = (breadth.up / total) * 300;
      const flatW = (breadth.flat / total) * 300;
      const downW = Math.max(300 - upW - flatW, 0);
      breadthHtml = `
        <div class="breadth-visual">
          <div class="breadth-numbers">
            <span class="num-up">涨 ${breadth.up}</span>
            ${breadth.flat ? `<span style="color:var(--ink-muted)">平 ${breadth.flat}</span>` : ''}
            <span class="num-down">跌 ${breadth.down}</span>
          </div>
          <svg width="100%" height="10" viewBox="0 0 300 10" preserveAspectRatio="none" aria-label="涨跌家数比例条">
            <rect x="0" y="1" width="${upW.toFixed(1)}" height="8" rx="2" fill="var(--up)"/>
            <rect x="${upW.toFixed(1)}" y="1" width="${flatW.toFixed(1)}" height="8" fill="var(--border)"/>
            <rect x="${(upW + flatW).toFixed(1)}" y="1" width="${downW.toFixed(1)}" height="8" rx="2" fill="var(--down)"/>
          </svg>
        </div>`;
    }

    let limitHtml = '';
    if (limitStats) {
      limitHtml = `
        <div class="stat-pair">
          <span class="stat-label">涨跌停</span>
          <span class="stat-value"><span class="num-up">${limitStats.up}</span> / <span class="num-down">${limitStats.down}</span></span>
        </div>`;
    }

    parts.push(`<div class="market-stats-bar">${turnoverHtml}${breadthHtml}${limitHtml}</div>`);
  }

  if (leadUp.length > 0 || leadDown.length > 0) {
    const upChips = leadUp.map((s) => `<span class="sector-chip is-up">${escapeHtml(s)}</span>`).join('');
    const downChips = leadDown.map((s) => `<span class="sector-chip is-down">${escapeHtml(s)}</span>`).join('');
    parts.push(`
      <div class="sector-tags-row">
        ${leadUp.length ? `<div class="sector-pill-group"><span class="stat-label">领涨</span>${upChips}</div>` : ''}
        ${leadDown.length ? `<div class="sector-pill-group"><span class="stat-label">领跌</span>${downChips}</div>` : ''}
      </div>
    `);
  }

  if (remainLines.length > 0) {
    parts.push(`<div class="brief-content" style="margin-top:14px">${parseBlocksToHtml(remainLines)}</div>`);
  }

  return parts.join('');
}

function renderSentimentSection(bodyLines) {
  let score = null;
  let scoreLabel = '';
  const components = [];
  const remainLines = [];

  for (const line of bodyLines) {
    const t = line.trim().replace(/^[-*+]\s*/, '');
    if (!t) continue;

    if (score === null && /(总分|温度|情绪指数|综合)/.test(t)) {
      const m = t.match(/(\d{1,3}(?:\.\d+)?)/);
      if (m) {
        score = Math.max(0, Math.min(100, Number(m[1])));
        const labelMatch = t.match(/[（(]([^）)]+)[）)]/);
        if (labelMatch) scoreLabel = labelMatch[1];
        continue;
      }
    }

    const compMatch = t.match(/^([^：:]+)[：:]\s*.*?(\d{1,3}(?:\.\d+)?)\s*(%|分)?/);
    if (compMatch && components.length < 6) {
      components.push({
        name: compMatch[1].replace(/\*\*/g, '').trim(),
        value: Math.max(0, Math.min(100, Number(compMatch[2]))),
        unit: compMatch[3] || '',
      });
      continue;
    }

    remainLines.push(line);
  }

  if (score === null && components.length > 0) {
    score = Math.round(components.reduce((acc, c) => acc + c.value, 0) / components.length);
  }

  if (score === null) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  if (!scoreLabel) {
    scoreLabel = score >= 75 ? '偏热' : score >= 55 ? '偏暖' : score >= 35 ? '中性' : '偏冷';
  }

  // Semicircle gauge geometry: center (110, 108), radius 82; outer tick pointer never covers center text
  const r = 82;
  const cx = 110;
  const cy = 108;
  const angleRad = Math.PI - (score / 100) * Math.PI;
  const tipX = cx + (r - 12) * Math.cos(angleRad);
  const tipY = cy - (r - 12) * Math.sin(angleRad);
  const outerX = cx + (r + 5) * Math.cos(angleRad);
  const outerY = cy - (r + 5) * Math.sin(angleRad);
  const arcLen = Math.PI * r;
  const activeLen = (score / 100) * arcLen;
  const gaugeColor = score >= 60 ? 'var(--up)' : score <= 35 ? 'var(--down)' : 'var(--warn)';

  const gaugeSvg = `
    <div class="gauge-box">
      <svg width="220" height="128" viewBox="0 0 220 128" role="img" aria-label="市场情绪温度计 ${score} 分">
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="var(--surface-subtle)" stroke-width="14" stroke-linecap="round"/>
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${gaugeColor}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${activeLen.toFixed(1)} ${arcLen.toFixed(1)}"/>
        <line x1="${tipX.toFixed(1)}" y1="${tipY.toFixed(1)}" x2="${outerX.toFixed(1)}" y2="${outerY.toFixed(1)}" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>
        <text x="${cx}" y="${cy - 26}" text-anchor="middle" font-family="var(--font-mono)" font-size="30" font-weight="700" fill="var(--ink)">${score}</text>
        <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${gaugeColor}">${escapeHtml(scoreLabel)}</text>
        <text x="20" y="124" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">0</text>
        <text x="103" y="14" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">50</text>
        <text x="186" y="124" font-family="var(--font-mono)" font-size="10.5" fill="var(--ink-muted)">100</text>
      </svg>
    </div>`;

  const barsHtml = components
    .map((c) => {
      const color = c.value >= 60 ? 'var(--up)' : c.value <= 35 ? 'var(--down)' : 'var(--warn)';
      return `
        <div class="sbar-row">
          <span class="sbar-name" title="${escapeHtml(c.name)}">${escapeHtml(c.name)}</span>
          <svg width="100%" height="10" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
            <rect x="0" y="2" width="200" height="6" rx="3" fill="var(--surface-subtle)"/>
            <rect x="0" y="2" width="${Math.max(4, c.value * 2)}" height="6" rx="3" fill="${color}"/>
          </svg>
          <span class="sbar-val">${c.value}${escapeHtml(c.unit)}</span>
        </div>`;
    })
    .join('');

  return `
    <div class="viz-card">
      <div class="sentiment-layout">
        ${gaugeSvg}
        ${barsHtml ? `<div class="sentiment-bars">${barsHtml}</div>` : ''}
      </div>
    </div>
    ${remainLines.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(remainLines)}</div>` : ''}
  `;
}

function renderDivergingChart(items, options = {}) {
  const { positiveLabel = '流入', negativeLabel = '流出', unit = '亿' } = options;
  if (items.length === 0) return '';

  const maxAbs = Math.max(...items.map((d) => Math.abs(d.value)), 0.01);
  const halfW = 100;
  const centerX = 110;

  const rowsHtml = items
    .map((item) => {
      const isPos = item.value >= 0;
      const barW = Math.max(5, (Math.abs(item.value) / maxAbs) * halfW);
      const barX = isPos ? centerX + 2 : centerX - 2 - barW;
      const color = isPos ? 'var(--up)' : 'var(--down)';
      const valText = item.display || `${isPos ? '+' : ''}${item.value}${unit}`;
      return `
        <div class="flow-row">
          <span class="flow-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>
          <svg width="100%" height="16" viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true">
            <rect x="6" y="6" width="208" height="4" rx="2" fill="var(--surface-subtle)"/>
            <line x1="${centerX}" y1="1" x2="${centerX}" y2="15" stroke="var(--border)" stroke-width="1.5"/>
            <rect x="${barX.toFixed(1)}" y="2" width="${barW.toFixed(1)}" height="12" rx="2.5" fill="${color}" fill-opacity="0.9"/>
          </svg>
          <span class="flow-val" style="color:${color}">${escapeHtml(valText)}</span>
        </div>`;
    })
    .join('');

  return `
    <div class="viz-card">
      <div class="flow-list">
        <div class="flow-axis-head">
          <span>名称</span>
          <div class="flow-axis-labels">
            <span class="num-down">← ${escapeHtml(negativeLabel)}</span>
            <span class="num-up">${escapeHtml(positiveLabel)} →</span>
          </div>
          <span style="text-align:right">数值</span>
        </div>
        ${rowsHtml}
      </div>
    </div>`;
}

function renderFlowOrBasisSection(bodyLines, mode) {
  const items = [];
  const remainLines = [];

  for (const line of bodyLines) {
    const t = line.trim();
    if (!t) continue;
    const stripped = t.replace(/^[-*+]\s*/, '');

    // Skip table header/separator if it's a markdown table
    if (isTableSeparator(t)) continue;

    // Parse table row or bullet row
    let name = '';
    let numText = '';
    let value = null;

    if (t.startsWith('|')) {
      const cells = splitTableRow(t);
      if (cells.length >= 2 && !/(名称|标的|板块|合约|品种)/.test(cells[0])) {
        name = cells[0].replace(/\*\*/g, '').trim();
        const combined = cells.slice(1).join(' ');
        const m = combined.match(/([+-]?\d+(?:\.\d+)?)\s*(亿|万|点|%)?/);
        if (m) {
          value = Number(m[1]);
          if (/贴水|流出|净出/.test(combined) && value > 0) value = -value;
          numText = cells.slice(1).join(' · ');
        }
      } else {
        continue;
      }
    } else {
      const m = stripped.match(/^([^：:]+)[：:\s]+(.*?([+-]?\d+(?:\.\d+)?)\s*(亿元|亿|万元|万|点|%)?.*)$/);
      if (m) {
        name = m[1].replace(/\*\*/g, '').trim();
        value = Number(m[3]);
        if (/贴水|流出|净出/.test(m[2]) && value > 0) value = -value;
        numText = `${value >= 0 ? '+' : ''}${value}${m[4] || (mode === 'basis' ? '点' : '亿')}`;
        const rateMatch = m[2].match(/年化[^，,。)）]+/);
        if (mode === 'basis' && rateMatch) {
          numText = `${numText} (${rateMatch[0]})`;
        }
      }
    }

    if (name && value !== null && !Number.isNaN(value)) {
      items.push({ name: name.slice(0, 22), value, display: numText });
    } else {
      remainLines.push(line);
    }
  }

  if (items.length === 0) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const chartHtml =
    mode === 'basis'
      ? renderDivergingChart(items, { positiveLabel: '升水', negativeLabel: '贴水', unit: '点' })
      : renderDivergingChart(items, { positiveLabel: '净流入', negativeLabel: '净流出', unit: '亿' });

  return `${chartHtml}${remainLines.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(remainLines)}</div>` : ''}`;
}

function renderHighLowSection(bodyLines) {
  const joined = bodyLines.join(' ');
  const mHigh = joined.match(/(?:创新高|新高)[：:\s]*(\d+)/);
  const mLow = joined.match(/(?:创新低|新低)[：:\s]*(\d+)/);

  if (!mHigh || !mLow) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const high = Number(mHigh[1]);
  const low = Number(mLow[1]);
  const total = Math.max(high + low, 1);
  const highW = (high / total) * 400;
  const ratio = low > 0 ? (high / low).toFixed(2) : `${high} : 0`;

  const svgBar = `
    <svg width="100%" height="14" viewBox="0 0 400 14" preserveAspectRatio="none" role="img" aria-label="新高 ${high} 与新低 ${low} 比例条">
      <rect x="0" y="2" width="${highW.toFixed(1)}" height="10" rx="3" fill="var(--up)"/>
      <rect x="${highW.toFixed(1)}" y="2" width="${Math.max(400 - highW, 0).toFixed(1)}" height="10" rx="3" fill="var(--down)"/>
    </svg>`;

  const remainLines = bodyLines.filter((l) => !/(创新高|新高).*(创新低|新低)/.test(l));

  return `
    <div class="viz-card">
      <div class="highlow-layout">
        <div class="hl-side">
          <span class="stat-label">创新高家数</span>
          <span class="hl-num num-up">${high}</span>
        </div>
        <span class="hl-ratio-badge">新高/新低比 ${ratio}</span>
        <div class="hl-side is-right">
          <span class="stat-label">创新低家数</span>
          <span class="hl-num num-down">${low}</span>
        </div>
      </div>
      ${svgBar}
    </div>
    ${remainLines.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(remainLines)}</div>` : ''}
  `;
}

function renderSignalsSection(bodyLines) {
  const signals = [];
  const extraLines = [];

  for (const line of bodyLines) {
    const t = line.trim().replace(/^[-*+]\s*/, '');
    if (!t) continue;

    const m = t.match(/^(信号\s*\d+\s*[^：:]*)[：:]\s*(.+)$/);
    if (m) {
      const rest = m[2].trim();
      const isMet = /^(已达|达标|变绿|通过|满足)/.test(rest) && !/未达/.test(rest);
      const desc = rest.replace(/^(未达|已达|达标|变绿)[—–\-:\s]*/i, '').trim();
      signals.push({
        name: m[1].trim(),
        met: isMet,
        statusLabel: isMet ? '已达' : '未达',
        desc: desc || rest,
      });
    } else {
      extraLines.push(line);
    }
  }

  if (signals.length === 0) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const metCount = signals.filter((s) => s.met).length;
  const totalCount = signals.length;

  const lightsSvg = `
    <svg width="${totalCount * 32}" height="24" viewBox="0 0 ${totalCount * 32} 24" role="img" aria-label="市场底信号红绿灯 已达 ${metCount}/${totalCount}">
      ${signals
        .map((s, idx) => {
          const cx = 12 + idx * 32;
          const color = s.met ? 'var(--down)' : 'var(--up)';
          return `
            <circle cx="${cx}" cy="12" r="9" fill="${color}" fill-opacity="0.18"/>
            <circle cx="${cx}" cy="12" r="5.5" fill="${color}"/>`;
        })
        .join('')}
    </svg>`;

  const cardsHtml = signals
    .map((s) => {
      const cls = s.met ? 'is-met' : 'is-unmet';
      const dotColor = s.met ? 'var(--down)' : 'var(--up)';
      return `
        <div class="signal-card">
          <div class="signal-card-top">
            <span class="signal-name">${escapeHtml(s.name)}</span>
            <span class="signal-status ${cls}">
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill="${dotColor}"/></svg>
              ${s.statusLabel}
            </span>
          </div>
          <p class="signal-desc">${renderInline(s.desc)}</p>
        </div>`;
    })
    .join('');

  return `
    <div class="signals-header-strip">
      <div class="signals-lights-row">
        ${lightsSvg}
        <span class="stat-label">共振红绿灯状态</span>
      </div>
      <span class="signals-count-badge ${metCount === totalCount ? 'is-all-green' : ''}">已达 ${metCount}/${totalCount}</span>
    </div>
    <div class="signals-cards">${cardsHtml}</div>
    ${extraLines.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(extraLines)}</div>` : ''}
  `;
}

function renderOvernightSection(bodyLines) {
  const rows = [];
  const remainLines = [];

  for (const line of bodyLines) {
    const t = line.trim();
    if (!t || isTableSeparator(t)) continue;

    if (t.startsWith('|')) {
      const cells = splitTableRow(t);
      if (cells.length >= 2 && !/(标的|资产|品种|组别)/.test(cells[0])) {
        const joined = cells.join(' ');
        const isAligned = /同向|共振|一致/.test(joined) && !/背离/.test(joined);
        const isDiverged = /背离|分化|反向/.test(joined);
        const noteText = cells[3] || (/^(同向|背离)$/.test(cells[2] || '') ? '' : cells[2] || '');
        rows.push({
          name: cells[0].replace(/\*\*/g, '').trim(),
          perf: cells[1] || '',
          note: noteText,
          aligned: isAligned,
          diverged: isDiverged,
        });
      }
      continue;
    }

    const stripped = t.replace(/^[-*+]\s*/, '');
    const m = stripped.match(/^([^：:]+)[：:]\s*(.+)$/);
    if (m) {
      const rest = m[2];
      const isAligned = /同向|共振|一致/.test(rest) && !/背离/.test(rest);
      const isDiverged = /背离|分化|反向/.test(rest);
      const perfMatch = rest.match(/([+-]\d+(?:\.\d+)?%)/);
      rows.push({
        name: m[1].replace(/\*\*/g, '').trim(),
        perf: perfMatch ? perfMatch[1] : rest,
        note: perfMatch ? rest.replace(perfMatch[1], '').replace(/^[，,\s]+/, '') : '',
        aligned: isAligned,
        diverged: isDiverged,
      });
      continue;
    }

    remainLines.push(line);
  }

  if (rows.length === 0) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const trHtml = rows
    .map((r) => {
      const badge = r.aligned
        ? `<span class="sync-badge is-aligned"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 5l2 2 4-4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>同向</span>`
        : r.diverged
        ? `<span class="sync-badge is-diverged"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8L8 2M8 2H4M8 2v4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>背离</span>`
        : `<span class="section-tag">观察</span>`;
      return `
        <tr>
          <td><strong>${escapeHtml(r.name)}</strong></td>
          <td>${renderInline(r.perf)}</td>
          <td>${badge}</td>
          ${r.note ? `<td style="color:var(--ink-secondary);font-size:13px">${renderInline(r.note)}</td>` : ''}
        </tr>`;
    })
    .join('');

  const hasNotes = rows.some((r) => r.note);

  return `
    <div class="overnight-table-wrap">
      <table class="overnight-table">
        <thead>
          <tr>
            <th>联动标的</th>
            <th>隔夜表现</th>
            <th>信号</th>
            ${hasNotes ? '<th>映射说明</th>' : ''}
          </tr>
        </thead>
        <tbody>${trHtml}</tbody>
      </table>
    </div>
    ${remainLines.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(remainLines)}</div>` : ''}
  `;
}

function classifyHighlightTag(text) {
  const mTime = text.match(/(\d{1,2}:\d{2})/);
  if (mTime) return mTime[1];
  if (/美股/.test(text)) return '美股隔夜';
  if (/美联储|FOMC|央行/.test(text)) return '海外央行';
  if (/财报|电话会/.test(text)) return '重点财报';
  if (/解禁/.test(text)) return '限售解禁';
  if (/大会|展|论坛/.test(text)) return '产业会议';
  if (/CPI|PPI|数据/.test(text)) return '宏观数据';
  return '要点';
}

function renderHighlightsSection(bodyLines) {
  const items = [];
  const other = [];

  for (const line of bodyLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const detailMatch = trimmed.match(/^(?:[-*+]\s+)?详情[：:]\s*(.+)$/);
    if (detailMatch && items.length > 0) {
      items[items.length - 1].details.push(detailMatch[1].trim());
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      items.push({
        title: trimmed.replace(/^[-*+]\s+/, ''),
        details: [],
      });
    } else {
      other.push(line);
    }
  }

  if (items.length === 0) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const chevronSvg = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const cardsHtml = items
    .map((item) => {
      const tag = classifyHighlightTag(item.title);
      if (item.details.length === 0) {
        return `
          <div class="news-item">
            <span class="news-tag">${escapeHtml(tag)}</span>
            <div class="news-text">${renderInline(item.title)}</div>
          </div>`;
      }
      const detailHtml = item.details.map((d) => `<p>${renderInline(d)}</p>`).join('');
      return `
        <details class="news-item is-expandable">
          <summary class="news-summary">
            <span class="news-tag">${escapeHtml(tag)}</span>
            <span class="news-text">${renderInline(item.title)}</span>
            <span class="news-chevron" aria-hidden="true">${chevronSvg}</span>
          </summary>
          <div class="news-detail">
            <span class="news-detail-label">详情</span>
            <div class="news-detail-body">${detailHtml}</div>
          </div>
        </details>`;
    })
    .join('');

  return `
    <div class="news-list">${cardsHtml}</div>
    ${other.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(other)}</div>` : ''}
  `;
}

function renderMacroSection(bodyLines) {
  const joined = bodyLines.join('\n');
  const cards = [];
  const other = [];

  for (const line of bodyLines) {
    const t = line.trim();
    if (!t) continue;
    if (/^[-*+]\s+/.test(t)) {
      const clean = t.replace(/^[-*+]\s+/, '');
      const m = clean.match(/^([^：:]+)[：:]\s*(.+)$/);
      if (m) {
        cards.push({ tag: m[1].trim(), text: m[2].trim() });
      } else {
        cards.push({ tag: '宏观', text: clean });
      }
    } else {
      other.push(line);
    }
  }

  // Detect Fed rate-cut/hike probability range for mini SVG probability bar
  let probBarHtml = '';
  const mProb25 = joined.match(/25\s*基点[^，。\n]*?约\s*(\d+(?:\.\d+)?)\s*%[–\-~]?(\d+(?:\.\d+)?)?%/);
  const mProb50 = joined.match(/50\s*基点[^，。\n]*?约\s*(\d+(?:\.\d+)?)\s*%[–\-~]?(\d+(?:\.\d+)?)?%/);
  if (mProb25 && mProb50) {
    const p25 = mProb25[2] ? (Number(mProb25[1]) + Number(mProb25[2])) / 2 : Number(mProb25[1]);
    const p50 = Math.max(100 - p25, 0);
    const w25 = (p25 / 100) * 320;
    probBarHtml = `
      <div class="viz-card" style="margin-bottom:12px">
        <div class="breadth-numbers">
          <span>25 BP 概率中枢 ≈ <strong class="mono">${p25.toFixed(1)}%</strong></span>
          <span style="color:var(--ink-muted)">50 BP ≈ <strong class="mono">${p50.toFixed(1)}%</strong></span>
        </div>
        <svg width="100%" height="10" viewBox="0 0 320 10" preserveAspectRatio="none" aria-label="市场利率定价预期分布">
          <rect x="0" y="1" width="${w25.toFixed(1)}" height="8" rx="2" fill="var(--ink)"/>
          <rect x="${w25.toFixed(1)}" y="1" width="${(320 - w25).toFixed(1)}" height="8" rx="2" fill="var(--accent)"/>
        </svg>
      </div>`;
  }

  if (cards.length === 0) {
    return `${probBarHtml}<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const listHtml = cards
    .map(
      (c) => `
      <div class="news-item">
        <span class="news-tag">${escapeHtml(c.tag)}</span>
        <div class="news-text">${renderInline(c.text)}</div>
      </div>`
    )
    .join('');

  return `${probBarHtml}<div class="news-list">${listHtml}</div>${
    other.length ? `<div class="brief-content" style="margin-top:12px">${parseBlocksToHtml(other)}</div>` : ''
  }`;
}

function renderWeatherSection(bodyLines) {
  const joined = bodyLines.join(' ');
  const mHigh = joined.match(/最高\s*(-?\d+)\s*°C/);
  const mLow = joined.match(/最低\s*(-?\d+)\s*°C/);
  const mNow = joined.match(/当前\s*(-?\d+)\s*°C/);
  const mAqi = joined.match(/空气质量指数\s*(\d+)/);

  if (!mHigh || !mLow) {
    return `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  const nowTemp = mNow ? `${mNow[1]}°C` : `${mHigh[1]}°C`;
  const rangeText = `${mLow[1]}°C ~ ${mHigh[1]}°C`;

  return `
    <div class="weather-card">
      <div class="weather-temp-main">
        <span class="weather-now">${escapeHtml(nowTemp)}</span>
        <span class="weather-range">日间区间 ${escapeHtml(rangeText)}</span>
      </div>
      <div class="weather-metrics">
        ${mAqi ? `<span>AQI <strong class="mono">${mAqi[1]}</strong></span>` : ''}
        <svg width="120" height="10" viewBox="0 0 120 10" aria-hidden="true">
          <rect x="0" y="3" width="120" height="4" rx="2" fill="var(--surface-subtle)"/>
          <rect x="20" y="3" width="68" height="4" rx="2" fill="var(--accent)"/>
        </svg>
      </div>
    </div>
    <div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>
  `;
}

function renderSectionContent(section) {
  const { bodyLines, footLines } = splitSourceFoot(section.lines);
  const t = section.title;
  let innerHtml = '';

  if (/收盘/.test(t)) {
    innerHtml = renderCloseSection(bodyLines);
  } else if (/情绪|温度计/.test(t)) {
    innerHtml = renderSentimentSection(bodyLines);
  } else if (/ETF.*资金|板块.*资金|资金流/.test(t)) {
    innerHtml = renderFlowOrBasisSection(bodyLines, 'flow');
  } else if (/基差|期指/.test(t)) {
    innerHtml = renderFlowOrBasisSection(bodyLines, 'basis');
  } else if (/新高/.test(t)) {
    innerHtml = renderHighLowSection(bodyLines);
  } else if (/市场底|三信号/.test(t)) {
    innerHtml = renderSignalsSection(bodyLines);
  } else if (/夜盘|联动/.test(t)) {
    innerHtml = renderOvernightSection(bodyLines);
  } else if (/看点/.test(t)) {
    innerHtml = renderHighlightsSection(bodyLines);
  } else if (/宏观/.test(t)) {
    innerHtml = renderMacroSection(bodyLines);
  } else if (/天气/.test(t)) {
    innerHtml = renderWeatherSection(bodyLines);
  } else {
    innerHtml = `<div class="brief-content">${parseBlocksToHtml(bodyLines)}</div>`;
  }

  return `${innerHtml}${renderSourceFootHtml(footLines)}`;
}

/* =========================================================
   Top Story & Document Parser
   ========================================================= */

function stripEdgeMarkdownMarks(text) {
  return String(text || '')
    .trim()
    .replace(/^(?:\*\*|__|\*|_)+/, '')
    .replace(/(?:\*\*|__|\*|_)+$/, '')
    .trim();
}

function extractTopStory(sections, leadLines) {
  // 1. Explicit "今日最值得看的一条" section
  const topIdx = sections.findIndex((s) => /最值得看|今日焦点|今日头条/.test(s.rawTitle));
  if (topIdx !== -1) {
    const sec = sections[topIdx];
    const text = stripEdgeMarkdownMarks(
      sec.lines
        .map((l) => stripEdgeMarkdownMarks(l.trim().replace(/^(?:[-*+]\s+|>\s*)+/, '')))
        .filter(Boolean)
        .join(' ')
    );
    sections.splice(topIdx, 1);
    return { text, tag: '编辑部置顶' };
  }

  // 2. Explicit line in leadLines
  const leadIdx = leadLines.findIndex((l) => /最值得看|今日焦点|今日头条/.test(l));
  if (leadIdx !== -1) {
    const rawLine = stripEdgeMarkdownMarks(leadLines[leadIdx].replace(/^(?:[-*+]\s+|>\s*)+/, ''));
    const text = stripEdgeMarkdownMarks(
      rawLine.replace(/^.*?(?:最值得看(?:的一条)?|今日焦点|今日头条)(?:\*\*|__|\*|_)*[：:\s]*(?:\*\*|__|\*|_|\s)*/, '')
    );
    leadLines.splice(leadIdx, 1);
    return { text, tag: '编辑部置顶' };
  }

  // 3. Fallback: pick first key bullet from "今天看点" so page always has a first-screen focal line
  const watchIdx = sections.findIndex((s) => /看点/.test(s.rawTitle));
  if (watchIdx !== -1) {
    const firstBullet = sections[watchIdx].lines.find((l) => /^[-*+]\s+/.test(l.trim()));
    if (firstBullet) {
      return {
        text: firstBullet.trim().replace(/^[-*+]\s+/, ''),
        tag: '今日焦点',
      };
    }
  }

  return null;
}

function parseBriefMarkdown(rawText, fallbackDate) {
  const clean = rawText.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/);

  let title = `${fallbackDate} 晨间简报`;
  let foundTitle = false;
  const leadLines = [];
  const rawSections = [];
  let currentSection = null;

  for (const line of lines) {
    const trimmed = line.trim();

    if (!foundTitle && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim() || title;
      foundTitle = true;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      if (currentSection) rawSections.push(currentSection);
      currentSection = {
        rawTitle: trimmed.slice(3).trim(),
        lines: [],
      };
      continue;
    }

    if (currentSection) {
      currentSection.lines.push(line);
    } else {
      leadLines.push(line);
    }
  }

  if (currentSection) rawSections.push(currentSection);

  const topStory = extractTopStory(rawSections, leadLines);

  const cleanedLead = leadLines.filter((l) => !/^(-{3,}|\*{3,}|_{3,})$/.test(l.trim()));
  const leadHtml = parseBlocksToHtml(
    cleanedLead.map((l) => (l.trim().startsWith('>') ? l.trim().replace(/^>\s?/, '') : l))
  );

  const sections = rawSections.map((sec, idx) => {
    const norm = normalizeSectionTitle(sec.rawTitle);
    return {
      id: `section-${idx + 1}`,
      index: String(idx + 1).padStart(2, '0'),
      title: norm.title,
      sub: norm.sub,
      lines: sec.lines,
    };
  });

  return {
    title,
    topStory,
    leadHtml,
    sections,
  };
}

/* =========================================================
   Data Fetching & Routing
   ========================================================= */

function showError(message) {
  els.statusBanner.textContent = message;
  els.statusBanner.hidden = false;
}

function hideError() {
  els.statusBanner.hidden = true;
}

async function fetchIndex() {
  try {
    const res = await fetch(`./briefs/index.json?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.briefs) && data.briefs.length > 0) {
        return data.briefs;
      }
    }
  } catch {
    // Fallback below
  }

  const apiRes = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/briefs`);
  if (!apiRes.ok) {
    throw new Error('暂时无法载入早报目录，请刷新重试。');
  }
  const files = await apiRes.json();
  return files
    .filter((f) => f.type === 'file' && DATE_FILE_RE.test(f.name))
    .map((f) => {
      const date = f.name.replace(/\.md$/, '');
      return { date, title: `${date} 晨间简报`, summary: '', sections: [], path: `briefs/${f.name}` };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

async function fetchBriefContent(date) {
  if (state.markdownCache.has(date)) {
    return state.markdownCache.get(date);
  }
  const res = await fetch(`./briefs/${date}.md?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`未找到 ${date} 的早报内容`);
  }
  const text = await res.text();
  state.markdownCache.set(date, text);
  return text;
}

function parseRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  const params = new URLSearchParams(window.location.search);

  if (hash === '/archive' || hash === 'archive' || params.get('view') === 'archive') {
    return { view: 'archive', date: null };
  }

  const hashDate = hash.match(/^\/?(?:date\/)?(\d{4}-\d{2}-\d{2})$/);
  if (hashDate) {
    return { view: 'issue', date: hashDate[1] };
  }

  const queryDate = params.get('date');
  if (queryDate && /^\d{4}-\d{2}-\d{2}$/.test(queryDate)) {
    return { view: 'issue', date: queryDate };
  }

  return { view: 'issue', date: null };
}

function navigateToIssue(date) {
  window.location.hash = date === state.latestDate ? '#/' : `#/date/${date}`;
}

function updateNavActive(view, isLatest) {
  els.navLatest.classList.toggle('is-active', view === 'issue' && isLatest);
  els.navArchive.classList.toggle('is-active', view === 'archive');
}

async function renderIssueView(targetDate) {
  els.archiveView.hidden = true;

  if (state.briefs.length === 0) {
    els.issueView.hidden = true;
    showError('当前暂无已发布的早报内容。');
    return;
  }

  const resolvedDate =
    targetDate && state.briefs.some((b) => b.date === targetDate) ? targetDate : state.latestDate;
  const idx = state.briefs.findIndex((b) => b.date === resolvedDate);
  const isLatest = resolvedDate === state.latestDate;
  const issueNum = `NO.${String(state.briefs.length - idx).padStart(3, '0')}`;

  updateNavActive('issue', isLatest);

  try {
    const mdText = await fetchBriefContent(resolvedDate);
    const parsed = parseBriefMarkdown(mdText, resolvedDate);
    hideError();

    document.title = `${parsed.title} · AI Daily`;
    els.headerIssueNo.textContent = issueNum;
    els.headerIssueDate.textContent = formatDateCompact(resolvedDate);
    els.headerIssueMeta.hidden = false;

    els.issueNumber.textContent = issueNum;
    els.issueDate.textContent = formatDateCompact(resolvedDate);
    els.latestTag.hidden = !isLatest;
    els.issueTitle.textContent = parsed.title;

    if (parsed.topStory) {
      els.topStoryText.innerHTML = renderInline(parsed.topStory.text);
      els.topStoryTag.textContent = parsed.topStory.tag;
      els.topStoryTag.hidden = false;
      els.topStory.hidden = false;
    } else {
      els.topStory.hidden = true;
    }

    if (parsed.leadHtml) {
      els.issueLead.innerHTML = parsed.leadHtml;
      els.issueLead.hidden = false;
    } else {
      els.issueLead.innerHTML = '';
      els.issueLead.hidden = true;
    }

    if (parsed.sections.length > 0) {
      els.sectionJumps.innerHTML = parsed.sections
        .map(
          (sec) =>
            `<a class="jump-pill" href="#${sec.id}"><span class="jump-pill-num">${sec.index}</span>${escapeHtml(
              sec.title
            )}</a>`
        )
        .join('');
      els.sectionJumps.hidden = false;
    } else {
      els.sectionJumps.innerHTML = '';
      els.sectionJumps.hidden = true;
    }

    els.briefBody.innerHTML = parsed.sections
      .map(
        (sec) => `
        <section class="brief-section" id="${sec.id}" aria-labelledby="${sec.id}-title">
          <div class="brief-section-head">
            <div class="brief-section-head-left">
              <span class="brief-section-index">${sec.index}</span>
              <h2 class="brief-section-title" id="${sec.id}-title">${escapeHtml(sec.title)}</h2>
            </div>
            ${sec.sub ? `<span class="brief-section-sub">${escapeHtml(sec.sub)}</span>` : ''}
          </div>
          ${renderSectionContent(sec)}
        </section>`
      )
      .join('');

    // Hide empty disabled prev/next buttons when only 1 issue exists
    const older = idx + 1 < state.briefs.length ? state.briefs[idx + 1] : null;
    const newer = idx - 1 >= 0 ? state.briefs[idx - 1] : null;
    const hasMultiple = state.briefs.length > 1;

    els.issueSwitcher.hidden = !hasMultiple;
    if (hasMultiple) {
      els.btnPrev.disabled = !older;
      els.btnPrev.onclick = older ? () => navigateToIssue(older.date) : null;
      els.btnNext.disabled = !newer;
      els.btnNext.onclick = newer ? () => navigateToIssue(newer.date) : null;
    }

    els.footerPrev.hidden = !older;
    if (older) {
      els.footerPrevTitle.textContent = `${older.date} · ${older.title}`;
      els.footerPrev.onclick = () => navigateToIssue(older.date);
    }

    els.footerNext.hidden = !newer;
    if (newer) {
      els.footerNextTitle.textContent = `${newer.date} · ${newer.title}`;
      els.footerNext.onclick = () => navigateToIssue(newer.date);
    }

    els.issueView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  } catch (err) {
    els.issueView.hidden = true;
    showError(err.message || '早报加载失败，请刷新重试。');
  }
}

function renderArchiveList(keyword = '') {
  const q = keyword.trim().toLowerCase();
  const filtered = state.briefs.filter((item) => {
    if (!q) return true;
    const hay = `${item.date} ${item.title} ${item.summary || ''} ${(item.sections || []).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  els.archiveStats.textContent = q
    ? `匹配 ${filtered.length} / 共 ${state.briefs.length} 期`
    : `共 ${state.briefs.length} 期`;

  if (filtered.length === 0) {
    els.archiveList.innerHTML = '<div class="archive-empty">没有找到匹配的早报记录。</div>';
    return;
  }

  const groups = new Map();
  for (const item of filtered) {
    const ym = item.date.slice(0, 7);
    if (!groups.has(ym)) groups.set(ym, []);
    groups.get(ym).push(item);
  }

  const html = [];
  for (const [ym, items] of groups.entries()) {
    const [year, month] = ym.split('-');
    const cardsHtml = items
      .map((item) => {
        const isLatest = item.date === state.latestDate;
        const cleanTags = (item.sections || []).map((s) => normalizeSectionTitle(s).title);
        const tags = cleanTags.map((sec) => `<span class="section-tag">${escapeHtml(sec)}</span>`).join('');
        return `
          <a class="archive-card" href="#/date/${item.date}">
            <div class="archive-card-top">
              <span class="archive-card-date">${formatDateZh(item.date)}</span>
              ${isLatest ? '<span class="badge-latest">最新</span>' : ''}
            </div>
            <h3 class="archive-card-title">${escapeHtml(item.title)}</h3>
            ${item.summary ? `<p class="archive-card-summary">${escapeHtml(item.summary)}</p>` : ''}
            ${tags ? `<div class="archive-card-tags">${tags}</div>` : ''}
          </a>`;
      })
      .join('');

    html.push(`
      <section class="archive-group">
        <h2 class="archive-group-title">${year}年${Number(month)}月（${items.length}期）</h2>
        <div class="archive-items">${cardsHtml}</div>
      </section>
    `);
  }

  els.archiveList.innerHTML = html.join('');
}

function renderArchiveView() {
  hideError();
  els.issueView.hidden = true;
  els.archiveView.hidden = false;
  updateNavActive('archive', false);
  document.title = '往期归档 · AI Daily';
  renderArchiveList(els.archiveSearch.value);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

async function handleRouteChange() {
  const route = parseRoute();
  state.currentRoute = route;
  if (route.view === 'archive') {
    renderArchiveView();
  } else {
    await renderIssueView(route.date);
  }
}

function syncThemeMeta() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', current === 'dark' ? '#131312' : '#FAF8F4');
  }
}

function setupEvents() {
  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('ai-daily-theme', next);
    } catch {
      // Ignore
    }
    syncThemeMeta();
  });

  els.archiveSearch.addEventListener('input', (e) => {
    renderArchiveList(e.target.value);
  });

  els.sectionJumps.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#section-"]');
    if (!link) return;
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  window.addEventListener('hashchange', handleRouteChange);

  window.addEventListener('keydown', (e) => {
    if (state.currentRoute.view !== 'issue') return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowLeft' && !els.issueSwitcher.hidden && !els.btnPrev.disabled) {
      els.btnPrev.click();
    } else if (e.key === 'ArrowRight' && !els.issueSwitcher.hidden && !els.btnNext.disabled) {
      els.btnNext.click();
    }
  });
}

async function init() {
  syncThemeMeta();
  setupEvents();

  try {
    state.briefs = await fetchIndex();
    state.latestDate = state.briefs.length > 0 ? state.briefs[0].date : null;
    els.archiveCount.textContent = String(state.briefs.length);
    await handleRouteChange();
  } catch (err) {
    showError(err.message || '早报初始化失败，请刷新重试。');
  }
}

init();
