
const RESUME = window.RESUME;

/* data.js 没加载出来时给个提示，而不是白屏 */
if (!RESUME) {
  document.body.innerHTML =
    '<div style="min-height:100vh;padding:60px;background:#050505;color:#ddd;font:14px/2 system-ui">' +
    '<h2 style="font-weight:400">没有读到 data.js</h2>' +
    '<p style="color:#999">请确认 素材/文案/data.js 存在（与 index.html 在同一项目内），然后刷新页面。</p></div>';
  throw new Error("data.js not loaded");
}

/* =========================================================
   图标
   ========================================================= */
const ICONS = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 4.5-1.4 4.5-4.8 0-1-.3-1.9-.9-2.6.1-.3.4-1.3-.1-2.6 0 0-1.1-.3-3.5 1.3a8.6 8.6 0 0 0-4.5 0C7.6 4.2 6.5 4.5 6.5 4.5c-.5 1.3-.2 2.3-.1 2.6-.6.7-.9 1.6-.9 2.6 0 3.4 1.7 4.5 4.5 4.8-.5.6-.5 1.2-.5 2V21"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  arrow: '<svg class="arw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 17 17 7M9 7h8v8"/></svg>'
};
const MARKS = {
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.5v19M2.5 12h19M5.2 5.2l13.6 13.6M18.8 5.2 5.2 18.8"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><circle cx="17" cy="17" r="3.5"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="M12 3 21 8l-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M4 20l3.5-.9L19 7.6a1.8 1.8 0 0 0 0-2.6l-.6-.6a1.8 1.8 0 0 0-2.6 0L4.9 16.5 4 20Z"/></svg>',
  code: '<svg viewBox="0 0 24 24"><path d="m9 8-4 4 4 4M15 8l4 4-4 4"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.6"/><path d="M12 2.5v3.4M12 18.1v3.4M2.5 12h3.4M18.1 12h3.4"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 5.5h16v10.5H9.5L4 20V5.5Z"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.2"/></svg>',
  wave: '<svg viewBox="0 0 24 24"><path d="M2.5 14c2.4-6 4.8 6 7.2 0s4.8 6 7.2 0 3.4 1.4 4.6 0"/></svg>'
};

/* =========================================================
   主题
   ========================================================= */

const translations={
 "陈亦安": [
  "陳亦安",
  "Yi-An Chen"
 ],
 "产品 · 视觉设计师": [
  "產品 · 視覺設計師",
  "Product & Visual Designer"
 ],
 "台北，台湾": [
  "臺北，臺灣",
  "Taipei, Taiwan"
 ],
 "产品设计 · 品牌视觉 · 前端实现": [
  "產品設計 · 品牌視覺 · 前端實現",
  "Product design · Visual identity · Front-end"
 ],
 "开放合作": [
  "開放合作",
  "Available"
 ],
 "把复杂的需求，翻译成清楚、好看的界面与秩序。": [
  "把複雜的需求，翻譯成清楚、好看的介面與秩序。",
  "I turn complex requirements into clear, approachable interfaces."
 ],
 "发邮件": [
  "發郵件",
  "Email me"
 ],
 "下载 PDF": [
  "下載 PDF",
  "PDF résumé"
 ],
 "关于我": [
  "關於我",
  "About"
 ],
 "经历": [
  "經歷",
  "Experience"
 ],
 "技能": [
  "技能",
  "Skills"
 ],
 "精选项目": [
  "精選專案",
  "Projects"
 ],
 "联系": [
  "聯絡",
  "Contact"
 ],
 "你好，我是<strong>陈亦安</strong>。过去五年，我在品牌工作室与产品团队之间来回切换：做品牌时，我在意一枚标志放大到海报、缩小到浏览器图标都成立；做产品时，我在意一个按钮在第一次使用的人手里，会不会让人犹豫。": [
  "你好，我是<strong>陳亦安</strong>。過去五年，我在品牌工作室與產品團隊之間來回切換：做品牌時，我在意一枚標誌放大到海報、縮小到瀏覽器圖示都成立；做產品時，我在意一個按鈕在第一次使用的人手裡，會不會讓人猶豫。",
  "Hi, I’m <strong>Yi-An Chen</strong>. Over the past five years I’ve worked in brand studios and product teams. I want a logo to work just as well on a poster as in a browser tab, and a first-time user to know exactly what a button does."
 ],
 "我习惯先把问题讲清楚，再动手画。设计之外我写 HTML 与 CSS，能把稿件推进到可点击的原型，也习惯用访谈与数据校准判断。现在做设计与前端交叉的工作，寻找能把细节做到底的团队。": [
  "我習慣先把問題講清楚，再動手畫。設計之外我寫 HTML 與 CSS，能把稿件推進到可點選的原型，也習慣用訪談與資料校準判斷。現在做設計與前端交叉的工作，尋找能把細節做到底的團隊。",
  "I define the problem before I sketch. I also use HTML and CSS to build interactive prototypes, then test ideas through interviews and data. I’m looking for a team that cares about the details where design meets front-end development."
 ],
 "好的设计不是被看见，<br>而是让事情变得顺手。": [
  "好的設計不是被看見，<br>而是讓事情變得順手。",
  "Good design lets you focus<br>on what you came to do."
 ],
 "年": [
  "年",
  "yrs"
 ],
 "设计与产品经验": [
  "設計與產品經驗",
  "In design & product"
 ],
 "完成项目": [
  "完成專案",
  "Projects completed"
 ],
 "品牌": [
  "品牌",
  "Brand"
 ],
 "& 产品": [
  "& 產品",
  "& UI"
 ],
 "核心方向": [
  "核心方向",
  "Focus"
 ],
 "中": [
  "中",
  "ZH"
 ],
 "· 英": [
  "· 英",
  "· EN"
 ],
 "工作语言": [
  "工作語言",
  "Working languages"
 ],
 "2024 — 至今": [
  "2024 — 至今",
  "2024 — Present"
 ],
 "资深产品设计师": [
  "資深產品設計師",
  "Senior Product Designer"
 ],
 "映山设计 Mountain Studio · 台北": [
  "映山設計 Mountain Studio · 臺北",
  "Mountain Studio · Taipei"
 ],
 "主导 12 个界面改版与 3 套品牌识别落地；把设计系统从 6 个组件扩到 48 个，跨团队交付周期缩短约 30%。": [
  "主導 12 個介面改版與 3 套品牌識別落地；把設計系統從 6 個元件擴到 48 個，跨團隊交付週期縮短約 30%。",
  "Led 12 interface redesigns and three brand launches. Grew our design system from 6 to 48 components and cut cross-team delivery time by about 30%."
 ],
 "产品设计师": [
  "產品設計師",
  "Product Designer"
 ],
 "屿见科技 Isle Tech · 台北": [
  "嶼見科技 Isle Tech · 臺北",
  "Isle Tech · Taipei"
 ],
 "负责会员与内容两条业务线的体验设计，主导新手引导改版，注册完成率从 61% 提升到 78%。": [
  "負責會員與內容兩條業務線的體驗設計，主導新手引導改版，註冊完成率從 61% 提升到 78%。",
  "Designed membership and content experiences. Led an onboarding redesign that increased sign-up completion from 61% to 78%."
 ],
 "教育背景": [
  "教育背景",
  "Education"
 ],
 "实践大学 · 媒体传达设计系": [
  "實踐大學 · 媒體傳達設計系",
  "Shih Chien University · Communications Design"
 ],
 "视觉传达 / 互动设计 · 学士": [
  "視覺傳達 / 互動設計 · 學士",
  "Bachelor’s · Visual Communication & Interaction Design"
 ],
 "主修字体排印、信息设计与互动媒体；毕业制作获 2021 松山文创园区新锐奖，并参与两个校外品牌委托。": [
  "主修字型排印、資訊設計與互動媒體；畢業製作獲 2021 松山文創園區新銳獎，並參與兩個校外品牌委託。",
  "Studied typography, information design and interactive media. Won a 2021 Songshan Creative Award for my graduation project and worked on two external brand commissions."
 ],
 "品牌识别系统": [
  "品牌識別系統",
  "Brand identity"
 ],
 "标志、辅助图形、识别规范与延伸应用的一套完整交付。": [
  "標誌、輔助圖形、識別規範與延伸應用的一套完整交付。",
  "Logos, supporting graphics, brand guidelines and applications."
 ],
 "界面与交互设计": [
  "介面與互動設計",
  "UI & interaction"
 ],
 "信息架构、流程梳理、原型与可用性测试。": [
  "資訊架構、流程梳理、原型與可用性測試。",
  "Information architecture, user flows, prototypes and usability testing."
 ],
 "视觉与版式": [
  "視覺與版式",
  "Visual design & layout"
 ],
 "中英混排、网格系统、海报与画册编排。": [
  "中英混排、網格系統、海報與畫冊編排。",
  "Bilingual typography, grids, posters and editorial design."
 ],
 "设计系统、组件库与多人协作流程。": [
  "設計系統、元件庫與多人協作流程。",
  "Design systems, component libraries and shared workflows."
 ],
 "手写响应式页面，能把稿件推进到上线。": [
  "手寫響應式頁面，能把稿件推進到上線。",
  "I build responsive pages from design to production."
 ],
 "动效原型与品牌动态短片。": [
  "動效原型與品牌動態短片。",
  "Motion prototypes and short brand films."
 ],
 "跨团队沟通": [
  "跨團隊溝通",
  "Team communication"
 ],
 "在工程、运营与客户之间把话说清楚，把分歧收敛成方案。": [
  "在工程、運營與客戶之間把話說清楚，把分歧收斂成方案。",
  "I help engineering, operations and clients resolve differences and agree on a plan."
 ],
 "拆解与验证": [
  "拆解與驗證",
  "Problem solving"
 ],
 "先假设、再验证，用访谈与数据校准判断。": [
  "先假設、再驗證，用訪談與資料校準判斷。",
  "I test assumptions through interviews and data."
 ],
 "持续学习": [
  "持續學習",
  "Continuous learning"
 ],
 "每季度输出一份自我复盘与一个独立小项目。": [
  "每季度輸出一份自我覆盤與一個獨立小專案。",
  "Each quarter I review my work and build a small independent project."
 ],
 "映山设计 品牌重塑": [
  "映山設計 品牌重塑",
  "Mountain Studio rebrand"
 ],
 "从标志到识别手册的一次完整重塑，涵盖三条业务线的视觉语言。": [
  "從標誌到識別手冊的一次完整重塑，涵蓋三條業務線的視覺語言。",
  "A new identity across three business lines, from logo to brand manual."
 ],
 "品牌识别": [
  "品牌識別",
  "Identity"
 ],
 "视觉系统": [
  "視覺系統",
  "Visual system"
 ],
 "编排": [
  "編排",
  "Layout"
 ],
 "旧品牌在 6 年里长出四套并行的视觉语言，对外报价单、提案与官网像四个不同公司。项目以「山的等高线」为核心意象重建识别，并把品牌资产拆成可被非设计师复用的规则。": [
  "舊品牌在 6 年裡長出四套並行的視覺語言，對外報價單、提案與官網像四個不同公司。專案以「山的等高線」為核心意象重建識別，並把品牌資產拆成可被非設計師複用的規則。",
  "Six years of separate design decisions had left the studio with four visual styles. I used mountain contours to unify them and made the guidelines usable by non-designers."
 ],
 "重绘标志与辅助图形，建立 3 档尺寸的使用规范": [
  "重繪標誌與輔助圖形，建立 3 檔尺寸的使用規範",
  "Redrew the logo and supporting graphics for three size ranges."
 ],
 "输出 68 页识别手册 + Figma 组件库": [
  "輸出 68 頁識別手冊 + Figma 元件庫",
  "Delivered a 68-page manual and a Figma library."
 ],
 "云端与纸质物料的落地覆盖 12 个触点": [
  "雲端與紙質物料的落地覆蓋 12 個觸點",
  "Rolled out the system across 12 print and digital touchpoints."
 ],
 "屿见 App 新手引导改版": [
  "嶼見 App 新手引導改版",
  "Isle app onboarding"
 ],
 "用 6 轮可用性测试，把注册完成率从 61% 拉到 78%。": [
  "用 6 輪可用性測試，把註冊完成率從 61% 拉到 78%。",
  "Six rounds of usability tests helped raise sign-up completion from 61% to 78%."
 ],
 "产品设计": [
  "產品設計",
  "Product design"
 ],
 "体验优化": [
  "體驗最佳化",
  "UX improvement"
 ],
 "研究": [
  "研究",
  "Research"
 ],
 "原流程要求用户在注册前填写 9 个字段，其中 5 个在后续使用中并不必要。我们把「先体验、后补全」作为新原则，把注册拆成三步并前置内容预览。": [
  "原流程要求使用者在註冊前填寫 9 個欄位，其中 5 個在後續使用中並不必要。我們把「先體驗、後補全」作為新原則，把註冊拆成三步並前置內容預覽。",
  "Five of the nine required fields could wait. We introduced a content preview and split registration into three steps."
 ],
 "把 9 个字段压缩到 4 个，其余延后收集": [
  "把 9 個欄位壓縮到 4 個，其餘延後收集",
  "Reduced the initial form from nine fields to four."
 ],
 "主导 6 轮共 24 人的可用性测试": [
  "主導 6 輪共 24 人的可用性測試",
  "Led six rounds of usability tests with 24 participants."
 ],
 "上线 8 周后注册完成率 61% → 78%": [
  "上線 8 周後註冊完成率 61% → 78%",
  "After eight weeks, completion rose from 61% to 78%."
 ],
 "永续报告书 版式系统": [
  "永續報告書 版式系統",
  "Sustainability report"
 ],
 "把 120 页的年度报告，收进一套可复用的版式规则。": [
  "把 120 頁的年度報告，收進一套可複用的版式規則。",
  "A reusable layout system for a 120-page annual report."
 ],
 "编排设计": [
  "編排設計",
  "Editorial design"
 ],
 "信息图表": [
  "資訊圖表",
  "Infographics"
 ],
 "客户每年重做一次报告书，每页都像独立设计。项目改为建立网格、字号阶梯与图表模板，让内容团队自己就能延展。": [
  "客戶每年重做一次報告書，每頁都像獨立設計。專案改為建立網格、字號階梯與圖表模板，讓內容團隊自己就能延展。",
  "The client redesigned every page each year. A shared grid, type scale and chart templates helped the content team produce future editions."
 ],
 "建立 12 栏网格与 6 级字号阶梯": [
  "建立 12 欄網格與 6 級字號階梯",
  "Defined a 12-column grid and six type levels."
 ],
 "设计 14 种图表模板与图例规范": [
  "設計 14 種圖表模板與圖例規範",
  "Created 14 chart templates with consistent legends."
 ],
 "次年由客户团队独立完成 96 页编排": [
  "次年由客戶團隊獨立完成 96 頁編排",
  "The client laid out 96 pages independently the following year."
 ],
 "拾光 摄影展 视觉": [
  "拾光 攝影展 視覺",
  "Light Studies exhibition"
 ],
 "为一场 21 天的摄影展设计主视觉、导视与周边。": [
  "為一場 21 天的攝影展設計主視覺、導視與周邊。",
  "Identity, signage and merchandise for a 21-day photography show."
 ],
 "展览视觉": [
  "展覽視覺",
  "Exhibition design"
 ],
 "空间导视": [
  "空間導視",
  "Wayfinding"
 ],
 "印刷": [
  "印刷",
  "Print"
 ],
 "展览主题关于城市里被忽略的光。主视觉用长时间曝光的轨迹线，延展成导视箭头与门票编号系统，让空间与平面共用同一套线。": [
  "展覽主題關於城市裡被忽略的光。主視覺用長時間曝光的軌跡線，延展成導視箭頭與門票編號系統，讓空間與平面共用同一套線。",
  "The show explored overlooked light in the city. Long-exposure trails became arrows for wayfinding and numbers on tickets."
 ],
 "主视觉 + 12 件展签与导视落地": [
  "主視覺 + 12 件展籤與導視落地",
  "Designed the key visual, 12 labels and signage."
 ],
 "周边 5 件（门票、帆布袋、明信片等）": [
  "周邊 5 件（門票、帆布袋、明信片等）",
  "Created five items including tickets, tote bags and postcards."
 ],
 "展期 21 天，入场 4,200 人次": [
  "展期 21 天，入場 4,200 人次",
  "The show attracted 4,200 visitors in 21 days."
 ],
 "期待合作": [
  "期待合作",
  "Let’s work "
 ],
 "台北，台湾 · 可远程": [
  "臺北，臺灣 · 可遠端",
  "Taipei, Taiwan · Remote"
 ],
 "开放全职与长期合作": [
  "開放全職與長期合作",
  "Open to full-time roles and ongoing collaborations"
 ],
 "通常 1–2 天内回信": [
  "通常 1–2 天內回信",
  "I usually reply within 1–2 days."
 ],
 "确定识别特征": [
  "確定識別特徵",
  "Define the signature"
 ],
 "从品牌关键词中选出一个能被记住的形状，先用黑白稿检验轮廓。": [
  "從品牌關鍵詞中選出一個能被記住的形狀，先用黑白稿檢驗輪廓。",
  "Choose a recognizable shape from the brand keywords and test its silhouette in black and white."
 ],
 "制定使用规范": [
  "制定使用規範",
  "Set usage rules"
 ],
 "按尺寸准备完整标志和简化图标，标明留白、最小尺寸与反白用法。": [
  "按尺寸準備完整標誌和簡化圖示，標明留白、最小尺寸與反白用法。",
  "Prepare a full mark and a compact icon. Specify clear space, minimum size and reversed use."
 ],
 "把同一枚标志放到浏览器标签、网站页头和海报上，检查缩小后哪些细节需要舍弃。": [
  "把同一枚標誌放到瀏覽器標籤、網站頁頭和海報上，檢查縮小後哪些細節需要捨棄。",
  "Compare the logo in a browser tab, a site header and a poster. What details disappear at small sizes?"
 ],
 "梳理用户路径": [
  "梳理使用者路徑",
  "Map the user journey"
 ],
 "从用户想完成的任务出发，标出每一步需要的信息和可能中断的位置。": [
  "從使用者想完成的任務出發，標出每一步需要的資訊和可能中斷的位置。",
  "Start with the user’s goal. Identify what each step requires and where people might stop."
 ],
 "补齐交互状态": [
  "補齊互動狀態",
  "Design every state"
 ],
 "为加载、空内容、错误和成功分别设计反馈，再用可点击原型验证流程。": [
  "為載入、空內容、錯誤和成功分別設計反饋，再用可點選原型驗證流程。",
  "Plan loading, empty, error and success states, then test the flow with a clickable prototype."
 ],
 "注册表单只收集必要字段。提交失败时保留已填内容，并将焦点移到第一个错误字段。": [
  "登錄檔單隻收集必要欄位。提交失敗時保留已填內容，並將焦點移到第一個錯誤欄位。",
  "Ask only for essential sign-up data. Keep entries after an error and focus the first invalid field."
 ],
 "建立阅读顺序": [
  "建立閱讀順序",
  "Set a reading order"
 ],
 "用字号、行距和留白区分标题、摘要、正文与注释。": [
  "用字號、行距和留白區分標題、摘要、正文與註釋。",
  "Use type size, leading and spacing to distinguish headings, summaries, body text and notes."
 ],
 "适配不同版面": [
  "適配不同版面",
  "Adapt the layout"
 ],
 "先对齐网格，再根据中英文长度调整列宽与断行。": [
  "先對齊網格，再根據中英文長度調整列寬與斷行。",
  "Align the grid first, then adjust line breaks and column widths for Chinese and English."
 ],
 "把三列项目画册改成手机单列时，将项目名和简介紧跟在各自的封面下方。": [
  "把三列專案畫冊改成手機單列時，將專案名和簡介緊跟在各自的封面下方。",
  "When a three-column gallery becomes a mobile list, keep each title and description with its image."
 ],
 "整理样式与组件": [
  "整理樣式與元件",
  "Organize styles and components"
 ],
 "把颜色、字号、间距整理成共享样式，提取反复出现的按钮与卡片。": [
  "把顏色、字號、間距整理成共享樣式，提取反覆出現的按鈕與卡片。",
  "Share colors, type and spacing. Turn common buttons and cards into components."
 ],
 "设计组件变体": [
  "設計元件變體",
  "Design variants"
 ],
 "定义不同尺寸和交互状态，为开发标注布局约束与可变内容。": [
  "定義不同尺寸和互動狀態，為開發標註佈局約束與可變內容。",
  "Define sizes and interaction states. Document constraints and variable content for developers."
 ],
 "用同一张技能卡测试中英文长标题、两行说明和窄屏布局，确保文字不会挤压图标。": [
  "用同一張技能卡測試中英文長標題、兩行說明和窄屏佈局，確保文字不會擠壓圖示。",
  "Check a skill card with long bilingual titles and two lines of copy on narrow screens."
 ],
 "搭建响应式界面": [
  "搭建響應式介面",
  "Build responsive layouts"
 ],
 "用语义化链接组织导航，用 CSS Grid 让卡片随可用宽度切换列数。": [
  "用語義化連結組織導航，用 CSS Grid 讓卡片隨可用寬度切換列數。",
  "Use semantic navigation links and CSS Grid to adapt the column count to available space."
 ],
 "管理交互状态": [
  "管理互動狀態",
  "Manage interaction state"
 ],
 "根据网址选择当前详情，处理浏览器后退和键盘焦点，保留列表筛选。": [
  "根據網址選擇當前詳情，處理瀏覽器後退和鍵盤焦點，保留列表篩選。",
  "Route by URL, handle browser history and keyboard focus, and retain the selected filter."
 ],
 "当前技能页就是实例。选择 tools，打开任意卡片后返回，列表仍会保留 tools 分类。": [
  "當前技能頁就是例項。選擇 tools，開啟任意卡片後返回，列表仍會保留 tools 分類。",
  "Select Tools on the skills page. Open a card and return to see the same filtered list."
 ],
 "设计动作节奏": [
  "設計動作節奏",
  "Time the motion"
 ],
 "先定关键帧的起点和终点，再调整速度曲线，让主要动作先被看到。": [
  "先定關鍵幀的起點和終點，再調整速度曲線，讓主要動作先被看到。",
  "Set the first and last frames, then shape the easing curve to emphasize the main action."
 ],
 "准备动效交付": [
  "準備動效交付",
  "Prepare for handoff"
 ],
 "记录时长、延迟和缓动参数，并准备减少动态效果时的静态版本。": [
  "記錄時長、延遲和緩動引數，並準備減少動態效果時的靜態版本。",
  "Document duration, delay and easing. Provide a static option for reduced motion."
 ],
 "设计卡片展开动画时，先让卡片就位，再淡入正文，避免阅读时文字仍在移动。": [
  "設計卡片展開動畫時，先讓卡片就位，再淡入正文，避免閱讀時文字仍在移動。",
  "When expanding a card, let it settle before fading in the text so readers can keep their place."
 ],
 "明确各方需求": [
  "明確各方需求",
  "Align requirements"
 ],
 "把产品目标、技术限制和运营需求写成可讨论的具体场景。": [
  "把產品目標、技術限制和運營需求寫成可討論的具體場景。",
  "Turn product goals, technical constraints and operational needs into scenarios the team can discuss."
 ],
 "对齐验收条件": [
  "對齊驗收條件",
  "Agree on acceptance criteria"
 ],
 "将分歧变成备选方案，明确负责人、取舍依据和验证方式。": [
  "將分歧變成備選方案，明確負責人、取捨依據和驗證方式。",
  "Compare alternatives, assign owners and agree on how to test the outcome."
 ],
 "当设计希望自动轮播、开发担心性能时，可以先测试手动切换和按需加载的原型。": [
  "當設計希望自動輪播、開發擔心效能時，可以先測試手動切換和按需載入的原型。",
  "If autoplay raises performance concerns, prototype manual navigation and lazy loading first."
 ],
 "提出可检验的假设": [
  "提出可檢驗的假設",
  "Form a testable hypothesis"
 ],
 "把模糊问题拆成可观察的行为，确定要比较的指标。": [
  "把模糊問題拆成可觀察的行為，確定要比較的指標。",
  "Define an observable behavior and decide which metrics to compare."
 ],
 "验证并复盘": [
  "驗證並覆盤",
  "Test and review"
 ],
 "用访谈定位原因，挑选一个变量做对照，记录结果与限制。": [
  "用訪談定位原因，挑選一個變數做對照，記錄結果與限制。",
  "Interview users, change one variable at a time and record both findings and limitations."
 ],
 "如果访客很少打开项目详情，可以对比有无入口箭头时的首次点击位置。": [
  "如果訪客很少開啟專案詳情，可以對比有無入口箭頭時的首次點選位置。",
  "If visitors rarely open projects, compare first clicks with and without an arrow on each card."
 ],
 "设定学习目标": [
  "設定學習目標",
  "Choose a learning goal"
 ],
 "每次只选择一个技术问题，用小项目验证理解。": [
  "每次只選擇一個技術問題，用小專案驗證理解。",
  "Pick one technical question and build a small project to explore it."
 ],
 "沉淀可复用经验": [
  "沉澱可複用經驗",
  "Document reusable lessons"
 ],
 "记录踩坑过程、实现取舍和边界情况，整理成可复用示例。": [
  "記錄踩坑過程、實現取捨和邊界情況，整理成可複用示例。",
  "Write down trade-offs, edge cases and fixes, then create a reusable example."
 ],
 "以拖拽组件为练习，先实现鼠标操作，再补触屏、键盘和取消拖动时的处理。": [
  "以拖拽元件為練習，先實現滑鼠操作，再補觸屏、鍵盤和取消拖動時的處理。",
  "Start a drag component with mouse input, then cover touch, keyboard and canceled drags."
 ],
 "嘘，我刚刚又长高了一个像素。": [
  "噓，我剛剛又長高了一個畫素。",
  "Psst! I grew one pixel taller."
 ],
 "借你一片小叶子，挡挡坏心情。": [
  "借你一片小葉子，擋擋壞心情。",
  "Borrow a leaf to shelter from the blues."
 ],
 "今天的阳光，我替你存了一点。": [
  "今天的陽光，我替你存了一點。",
  "I saved some sunshine for you."
 ],
 "再摸摸头，我就要开花啦！": [
  "再摸摸頭，我就要開花啦！",
  "One more pat and I might bloom!"
 ],
 "你负责发光，我负责鼓掌！": [
  "你負責發光，我負責鼓掌！",
  "You shine. I’ll cheer!"
 ],
 "偷偷告诉你，我会数到 1024。": [
  "偷偷告訴你，我會數到 1024。",
  "My secret? I can count to 1,024."
 ],
 "歇一小会儿，灵感在穿鞋呢。": [
  "歇一小會兒，靈感在穿鞋呢。",
  "Take a break. Inspiration is tying its shoes."
 ],
 "叮！掉落一颗好运糖。": [
  "叮！掉落一顆好運糖。",
  "Ding! A lucky candy just dropped."
 ],
 "别挠啦，叶子都笑歪了！": [
  "別撓啦，葉子都笑歪了！",
  "That tickles! My leaves went crooked!"
 ],
 "你来啦！我给你留了个小座位。": [
  "你來啦！我給你留了個小座位。",
  "You’re here! I saved you a seat."
 ],
 "封面": [
  "封面",
  "Cover"
 ],
 "切换主题": [
  "切換主題",
  "Switch theme"
 ],
 "点击进入": [
  "點選進入",
  "Enter"
 ],
 "个人信息": [
  "個人資訊",
  "Profile"
 ],
 "章节导航": [
  "章節導航",
  "Navigation"
 ],
 "轻点空白，看涟漪 · 按 T 换主题": [
  "輕點空白，看漣漪 · 按 T 換主題",
  "Tap for ripples · T for theme"
 ],
 "页面切换": [
  "頁面切換",
  "Page navigation"
 ],
 "回到顶部": [
  "回到頂部",
  "Back to top"
 ],
 "关闭": [
  "關閉",
  "Close"
 ],
 "已复制": [
  "已複製",
  "Copied"
 ],
 "经历与成长": [
  "經歷與成長",
  "Experience"
 ],
 "选择留下来的地方，都因为那里的人愿意把细节做到底。": [
  "選擇留下來的地方，都因為那裡的人願意把細節做到底。",
  "I stay with teams that care about the details."
 ],
 "专业技能": [
  "專業技能",
  "Skills"
 ],
 "选择分类，点击卡片查看具体方法与应用示例。": [
  "選擇分類，點選卡片檢視具體方法與應用示例。",
  "Filter by category and open a card to explore methods and examples."
 ],
 "技能分类": [
  "技能分類",
  "Skill categories"
 ],
 "四件作品，覆盖品牌、产品、编排与空间。": [
  "四件作品，覆蓋品牌、產品、編排與空間。",
  "Four projects across branding, product design, editorial and exhibitions."
 ],
 "复制": [
  "複製",
  "Copy"
 ],
 "返回封面 ↺": [
  "返回封面 ↺",
  "Back to cover ↺"
 ],
 "返回封面": [
  "返回封面",
  "Back to cover"
 ],
 "和小芽打招呼": [
  "和小芽打招呼",
  "Say hi to Sprout"
 ],
 "← 返回技能列表": [
  "← 返回技能列表",
  "← Back to skills"
 ],
 "应用示例": [
  "應用示例",
  "Example"
 ],
 "技能列表": [
  "技能列表",
  "All skills"
 ],
 "来看看我的作品吧！": [
  "來看看我的作品吧！",
  "Come see my work!"
 ],
 "点开卡片，看看细节！": [
  "點開卡片，看看細節！",
  "Open a card to explore!"
 ],
 "你好，我是小芽！": [
  "你好，我是小芽！",
  "Hi, I’m Sprout!"
 ],
 "一起看看这段旅程吧！": [
  "一起看看這段旅程吧！",
  "Let’s explore my journey!"
 ],
 "嗨，期待你的来信！": [
  "嗨，期待你的來信！",
  "I’d love to hear from you!"
 ],
 "你好呀！": [
  "你好呀！",
  "Hi there!"
 ],
 "你好，我是": [
  "你好，我是",
  "Hi, I’m"
 ],
 "。": [
  "。",
  "."
 ],
 "陈亦安 · 产品与视觉设计师": [
  "陳亦安 · 產品與視覺設計師",
  "Yi-An Chen · Product & Visual Designer"
 ],
 "音效 BIU": [
  "音效 BIU",
  "SFX BIU"
 ],
 "音效 DUANG": [
  "音效 DUANG",
  "SFX DUANG"
 ],
 "音效 POP": [
  "音效 POP",
  "SFX POP"
 ],
 "音效 DING": [
  "音效 DING",
  "SFX DING"
 ],
 "音效 CHIRP": [
  "音效 CHIRP",
  "SFX CHIRP"
 ],
 "音效 WHOOSH": [
  "音效 WHOOSH",
  "SFX WHOOSH"
 ],
 "音效 TOK": [
  "音效 TOK",
  "SFX TOK"
 ],
 "音效 OFF": [
  "音效 OFF",
  "SFX OFF"
 ],
 "点击音效": [
  "點擊音效",
  "Click sound"
 ],
 "张凤仪 · 销售 / 客服": [
  "張鳳儀 · 銷售 / 客服",
  "Fengyi Zhang · Sales / Customer Service"
 ],
 "张凤仪的个人简历：销售 / 客服 · 门店零售 · 客户沟通。": [
  "張鳳儀的個人簡歷：銷售 / 客服 · 門店零售 · 客戶溝通。",
  "Fengyi Zhang's resume: sales, customer service and retail."
 ],
 "两段销售与门店服务经历，把沟通、推介与细节执行练成了习惯。": [
  "兩段銷售與門店服務經歷，把溝通、推介與細節執行練成了習慣。",
  "Two frontline sales and retail roles taught me communication, product presentation and attention to detail."
 ],
 "按类别查看专业技能，点击卡片了解具体方法与证书。": [
  "按類別查看專業技能，點擊卡片了解具體方法與證書。",
  "Browse skills by category; tap a card to learn more."
 ],
 "实践与荣誉": [
  "實踐與榮譽",
  "Experience & Honors"
 ],
 "两段工作、一段社团与一份证书清单，记录我一步步积累的能力。": [
  "兩段工作、一段社團與一份證書清單，記錄我一步步積累的能力。",
  "Two jobs, one campus club and a list of certificates — what I have built so far."
 ],
 "张凤仪": [
  "張鳳儀",
  "Fengyi Zhang"
 ],
 "销售 · 客服": [
  "銷售 · 客服",
  "Sales · Customer Service"
 ],
 "福建漳州": [
  "福建漳州",
  "Zhangzhou, Fujian"
 ],
 "销售 · 客服 · 门店零售": [
  "銷售 · 客服 · 門店零售",
  "Sales · Customer Service · Retail"
 ],
 "求职中": [
  "求職中",
  "Open to work"
 ],
 "待人热情、做事细心，扛得住压力，也接得住沟通。": [
  "待人熱情、做事細心，扛得住壓力，也接得住溝通。",
  "Warm and careful, calm under pressure — I listen first and communicate clearly."
 ],
 "我是<strong>张凤仪</strong>，福建漳州人，就读于厦门安防科技职业学院室内艺术设计专业（2022 年 9 月—2027 年 7 月）。在校主修室内设计相关课程，熟练使用 WPS、Word、Excel、PPT，以及 3DMax、Photoshop、SketchUp、Lumion 等软件。": [
  "我是<strong>張鳳儀</strong>，福建漳州人，就讀於廈門安防科技職業學院室內藝術設計專業（2022 年 9 月—2027 年 7 月）。在校主修室內設計相關課程，熟練使用 WPS、Word、Excel、PPT，以及 3DMax、Photoshop、SketchUp、Lumion 等軟體。",
  "I'm <strong>Fengyi Zhang</strong>, from Zhangzhou, Fujian, studying Interior Art Design at Xiamen Anfang Vocational College of Science and Technology (Sep 2022 – Jul 2027). I'm proficient in WPS, Word, Excel, PPT, as well as 3DMax, Photoshop, SketchUp and Lumion."
 ],
 "我做过两段工作：在茗圣天下担任茶叶电话销售客服，负责客户电话回访、产品讲解与需求挖掘；在桃李春风山外山店担任收银兼理货，负责收银结算、商品上架补货与库存盘点。这些经历让我积累了电话沟通、产品推介与客户服务经验。求职意向：销售 / 客服。": [
  "我做過兩段工作：在茗聖天下擔任茶葉電話銷售客服，負責客戶電話回訪、產品講解與需求挖掘；在桃李春風山外山店擔任收銀兼理貨，負責收銀結算、商品上架補貨與庫存檔點。這些經歷讓我積累了電話溝通、產品推介與客戶服務經驗。求職意向：銷售 / 客服。",
  "I've had two jobs: as a tea telemarketing customer service agent at Mingsheng Tianxia (customer call-backs, product explanations, needs discovery), and as a cashier and stock clerk at Taoli Chunfeng Shanshanwai Store (checkout, restocking, inventory counts). These roles gave me hands-on experience in phone communication, product presentation and customer service. Target role: Sales / Customer Service."
 ],
 "本人性格开朗，待人热情，正直细心，<br>责任心强，能吃苦耐劳。": [
  "本人性格開朗，待人熱情，正直細心，<br>責任心強，能吃苦耐勞。",
  "Outgoing, warm, honest and attentive,<br>responsible and hard-working."
 ],
 "段": [
  "段",
  "roles"
 ],
 "销售与门店服务经历": [
  "銷售與門店服務經歷",
  "Sales & retail service experience"
 ],
 "项": [
  "項",
  "items"
 ],
 "计算机与 CAD 证书": [
  "計算機與 CAD 證書",
  "Computer & CAD certificates"
 ],
 "二甲": [
  "二甲",
  "2A"
 ],
 "普通话水平": [
  "普通話水平",
  "Mandarin proficiency"
 ],
 "届": [
  "屆",
  "Class"
 ],
 "厦门安防科技职业学院": [
  "廈門安防科技職業學院",
  "Xiamen Anfang Vocational College of Science and Technology"
 ],
 "茶叶电话销售客服": [
  "茶葉電話銷售客服",
  "Tea Telemarketing Customer Service"
 ],
 "茗圣天下": [
  "茗聖天下",
  "Mingsheng Tianxia"
 ],
 "负责客户电话回访，熟悉茶叶产品信息并向客户讲解茶叶特点与冲泡方法，挖掘客户需求、推荐合适茶品促成成交；及时登记客户信息，做好客情维护，跟进客户咨询与售后问题。": [
  "負責客戶電話回訪，熟悉茶葉產品資訊並向客戶講解茶葉特點與沖泡方法，挖掘客戶需求、推薦合適茶品促成成交；及時登記客戶資訊，做好客情維護，跟進客戶諮詢與售後問題。",
  "Handled customer call-backs, explained tea features and brewing methods, identified needs and recommended suitable teas to close orders; logged customer details, maintained relationships and followed up on inquiries and after-sales issues."
 ],
 "收银兼理货": [
  "收銀兼理貨",
  "Cashier & Stock Clerk"
 ],
 "桃李春风山外山店": [
  "桃李春風山外山店",
  "Taoli Chunfeng Shanshanwai Store"
 ],
 "负责超市门店日常收银（扫码结算、现金及移动支付、会员登记、退换货处理）与商品上架、补货理货、价签核对、临期整理；参与库存盘点、班次交接与账目核对，维护收银区与前场整洁。": [
  "負責超市門店日常收銀（掃碼結算、現金及移動支付、會員登記、退換貨處理）與商品上架、補貨理貨、價籤核對、臨期整理；參與庫存檔點、班次交接與賬目核對，維護收銀區與前場整潔。",
  "Handled daily checkout (scan-to-pay, cash and mobile payments, member registration, returns and exchanges) and stocking (shelving, restocking, price-tag checks, near-expiry sorting); took part in inventory counts, shift handovers and account checks, and kept the checkout area and front-of-store clean."
 ],
 "筑镜（室内艺术设计）社团 · 社员": [
  "築鏡（室內藝術設計）社團 · 社員",
  "Zhujing Interior Art Design Club · Member"
 ],
 "参与空间美学、软装搭配与创意实践交流，练习设计软件技能、分享审美灵感，把创意落地为实际方案。": [
  "參與空間美學、軟裝搭配與創意實踐交流，練習設計軟體技能、分享審美靈感，把創意落地為實際方案。",
  "Took part in exchanges on spatial aesthetics, soft-furnishing matching and creative practice; practised design software, shared aesthetic ideas and turned concepts into real proposals."
 ],
 "室内艺术设计 · 专科": [
  "室內藝術設計 · 專科",
  "Interior Art Design · Associate Degree"
 ],
 "主修课程：熟练使用 WPS、Word、Excel、PPT，以及 3DMax、Adobe Photoshop、SketchUp、Lumion 等软件。": [
  "主修課程：熟練使用 WPS、Word、Excel、PPT，以及 3DMax、Adobe Photoshop、SketchUp、Lumion 等軟體。",
  "Core courses: proficient in WPS, Word, Excel, PPT, 3DMax, Adobe Photoshop, SketchUp and Lumion."
 ],
 "全部": [
  "全部",
  "All"
 ],
 "销售服务": [
  "銷售服務",
  "Sales & Service"
 ],
 "办公与设计软件": [
  "辦公與設計軟體",
  "Office & Design Software"
 ],
 "综合素养": [
  "綜合素養",
  "Soft Skills"
 ],
 "电话沟通与回访": [
  "電話溝通與回訪",
  "Phone Communication & Call-backs"
 ],
 "负责客户电话回访，讲解产品信息，及时登记客户信息，跟进咨询与售后。": [
  "負責客戶電話回訪，講解產品資訊，及時登記客戶資訊，跟進諮詢與售後。",
  "Handled customer call-backs, explained product information, logged customer details and followed up on inquiries and after-sales."
 ],
 "产品推介与成交": [
  "產品推介與成交",
  "Product Presentation & Closing"
 ],
 "熟悉茶叶特点与冲泡方法，挖掘客户需求并推荐合适茶品，促成订单成交。": [
  "熟悉茶葉特點與沖泡方法，挖掘客戶需求並推薦合適茶品，促成訂單成交。",
  "Familiar with tea features and brewing methods; identified customer needs, recommended suitable teas and closed orders."
 ],
 "门店收银与理货": [
  "門店收銀與理貨",
  "Store Checkout & Stocking"
 ],
 "扫码结算、现金与移动支付、会员登记、退换货；上架补货、价签核对与库存盘点。": [
  "掃碼結算、現金與移動支付、會員登記、退換貨；上架補貨、價籤核對與庫存檔點。",
  "Scan-to-pay, cash and mobile payments, member registration, returns; shelving, restocking, price-tag checks and inventory counts."
 ],
 "办公软件": [
  "辦公軟體",
  "Office Software"
 ],
 "熟练使用 Word、Excel、PPT、WPS，完成文档、表格与演示文稿。": [
  "熟練使用 Word、Excel、PPT、WPS，完成文件、表格與簡報。",
  "Proficient in Word, Excel, PPT and WPS for documents, spreadsheets and presentations."
 ],
 "设计软件": [
  "設計軟體",
  "Design Software"
 ],
 "3DMax、Photoshop、SketchUp、Lumion：建模、效果图与图像处理。": [
  "3DMax、Photoshop、SketchUp、Lumion：建模、效果圖與影象處理。",
  "3DMax, Photoshop, SketchUp, Lumion: modelling, renderings and image editing."
 ],
 "CAD 证书": [
  "CAD 證書",
  "CAD Certificates"
 ],
 "持有初级 CAD、高级 CAD 证书，具备制图软件操作能力。": [
  "持有初級 CAD、高階 CAD 證書，具備製圖軟體操作能力。",
  "Holds Junior and Senior CAD certificates; able to operate drafting software."
 ],
 "普通话二级甲等": [
  "普通話二級甲等",
  "Mandarin Level 2-A"
 ],
 "普通话水平二级甲等，沟通表达清晰流利。": [
  "普通話水平二級甲等，溝通表達清晰流利。",
  "Mandarin Proficiency Test Grade 2-A: clear and fluent communication."
 ],
 "组织与协调": [
  "組織與協調",
  "Organization & Coordination"
 ],
 "具备组织活动的能力，善于沟通表达与团队协作。": [
  "具備組織活動的能力，善於溝通表達與團隊協作。",
  "Able to organize activities; good at communication and teamwork."
 ],
 "文案与数据总结": [
  "文案與資料總結",
  "Copywriting & Data Review"
 ],
 "具备一定的文案撰写能力，能对效果进行数据分析和总结。": [
  "具備一定的文案撰寫能力，能對效果進行資料分析和總結。",
  "Can write copy and analyse and summarise results from data."
 ],
 "茗圣天下 · 电话销售客服": [
  "茗聖天下 · 電話銷售客服",
  "Mingsheng Tianxia · Telemarketing Customer Service"
 ],
 "通过电话回访维护客户，讲解茶叶产品并推荐合适茶品，跟进咨询与售后。": [
  "透過電話回訪維護客戶，講解茶葉產品並推薦合適茶品，跟進諮詢與售後。",
  "Maintained customers through call-backs, explained tea products and recommended suitable teas, and followed up on inquiries and after-sales."
 ],
 "电话销售": [
  "電話銷售",
  "Telemarketing"
 ],
 "客户维护": [
  "客戶維護",
  "Client Relations"
 ],
 "产品推介": [
  "產品推介",
  "Product Presentation"
 ],
 "2026 年 7 月至 10 月在茗圣天下担任茶叶电话销售客服。围绕客户回访、产品讲解、需求挖掘、订单促成与客情维护开展工作，积累了电话沟通与客户服务经验。": [
  "2026 年 7 月至 10 月在茗聖天下擔任茶葉電話銷售客服。圍繞客戶回訪、產品講解、需求挖掘、訂單促成與客情維護開展工作，積累了電話溝通與客戶服務經驗。",
  "Jul–Oct 2026, tea telemarketing customer service at Mingsheng Tianxia. Work covered customer call-backs, product explanations, needs discovery, order closing and relationship maintenance, building experience in phone communication and customer service."
 ],
 "负责客户电话回访，熟悉茶叶产品信息": [
  "負責客戶電話回訪，熟悉茶葉產品資訊",
  "Handled customer call-backs and stayed up to date on tea product information"
 ],
 "向客户讲解茶叶特点与冲泡方法，推荐合适茶品": [
  "向客戶講解茶葉特點與沖泡方法，推薦合適茶品",
  "Explained tea features and brewing methods, and recommended suitable teas"
 ],
 "及时登记客户信息，跟进客户咨询与售后问题": [
  "及時登記客戶資訊，跟進客戶諮詢與售後問題",
  "Logged customer details promptly and followed up on inquiries and after-sales issues"
 ],
 "桃李春风山外山店 · 收银兼理货": [
  "桃李春風山外山店 · 收銀兼理貨",
  "Taoli Chunfeng Shanshanwai Store · Cashier & Stock Clerk"
 ],
 "负责超市门店收银结算与商品理货，参与库存盘点与账目核对。": [
  "負責超市門店收銀結算與商品理貨，參與庫存檔點與賬目核對。",
  "Handled store checkout and stocking, and took part in inventory counts and account checks."
 ],
 "收银结算": [
  "收銀結算",
  "Checkout"
 ],
 "商品管理": [
  "商品管理",
  "Merchandising"
 ],
 "门店运营": [
  "門店運營",
  "Store Operations"
 ],
 "2025 年 10 月至 2026 年 1 月在桃李春风山外山店担任收银兼理货，负责门店日常运营与收银、商品上架补货、价签核对、临期商品整理以及库存盘点、班次交接与账目核对。": [
  "2025 年 10 月至 2026 年 1 月在桃李春風山外山店擔任收銀兼理貨，負責門店日常運營與收銀、商品上架補貨、價籤核對、臨期商品整理以及庫存檔點、班次交接與賬目核對。",
  "Oct 2025 – Jan 2026 as cashier and stock clerk at Taoli Chunfeng Shanshanwai Store: daily store operations, checkout, shelving and restocking, price-tag checks, near-expiry sorting, inventory counts, shift handovers and account checks."
 ],
 "熟练完成扫码结算、现金及移动支付、会员登记与退换货": [
  "熟練完成掃碼結算、現金及移動支付、會員登記與退換貨",
  "Skilled in scan-to-pay checkout, cash and mobile payments, member registration, returns and exchanges"
 ],
 "负责商品上架、补货理货、价签核对与临期整理": [
  "負責商品上架、補貨理貨、價籤核對與臨期整理",
  "Handled shelving, restocking, price-tag checks and near-expiry sorting"
 ],
 "参与库存盘点、班次交接与账目核对": [
  "參與庫存檔點、班次交接與賬目核對",
  "Took part in inventory counts, shift handovers and account checks"
 ],
 "筑镜 · 室内艺术设计社团": [
  "築鏡 · 室內藝術設計社團",
  "Zhujing · Interior Art Design Club"
 ],
 "参与空间美学与软装搭配交流，练习软件技能、把创意落地为方案。": [
  "參與空間美學與軟裝搭配交流，練習軟體技能、把創意落地為方案。",
  "Took part in exchanges on spatial aesthetics and soft-furnishing matching, practised software skills and turned ideas into proposals."
 ],
 "校园经历": [
  "校園經歷",
  "Campus Activity"
 ],
 "室内设计": [
  "室內設計",
  "Interior Design"
 ],
 "团队协作": [
  "團隊協作",
  "Teamwork"
 ],
 "2022 年 9 月起加入筑镜（室内艺术设计）社团。社团以空间美学、实用设计、创意实践为核心，聚集热爱室内设计、软装搭配、空间改造的同学，交流设计知识、练习软件技能、分享审美灵感。": [
  "2022 年 9 月起加入築鏡（室內藝術設計）社團。社團以空間美學、實用設計、創意實踐為核心，聚集熱愛室內設計、軟裝搭配、空間改造的同學，交流設計知識、練習軟體技能、分享審美靈感。",
  "Joined the Zhujing (Interior Art Design) Club in Sep 2022. Centred on spatial aesthetics, practical design and creative practice, the club brings together students who love interior design, soft furnishing and space renovation — exchanging design knowledge, practising software skills and sharing aesthetic ideas."
 ],
 "交流室内设计、软装搭配与空间改造知识": [
  "交流室內設計、軟裝搭配與空間改造知識",
  "Shared knowledge of interior design, soft furnishing and space renovation"
 ],
 "练习设计软件技能，分享审美灵感": [
  "練習設計軟體技能，分享審美靈感",
  "Practised design software skills and shared aesthetic ideas"
 ],
 "将创意落地为实际方案，提升空间设计能力与审美素养": [
  "將創意落地為實際方案，提升空間設計能力與審美素養",
  "Turned ideas into practical proposals and improved spatial design and aesthetic skills"
 ],
 "证书": [
  "證書",
  "Certificates"
 ],
 "荣誉奖励 · 计算机与 CAD 证书": [
  "榮譽獎勵 · 計算機與 CAD 證書",
  "Honors · Computer & CAD Certificates"
 ],
 "全国计算机二级、全国一级计算机、初级 CAD、高级 CAD 证书。": [
  "全國計算機二級、全國一級計算機、初級 CAD、高階 CAD 證書。",
  "National Computer Level 2, National Computer Level 1, Junior CAD and Senior CAD certificates."
 ],
 "全国计算机二级": [
  "全國計算機二級",
  "NCRE Level 2"
 ],
 "初级 CAD": [
  "初級 CAD",
  "Junior CAD"
 ],
 "高级 CAD": [
  "高階 CAD",
  "Senior CAD"
 ],
 "在校期间取得全国计算机二级证书、全国一级计算机证书、初级 CAD 证书与高级 CAD 证书；普通话水平二级甲等。": [
  "在校期間取得全國計算機二級證書、全國一級計算機證書、初級 CAD 證書與高階 CAD 證書；普通話水平二級甲等。",
  "Earned the National Computer Level 2 certificate, National Computer Level 1 certificate, Junior CAD certificate and Senior CAD certificate at college; Mandarin Proficiency Grade 2-A."
 ],
 "全国计算机二级证书、全国计算机一级证书": [
  "全國計算機二級證書、全國計算機一級證書",
  "National Computer Level 2 & Level 1 certificates"
 ],
 "初级 CAD 证书、高级 CAD 证书": [
  "初級 CAD 證書、高階 CAD 證書",
  "Junior CAD & Senior CAD certificates"
 ],
 "普通话水平二级甲等": [
  "普通話水平二級甲等",
  "Mandarin Proficiency Grade 2-A"
 ],
 "求职意向": [
  "求職意向",
  "Target Role"
 ],
 "销售 / 客服": [
  "銷售 / 客服",
  "Sales / Customer Service"
 ],
 "欢迎来信沟通，期待与你共事。": [
  "歡迎來信溝通，期待與你共事。",
  "Feel free to get in touch — I'd love to work with you."
 ],
 "快捷指令": [
  "快捷指令",
  "Quick commands"
 ],
 "搜索：跳转章节、切换主题、复制邮箱…": [
  "搜尋：跳轉章節、切換主題、複製郵箱…",
  "Search: jump to a section, switch theme, copy email…"
 ],
 "没有找到匹配的指令": [
  "沒有找到匹配的指令",
  "No matching commands"
 ],
 "跳转": [
  "跳轉",
  "Go to"
 ],
 "主题": [
  "主題",
  "Theme"
 ],
 "操作": [
  "操作",
  "Actions"
 ],
 "回到开场": [
  "回到開場",
  "Back to start"
 ],
 "个人介绍 · 数据卡": [
  "個人介紹 · 資料卡",
  "Profile · key figures"
 ],
 "工作与教育经历": [
  "工作與教育經歷",
  "Work & education"
 ],
 "专业技能卡片": [
  "專業技能卡片",
  "Skill cards"
 ],
 "邮箱 · 所在地 · 状态": [
  "郵箱 · 所在地 · 狀態",
  "Email · location · status"
 ],
 "切换到": [
  "切換到",
  "Switch to"
 ],
 "薄荷绿": [
  "薄荷綠",
  "Mint green"
 ],
 "粉色花瓣": [
  "粉色花瓣",
  "Pink petals"
 ],
 "暖黄云朵": [
  "暖黃雲朵",
  "Warm yellow clouds"
 ],
 "复制邮箱": [
  "複製郵箱",
  "Copy email"
 ],
 "语言": [
  "語言",
  "Language"
 ],
 "切换界面语言": [
  "切換介面語言",
  "Switch interface language"
 ],
 "复制失败，请手动复制": [
  "複製失敗，請手動複製",
  "Copy failed — please copy it manually"
 ],
 "↑↓ 选择": [
  "↑↓ 選擇",
  "↑↓ select"
 ],
 "↵ 执行": [
  "↵ 執行",
  "↵ run"
 ],
 "esc 关闭": [
  "esc 關閉",
  "esc close"
 ],
 "Ctrl / ⌘ + K 打开": [
  "Ctrl / ⌘ + K 開啟",
  "Ctrl / ⌘ + K to open"
 ],
 "全国计算机二级证书、全国一级计算机证书": [
  "全國計算機二級證書、全國一級計算機證書",
  "National Computer Level 2 & Level 1 certificates"
 ]
};
const languages=['zh-CN','zh-TW','en'];
let lang='zh-CN';
try{lang=localStorage.getItem('resume-lang')||lang}catch{}
if(!languages.includes(lang)) lang='zh-CN';
const english=lang==='en';
document.documentElement.lang=lang;
const tr=value=>lang==='zh-CN'?value:(translations[value]?.[english?1:0]??value);
function translateValues(obj){
 for(const key in obj){
   if(typeof obj[key]==='string')obj[key]=tr(obj[key]);
   else if(obj[key]&&typeof obj[key]==='object')translateValues(obj[key]);
 }
}
translateValues(RESUME);
if(english)RESUME.contact.big2='together.';
document.title=tr(document.title);
function localizePage(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode;
  if(n.parentElement.closest('script,style'))continue;
  const t=n.data.trim();
  if(translations[t])n.data=n.data.replace(t,tr(t));
 }
 document.querySelectorAll('[aria-label]').forEach(el=>el.setAttribute('aria-label',tr(el.getAttribute('aria-label'))));
 document.querySelector('.site-foot span').textContent='© 2026 '+RESUME.site.name+' · DESIGNED & CODED BY HAND';
 for(const target of ['coverThemes','panelThemes']){
   const select=document.createElement('select');
   select.className='language';
   select.setAttribute('aria-label',english?'Language':lang==='zh-TW'?'語言':'语言');
   languages.forEach((v,i)=>select.add(new Option(['简体中文','繁體中文','English'][i],v,false,v===lang)));
   select.onchange=()=>{
     try{localStorage.setItem('resume-lang',select.value)}catch{}
     location.reload();
   };
   const themes=document.getElementById(target);
   themes.before(select);
   // 点击音效下拉：放在主题胶囊同一行
   const sound=document.createElement('select');
   sound.className='language sound-select';
   sound.setAttribute('data-sound-select','');
   sound.setAttribute('aria-label',tr('点击音效'));
   sfx.options.forEach(o=>sound.add(new Option(tr(o.label),o.value,false,o.value===sfx.mode)));
   sound.onchange=()=>sfx.setMode(sound.value);
   themes.append(sound);
 }
}

/* =========================================================
   点击音效：用 Web Audio 现场合成，不需要音频文件
   BIU 上扬激光 / DUANG 弹簧 / POP 泡泡啵 / DING 小铃铛 / CHIRP 小鸟啾啾 / WHOOSH 一阵风 / TOK 小木鱼 / OFF 关闭
   在语言下拉旁「音效」下拉里直接选择，换音效时会立刻试听
   ========================================================= */
const sfx = (() => {
  const MODES = ["biu", "duang", "pop", "ding", "chirp", "whoosh", "tok", "off"];
  const LABELS = {
    biu: "音效 BIU", duang: "音效 DUANG", pop: "音效 POP", ding: "音效 DING",
    chirp: "音效 CHIRP", whoosh: "音效 WHOOSH", tok: "音效 TOK", off: "音效 OFF"
  };
  let mode = "biu";
  try {
    const saved = localStorage.getItem("resume-sfx");
    if (saved === "on") mode = "biu";
    else if (MODES.includes(saved)) mode = saved;
  } catch (e) {}
  let ctx = null, master = null, lastPlay = 0;

  // 所有音色都只依赖 (AudioContext, 输出节点, 起始时间, 音高倍率)，也方便用 OfflineAudioContext 测
  const voices = {
    /* “biu”：轻快的上扬激光声，约 0.22s */
    biu(ac, dest, t, pitch = 1) {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600 * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(1900 * pitch, t + 0.055);
      osc.frequency.exponentialRampToValueAtTime(1000 * pitch, t + 0.16);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.26, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(g).connect(dest);
      osc.start(t); osc.stop(t + 0.22);

      const hi = ac.createOscillator(), hg = ac.createGain();
      hi.type = "triangle";
      hi.frequency.setValueAtTime(1200 * pitch, t);
      hi.frequency.exponentialRampToValueAtTime(3800 * pitch, t + 0.055);
      hi.frequency.exponentialRampToValueAtTime(2000 * pitch, t + 0.13);
      hg.gain.setValueAtTime(0.0001, t);
      hg.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
      hg.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      hi.connect(hg).connect(dest);
      hi.start(t); hi.stop(t + 0.17);
    },

    /* “duang”：低频落地 + 带颤音的弹簧中频，约 0.6s */
    duang(ac, dest, t, pitch = 1) {
      const thump = ac.createOscillator(), tg = ac.createGain();
      thump.type = "sine";
      thump.frequency.setValueAtTime(165 * pitch, t);
      thump.frequency.exponentialRampToValueAtTime(52 * pitch, t + 0.16);
      tg.gain.setValueAtTime(0.0001, t);
      tg.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      thump.connect(tg).connect(dest);
      thump.start(t); thump.stop(t + 0.3);

      const car = ac.createOscillator(), cg = ac.createGain(), lp = ac.createBiquadFilter();
      car.type = "sawtooth";
      car.frequency.setValueAtTime(205 * pitch, t);
      car.frequency.exponentialRampToValueAtTime(310 * pitch, t + 0.05);
      car.frequency.exponentialRampToValueAtTime(175 * pitch, t + 0.15);
      car.frequency.exponentialRampToValueAtTime(225 * pitch, t + 0.32);
      lp.type = "lowpass";
      lp.Q.value = 5;
      lp.frequency.setValueAtTime(1500, t);
      lp.frequency.exponentialRampToValueAtTime(480, t + 0.5);
      cg.gain.setValueAtTime(0.0001, t);
      cg.gain.exponentialRampToValueAtTime(0.2, t + 0.012);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      car.connect(lp).connect(cg).connect(dest);
      car.start(t); car.stop(t + 0.57);

      const lfo = ac.createOscillator(), depth = ac.createGain();
      lfo.frequency.setValueAtTime(19, t);
      lfo.frequency.exponentialRampToValueAtTime(11, t + 0.5);
      depth.gain.setValueAtTime(75, t);
      depth.gain.exponentialRampToValueAtTime(5, t + 0.5);
      lfo.connect(depth).connect(car.frequency);
      lfo.start(t); lfo.stop(t + 0.57);
    },

    /* “pop / 啵”：泡泡弹开的短促上扬，约 0.12s */
    pop(ac, dest, t, pitch = 1) {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(210 * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(880 * pitch, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(g).connect(dest);
      osc.start(t); osc.stop(t + 0.13);

      const low = ac.createOscillator(), lg = ac.createGain();
      low.type = "sine";
      low.frequency.setValueAtTime(150 * pitch, t);
      low.frequency.exponentialRampToValueAtTime(320 * pitch, t + 0.05);
      lg.gain.setValueAtTime(0.0001, t);
      lg.gain.exponentialRampToValueAtTime(0.16, t + 0.006);
      lg.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      low.connect(lg).connect(dest);
      low.start(t); low.stop(t + 0.1);
    },

    /* “ding / 叮”：带泛音的小铃铛，约 0.55s */
    ding(ac, dest, t, pitch = 1) {
      const f = 1318 * pitch;
      [[1, 0.22, 0.55], [2, 0.1, 0.38], [2.76, 0.065, 0.26], [5.4, 0.03, 0.16]].forEach(([ratio, vol, dur]) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f * ratio, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g).connect(dest);
        osc.start(t); osc.stop(t + dur + 0.02);
      });
    },

    /* “chirp / 啾”：两声小鸟叫，约 0.22s */
    chirp(ac, dest, t, pitch = 1) {
      const call = (at, f0, f1, f2, dur, vol) => {
        const osc = ac.createOscillator(), g = ac.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f0 * pitch, at);
        osc.frequency.exponentialRampToValueAtTime(f1 * pitch, at + dur * 0.45);
        osc.frequency.exponentialRampToValueAtTime(f2 * pitch, at + dur);
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        osc.connect(g).connect(dest);
        osc.start(at); osc.stop(at + dur + 0.02);
      };
      call(t, 2300, 3700, 2900, 0.085, 0.22);
      call(t + 0.105, 2700, 4300, 3300, 0.1, 0.2);
    },

    /* “whoosh / 咻”：带通噪声扫频的一阵小风，约 0.28s */
    whoosh(ac, dest, t, pitch = 1) {
      const dur = 0.28;
      const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(); src.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass"; bp.Q.value = 1.6;
      bp.frequency.setValueAtTime(650 * pitch, t);
      bp.frequency.exponentialRampToValueAtTime(2600 * pitch, t + dur * 0.55);
      bp.frequency.exponentialRampToValueAtTime(900 * pitch, t + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.9, t + dur * 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp).connect(g).connect(dest);
      src.start(t); src.stop(t + dur);
    },

    /* “tok / 笃”：小木鱼一样的木块敲击，约 0.12s */
    tok(ac, dest, t, pitch = 1) {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(980 * pitch, t);
      osc.frequency.exponentialRampToValueAtTime(560 * pitch, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.38, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      osc.connect(g).connect(dest);
      osc.start(t); osc.stop(t + 0.12);

      const len = Math.ceil(ac.sampleRate * 0.03);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource(); src.buffer = buf;
      const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800 * pitch; bp.Q.value = 1.2;
      const ng = ac.createGain(); ng.gain.value = 0.3;
      src.connect(bp).connect(ng).connect(dest);
      src.start(t); src.stop(t + 0.035);
    }
  };

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 5;
      comp.attack.value = 0.003; comp.release.value = 0.18;
      master.connect(comp).connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function play(name, force) {
    if (mode === "off" && !force) return;
    const now = performance.now();
    if (!force && now - lastPlay < 45) return;  // 连点限流，避免叠音
    const ac = ensure();
    if (!ac) return;
    lastPlay = now;
    try {
      voices[name || mode](ac, master, ac.currentTime + 0.005, 1 + (Math.random() - .5) * .1);
    } catch (e) {}
  }

  function sync() {
    document.querySelectorAll("[data-sound-select]").forEach(s => { s.value = mode; });
  }

  function setMode(next) {
    if (!MODES.includes(next)) return;
    mode = next;
    try { localStorage.setItem("resume-sfx", mode); } catch (e) {}
    sync();
    if (mode !== "off") play(mode, true);      // 换音效时立刻试听（跳过限流）
  }

  // 页面里任意一次主键点击都响；音效下拉自己除外（由 onchange 负责）
  document.addEventListener("click", e => {
    if (e.button > 0 || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest("[data-sound-select]")) return;
    play();
  }, true);

  return {
    play, setMode, sync, voices,
    options: MODES.map(value => ({ value, label: LABELS[value] })),
    get mode() { return mode; }
  };
})();

const THEMES = [
  { key: "gaze", label: "GAZE" },
  { key: "paper", label: "PAPER" },
  { key: "bloom", label: "BLOOM" }
];
const root = document.documentElement;

function themeChipsMarkup() {
  return THEMES.map(t =>
    `<button class="theme-chip" type="button" data-theme-value="${t.key}" aria-pressed="false">${t.label}</button>`
  ).join("");
}
function syncThemeChips() {
  document.querySelectorAll(".theme-chip[data-theme-value]").forEach(c => {
    c.setAttribute("aria-pressed", String(c.dataset.themeValue === root.dataset.theme));
  });
}
function setTheme(key, save = true) {
  if (!THEMES.some(t => t.key === key)) return;
  root.dataset.theme = key;
  syncThemeChips();
  if (save) { try { localStorage.setItem("resume-theme", key); } catch (e) {} }
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", getComputedStyle(root).getPropertyValue("--void").trim() || "#050505");
  if (window.__fxColors) window.__fxColors();
}
function initTheme() {
  const saved = (() => { try { return localStorage.getItem("resume-theme"); } catch (e) { return null; } })();
  setTheme(saved || "gaze", false);
}
document.getElementById("coverThemes").innerHTML = themeChipsMarkup();
document.getElementById("panelThemes").innerHTML = themeChipsMarkup();
document.addEventListener("click", e => {
  const chip = e.target.closest("[data-theme-value]");
  if (chip) { setTheme(chip.dataset.themeValue); e.stopPropagation(); }
});
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "t" || e.key === "T") {
    if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable]")) return;
    const i = THEMES.findIndex(t => t.key === root.dataset.theme);
    setTheme(THEMES[(i + 1) % THEMES.length].key);
  }
});

/* =========================================================
   渲染主体
   ========================================================= */
document.getElementById("coverName").textContent = RESUME.site.name + tr("。");
document.getElementById("coverSub").textContent = RESUME.site.coverSub;
document.getElementById("panelLatin").textContent = RESUME.site.latin;
document.getElementById("panelName").textContent = RESUME.site.name;
document.getElementById("panelRole").textContent = RESUME.site.role;
document.getElementById("panelTag").innerHTML = RESUME.site.tagline;
document.getElementById("panelStatus").textContent = RESUME.site.status;
document.getElementById("avatarLetter").textContent = RESUME.site.name.slice(0, 1);

/* 跑马灯：两半完全相同，位移 -50% 即无缝 */
{
  const cell = `<span>${RESUME.site.marquee.repeat(2)}</span>`;
  const half = `<div class="mq-half">${cell.repeat(3)}</div>`;
  document.getElementById("mqTrack").innerHTML = half + half;
}

/* 左栏按钮：下载类链接如果还没放真实文件（href 为空或 "#"），先不渲染；
   之后把 PDF 放进同目录、在 data.js 里把 href 改成文件名，按钮会自动出现 */
const panelLinks = RESUME.links.filter(l => {
  const pendingDownload = l.download && String(l.href || "").trim().replace(/^#$/, "") === "";
  return !pendingDownload;
});
document.getElementById("panelBtns").innerHTML = panelLinks.map(l => {
  const ext = l.external ? ' target="_blank" rel="noopener"' : "";
  const dl = l.download ? ' download' : "";
  return `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"}" href="${l.href}"${ext}${dl}>
    ${ICONS[l.icon] || ""}<span>${l.label}</span>${ICONS.arrow}</a>`;
}).join("");

/* 左栏锚点 */
const portfolioNav = ["projects","skills","about","experience","contact"].map((id,index) => ({
  ...RESUME.nav.find(item => item.id === id), n: String(index+1).padStart(2,"0")
}));
document.getElementById("navList").innerHTML = portfolioNav.map(n => `
  <a class="nav-link" href="#/${n.id}" data-target="${n.id}">
    <span class="n">${n.n}</span><span>${n.label}</span><span class="bar"></span>
  </a>`).join("");

/* 章节 */
const main = document.getElementById("main");
/* 「实践与荣誉」缩略图图标：茶杯 / 购物袋 / 沙发 / 奖章（线性，颜色由 .v0~.v3 的 color 决定） */
const THUMB_ICONS = [
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 27h30v11a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12V27Z"/><path d="M44 30h4a6 6 0 0 1 0 12h-4"/><path d="M24 20c0-3 3-3 3-6M33 20c0-3 3-3 3-6"/><path d="M12 56h40"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M15 23h34l-3 29H18l-3-29Z"/><path d="M23 23v-3a9 9 0 0 1 18 0v3"/><path d="M27 35h10"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 32v-8a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v8"/><rect x="8" y="31" width="48" height="17" rx="6"/><path d="M22 32v9M42 32v9"/><path d="M16 48v7M48 48v7"/></svg>',
  '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="13"/><path d="M26 35l-4 18 10-6 10 6-4-18"/><path d="m32 17 2.1 4.3 4.7.7-3.4 3.3.8 4.7L32 27.8 27.8 30l.8-4.7-3.4-3.3 4.7-.7L32 17Z"/></svg>'
];
const skillMarkup = RESUME.skills.map(s => `
  <a href="#/skills/${s.mark}" class="skill tilt reveal" data-cat="${s.cat}">
    <span class="cat">${s.cat} ↗</span>
    <div class="mark">${MARKS[s.mark] || MARKS.star}</div>
    <h3>${s.t}</h3>
    <p>${s.d}</p>
  </a>`).join("");

main.innerHTML = `
  <section class="section" id="about">
    <div class="sec-head reveal"><span class="sec-num">01</span><span class="sec-label">Profile</span><span class="sec-line"></span><span class="sec-cn">关于我</span></div>
    <h2 class="sec-title reveal">${RESUME.about.title}<span class="grad">${tr("。")}</span></h2>
    <div class="about-grid">
      <div class="about-copy reveal">
        <p>${RESUME.about.p1}</p>
        <p>${RESUME.about.p2}</p>
        <p class="quote">${RESUME.about.quote}</p>
      </div>
      <div id="profileCard"></div><div class="stats reveal">
        ${RESUME.stats.map(s => `<div class="stat${!/^\d+$/.test(s.n) || s.n.length > 2 ? " txt" : ""}"><b>${s.n}<i>${s.u}</i></b><small>${s.label}</small></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section" id="experience">
    <div class="sec-head reveal"><span class="sec-num">02</span><span class="sec-label">Experience</span><span class="sec-line"></span><span class="sec-cn">经历</span></div>
    <h2 class="sec-title reveal">经历与成长<span class="grad">${tr("。")}</span></h2>
    <p class="lead reveal">两段销售与门店服务经历，把沟通、推介与细节执行练成了习惯。</p>
    <div class="jobs">
      ${RESUME.experience.map(j => `
        <div class="job reveal">
          <time>${j.time}</time>
          <div>
            <h3>${j.title}</h3>
            <div class="org">${j.org}</div>
            <p>${j.desc}</p>
          </div>
        </div>`).join("")}
    </div>
  </section>

  <section class="section" id="skills">
    <div class="sec-head reveal"><span class="sec-num">03</span><span class="sec-label">Capabilities</span><span class="sec-line"></span><span class="sec-cn">技能</span></div>
    <h2 class="sec-title reveal">专业技能<span class="grad">${tr("。")}</span></h2>
    <p class="lead reveal">按类别查看专业技能，点击卡片了解具体方法与证书。</p>
    <div class="filters reveal" id="filters" role="group" aria-label="技能分类">
      ${RESUME.filters.map((f, i) => `<button class="chip ${i === 0 ? "on" : ""}" type="button" data-filter="${f.key}" aria-pressed="${i === 0}">${f.label}</button>`).join("")}
    </div>
    <div class="skills" id="skillGrid">${skillMarkup}</div>
  </section>

  <section class="section" id="projects">
    <div class="sec-head reveal"><span class="sec-num">04</span><span class="sec-label">Selected Work</span><span class="sec-line"></span><span class="sec-cn">实践与荣誉</span></div>
    <h2 class="sec-title reveal">实践与荣誉<span class="grad">${tr("。")}</span></h2>
    <p class="lead reveal">两段工作、一段社团与一份证书清单，记录我一步步积累的能力。</p>
    <div class="projects">
      ${RESUME.projects.map((p, i) => `
        <button class="proj reveal" type="button" data-project="${i}">
          <span class="thumb v${i % 4}"><i>${THUMB_ICONS[i % 4]}</i><span class="idx">${p.idx}</span>
            <span class="go">↗</span></span>
          <span class="body">
            <span class="meta">PROJECT ${p.idx} · ${p.year}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <span class="tags">${p.tags.map(t => `<i class="tag">${t}</i>`).join("")}</span>
          </span>
        </button>`).join("")}
    </div>
  </section>

  <section class="section" id="contact">
    <div class="sec-head reveal"><span class="sec-num">05</span><span class="sec-label">Contact</span><span class="sec-line"></span><span class="sec-cn">联系</span></div>
    <div class="contact">
      <div class="ring" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs><path id="ringPath" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
          <text><textPath href="#ringPath" startOffset="0">OPEN TO WORK · 2026 · OPEN TO WORK · 2026 · </textPath></text>
        </svg>
        <span class="center">↗</span>
      </div>
      <h2 class="contact-big reveal">${RESUME.contact.big1}<span class="em">${RESUME.contact.big2}</span></h2>
      <div class="contact-rows reveal">
        ${RESUME.contact.rows.map(r => `
          <div class="crow">
            <small>${r.label}</small>
            <span class="val">
              ${r.href ? `<a href="${r.href}"${r.external ? ' target="_blank" rel="noopener"' : ""}>${r.value}</a>` : `<span>${r.value}</span>`}
              ${r.copy ? `<button class="copy" type="button" data-copy="${r.value}">复制</button>` : ""}
            </span>
          </div>`).join("")}
      </div>
      <div class="contact-foot">
        <span class="note">${RESUME.contact.note}</span>
        <button class="chip" type="button" id="backCover">返回封面 ↺</button>
      </div>
    </div>
  </section>`;

/* =========================================================
   封面进入
   ========================================================= */
for (const {id, n} of portfolioNav) {
  const section = document.getElementById(id);
  section.querySelector(".sec-num").textContent = n;
  main.append(section);
}
const cover = document.getElementById("cover");
const layout = document.getElementById("layout");
const mainEl = document.getElementById("main");
const enterBtn = document.getElementById("enterBtn");
// Small notched lotus leaves, behind the resume content.
const lotusLayer=document.createElement("div");
lotusLayer.className="lotus-rain";
lotusLayer.setAttribute("aria-hidden","true");
const leaves=[
 [36,28,17,-4,12,.54],[91,24,21,-14,130,.52],[66,19,19,-8,82,.43],
 [14,24,23,-18,215,.48],[79,32,20,-2,280,.54],[48,20,22,-16,60,.39],
 [58,30,25,-23,170,.52],[97,19,18,-6,300,.46],[27,21,21,-11,92,.43]
];
lotusLayer.innerHTML=leaves.map(([x,size,time,delay,turn,alpha],i)=>`
 <i style="--x:${x}%;--size:${size}px;--time:${time}s;--delay:${delay}s;--turn:${turn}deg;--alpha:${alpha}">
  <svg viewBox="0 0 40 40">
   <defs><linearGradient id="lotus${i}" x2="80%" y2="100%">
    <stop stop-color="#a4d963"/><stop offset=".56" stop-color="#40ad72"/><stop offset="1" stop-color="#137653"/>
   </linearGradient></defs>
   <path fill="url(#lotus${i})" d="M20 21L11 5Q16 1 22 3Q32 2 35 12Q40 17 37 24Q36 32 28 35Q21 40 14 36Q5 35 4 27Q0 20 5 13Q6 10 8 9Z"/>
   <path stroke="#ecffc3" opacity=".74" fill="none" stroke-width=".85" d="M20 21Q18 10 20 5M20 21Q24 12 31 8M20 21Q29 17 36 19M20 21Q29 24 33 30M20 21Q24 29 23 36M20 21Q15 29 12 34M20 21Q11 24 5 23M20 21L7 14"/>
   <circle cx="20" cy="21" r="1.8" fill="#e6f8ad"/><circle cx="28" cy="14" r="1.7" fill="#ffffffbd"/>
  </svg>
 </i>`).join("");
document.body.append(lotusLayer);
const cloudLayer=document.createElement("div");
cloudLayer.className="cloud-fall";
cloudLayer.setAttribute("aria-hidden","true");
cloudLayer.innerHTML=[
 [31,52,22,-6,.77],[85,70,28,-5,.86],[63,45,25,-16,.72],
 [12,55,24,-19,.79],[92,48,23,-11,.8],[45,64,30,-26,.8],[69,54,26,-9,.74]
].map(([x,size,time,delay,alpha],i)=>`
 <i style="--x:${x}%;--size:${size}px;--time:${time}s;--delay:${delay}s;--alpha:${alpha}">
 <svg viewBox="0 0 100 56">
 <defs><linearGradient id="cloud${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white"/><stop offset=".72" stop-color="#fffef9"/><stop offset="1" stop-color="#ffefc7"/></linearGradient></defs>
 <path fill="url(#cloud${i})" stroke="white" stroke-width="2" d="M19 49C-2 49-3 22 18 21Q23 11 34 14C42 -4 71 2 72 21Q86 18 89 29C103 34 97 49 84 49Z"/>
 </svg></i>`).join("");
document.body.append(cloudLayer);
const petalLayer=document.createElement("div");
petalLayer.className="petal-fall";
petalLayer.setAttribute("aria-hidden","true");
petalLayer.innerHTML=[
 [32,22,16,-4,45],[86,26,20,-3,85],[61,19,18,-10,180],
 [14,18,21,-17,15],[74,25,17,-13,240],[48,16,19,-7,120],
 [92,19,22,-12,10],[39,21,20,-17,78],[67,25,16,-1,105],
 [80,16,14,-6,230],[53,24,22,-14,140],[28,15,17,-9,45]
].map(([x,size,time,delay,turn],i)=>`
 <i style="--x:${x}%;--size:${size}px;--time:${time}s;--delay:${delay}s;--turn:${turn}deg;--sway:${3.2+i%5*.46}s;--alpha:${.58+i%3*.085}">
 <svg viewBox="0 0 32 38">
 <defs><linearGradient id="petal${i}" x2="80%" y2="100%"><stop stop-color="#fff6f8"/><stop offset=".46" stop-color="#ffadc6"/><stop offset="1" stop-color="#df5687"/></linearGradient></defs>
 <path fill="url(#petal${i})" d="M17 36C8 31 -2 18 5 7Q10 0 16 8Q20 -1 27 6C35 18 23 33 17 36Z"/>
 <path fill="#fff" opacity=".42" d="M17 35Q10 21 16 8Q13 23 17 35"/>
 </svg></i>`).join("");
document.body.append(petalLayer);
let entered = false;
let coverTimer = 0;

function enterSite() {
  if (entered) return;
  entered = true;
  fxActive = true;
  clearTimeout(coverTimer);
  document.body.classList.add("entered");
  layout.removeAttribute("inert");
  cover.classList.add("gone");
  window.scrollTo({ top: 0, behavior: "instant" });
  coverTimer = setTimeout(() => { if (entered) cover.style.display = "none"; }, 950);
  
  // 把焦点交给正文，键盘 / 读屏用户不用再从封面按钮往后找
  mainEl.focus({ preventScroll: true });
}
function openFirst(){ location.hash="/projects"; }
enterBtn.addEventListener("click", openFirst);
document.addEventListener("keydown", e => {
  if (entered) return;
  if (e.key !== "Enter" && e.key !== " ") return;
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  // 焦点在封面的按钮上（如主题切换）时，把按键留给按钮自己处理
  if (e.target.closest && e.target.closest("button,a,input,select,textarea")) return;
  e.preventDefault();
  openFirst();
});
document.getElementById("backCover").onclick=()=>location.hash="";
function showCover(){
  clearTimeout(coverTimer);
  window.scrollTo({top:0,behavior:"instant"});
  cover.style.display = "";
  cover.classList.add("gone");
  // 先让封面以「隐藏」状态渲染一帧，再移除 .gone，淡入过渡才会真正播放
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (entered) return;
    cover.classList.remove("gone");
    enterBtn.focus({ preventScroll: true });   // 封面恢复可见后才能聚焦
  }));
  document.body.classList.remove("entered");
  layout.setAttribute("inert", "");
  entered = false;
  fxActive = false;
}
let active=null;

const bar = document.getElementById("progressBar");
const backTop = document.getElementById("backTop");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = portfolioNav.map(n => document.getElementById(n.id)).filter(Boolean);

function onScroll() {
  // 先读后写：避免每帧滚动都触发一次同步布局
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  const showBack = window.scrollY > window.innerHeight * 0.8;

  bar.style.width = (p * 100).toFixed(2) + "%";
  backTop.classList.toggle("show", showBack);
  navLinks.forEach(a => {
    const on = a.dataset.target === active;
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

const revealIO = new IntersectionObserver(entries => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      en.target.style.transitionDelay = Math.min(i * 60, 240) + "ms";
      en.target.classList.add("in");
      revealIO.unobserve(en.target);
    }
  });
}, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

/* =========================================================
   技能筛选
   ========================================================= */
document.getElementById("filters").addEventListener("click", e => {
  const chip = e.target.closest("[data-filter]");
  if (!chip) return;
  document.querySelectorAll("#filters .chip").forEach(c => {
    const on = c === chip;
    c.classList.toggle("on", on);
    c.setAttribute("aria-pressed", String(on));
  });
  const key = chip.dataset.filter;
  document.querySelectorAll(".skill").forEach(s => {
    s.classList.toggle("hide", key !== "all" && s.dataset.cat !== key);
  });
});

/* =========================================================
   项目弹窗
   ========================================================= */
const modal = document.getElementById("modal");
const modalMeta = document.getElementById("modalMeta");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalList = document.getElementById("modalList");
const modalTags = document.getElementById("modalTags");
const modalClose = document.getElementById("modalClose");
let modalTrigger = null;

function openProject(i, trigger) {
  const p = RESUME.projects[i];
  if (!p) return;
  modalTrigger = trigger || document.activeElement;
  modalMeta.textContent = `PROJECT ${p.idx} · ${p.year} · ${p.tags[0] || ""}`;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.detail;
  modalList.innerHTML = p.bullets.map(b => `<li>${b}</li>`).join("");
  modalTags.innerHTML = p.tags.map(t => `<i class="tag">${t}</i>`).join("");
  modal.classList.add("on");
  document.body.style.overflow = "hidden";
  // 弹窗打开时把背后的页面设为 inert：焦点不会跑出去，读屏也只会读到弹窗
  layout.setAttribute("inert", "");
  backTop.setAttribute("inert", "");
  modalClose.focus({ preventScroll: true });
}
function closeProject() {
  if (!modal.classList.contains("on")) return;
  modal.classList.remove("on");
  document.body.style.overflow = "";
  layout.removeAttribute("inert");
  backTop.removeAttribute("inert");
  const trigger = modalTrigger;
  modalTrigger = null;
  if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
}
document.getElementById("main").addEventListener("click", e => {
  const card = e.target.closest("[data-project]");
  if (card) openProject(Number(card.dataset.project), card);
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("on")) closeProject(); });

/* =========================================================
   复制邮箱 + toast
   ========================================================= */
const toast = document.getElementById("toast");
let toastTimer = 0;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 1800);
}
document.getElementById("main").addEventListener("click", async e => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const text = btn.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e2) {}
    ta.remove();
  }
  btn.textContent = tr("已复制");
  showToast(tr("已复制")+" " + text);
  setTimeout(() => { btn.textContent = tr("复制"); }, 1800);
});

/* =========================================================
   卡片 3D 倾斜 + 高光跟随
   ========================================================= */
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".tilt").forEach(card => {
    // 跟随鼠标时用短过渡（.tilting），离开时再用长过渡慢慢回正
    card.addEventListener("pointerenter", e => {
      if (e.pointerType !== "touch") card.classList.add("tilting");
    });
    card.addEventListener("pointermove", e => {
      if (e.pointerType === "touch") return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.style.transform = `perspective(900px) rotateY(${((px - .5) * 7).toFixed(2)}deg) rotateX(${((.5 - py) * 7).toFixed(2)}deg) translateY(-3px)`;
    });
    const resetTilt = () => { card.classList.remove("tilting"); card.style.transform = ""; };
    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  });
}

/* 光标柔光 */
const glow = document.getElementById("cursorGlow");
let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy;
window.addEventListener("pointermove", e => { gx = e.clientX; gy = e.clientY; }, { passive: true });

/* =========================================================
   Canvas：点击涟漪
   ========================================================= */
const cv = document.getElementById("fx");
const ctx = cv.getContext("2d");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let W = 0, H = 0, DPR = 1;
const ripples = [];
let col = { purple: "#8E86E8", berry: "#FF5FA2", yellow: "#F8E600", ink: "#ECE9E2" };

window.__fxColors = function () {
  const cs = getComputedStyle(root);
  const read = (n, f) => (cs.getPropertyValue(n).trim() || f);
  col = {
    purple: read("--purple", "#8E86E8"),
    berry: read("--berry", "#FF5FA2"),
    yellow: read("--ind", "#F8E600"),
    ink: read("--ink", "#ECE9E2")
  };
};

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + "px"; cv.style.height = H + "px";
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function addRipple(x, y) {
  ripples.push({ x, y, t: 0, life: 1 });
  if (ripples.length > 8) ripples.shift();
}

let fxActive = false;   // 封面还盖在上面时不画 Canvas（看不见，白费电）
let lastT = 0;

function draw(now) {
  const t = typeof now === "number" ? now : performance.now();
  // 把步长折算成「60fps 下的帧数」，120Hz / 240Hz 屏和 60Hz 屏速度一致；切回标签页时封顶防跳跃
  const dt = lastT && t > lastT ? Math.min(2.5, (t - lastT) / 16.667) : 1;
  lastT = t;

  // 光标柔光（一直跟随，不依赖 fxActive）
  const k = 1 - Math.pow(1 - .08, dt);
  cx += (gx - cx) * k; cy += (gy - cy) * k;
  glow.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) translate(-50%,-50%)`;

  if (fxActive) {
    ctx.clearRect(0, 0, W, H);

    // 涟漪
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.t += .016 * dt;
      const p = r.t;
      if (p > 1) { ripples.splice(i, 1); continue; }
      for (let j = 0; j < 3; j++) {
        const prog = Math.max(0, p - j * .12);
        if (prog <= 0) continue;
        const rad = 20 + prog * 190;
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = j === 1 ? col.berry : col.purple;
        ctx.globalAlpha = (1 - prog) * (.42 - j * .1);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  frame = requestAnimationFrame(draw);
}

let frame = 0;
function start() {
  window.__fxColors();
  resize();
  if (reduced) return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(draw);
}


window.addEventListener("resize", () => {
  clearTimeout(window.__rt);
  window.__rt = setTimeout(resize, 180);
});

// 点空白出涟漪
document.addEventListener("click", e => {
  if (!entered || reduced || !fxActive) return;
  if (e.target.closest("a,button,input,textarea,select,.modal,.panel,.theme-chip,#buddy")) return;
  addRipple(e.clientX, e.clientY);
}, true);

/* =========================================================
   启动
   ========================================================= */
initTheme();
localizePage();
const baseTitle=document.title;
const pager=document.querySelector('.page-controls');
history.scrollRestoration='manual';

const methods={
 star:['确定识别特征','从品牌关键词中选出一个能被记住的形状，先用黑白稿检验轮廓。','制定使用规范','按尺寸准备完整标志和简化图标，标明留白、最小尺寸与反白用法。','把同一枚标志放到浏览器标签、网站页头和海报上，检查缩小后哪些细节需要舍弃。'],
 grid:['梳理用户路径','从用户想完成的任务出发，标出每一步需要的信息和可能中断的位置。','补齐交互状态','为加载、空内容、错误和成功分别设计反馈，再用可点击原型验证流程。','注册表单只收集必要字段。提交失败时保留已填内容，并将焦点移到第一个错误字段。'],
 layers:['建立阅读顺序','用字号、行距和留白区分标题、摘要、正文与注释。','适配不同版面','先对齐网格，再根据中英文长度调整列宽与断行。','把三列项目画册改成手机单列时，将项目名和简介紧跟在各自的封面下方。'],
 pen:['整理样式与组件','把颜色、字号、间距整理成共享样式，提取反复出现的按钮与卡片。','设计组件变体','定义不同尺寸和交互状态，为开发标注布局约束与可变内容。','用同一张技能卡测试中英文长标题、两行说明和窄屏布局，确保文字不会挤压图标。'],
 code:['搭建响应式界面','用语义化链接组织导航，用 CSS Grid 让卡片随可用宽度切换列数。','管理交互状态','根据网址选择当前详情，处理浏览器后退和键盘焦点，保留列表筛选。','当前技能页就是实例。选择 tools，打开任意卡片后返回，列表仍会保留 tools 分类。'],
 spark:['设计动作节奏','先定关键帧的起点和终点，再调整速度曲线，让主要动作先被看到。','准备动效交付','记录时长、延迟和缓动参数，并准备减少动态效果时的静态版本。','设计卡片展开动画时，先让卡片就位，再淡入正文，避免阅读时文字仍在移动。'],
 chat:['明确各方需求','把产品目标、技术限制和运营需求写成可讨论的具体场景。','对齐验收条件','将分歧变成备选方案，明确负责人、取舍依据和验证方式。','当设计希望自动轮播、开发担心性能时，可以先测试手动切换和按需加载的原型。'],
 target:['提出可检验的假设','把模糊问题拆成可观察的行为，确定要比较的指标。','验证并复盘','用访谈定位原因，挑选一个变量做对照，记录结果与限制。','如果访客很少打开项目详情，可以对比有无入口箭头时的首次点击位置。'],
 wave:['设定学习目标','每次只选择一个技术问题，用小项目验证理解。','沉淀可复用经验','记录踩坑过程、实现取舍和边界情况，整理成可复用示例。','以拖拽组件为练习，先实现鼠标操作，再补触屏、键盘和取消拖动时的处理。']
};
translateValues(methods);
const detail=document.createElement("article");
detail.id="skillDetail";
main.append(detail);
const skillList=document.getElementById("skills");
let listY=0, lastSkill=null;
function renderSkill(skill){
  const index=RESUME.skills.indexOf(skill);
  const [a,b,c,d,example]=methods[skill.mark];
  const row=(num,title,copy)=>`<div class="method"><small>${num}</small><div><h3>${title}</h3><p>${copy}</p></div></div>`;
  detail.innerHTML=`<a class="skill-return" href="#/skills">${tr("← 返回技能列表")}</a>
   <div class="sec-head"><span class="mark">${MARKS[skill.mark]}</span><span class="sec-label">${skill.cat}</span><span class="sec-line"></span><span>0${index+1} / 09</span></div>
   <h2 class="sec-title">${skill.t}<span class="grad">${tr("。")}</span></h2><p class="lead">${skill.d}</p>
   ${row('01',a,b)}${row('02',c,d)}<div class="example"><h3>${tr("应用示例")}</h3><p>${example}</p></div>`;
  const adjacent=step=>{const n=RESUME.skills[index+step];return n?`<a href="#/skills/${n.mark}">${step<0?'← ':''}${n.t}${step>0?' →':''}</a>`:`<a href="#/skills">${tr("技能列表")}</a>`};
  pager.innerHTML=adjacent(-1)+adjacent(1);
  document.title=skill.t+' · '+RESUME.site.name;
}

function route(){
  closeProject();
  const raw=location.hash.slice(1).replace(/^\//,'');
  const skill=RESUME.skills.find(s=>raw==='skills/'+s.mark);
  const key=raw.startsWith('skills/')?'skills':raw;
  const returning=lastSkill && key==='skills' && !skill;
  if(active==='skills' && !lastSkill) listY=window.scrollY;
  detail.hidden=!skill;
  const i=portfolioNav.findIndex(item=>item.id===key);
  active=i<0?null:key;
  revealIO.disconnect();
  sections.forEach(section=>section.classList.toggle('current',section.id===active && !skill));
  if(i<0){
    lastSkill=null;document.title=baseTitle;
    if(entered)showCover();
    onScroll();return;
  }
  const page=portfolioNav[i];
  document.title=page.label+' · '+RESUME.site.name;
  const link=(entry,back)=>entry?'<a href="#/'+entry.id+'">'+(back?'← ':'')+entry.label+(back?'':' →')+'</a>':'<a href="#">'+tr('返回封面')+'</a>';
  pager.innerHTML=link(portfolioNav[i-1],true)+'<span>'+page.n+' / 05</span>'+link(portfolioNav[i+1],false);
  if(skill)renderSkill(skill);
  if(!entered)enterSite();
  const anchor=returning && skillList.querySelector('a[href="#/skills/'+lastSkill.mark+'"]:not(.hide)');
  lastSkill=skill;
  window.scrollTo({top:returning?listY:(skill && innerWidth<=900 ? mainEl.getBoundingClientRect().top+scrollY : 0),behavior:'instant'});
  (anchor||mainEl).focus({preventScroll:true});
  sections[i].querySelectorAll('.reveal:not(.in)').forEach(el=>revealIO.observe(el));
  onScroll();
}
window.addEventListener('hashchange',route);
route();

function boot() {
  start();
  onScroll();
}
if (document.readyState === "complete") boot();
else window.addEventListener("load", boot, { once: true });

/* ===== ??????? index.html ????????? ===== */
(()=>{
 const buddy=document.querySelector('#buddy');
 const figure=buddy.querySelector('svg'), bubble=buddy.querySelector('.greeting');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const lines={projects:'来看看我的作品吧！',skills:'点开卡片，看看细节！',about:'你好，我是小芽！',experience:'一起看看这段旅程吧！',contact:'嗨，期待你的来信！'};
 let timer,delay,movement,wasInside=false;
 function reset(){
   clearTimeout(timer);clearTimeout(delay);movement?.cancel();stopPlay();
   buddy.classList.remove('hello');
 }
 function greet(){
   bubble.textContent=lastSkill?(english?'Exploring '+lastSkill.t:'正在看「'+lastSkill.t+'」'):lines[active]||tr('你好呀！');
   buddy.classList.add('hello');
   timer=setTimeout(()=>buddy.classList.remove('hello'),2000);
 }
 function arrive(){
   reset();
   const first=!wasInside;
   wasInside=!!active;
   if(!active||calm.matches)return;
   const tilt={projects:-9,skills:10,about:-13,experience:7,contact:-12}[active]||-8;
   const jump=active==='contact'?32:20;
   const frames=first?[
     'translateY(130%)','translateY(64%) rotate(-12deg)','translateY(60%) rotate(6deg)',
     'translateY(-26px) rotate(-9deg)','scale(1.12,.86)','translateY(-8px)','none'
   ]:['none','scale(1.1,.88)','translateY(-'+jump+'px) rotate('+tilt+'deg)','scale(1.08,.92)','translateY(-6px) rotate('+(-tilt/2)+'deg)','none'];
   movement=figure.animate(frames.map(transform=>({transform,easing:'ease-in-out'})),{duration:first?1450:830,delay:first?320:0,fill:'backwards'});
   if(!lastSkill)delay=setTimeout(greet,first?1130:340);
 }
  translateValues(lines);
 buddy.setAttribute("aria-label",tr("和小芽打招呼"));
 const quotes=[
  '嘘，我刚刚又长高了一个像素。','借你一片小叶子，挡挡坏心情。','今天的阳光，我替你存了一点。','再摸摸头，我就要开花啦！','你负责发光，我负责鼓掌！',
  '偷偷告诉你，我会数到 1024。','歇一小会儿，灵感在穿鞋呢。','叮！掉落一颗好运糖。','别挠啦，叶子都笑歪了！','你来啦！我给你留了个小座位。'
 ];
 // Each pose targets specific SVG joints, relative to the idle pose.
 const tricks=[
  ['兔子跳','🐰',{svg:['scale(1.12,.78)','translateY(-34px) scale(.94,1.08)','scale(1.13,.84)','translateY(-16px)','scale(1.05,.94)']}],
  ['歪头眨眼','✨',{'.body':['rotate(-12deg)','rotate(-12deg)','rotate(7deg)'],'.eyes ellipse:last-child':['scaleY(.08)','scaleY(.08)','scaleY(1)']}],
  ['转圈圈','🌀',{svg:['translateY(-10px) rotateY(110deg)','translateY(-14px) rotateY(245deg)','rotateY(360deg)']}],
  ['鞠躬','🌷',{'.body':['scaleY(.96)','scaleY(.66) skewX(-7deg)','scaleY(.66) skewX(-7deg)','scaleY(1.04)'],'.eyes':['scaleY(.1)','scaleY(.1)','scaleY(.1)']}],
  ['摇摆舞','🎵',{'.body':['rotate(-12deg)','rotate(12deg)','rotate(-12deg)','rotate(12deg)'],'.hand':['rotate(-55deg)','rotate(15deg)','rotate(-55deg)','rotate(15deg)']}],
  ['飞吻','💗',{'.hand':['rotate(-70deg)','rotate(-68deg)','rotate(8deg)'],'.eyes':['scaleY(.1)','scaleY(.1)','scaleY(1)'],svg:['rotate(-6deg)','rotate(-6deg)','translateY(-9px)']}],
  ['躲猫猫','👀',{svg:['translateY(75%)','translateY(54%) rotate(-9deg)','translateY(60%)','translateY(-12px)']}],
  ['伸懒腰','☀️',{'.body':['scale(1.06,.9)','scale(.93,1.14)','scale(.93,1.14)','scale(1.02,.98)'],'.hand':['rotate(10deg)','rotate(-42deg)','rotate(-42deg)'],'.eyes':['scaleY(.15)','scaleY(.15)','scaleY(.15)']}],
  ['叶子螺旋桨','🍃',{'.leaf':['rotateY(360deg)','rotateY(720deg)','rotateY(1080deg)'],svg:['translateY(-15px)','translateY(-27px)','translateY(-22px)','scaleY(.9)']}],
  ['招财挥手','⭐',{'.hand':['rotate(-52deg)','rotate(6deg)','rotate(-52deg)','rotate(6deg)','rotate(-52deg)'],'.body':['rotate(7deg)','rotate(-5deg)','rotate(7deg)']}]
 ];
 function shuffled(list){
   let bag=[],last;
   return ()=>{
     if(!bag.length){
       bag=list.slice();
       for(let i=bag.length-1;i>0;i--){
         const j=Math.floor(Math.random()*(i+1));
         [bag[i],bag[j]]=[bag[j],bag[i]];
       }
       if(bag[bag.length-1]===last)bag.unshift(bag.pop());
     }
     return last=bag.pop();
   };
 }
 const nextTrick=shuffled(tricks),nextQuote=shuffled(quotes.map(tr));
 const emote=document.createElement('span');
 emote.className='emote';emote.setAttribute('aria-hidden','true');buddy.append(emote);
 const wink=figure.querySelector('.eyes ellipse:last-child');
 wink.style.transformOrigin='60px 50px';
 let tracks=[];
 function stopPlay(){
   tracks.forEach(track=>track.cancel());tracks=[];
   buddy.classList.remove('playing');
 }
 buddy.onclick=()=>{
   reset();
   const [name,icon,poses]=nextTrick();
   buddy.dataset.action=name;
   bubble.textContent=nextQuote();emote.textContent=icon;
   buddy.classList.add('playing');
   if(!calm.matches){
     for(const [selector,frames] of Object.entries(poses)){
       const node=buddy.querySelector(selector);
       const finish=frames.at(-1).includes('rotateY')?frames.at(-1).split(' ').at(-1):'none';
       tracks.push(node.animate(['none',...frames,finish].map(transform=>({transform,easing:selector==='.leaf'?'linear':'ease-in-out'})),1250));
     }
     tracks.push(emote.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'translateY(-24px) scale(1.2)',offset:.35},{opacity:0,transform:'translate(-12px,-46px)'}],{duration:1450,fill:'forwards'}));
   }
   timer=setTimeout(stopPlay,2600);
 };
 window.addEventListener('hashchange',arrive);
 arrive();
})();

/* ===== ? React ?? / Vite ???? ===== */
export { tr, setTheme, showToast, MARKS };
window.tr = tr;
window.setTheme = setTheme;
window.showToast = showToast;
