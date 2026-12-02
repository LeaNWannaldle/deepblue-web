# 深蓝 · 个人作品集

电控组第二轮考核 · **前端软件方向** 的项目仓库。

网站本体、Git 练习（Issue / 分支 / PR / revert / 版本标签）全部使用这一个仓库。

## 项目目标

做一个可以展示个人信息与项目的静态网站，满足以下验收要求：

- 五个版块：导航、个人介绍、技能、项目、联系；
- 至少三个项目，至少两种分类，数据与渲染逻辑分离；
- 分类筛选：全部 / 按分类，切换后数量与列表一致；
- 关键词搜索：按项目名称或简介过滤，可与分类筛选叠加（G2 增量开发）；
- 深浅主题切换，刷新后保留（localStorage，读写都有容错）；
- 360px 与 1280px 视口下可用，无非必要横向滚动；
- 语义化结构、图片替代文本、键盘可操作、焦点可见；
- 按本 README 在全新目录中能直接启动。

> 页面中的人名、经历、项目与联系方式均为**演示数据**，不代表真实履历。

## 目录结构

```
deepblue-web/
├─ README.md
├─ .gitignore
├─ assets/
│  └─ screenshots/        # 360px / 1280px 页面截图与验证记录用图
├─ docs/
│  ├─ git-basics.md       # Git 基础说明（G1）
│  ├─ ai-log.md           # AI 协作记录
│  ├─ verification.md     # 验收测试记录
│  └─ f2-error.md         # F2 主题按钮报错分析与修复记录
├─ practice/
│  └─ f2-theme-fix/       # F2 修复后的独立练习文件
└─ site/                  # 网站源代码（入口）
   ├─ index.html
   ├─ css/style.css
   ├─ js/data.js          # 纯数据：介绍、技能、分类、项目
   ├─ js/main.js          # 纯逻辑：主题、筛选、渲染
   └─ assets/avatar.svg
```

## 环境版本

| 项 | 版本 |
| --- | --- |
| 操作系统 | Windows 11 |
| 浏览器 | Chrome / Edge 最新版 |
| Python | 3.14.10（仅用于启动本地静态服务） |
| Git | 2.56.1 |

项目没有构建步骤，不需要安装任何前端依赖，也不需要 Node.js。

## 启动步骤

纯静态站点，但因为使用了外链样式与脚本，**建议用本地 HTTP 服务打开**，不要直接双击 HTML。

在本仓库根目录执行：

```powershell
python -m http.server 8000 --directory site
```

然后浏览器访问 <http://localhost:8000/>。

停止服务：在运行服务的窗口按 `Ctrl + C`。

> 也可以使用 VS Code 的 Live Server 插件，效果相同。

## 验收对照

| 验收项 | 实现位置 |
| --- | --- |
| 五个版块 | `site/index.html` 的 `header` / `#about` / `#skills` / `#projects` / `#contact` |
| 三个以上项目、两种以上分类 | `site/js/data.js` 的 `projects`（4 个）与 `categories`（嵌入式 / 前端 / 工具脚本） |
| 数据与渲染分离 | 数据在 `data.js`，渲染在 `main.js`，`index.html` 不含硬编码项目 |
| 分类筛选 | `main.js` 的 `renderProjects()` 与 `syncFilterState()`，计数同步更新 |
| 关键词搜索 | `main.js` 的 `matchesQuery()` / `visibleProjects()`，输入框在 `index.html` |
| 主题切换与持久化 | `main.js` 顶部主题逻辑，键名 `deepblue.theme`，读写都包 `try/catch` |
| 响应式 | `css/style.css` 的 `@media (max-width: 820px / 420px)` |
| 可访问性 | 语义标签、`alt`、`:focus-visible`、`aria-pressed`、`aria-live`、跳转链接 |

## 演示数据说明

所有个人资料、项目条目与联系方式都是**虚构的演示内容**，已在页面首屏与联系区明确标注。
换成真实信息只需要改 `site/js/data.js` 一个文件。

## 已知限制

- 仅支持中文界面，没有做多语言；
- 项目条目为静态数据，没有后台与数据库；
- 未部署到线上，只提供本地启动方式。
