(() => {
 const title=document.querySelector(".cover h1"), name=document.querySelector("#coverName");
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 const painters=[];
 const N=256,H=276;
 function glyph(ch,position){
   const c=document.createElement("canvas");c.width=N;c.height=H;
   const g=c.getContext("2d",{willReadFrequently:true});
   g.font='700 210px "Microsoft YaHei","PingFang SC","Noto Sans CJK SC",sans-serif';
   g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";g.lineWidth=4;
   if(document.documentElement.lang==="en"){
     const advance=g.measureText(ch).width/N;
     c.style.width="1em";
     c.style.marginInline=((advance-1)/2+.024)+"em";
   }
   const center="，。".includes(ch)?169:128;g.strokeText(ch,center,139);g.fillText(ch,center,139);
   const img=g.getImageData(0,0,N,H), p=img.data;
   // Use a softened ink mask as a height field for glossy rounded strokes.
   g.filter="blur(3px)";g.globalCompositeOperation="copy";g.drawImage(c,0,0);
   const a=g.getImageData(0,0,N,H).data;
   const mask=p.slice();
   painters.push(theme=>{
     const pale=getComputedStyle(document.documentElement).colorScheme==="light";
     p.set(mask);
     for(let i=3;i<p.length;i+=4){
       if(!p[i])continue;
       const dx=(a[i+4]-a[i-4])/64,dy=(a[i+N*4]-a[i-N*4])/64;
       const edge=Math.min(1,Math.hypot(dx,dy));
       const light=(dx*.54+dy*.84)/(edge||1);
       const y=Math.floor(i/4/N)/H;
       const reflection=Math.pow(Math.max(0,1-Math.abs(y+.18*position-.43)*3),2);
       const bright=light>0 || (!pale && edge>.87);
       const intensity=bright ? .28+.56*Math.max(0,light) : .17-.35*light;
       const opacity=edge*intensity+(1-edge)*((pale ? .035 : .085)+.095*reflection);
       const tone=(edge<.13 ? !pale : bright)?255:0;
       p[i-3]=p[i-2]=p[i-1]=tone;
       p[i]*=Math.min(1,opacity);
     }
     g.putImageData(img,0,0);
     c.style.filter="drop-shadow(0 .018em .023em rgba(0,0,0,.22))";
   });
   if("，。".includes(ch))c.style.marginLeft=c.style.marginRight="-.26em";
   let x=0,y=0,vx=0,vy=0,tx=0,ty=0,id=null,ox,oy,frame;
   function animate(){
     vx=(vx+(tx-x)*.19)*(id===null?.73:.61);
     vy=(vy+(ty-y)*.19)*(id===null?.73:.61);
     x+=vx;y+=vy;
     const s=Math.min(.24,Math.hypot(x,y)/360);
     c.style.transform="translate("+x+"px,"+y+"px) rotate("+x*.23+"deg) scale("+(1-s*.55)+","+(1+s)+")";
     frame=Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.09?requestAnimationFrame(animate):0;
   }
   function move(dx,dy){tx=dx;ty=dy;if(!frame)frame=requestAnimationFrame(animate)}
   c.onpointerenter=e=>{if(!reduced.matches&&e.pointerType==="mouse"&&id===null)move(0,-8)};
   c.onpointerleave=()=>{if(id===null)move(0,0)};
   c.onpointerdown=e=>{
     if(reduced.matches||id!==null)return;
     id=e.pointerId;ox=e.clientX-x;oy=e.clientY-y;c.setPointerCapture(id);move(x,y+6);
   };
   c.onpointermove=e=>{if(id===e.pointerId)move(100*Math.tanh((e.clientX-ox)/100),100*Math.tanh((e.clientY-oy)/100))};
   c.onlostpointercapture=c.onpointercancel=c.onpointerup=e=>{if(id===e.pointerId){id=null;move(0,0)}};
   return c;
 }
 const hello=title.firstChild, label=hello.textContent+" "+name.textContent;
 const line=(str)=>Array.from(str,(ch,i)=>glyph(ch,i/Math.max(1,str.length-1)));
 const first=line(hello.textContent), second=line(name.textContent);
 title.setAttribute("aria-label",label);
 hello.replaceWith(...first);name.replaceChildren(...second);title.classList.add("jelly");
 const repaint=()=>painters.forEach(draw=>draw(document.documentElement.dataset.theme));
 repaint();
 new MutationObserver(repaint).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
})();
