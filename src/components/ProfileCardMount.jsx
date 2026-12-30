/* =========================================================
   React 组件 · 关于我右侧的「反射玻璃名片」（ReflectiveCard）
   ---------------------------------------------------------
   - 只在「关于我」小节激活时显示（#about.current）
   - 监听 data-theme 属性 + hashchange，切主题时换 tint、离开关于我时卸载
   - 数据来自 window.RESUME.site
   ========================================================= */
import { useEffect, useState } from "react";
import ReflectiveCard from "./ReflectiveCard.jsx";

const TINTS = { gaze: "#c6f4df", paper: "#ffe2f2", bloom: "#ffedb4" };

const readState = () => ({
  show: !!document.querySelector("#about.current"),
  theme: document.documentElement.dataset.theme || "gaze",
});

export default function ProfileCardMount() {
  const [state, setState] = useState(readState);

  useEffect(() => {
    const update = () => setState(readState());
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("hashchange", update);
    update();
    return () => {
      mo.disconnect();
      window.removeEventListener("hashchange", update);
    };
  }, []);

  if (!state.show) return null;

  const p = window.RESUME.site;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  return (
    <ReflectiveCard
      name={p.name}
      role={p.role}
      badge="Portfolio"
      status={p.status}
      idLabel="NAME"
      idValue={p.latin}
      theme="light"
      tint={TINTS[state.theme] || TINTS.gaze}
      webcam={false}
      width={320}
      height={396}
      intro={!calm}
      enableTilt={!calm}
      roughness={0.18}
    />
  );
}
