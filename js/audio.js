/* ===== 聲音與音樂 ===== */
let AC=null,muted=false,musicAt=0,beat=0;
function tone(f,t=0,d=.14,type='triangle',vol=.16){
  if(muted||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),s=Math.max(AC.currentTime,0)+t;
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d);
}
const SFX={lane:()=>{tone(300,0,.08);tone(420,.04,.08)},star:()=>{tone(988,0,.08,'square',.06);tone(1319,.07,.16,'square',.06)},bump:()=>{tone(120,0,.25,'sawtooth',.12);tone(80,.05,.2,'square',.1)},
 boost:()=>[330,440,587,784,1047].forEach((f,i)=>tone(f,i*.045,.16,'sawtooth',.07)),crate:()=>[659,784,988,1319].forEach((f,i)=>tone(f,i*.06,.14,'square',.06)),
 ask:()=>{tone(523,0,.14);tone(784,.13,.22)},ok:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.08,.24)),no:()=>{tone(330,0,.2);tone(262,.18,.3)},
 count:()=>tone(440,0,.22,'square',.09),go:()=>tone(880,0,.6,'square',.1),end:()=>[523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,i*.13,.28))};
const N=n=>440*Math.pow(2,(n-69)/12);        // 原創旋律，0 為休止
const MEL=[72,0,76,79,0,76,72,74, 76,0,74,72,69,0,67,0, 69,0,72,76,0,74,72,69, 74,0,76,74,71,0,67,0, 72,0,76,79,0,81,79,76, 81,0,79,76,72,0,74,0, 77,0,76,74,0,72,69,71, 72,0,67,0,72,0,0,0];
const BASS=[48,48,45,45,41,41,43,43,48,48,45,45,41,43,48,48];
function music(){
  if(!AC||muted||G.paused||document.hidden||G.mode==='title'){musicAt=0;return}
  const slow=G.mode==='ask'||G.mode==='feedback',st=.21;
  if(!musicAt)musicAt=AC.currentTime+.05;
  while(musicAt<AC.currentTime+.15){
    const t=musicAt-AC.currentTime,i=beat%64,b=BASS[(i>>2)%16];
    if(i%2===0)tone(N(b),t,.18,'triangle',.11);else tone(N(b+12),t,.09,'triangle',.05);
    if(!slow&&MEL[i])tone(N(MEL[i]),t,.2,'square',.028);
    if(i%4===2)tone(N(b+19),t,.07,'square',.014);
    beat++;musicAt+=slow?st*1.15:st;
  }
}
function muteIcon(){
  $('mute').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="#16335c" d="M3 9h4l6-5v16l-6-5H3z"/><path fill="none" stroke="#16335c" stroke-width="2.2" stroke-linecap="round" d="'+(muted?'M16 9l6 6M22 9l-6 6':'M16 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13')+'"/></svg>';
  $('mute').setAttribute('aria-label',muted?'打開聲音':'關閉聲音');
}
