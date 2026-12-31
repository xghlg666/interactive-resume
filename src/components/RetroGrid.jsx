import { useState } from 'react'
import './RetroGrid.css'

const labels = {
 'zh-CN':['透视网格','倾角','暂停','播放','重置'],
 'zh-TW':['透視網格','傾角','暫停','播放','重設'],
 en:['Retro Grid','Tilt','Pause','Play','Reset']
}

export default function RetroGrid() {
 const [title,tilt,pause,play,reset]=labels[document.documentElement.lang] || labels.en
 const [angle,setAngle]=useState(65)
 const [running,setRunning]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)
 return <section className="retro-demo" aria-label={title}>
   <div className="retro-view" style={{'--tilt':angle+'deg'}}>
     <div className="retro-sun" aria-hidden="true"/>
     <div className="retro-land" aria-hidden="true"><div style={{animationPlayState:running?'running':'paused'}}/></div>
     <div className="retro-text"><small>REACT / UI</small><h3>{title}</h3></div>
   </div>
   <div className="retro-controls">
     <button type="button" onClick={()=>setRunning(v=>!v)} aria-label={running?pause:play} title={running?pause:play}>
       <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={running?'M3 2h3v12H3zm7 0h3v12h-3z':'M4 2l10 6-10 6z'}/></svg>
     </button>
     <label>{tilt}<input type="range" min="40" max="78" value={angle} onChange={e=>setAngle(Number(e.target.value))}/><output>{angle}°</output></label>
     <button type="button" onClick={()=>{setAngle(65);setRunning(!matchMedia('(prefers-reduced-motion: reduce)').matches)}}>{reset}</button>
   </div>
 </section>
}
