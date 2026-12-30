# 张凤仪 · 个人简历网站

Vite 8 + React 19 工程；`npm run build` 输出**单文件** `dist/index.html`（JS / CSS 全部内联，双击即可打开）。
线上地址：<https://xghlg666.github.io/interactive-resume/>

## 目录结构

```
resume\
├─ package.json / package-lock.json   依赖与脚本
├─ vite.config.js                     Vite 配置（React 插件 + viteSingleFile 单文件构建）
├─ index.html                         Vite 入口骨架（只留页面 DOM 结构 + <script type="module" src="/src/main.jsx">）
├─ .github\workflows\deploy.yml       push main 后自动 npm ci → npm run build → 部署 dist 到 GitHub Pages
├─ src\
│   ├─ main.jsx                       入口：加载样式/文案/页面逻辑/果冻字，再挂载 React 组件
│   ├─ app.css                        页面样式（主题 / 响应式 / 动画）
│   ├─ app.js                         页面逻辑（主题切换、路由、双语词典 translations、项目弹窗、点击音效、小芽）
│   └─ components\
│       ├─ StatsCards.jsx + stats.css       「关于我 · 数据卡」数字滚动 + 3D 倾斜 + 聚光
│       ├─ SkillCards.jsx + skillcards.css  「技能」卡片 3D 倾斜 + 聚光（筛选 / 点击进详情走原逻辑）
│       ├─ ProfileCardMount.jsx             玻璃名片挂载（监听主题 / 路由）
│       ├─ ReflectiveCard.jsx + .css        反射玻璃名片组件本体（@hugeicons）
│       └─ CommandPalette.jsx + palette.css  ⌘K 快捷指令面板（cmdk）
├─ gel-type\
│   ├─ chinese.js                     封面果冻字标题（main.jsx 直接引入的原生实现）
│   └─ components\… demo.jsx …         smoothui Gel Type React 参考稿（仅参考，不参与构建）
├─ 素材\
│   ├─ 文案\data.js                    ★ 全部简历文案（window.RESUME），改文字只改这个文件
│   ├─ 文案\简历文本.md                文案的易读版（给人看 / 复制用，改完 data.js 记得同步）
│   ├─ 参考图\                        14 张设计参考图（会进仓库）
│   ├─ _废料\                         20 张过程截图（本地保留，.gitignore 排除）
│   └─ 张凤仪-简历.pdf                 PDF 原件（含手机号，本地保留，.gitignore 排除）
├─ _tools\opencc\                     本地简繁转换工具（.gitignore 排除）
├─ dist\                              npm run build 产物（单文件 index.html，.gitignore 排除）
└─ node_modules\                      依赖（.gitignore 排除）
```

## 看成品（重要）

根目录的 `index.html` 只是 Vite 的**源模板**（7 KB 骨架，样式脚本要通过 `src/main.jsx` 编译加载），
直接用编辑器/预览器打开它会看到无样式的文字，这是正常的——它不是成品。

- 双击根目录 **`打开简历.bat`**（没有 `dist\index.html` 时会先自动 `npm run build`，然后打开成品）
- 或直接双击 **`dist\index.html`**（单文件成品，离线可开）
- 或访问线上地址：<https://xghlg666.github.io/interactive-resume/>

## 常用命令

```powershell
cd "D:\python http\resume"
npm install        # 首次或依赖变更后
npm run dev        # 本地开发，默认 http://localhost:5173 ，改代码热更新
npm run build      # 打包到 dist\index.html（单文件，可直接双击打开）
npm run preview    # 本地预览打包结果
```

## 改内容

- **简历文字**：改 `素材\文案\data.js`（结构：`site` / `links` / `nav` / `about` / `stats` / `experience` / `filters` / `skills` / `projects` / `contact`）。
  英文 / 繁体显示靠 `src\app.js` 里的 `translations` 词典（键 = 简体原文，值 = `[繁体, English]`），新增或改动句子时记得同步补词条，否则该句在英文 / 繁体模式下会保持简体。
- **参考图 / 缩略图**：参考图在 `素材\参考图\`；「实践与荣誉」缩略图的 4 个线性图标在 `src\app.js` 的 `THUMB_ICONS`，配色在 `src\app.css` 的 `.v0 i`–`.v3 i`。

## 发布

```powershell
git add -A
git commit -m "说明这次改了什么"
git push
```

推送后 GitHub Actions（`.github\workflows\deploy.yml`）自动 `npm ci` → `npm run build` → 部署 `dist` 到 GitHub Pages，约 1 分钟生效。
仓库是 public，`素材\张凤仪-简历.pdf`、`素材\_废料\`、`_tools\` 不会上传（见 `.gitignore`）。
