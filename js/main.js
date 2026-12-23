/* ===== 主迴圈與畫質自動調整 ===== */
let last=0,acc=0,fn=0;
function size(){const d=[Math.min(2,devicePixelRatio||1),1.25,1][quality];cv.width=Math.round(innerWidth*Math.min(d,devicePixelRatio||1));cv.height=Math.round(innerHeight*Math.min(d,devicePixelRatio||1))}
function loop(t){
  const raw=(t-last)/1000||0,dt=Math.min(.08,raw);last=t;
  if(raw<1&&!document.hidden){acc+=raw;if(++fn===60||acc>3){if(acc/fn>.03&&quality<2){quality++;size()}acc=fn=0}}
  step(dt);draw(dt);music();requestAnimationFrame(loop);
}

/* ===== 操作 ===== */
for(const[id,d]of[['L',-1],['R',1]]){$(id).addEventListener('pointerdown',e=>{e.preventDefault();setLane(G.lane+d)});$(id).addEventListener('click',e=>{if(e.detail===0)setLane(G.lane+d)})}
addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='a')setLane(G.lane-1);else if(e.key==='ArrowRight'||e.key==='d')setLane(G.lane+1);else if(e.key==='Escape'||e.key==='p')pause(!G.paused)});
$('start').onclick=$('again').onclick=start;$('next').onclick=next;$('home').onclick=$('quit').onclick=home;
$('pauseB').onclick=()=>pause(true);$('resume').onclick=()=>pause(false);
$('mute').onclick=()=>{muted=!muted;muteIcon()};
$('pace').onclick=e=>{const b=e.target.closest('button');if(!b)return;askT=+b.dataset.t;for(const x of $('pace').children)x.setAttribute('aria-pressed',x===b)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
addEventListener('resize',size);
muteIcon();
if(!gl){show('title',false);show('nogl',true)}
else{initGL();buildModels();buildScenes();size();requestAnimationFrame(loop);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()})}
