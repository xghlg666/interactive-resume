/* =========================================================
   React UI 特效组件 · 技能卡片
   ---------------------------------------------------------
   把 #skills 里的 #skillGrid 内容换成 React 渲染：
   - 3D 倾斜：鼠标移入卡片时随指针 rotateX / rotateY（最大约 9° / 11°）
   - 聚光跟随：写入 --mx / --my，复用现有 .skill::before 的高光层 + 渐变描边
   - 复用现有 .skill 样式与语义：<a href="#/skills/…"> 点击仍走原有路由；data-cat 仍配合 #filters 的筛选逻辑
   - 尊重 prefers-reduced-motion；触屏不倾斜
   数据来自 window.RESUME.skills；图标从页面原本渲染好的 .mark SVG 里取，保证与原来一致
   ========================================================= */
import React, { useRef } from "react";
import { createRoot } from "react-dom/client";

const STYLE_ID = "rxk-skills-style";
const CSS = `
.rxk-card{will-change:transform}
.rxk-card .cat,.rxk-card .mark,.rxk-card h3,.rxk-card p{position:relative;z-index:1}
@media (prefers-reduced-motion:reduce){
  .rxk-card{transform:none !important;transition:none !important}
}
`;

const reduceMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function SkillCard({ skill, markSvg }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch" || reduceMotion()) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    el.classList.add("tilting");
    const rx = ((0.5 - py) * 9).toFixed(2);
    const ry = ((px - 0.5) * 11).toFixed(2);
    el.style.transform = `perspective(760px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("tilting");
    el.style.transform = "";
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "0%");
  };

  return (
    <a
      ref={ref}
      href={`#/skills/${skill.mark}`}
      className="skill rxk-card"
      data-cat={skill.cat}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <span className="cat">{skill.cat} ↗</span>
      <div className="mark" dangerouslySetInnerHTML={{ __html: markSvg || "" }} />
      <h3>{skill.t}</h3>
      <p>{skill.d}</p>
    </a>
  );
}

function SkillsGrid({ skills, marks }) {
  return (
    <>
      {skills.map((s, i) => (
        <SkillCard key={s.mark + "-" + i} skill={s} markSvg={marks[s.mark]} />
      ))}
    </>
  );
}

function mount() {
  const skills = window.RESUME && window.RESUME.skills;
  const host = document.getElementById("skillGrid");
  if (!skills || !skills.length || !host || host.dataset.rxkMounted) return;

  // 先取走原页面渲染好的图标 SVG（每个 mark 一份），再交给 React 渲染
  const marks = {};
  host.querySelectorAll(".skill").forEach((a) => {
    const m = a.querySelector(".mark");
    const key = (a.getAttribute("href") || "").split("/").pop();
    if (m && key) marks[key] = m.innerHTML;
  });

  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  host.dataset.rxkMounted = "1";
  createRoot(host).render(<SkillsGrid skills={skills} marks={marks} />);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
else mount();
