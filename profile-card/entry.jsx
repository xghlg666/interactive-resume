import {createRoot} from "react-dom/client";
import ReflectiveCard from "./ReflectiveCard";
const host=document.getElementById("profileCard");
const mount=createRoot(host);
function update(){
 const current=document.querySelector("#about.current");
 if(!current){mount.render(null);return}
 const tint={gaze:"#c6f4df",paper:"#ffe2f2",bloom:"#ffedb4"}[document.documentElement.dataset.theme];
 const p=RESUME.site;
 const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
 mount.render(<ReflectiveCard name={p.name} role={p.role} badge="Portfolio" status={p.status} idLabel="NAME" idValue={p.latin} theme="light" tint={tint} webcam={false} width={320} height={396} intro={!calm} enableTilt={!calm} roughness={0.18}/>);
}
new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
window.addEventListener("hashchange",update);
update();
