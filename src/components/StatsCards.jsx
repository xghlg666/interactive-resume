/* =========================================================
   React 组件 · 关于我 · 数据卡（StatsCards）
   ---------------------------------------------------------
   - 数字滚动：进入视口时数字从 0 滚到目标值（纯数字且 ≤ 2 位的，如 2 / 4；"二甲" / "2027" 保持静态）
   - 3D 倾斜：鼠标移入时卡片跟着指针轻微 rotateX / rotateY
   - 聚光跟随：卡片上有一团跟着指针走的柔光（CSS 变量 --mx / --my）
   - 尊重 prefers-reduced-motion：减弱动效模式下不滚动、不倾斜
   数据来自 素材/文案/data.js（window.RESUME.stats），改文案只改那一个文件
   ========================================================= */
import { useEffect, useRef, useState } from "react";
import "./stats.css";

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

export default function StatsCards({ items }) {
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
