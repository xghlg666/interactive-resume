/* =========================================================
   React 组件 · 技能 · 卡片（SkillCards）
   ---------------------------------------------------------
   把 #skills 里的 #skillGrid 内容用 React 渲染：
   - 3D 倾斜：鼠标移入卡片时随指针 rotateX / rotateY
   - 聚光跟随：写入 --mx / --my，复用 app.css 里 .skill::before 的高光层 + 渐变描边
   - 沿用 .skill 语义：<a href="#/skills/…"> 点击进详情走原路由；data-cat 配合 #filters 筛选
   - 尊重 prefers-reduced-motion；触屏不倾斜
   数据来自 window.RESUME.skills；图标用 app.js 里原有的 MARKS（SVG 字符串）
   ========================================================= */
import { useRef } from "react";
import { MARKS } from "../app.js";
import "./skillcards.css";

const reduceMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function SkillCard({ skill }) {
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
      <div className="mark" dangerouslySetInnerHTML={{ __html: MARKS[skill.mark] || MARKS.star }} />
      <h3>{skill.t}</h3>
      <p>{skill.d}</p>
    </a>
  );
}

export default function SkillCards({ skills }) {
  return (
    <>
      {skills.map((s, i) => (
        <SkillCard key={(s.mark || "") + "-" + i} skill={s} />
      ))}
    </>
  );
}
