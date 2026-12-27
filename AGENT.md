# AGENT.md — liangdabiao-toolsets-page 项目维护说明

## 项目定位

- **站点**：https://agents.liangdabiao.com/ —— 工具集聚合展示页（与 skill-intros 的逐个介绍互补）。
- **本地根目录**：`D:/liangdabiao-toolsets-page`。
- **GitHub**：`git@github.com:liangdabiao/liangdabiao-toolsets-page.git`（`main`）。
- **部署**：Cloudflare Pages（详见 `DEPLOYMENT.md`），push 后自动部署。
- **规模**：162 款产品卡片，165 个 html 页面，每个新页配 `assets/<slug>/01.png` 封面。

## 关键文件

| 文件 | 作用 |
|---|---|
| `index.html` | 首页；标题/description 里的「N 款」计数需与 `script.js` 产品数保持同步。 |
| `script.js` | `const products` 数组是唯一数据源；`productPages` 映射 id→详情页。 |
| `*.html` | 每个产品一个详情页，由模板渲染。 |
| `styles.css` / `script.js` 尾部 | 全局样式、导航、悬浮二维码挂件。 |
| `tools/generate_new_pages.py` | 页面生成器：渲染详情 html、追加 products 数组与映射。 |
| `tools/new_projects_data_1.py`、`_2.py`、`_3.py` | 分批的产品数据（slug/id/repo/features/tech/faq 等字段）。 |
| `PROJECTS.md` | 全部项目汇总文档，由 `tools/build_projects_md.py` 生成。 |
| `assets/<slug>/01.png` | 新页封面，从 skill-intros 的封面复制。 |

## 新增产品标准流程

1. 数据源：`https://github.com/liangdabiao` 自有仓库；优先收录 star ≥ 3 的新 skill，以及硬件/掌机线、`claudesdk-*-chat` 家族。
2. 数据准备：在 `tools/new_projects_data_N.py` 写 `PROJECTS_N` 列表，字段说明见 `new_projects_data_1.py` 顶部注释。
3. 生成：在 `generate_new_pages.py` 顶部 import 新的 `PROJECTS_N`，加入 `PROJECTS = ...`，再 `python tools/generate_new_pages.py`。
4. 更新首页计数：`index.html` 中所有「N 款 / N 款」改为新总数。
5. 校验：product id 无重复；`productPages` 里每个页面文件存在；本地链接 0 死链；无 `@@` 占位符残留。

## 下载压缩包按钮（国内直连）

- 每页 hero 里 GitHub 按钮后有一个 `<!-- dl-cta -->` 橙色按钮，指向飞书云盘 zip（匿名可下、无需登录）。
- 数据源：`F:/all-skill-t0/_audit/attach/attach_map.json`（slug→zip）+ `upload_state.json`（zip→url/size）。
- 批量写入/更新：`python F:/all-skill-t0/_audit/attach/inject_agents.py`（幂等，已有 `dl-cta` 的页面跳过；`--dry-run` 预演）。
- 新增页面若没有 `dl-cta`，先确认对应仓库有 zip 并已上传，再跑一次脚本即可。

## 页面截图与 README（pfix）

- 每个产品页带有 `<!-- pfix -->` 区块：hero 真实截图/封面（`.pfix-cover` / `.pfix-hero-shot`）、底部「📸 项目截图 / 效果展示」画廊（`#screenshots`）、「📖 项目说明（GitHub README 原文）」（`#readme`）。
- 截图全部本地化在 `assets/readme/<slug>/`（宽 ≤1000 的 JPEG，GIF ≤1.5MB），不依赖 GitHub 外链。
- 生成/更新脚本在 `F:/all-skill-t0/_audit/agents_fix/`：`collect_images.py`（抓 README/仓库图）→ `apply_fix.py`（改写页面，幂等）→ `optimize_images2.py`（压缩）。
- 无截图的页面用 `assets/<slug>/01.png` 封面（自动生成品牌封面）。修改图片后重新跑 `apply_fix.py` 需先删掉页面里的 `<!-- pfix -->` 标记。
- 样式在 `styles.css` 末尾 `.pfix-*` 段。

## 提交与推送

```bash
cd D:/liangdabiao-toolsets-page
git add -A
git commit -m "docs: 说明"
git push origin main
```

## 注意事项

- 旧 README 里「展示 10 个开源项目」已过时，以 `index.html` 与 `script.js` 的实际数量为准。
- `worker.js`、`wrangler.toml` 属于 Cloudflare Workers 表单服务，改联系表单时再动。
- 两个站的分工：本站是「聚合入口」，skill-intros 是「逐篇介绍」；新 skill 优先更新 skill-intros，再同步本站卡片。
