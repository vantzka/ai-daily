# 任务回执：第 1 集所有出声配角配音样本（7 条全齐）

- **类型**：回执
- **任务名**：生成第 1 集所有出声配角配音样本（石头、母亲、父亲、庙会老奶奶、庙会摊贩大叔、村里大姐）
- **结果（状态）**：已完成
- **文件路径**：
  - **全角色配角试听目录**：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\`
  - 石头（镜06·抢糕）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\01_shitou_shot06_qianggao.mp3`（4.66s）
  - 母亲（镜02·灶房温柔）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\02_mother_shot02_zaofang_gentle.mp3`（6.72s）
  - 母亲（镜09·鞋底审问严厉）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\03_mother_shot09_shenwen_strict.mp3`（7.58s）
  - 父亲（镜02·门口磨镰刀沉稳）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\04_father_shot02_moliandao.mp3`（5.47s）
  - 路人甲·庙会老奶奶（镜03）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\05_passerby_grandma_shot03_miaohui.mp3`（9.84s）
  - 路人乙·庙会摊贩大叔（镜03）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\06_passerby_vendor_shot03_yaohe.mp3`（5.04s）
  - 路人丙·村里大姐（镜03/06劝架）：`E:\tianliang-assets\ep01\voice_pro\ep01_all_cast_samples\07_passerby_auntie_shot06_quanjia.mp3`（4.66s）
  - **已定档主力参考路径**：
    - 幼年阿满（8 条全台词）：`E:\tianliang-assets\ep01\voice_pro\ep01_aman_lines\`
    - 少年段留存（`blind_F`）：`E:\tianliang-assets\ep01\voice_pro\blind_child_v2\blind_F.mp3`
    - 成年旁白（儒雅逸辰 2.0，已混入有声样片）：`E:\tianliang-assets\ep01\ep01_sample_v3_all_std_voiced.mp4`
- **未完成项**：无

## 全角色音色配置与费用核计

全部使用豆包语音合成 2.0（`seed-tts-2.0`）+ `additions.context_texts` 乡土生活化自然口吻调优，7/7 一次成功（无重试）：

| 角色 / 场景 | 音色中文名 | 音色 ID | 台词（字数） | 时长 / 体积 | 估算费用 |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **石头**（镜06抢糕） | 快乐小东 2.0 | `zh_male_kuailexiaodong_uranus_bigtts` | 哟，袖子里藏什么好东西呢？拿出来分我一半，别这么小气！（27字） | 4.66s / 37,293 B | ¥0.0135 |
| **母亲·温柔**（镜02灶房） | 温柔妈妈 2.0 | `zh_female_wenroumama_uranus_bigtts` | 阿满别急，这供糕得先敬了庙里，等会儿回来了娘给你留最大那块。（30字） | 6.72s / 53,805 B | ¥0.015 |
| **母亲·严厉**（镜09审问） | 温柔妈妈 2.0 | `zh_female_wenroumama_uranus_bigtts` | 你还有理了！偷吃供糕还跟人打架，今天不好好说说你，明天你都敢上房揭瓦！（35字） | 7.58s / 60,717 B | ¥0.0175 |
| **父亲**（镜02磨镰刀） | 温暖阿虎 2.0 | `zh_male_wennuanahu_uranus_bigtts` | 行了，天不早了，收拾好赶紧去庙里，阿满路上不许乱跑。（26字） | 5.47s / 43,821 B | ¥0.013 |
| **路人甲·庙会老奶奶**（镜03） | 婆婆 2.0 | `zh_female_popo_uranus_bigtts` | 哎哟，这是阿满吧？一转眼长这么高啦，快跟娘去拜拜求个平安。（29字） | 9.84s / 78,765 B | ¥0.0145 |
| **路人乙·庙会摊贩大叔**（镜03） | 大壹 2.0 | `zh_male_dayi_uranus_bigtts` | 刚出锅的芝麻糖、热乎麦芽糖咯！乡亲们赶庙会捎两包回去给娃吃！（30字） | 5.04s / 40,365 B | ¥0.015 |
| **路人丙·村里大姐**（镜03/06） | 爽快思思 2.0 | `zh_female_shuangkuaisisi_uranus_bigtts` | 哎哎哎，你们俩小兔崽子别打了！为半块糕至于吗，快松手！（27字） | 4.66s / 37,293 B | ¥0.0135 |

- **本次合计**：共 204 字，按标准价 ¥5/万字估算合计 **¥0.102**（约 ¥0.10；如在试用额度内实扣 ¥0）。
- **待验收**：请逐一试听确认各角色音色是否定档，或指定需要替换/调优的角色。
