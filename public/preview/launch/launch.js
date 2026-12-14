import {init,pose,show,scan} from './hull.js';
const $=s=>document.querySelector(s), sea=$('#sea'),ctx=sea.getContext('2d',{willReadFrequently:true}),rig=$('#rig'),poster=$('#poster'),model=$('#model'),notice=$('#notice'),enter=$('#enter'),pause=$('#pause'),film=$('dialog'),video=$('video'),menu=$('#menu'),links=$('#links');
const reduce=matchMedia('(prefers-reduced-motion:reduce)'), narrow=matchMedia('(max-width:760px),(max-aspect-ratio:9/10)');
let W,H,t=0,prev=0,frame=0,paused=reduce.matches,active=true,orbit=false,view=0,p=pose(0),start,loaded=false,broken=false;
const {sin,cos,PI}=Math;
let seed=133;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const spray=Array.from({length:1900},()=>[rand(),rand(),rand(),rand()]);
// Decorative strands, independent of simulation data.
function tide(){
 ctx.clearRect(0,0,W,H);
 const height=narrow.matches?.71:.73, amp=narrow.matches?.52:1;
 function crest(x,k){
 return H*(height+amp*(.064*sin(6*x+t*.29+k*1.7)+.035*cos(13*x-t*.38+k*2.25)+.08*k-.19*x*x+.14*sin(x*3.3+k*1.5+.25)));
 }
 const grad=ctx.createLinearGradient(0,0,W,0);
 grad.addColorStop(0,'#207cf9');grad.addColorStop(.33,'#0955b9');grad.addColorStop(.57,'#62eaff');grad.addColorStop(.8,'#0676fd');grad.addColorStop(1,'#90efff');
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle=grad;
 for(let j=-64;j<85;j+=2){
 const k=j/78;
 ctx.beginPath();
 for(let x=-2;x<W+6;x+=8)ctx.lineTo(x,crest(x/W,k));
 ctx.globalAlpha=(.11+.39*Math.pow(cos(k*12),8))*(narrow.matches?.6:1);
 ctx.lineWidth=j%12===0?1.3:.55;ctx.stroke();
 }
 for(const [a,b,c,d] of spray){
 const x=(a+t*(.006+.018*c))%1,y=b<.21?d*H:crest(x,(b-.58)*2.1)+(d-.5)*H*.22*c*c;
 const size=.45+1.6*Math.pow(c,5);
 ctx.fillStyle=c>.75?'#83dfff':'#228dff';ctx.globalAlpha=(.13+.58*d)*(.7+.3*sin(t*2+a*240))*(b<.21?.38:1);
 ctx.fillRect(x*W,y,size*1.7,size);
 }
 
 for(let j=0;j<5;j++){
 ctx.beginPath();
 for(let x=0;x<W+6;x+=4)ctx.lineTo(x,crest(x/W,-.34+.03*j)+sin(x*.021+t+j)*3);
 ctx.lineWidth=[24,12,5,2,.7][j];ctx.globalAlpha=[.033,.07,.12,.35,.86][j];ctx.stroke()
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function loop(now){
 if(!paused&&active&&!document.hidden&&!film.open){
 if(now-prev>33){t+=Math.min(.05,(now-prev)/1000);prev=now;tide();
 rig.style.translate=orbit?'':sin(t*.67)*5+'px '+cos(t*.93)*7+'px'}
 frame=requestAnimationFrame(loop)
 }
}
function resume(){
 cancelAnimationFrame(frame);pause.title=paused?'Play motion':'Pause motion';pause.setAttribute('aria-label',pause.title);
 pause.innerHTML=paused?'▶':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
 if(paused)rig.style.translate='';else frame=requestAnimationFrame(loop)
}
new ResizeObserver(()=>{
 W=sea.clientWidth;H=sea.clientHeight;let r=Math.min(devicePixelRatio,1.5);sea.width=W*r;sea.height=H*r;ctx.scale(r,r);tide();if(orbit)show(p)
}).observe(sea);
new IntersectionObserver(([v])=>{active=v.isIntersecting;resume()}).observe(sea);
document.addEventListener('visibilitychange',()=>{resume();if(orbit)show(p)});
reduce.onchange=()=>{paused=reduce.matches;resume()};
pause.onclick=()=>{paused=!paused;resume()};
const buttons=[...document.querySelectorAll('.angles button')];
function mark(i){buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))}
function select(i){
 view=i;p=pose(i);mark(i);poster.src='view'+i+'.webp';poster.alt='Hull 02 jetboard — '+buttons[i].textContent+' view';
 if(orbit)show(p);
 if(!paused)rig.animate([{opacity:.5,scale:'.96'},{opacity:1,scale:'1'}],{duration:370,easing:'ease-out'})
}
buttons.forEach((el,i)=>el.onclick=()=>select(i));

const mesh=$('#scan');let sweep;
function reveal(a,b){
 cancelAnimationFrame(sweep);
 const begin=performance.now();
 function drawScan(now){
 const ratio=paused?1:Math.min(1,(now-begin)/1050);
 scan(a+(b-a)*ratio);show(p);
 if(ratio<1)sweep=requestAnimationFrame(drawScan)
 }
 sweep=requestAnimationFrame(drawScan)
}
mesh.onclick=()=>{const on=mesh.getAttribute('aria-pressed')!=='true';mesh.setAttribute('aria-pressed',String(on));reveal(on?-1.3:1.3,on?1.3:-1.3)};
function mode(on){
 orbit=on;model.hidden=!on;poster.hidden=on;rig.style.translate='';
 enter.querySelector('span').textContent=on?'Exit 3D':'Explore in 3D';notice.textContent=on?'Drag to rotate':'';
 
 mesh.hidden=!on;cancelAnimationFrame(sweep);scan(-1.3);mesh.setAttribute('aria-pressed','false');
 if(on){show(p);if(!paused)reveal(1.3,-1.3);model.focus({preventScroll:true})}else select(view)
}
function fail(){
 broken=true;mode(false);notice.textContent='3D unavailable · Choose a view below';enter.querySelector('span').textContent='Next view'
}
model.addEventListener('webglcontextlost',fail);
enter.onclick=async()=>{
 if(broken)return select((view+1)%3);
 if(orbit)return mode(false);
 enter.disabled=true;enter.querySelector('span').textContent='Loading…';
 try{if(!loaded)await init();loaded=true;mode(true)}catch{fail()}finally{enter.disabled=false}
};
let draw;
function turn(dx,dy){
 p[0]-=dx*.008;p[1]=Math.max(-1.56,Math.min(1.56,p[1]+dy*.008));p[2]=3.52;p[3]=.085;
 mark(-1);cancelAnimationFrame(draw);draw=requestAnimationFrame(()=>{if(orbit)show(p)})
}
model.onpointerdown=e=>{model.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]};
model.onpointermove=e=>{if(start){turn(e.clientX-start[0],e.clientY-start[1]);start=[e.clientX,e.clientY]}};
model.onlostpointercapture=()=>start=null;
model.onkeydown=e=>{if(e.key==='Home'){e.preventDefault();select(0)}if(e.key.startsWith('Arrow')){e.preventDefault();turn(e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0,e.key==='ArrowDown'?20:e.key==='ArrowUp'?-20:0)}};
function toggle(on){links.hidden=!on;menu.setAttribute('aria-expanded',String(on))}
menu.onclick=()=>toggle(links.hidden);document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!film.open){if(!links.hidden){toggle(false);menu.focus()}else if(orbit){mode(false);enter.focus()}}});
$('#film').onclick=()=>{film.showModal();resume();video.play().catch(()=>{})};
film.onclick=e=>{if(e.target!==video)film.close()};
film.onclose=()=>{video.pause();resume()};
const items=[...document.querySelectorAll('details')];
items.forEach((el,i)=>el.ontoggle=()=>{
 if(!el.open)return;
 items.forEach(other=>{if(other!==el)other.open=false});
 const part=$('#part');part.src=['view2.webp','/assets/engineering/engine-motion-rev01.svg','/assets/hull-back.webp'][i];part.alt=['Hull 02 profile','Schematic of the piston mechanism and travel curve','Hull stern view'][i];
 if(!paused)part.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:480})
});
