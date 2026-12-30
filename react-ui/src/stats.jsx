/* =========================================================
   React UI 特效组件 · 关于我 · 数据卡
   ---------------------------------------------------------
   把 #about .stats 里的 4 张数据卡换成 React 渲染：
   - 数字滚动：进入视口时数字从 0 滚到目标值（只滚动纯数字且 ≤ 2 位的，如 2 / 4；"二甲" / "2027" 保持静态）
   - 3D 倾斜：鼠标移入时卡片跟着指针轻微 rotateX / rotateY
   - 聚光跟随：卡片上有一团跟着指针走的柔光（CSS 变量 --mx / --my）
   - 尊重 prefers-reduced-motion：减弱动效模式下不滚动、不倾斜
   数据仍然来自 window.RESUME.stats（改文案只改 素材/文案/data.js）
   ========================================================= */
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const STYLE_ID = "rxs-stats-style";

const CSS = `
.stats.rxs-host{display:block !important}
.rxs-board{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rxs-card{position:relative;overflow:hidden;padding:20px 18px;border-radius:16px;
  background:linear-gradient(160deg,var(--glass-a),var(--glass-b));
  border:1px solid var(--glass-border);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  transform-style:preserve-3d;will-change:transform;
  transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease}
.rxs-board.is-armed .rxs-card:hover{transform:perspective(720px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(-3px);
  transition:transform .09s linear,box-shadow .35s ease;box-shadow:0 16px 32px -18px rgba(20,60,45,.35)}
.rxs-card::before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),var(--glow1),transparent 68%);
  opacity:0;transition:opacity .3s ease}
.rxs-card:hover::before{opacity:1}
.rxs-card::after{content:"";position:absolute;right:-30px;top:-30px;width:90px;height:90px;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,var(--glow1),transparent 70%)}
.rxs-num{display:block;font-size:34px;font-weight:200;letter-spacing:-.04em;line-height:1;color:var(--ink);
  font-variant-numeric:tabular-nums}
.rxs-card.is-txt .rxs-num{font-size:23px;letter-spacing:-.02em}
.rxs-num i{font-style:normal;font-size:13px;letter-spacing:0;color:var(--ind);margin-left:4px;vertical-align:super}
.rxs-label{display:block;margin-top:10px;font-size:10.5px;letter-spacing:.08em;color:var(--muted);line-height:1.45}
@media (prefers-reduced-motion:reduce){
  .rxs-card,.rxs-board.is-armed .rxs-card:hover{transition:none !important;transform:none !important}
  .rxs-card::before{display:none}
}
`;

const reduceMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 数字滚动 */
function CountUp({ n, armed }) {
  const canAnimate = /^\d+$/.test(n) && n.length <= 2;
  const target = canAnimate ? parseInt(n, 10) : null;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!canAnimate || !armed) return;
    if (reduceMotion()) {
      setShown(target);
      return;
    }
    let raf = 0;
    let start = 0;
    const dur = 1100;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setShown(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [armed, canAnimate, target]);

  if (!canAnimate) return n;
  return String(armed ? shown : 0);
}

/* 单张数据卡：3D 倾斜 + 聚光跟随 */
function Card({ item, armed }) {
  const ref = useRef(null);
  const isTxt = !/^\d+$/.test(item.n) || item.n.length > 2;

  const onMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch" || reduceMotion()) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    el.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <div
      ref={ref}
      className={"rxs-card" + (isTxt ? " is-txt" : "")}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <b className="rxs-num">
        <CountUp n={item.n} armed={armed} />
        {item.u ? <i>{item.u}</i> : null}
      </b>
      <small className="rxs-label">{item.label}</small>
    </div>
  );
}

function StatsBoard({ items }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver !== "function") {
      setArmed(true);
      return;
    }
    // 等「关于我」真正显示出来（路由切到 about）并且滚进视口时再开始滚动
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((x) => x.isIntersecting)) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={"rxs-board" + (armed ? " is-armed" : "")}>
      {items.map((it, i) => (
        <Card key={i} item={it} armed={armed} />
      ))}
    </div>
  );
}

function mount() {
  const items = window.RESUME && window.RESUME.stats;
  const host = document.querySelector("#about .stats");
  if (!items || !items.length || !host || host.dataset.rxsMounted) return;

  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  host.dataset.rxsMounted = "1";
  host.classList.add("rxs-host");
  createRoot(host).render(<StatsBoard items={items} />);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
else mount();
