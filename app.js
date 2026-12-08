const REPO_OWNER = 'vantzka';
const REPO_NAME = 'ai-daily';
const DATE_FILE_RE = /^(\d{4}-\d{2}-\d{2})\.md$/;
const WEEKDAYS_ZH = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

const state = {
  briefs: [],
  latestDate: null,
  currentRoute: { view: 'issue', date: null },
  markdownCache: new Map(),
};

const els = {
  navLatest: document.getElementById('nav-latest'),
  navArchive: document.getElementById('nav-archive'),
  archiveCount: document.getElementById('archive-count'),
  themeToggle: document.getElementById('theme-toggle'),
  themeLabel: document.getElementById('theme-label'),
  statusBanner: document.getElementById('status-banner'),
  issueView: document.getElementById('issue-view'),
  issueNumber: document.getElementById('issue-number'),
  issueDate: document.getElementById('issue-date'),
  latestTag: document.getElementById('latest-tag'),
  issueTitle: document.getElementById('issue-title'),
  issueLead: document.getElementById('issue-lead'),
  sectionJumps: document.getElementById('section-jumps'),
  briefBody: document.getElementById('brief-body'),
  btnPrev: document.getElementById('btn-prev-issue'),
  btnNext: document.getElementById('btn-next-issue'),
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

function formatDateLabel(dateStr) {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return dateStr;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  const weekday = WEEKDAYS_ZH[dateObj.getUTCDay()] || '';
  return `${year}年${month}月${day}日 ${weekday}`;
}

function renderInline(raw) {
  let text = escapeHtml(raw);

  // Code spans first so inner symbols are protected
  const codeSlots = [];
  text = text.replace(/`([^`]+)`/g, (_, code) => {
    const token = `@@CODE_${codeSlots.length}@@`;
    codeSlots.push(`<code>${code}</code>`);
    return token;
  });

  // Links [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = escapeHtml(sanitizeUrl(href));
    const isExternal = /^https?:/i.test(safeHref);
    const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safeHref}"${extra}>${label}</a>`;
  });

  // Bold & italic
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

  // Restore code spans
  text = text.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeSlots[Number(idx)] || '');
  return text;
}

function isTableSeparator(line) {
  return /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(line.trim());
}

function splitTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function classifyCellValue(cellText) {
  const trimmed = cellText.trim();
  if (/^\+\d+(\.\d+)?%$/.test(trimmed)) return 'num-up';
  if (/^-\d+(\.\d+)?%$/.test(trimmed)) return 'num-down';
  if (/^[\d,]+(\.\d+)?%?$/.test(trimmed)) return 'num-flat';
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

    // Fenced code block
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

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    // Subheadings h3 / h4
    const hMatch = trimmed.match(/^(#{3,6})\s+(.+)$/);
    if (hMatch) {
      const level = Math.min(hMatch[1].length, 4);
      out.push(`<h${level}>${renderInline(hMatch[2])}</h${level}>`);
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(`<blockquote><p>${quoteLines.map(renderInline).join('<br>')}</p></blockquote>`);
      continue;
    }

    // Table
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

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i += 1;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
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

function parseBriefMarkdown(rawText, fallbackDate) {
  const clean = rawText.replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/);

  let title = `${fallbackDate} 早报`;
  let foundTitle = false;
  const leadLines = [];
  const sections = [];
  let currentSection = null;

  for (const line of lines) {
    const trimmed = line.trim();

    if (!foundTitle && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim() || title;
      foundTitle = true;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      if (currentSection) {
        sections.push(currentSection);
      }
      currentSection = {
        title: trimmed.slice(3).trim(),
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

  if (currentSection) {
    sections.push(currentSection);
  }

  const cleanedLeadLines = leadLines.filter((l) => !/^(-{3,}|\*{3,}|_{3,})$/.test(l.trim()));
  const leadHtml = parseBlocksToHtml(
    cleanedLeadLines.map((l) => (l.trim().startsWith('>') ? l.trim().replace(/^>\s?/, '') : l))
  );

  return {
    title,
    leadHtml,
    sections: sections.map((sec, idx) => ({
      id: `section-${idx + 1}`,
      index: String(idx + 1).padStart(2, '0'),
      title: sec.title,
      html: parseBlocksToHtml(sec.lines),
    })),
  };
}

function showStatus(message, isError = false) {
  els.statusBanner.textContent = message;
  els.statusBanner.classList.toggle('is-error', isError);
  els.statusBanner.hidden = false;
}

function hideStatus() {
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

  // Fallback to GitHub repository contents API
  const apiRes = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/briefs`);
  if (!apiRes.ok) {
    throw new Error('无法读取早报索引文件');
  }
  const files = await apiRes.json();
  const list = files
    .filter((f) => f.type === 'file' && DATE_FILE_RE.test(f.name))
    .map((f) => {
      const date = f.name.replace(/\.md$/, '');
      return {
        date,
        title: `${date} 早报`,
        summary: '',
        sections: [],
        path: `briefs/${f.name}`,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return list;
}

async function fetchBriefContent(date) {
  if (state.markdownCache.has(date)) {
    return state.markdownCache.get(date);
  }
  const res = await fetch(`./briefs/${date}.md?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`未找到 ${date} 的早报文件`);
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
  if (date === state.latestDate) {
    window.location.hash = '#/';
  } else {
    window.location.hash = `#/date/${date}`;
  }
}

function updateNavActive(view, isLatest) {
  els.navLatest.classList.toggle('is-active', view === 'issue' && isLatest);
  els.navArchive.classList.toggle('is-active', view === 'archive');
}

async function renderIssueView(targetDate) {
  els.archiveView.hidden = true;
  els.issueView.hidden = false;

  if (state.briefs.length === 0) {
    els.issueView.hidden = true;
    showStatus('暂无早报内容，请将 YYYY-MM-DD.md 放入 briefs/ 目录。', true);
    return;
  }

  const resolvedDate = targetDate && state.briefs.some((b) => b.date === targetDate)
    ? targetDate
    : state.latestDate;

  const idx = state.briefs.findIndex((b) => b.date === resolvedDate);
  const meta = state.briefs[idx];
  const isLatest = resolvedDate === state.latestDate;
  const issueNum = String(state.briefs.length - idx).padStart(3, '0');

  updateNavActive('issue', isLatest);
  showStatus('正在加载本期早报…');

  try {
    const mdText = await fetchBriefContent(resolvedDate);
    const parsed = parseBriefMarkdown(mdText, resolvedDate);
    hideStatus();

    document.title = `${parsed.title} · AI Daily`;
    els.issueNumber.textContent = `ISSUE NO.${issueNum}`;
    els.issueDate.textContent = `${resolvedDate} · ${formatDateLabel(resolvedDate).split(' ').pop() || ''}`;
    els.latestTag.hidden = !isLatest;
    els.issueTitle.textContent = parsed.title;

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
            `<a class="jump-pill" href="#${sec.id}"><span class="jump-pill-num">${sec.index}</span>${escapeHtml(sec.title)}</a>`
        )
        .join('');
      els.sectionJumps.hidden = false;
    } else {
      els.sectionJumps.innerHTML = '';
      els.sectionJumps.hidden = true;
    }

    if (parsed.sections.length > 0) {
      els.briefBody.innerHTML = parsed.sections
        .map(
          (sec) => `
          <section class="brief-section" id="${sec.id}" aria-labelledby="${sec.id}-title">
            <div class="brief-section-head">
              <span class="brief-section-index">${sec.index}</span>
              <h2 class="brief-section-title" id="${sec.id}-title">${escapeHtml(sec.title)}</h2>
            </div>
            <div class="brief-content">${sec.html}</div>
          </section>`
        )
        .join('');
    } else {
      els.briefBody.innerHTML = `<section class="brief-section"><div class="brief-content">${parseBlocksToHtml(
        mdText.split(/\r?\n/)
      )}</div></section>`;
    }

    // Older brief is idx + 1; newer brief is idx - 1
    const older = idx + 1 < state.briefs.length ? state.briefs[idx + 1] : null;
    const newer = idx - 1 >= 0 ? state.briefs[idx - 1] : null;

    els.btnPrev.disabled = !older;
    els.footerPrev.disabled = !older;
    els.footerPrevTitle.textContent = older ? `${older.date} · ${older.title}` : '已是最早一期';
    els.btnPrev.onclick = older ? () => navigateToIssue(older.date) : null;
    els.footerPrev.onclick = older ? () => navigateToIssue(older.date) : null;

    els.btnNext.disabled = !newer;
    els.footerNext.disabled = !newer;
    els.footerNextTitle.textContent = newer ? `${newer.date} · ${newer.title}` : '已是最新一期';
    els.btnNext.onclick = newer ? () => navigateToIssue(newer.date) : null;
    els.footerNext.onclick = newer ? () => navigateToIssue(newer.date) : null;

    window.scrollTo({ top: 0, behavior: 'auto' });
  } catch (err) {
    showStatus(err.message || '早报内容加载失败，请稍后重试。', true);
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

  // Group by YYYY-MM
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
        const tags = (item.sections || [])
          .map((sec) => `<span class="section-tag">${escapeHtml(sec)}</span>`)
          .join('');
        return `
          <a class="archive-card" href="#/date/${item.date}">
            <div class="archive-card-top">
              <span class="archive-card-date">${formatDateLabel(item.date)}</span>
              ${isLatest ? '<span class="badge-latest">最新一期</span>' : ''}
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
  hideStatus();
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

function syncThemeLabel() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  els.themeLabel.textContent = current === 'dark' ? '日间' : '夜间';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', current === 'dark' ? '#141413' : '#FAF8F4');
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
      // Ignore storage error
    }
    syncThemeLabel();
  });

  els.archiveSearch.addEventListener('input', (e) => {
    renderArchiveList(e.target.value);
  });

  // Smooth jump within page for section pills without breaking hash router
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

  // Keyboard arrow navigation in issue view
  window.addEventListener('keydown', (e) => {
    if (state.currentRoute.view !== 'issue') return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowLeft' && !els.btnPrev.disabled) {
      els.btnPrev.click();
    } else if (e.key === 'ArrowRight' && !els.btnNext.disabled) {
      els.btnNext.click();
    }
  });
}

async function init() {
  syncThemeLabel();
  setupEvents();
  showStatus('正在载入早报目录…');

  try {
    state.briefs = await fetchIndex();
    state.latestDate = state.briefs.length > 0 ? state.briefs[0].date : null;
    els.archiveCount.textContent = String(state.briefs.length);
    await handleRouteChange();
  } catch (err) {
    showStatus(err.message || '初始化失败，请刷新页面重试。', true);
  }
}

init();
