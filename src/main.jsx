/* =========================================================
   张凤仪 · 简历网站 —— Vite + React 入口（src/main.jsx）
   ---------------------------------------------------------
   加载顺序（import 按书写顺序执行）：
   1. app.css            原 index.html 里的全部页面样式
   2. 素材/文案/data.js   简历文案：window.RESUME（改文案只改这个文件）
   3. app.js             页面逻辑：主题 / 路由 / 双语 / 弹窗 / 音效 / 小芽（原内联脚本）
   4. gel-type/chinese.js 封面果冻字标题（原 gel-type 原生实现）
   5. React 组件         数据卡 / 技能卡 / 玻璃名片 / ⌘K 命令面板，挂到页面渲染出的对应容器里
   ========================================================= */
import { createRoot } from "react-dom/client";

import "./app.css";
import "../素材/文案/data.js";
import { MARKS } from "./app.js";
import "../gel-type/chinese.js";

import StatsCards from "./components/StatsCards.jsx";
import SkillCards from "./components/SkillCards.jsx";
import ProfileCardMount from "./components/ProfileCardMount.jsx";
import CommandPalette from "./components/CommandPalette.jsx";

import RetroGrid from "./components/RetroGrid.jsx";

function mountAll() {
  const projects = document.querySelector("#projects .projects");
  if (projects) {
    const demo = document.createElement("div");
    projects.before(demo);
    createRoot(demo).render(<RetroGrid />);
  }
  const R = window.RESUME || {};

  // 1) 关于我 · 数据卡：接管 #about .stats（原静态卡片由 app.js 先渲染出来）
  const statsHost = document.querySelector("#about .stats");
  if (statsHost && R.stats && R.stats.length) {
    statsHost.classList.add("rxs-host");
    createRoot(statsHost).render(<StatsCards items={R.stats} />);
  }

  // 2) 技能 · 卡片：接管 #skillGrid
  const skillsHost = document.getElementById("skillGrid");
  if (skillsHost && R.skills && R.skills.length) {
    createRoot(skillsHost).render(<SkillCards skills={R.skills} marks={MARKS} />);
  }

  // 3) 关于我右侧的反射玻璃名片：接管 #profileCard
  const profileHost = document.getElementById("profileCard");
  if (profileHost) {
    createRoot(profileHost).render(<ProfileCardMount />);
  }

  // 4) ⌘K 命令面板：独立挂在 body 末尾（左栏触发按钮通过 portal 放进 .panel-foot）
  if (!document.getElementById("rxp-root")) {
    const paletteHost = document.createElement("div");
    paletteHost.id = "rxp-root";
    document.body.appendChild(paletteHost);
    createRoot(paletteHost).render(<CommandPalette />);
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
else mountAll();
