/* ===== 遊戲狀態 ===== */
const CRUISE=62,SLOW=25,BOOST=98,VIEW=256;
let askT=10;
const G={mode:'title',paused:false,pos:0,v:22,lane:1,x:0,vx:0,hop:0,objs:[],qs:[],i:0,stars:0,got:[],miss:[],res:[],boost:0,hit:0,time:0,opts:[],zones:[{z:-1e9,t:'地震'}],zone:'地震',rank:4,parts:[],shake:0,flash:0,count:0,endT:0};
const RV=TEAM.map((t,i)=>({...t,off:9*(i+1),x:(i-1)*LW,lane:i,vx:0}));
const env={};for(const k of['top','low','amb','gnd','sun','disc','hill','cloud'])env[k]=ZONES['地震'][k].slice();env.wet=0;
const zoneAt=z=>{let t=G.zones[0].t;for(const q of G.zones)if(z>=q.z)t=q.t;return t};
const toast=(s,c='')=>{const e=$('toast');e.className='chunk';void e.offsetWidth;e.textContent=s;e.className='chunk go '+c};

function pickQuestions(){const out=[];for(const t of Object.keys(ZONES))out.push(...shuffle(QUESTIONS.filter(q=>q.t===t)).slice(0,PER_TOPIC));return out}
function start(){
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}
  Object.assign(G,{mode:'count',count:3.6,paused:false,pos:0,v:0,lane:1,x:0,objs:[],qs:pickQuestions(),i:0,stars:0,got:[],miss:[],res:[],boost:0,hit:0,gate:null,rank:4,parts:[],zones:[{z:-1e9,t:'地震'}],items:shuffle(ITEMS)});
  RV.forEach((r,i)=>{r.off=6.5*(i+1);r.x=r.lane=0;r.lane=[0,2,1][i];r.x=(r.lane-1)*LW});
  G.objs.push({k:'banner',z:38},{k:'arch',z:150,t:'地震'});
  $('starN').textContent=0;for(const id of['title','end','fb','pz','ask'])show(id,false);
  show('hud',true);show('pad',true);beat=0;route();rankUI();
}
function rankUI(){$('rank').innerHTML=`第<b>${G.rank}</b>名`}
function route(){
  $('route').innerHTML=G.qs.map((q,i)=>`<i class="${i<G.res.length?(G.res[i]?'ok':'miss'):i===G.i?'now':''}"></i>`).join('');
  $('route').setAttribute('aria-label',`第 ${Math.min(G.i+1,G.qs.length)} 題，共 ${G.qs.length} 題`);
}
function drive(){                             // 兩題之間：撿星星、開加速板、躲三角錐
  G.mode='drive';route();
  const t=G.qs[G.i].t;
  if(G.zones[G.zones.length-1].t!==t){const z=G.pos+VIEW+8;G.zones.push({z,t});G.objs.push({k:'arch',z,t})}
  let lane=G.lane,z=G.pos+150;const sp=Math.random()*3|0;
  for(let r=0;r<3;r++,z+=108){
    lane=clamp(lane+(Math.random()<.5?-1:1),0,2);
    const other=(lane+1+(Math.random()*2|0))%3;
    if(r===sp){G.objs.push({k:'pad',lane,z},{k:'crate',lane:other,z:z+6});for(let k=1;k<4;k++)G.objs.push({k:'star',lane,z:z+10+k*7})}
    else{for(let k=0;k<4;k++)G.objs.push({k:'star',lane,z:z+k*8});G.objs.push({k:'cone',lane:other,z:z+12})}
  }
  G.askAt=z-20;addSpans(G.pos+322,t,G.i);
}
function ask(){
  const q=G.qs[G.i];G.mode='ask';
  G.opts=shuffle([{s:q.a,ok:true},...q.w.map(s=>({s,ok:false}))]);
  G.askFrom=G.pos;G.gate={k:'gate',z:G.pos+askT*SLOW+18};
  G.objs=G.objs.filter(o=>o.k==='arch'||o.k==='span'||o.z<G.pos+16);G.objs.push(G.gate);
  $('topic').textContent=q.t;$('q').textContent=q.q;
  $('opts').replaceChildren(...G.opts.map((o,i)=>{const b=document.createElement('button');b.className='opt m'+i;b.innerHTML=MARKS[i];const s=document.createElement('span');s.textContent=o.s;b.append(s);b.onclick=()=>setLane(i);return b}));
  mark();show('ask',true);SFX.ask();
}
function mark(){[...$('opts').children].forEach((b,i)=>{b.classList.toggle('on',i===G.lane);b.setAttribute('aria-pressed',i===G.lane)})}
function setLane(l){
  if(G.paused||(G.mode!=='drive'&&G.mode!=='ask'))return;l=clamp(l,0,2);
  if(l!==G.lane){G.lane=l;G.hop=1;SFX.lane();mark();for(const s of[-1,1])burst(G.x+s*.9,.2,G.pos-1.4,5,'spark',[[1,.85,.3],[.4,.8,1]],3,.35,.09)}
}
function burst(x,y,z,n,mesh,cols,sp,life,size,up=1){
  for(let i=0;i<n&&G.parts.length<260;i++)G.parts.push({x,y,z,vx:(Math.random()-.5)*sp*2,vy:Math.random()*sp*up,vz:(Math.random()-.5)*sp*2,life,max:life,size:size*(.6+Math.random()*.8),c:cols[Math.random()*cols.length|0],m:mesh,g:mesh==='puff'?-1:9,r:Math.random()*6});
}
const PARTY=[[1,.3,.3],[1,.82,.2],[.3,.75,1],[.35,.85,.45],[1,.5,.8],[1,1,1]];
function answer(){
  const q=G.qs[G.i],ok=G.opts[G.lane].ok;G.mode='feedback';G.res.push(ok);show('ask',false);
  $('fbT').textContent=ok?'答對了！':'再記一次就會了';$('fb').className='veil '+(ok?'yes':'nope');
  $('ansline').textContent=q.a;$('fbW').textContent=q.why;
  if(ok){const it=G.items[G.got.length];G.got.push(it);$('got').innerHTML=it.svg+`<span>防災包多了「${it.n}」</span>`;SFX.ok();G.rank=Math.max(1,G.rank-1);for(const x of[-6,0,6])burst(x,6,G.pos+7,34,'cube',PARTY,9,2.6,.3)}
  else{G.miss.push(q);SFX.no();G.rank=Math.min(4,G.rank+1);burst(G.x,1,G.pos,12,'puff',[[.85,.88,.92]],2.4,1,.5)}
  show('got',ok);G.lastOk=ok;route();rankUI();show('pad',false);
  G.fbT=.55;
}
function next(){
  if(G.mode!=='feedback'||$('fb').hidden)return;
  show('fb',false);show('pad',true);if(G.lastOk){G.boost=2.2;SFX.boost()}
  G.i++;
  if(G.i<G.qs.length)drive();
  else{G.mode='final';G.lane=1;route();const z=G.pos+330;G.objs.push({k:'shelter',z});G.endAt=z-34;show('pad',false);toast('前往避難所！')}
}
function finish(){
  G.mode='end';G.endT=0;SFX.end();show('hud',false);
  const n=G.got.length,t=G.qs.length;
  $('endT').textContent=n===t?'防災包全部收齊！':`第 ${G.rank} 名抵達避難所！`;
  $('endP').textContent=`答對 ${n} 題（共 ${t} 題），撿到 ${G.stars} 顆星星`;
  $('bag').innerHTML=G.items.map((it,i)=>`<div class="${i<n?'':'no'}">${it.svg}${it.n}</div>`).join('');
  $('review').replaceChildren(...G.miss.map(q=>{const li=document.createElement('li'),b=document.createElement('b');li.textContent=q.q;b.textContent=q.a;li.append(b);return li}));
  show('review',G.miss.length>0);
}
function home(){Object.assign(G,{mode:'title',paused:false,objs:[],parts:[],zones:[{z:-1e9,t:'地震'}],lane:1,boost:0,hit:0});for(const id of['hud','pad','ask','fb','pz','end'])show(id,false);show('title',true)}
function pause(on){if(on&&!['count','drive','ask','final'].includes(G.mode))return;G.paused=on;show('pz',on);if(on)$('resume').focus({preventScroll:true})}

const ease=(a,b,k)=>a+(b-a)*Math.min(1,k);
function step(dt){
  if(G.paused)return;
  G.time+=dt;G.boost=Math.max(0,G.boost-dt);G.hit=Math.max(0,G.hit-dt);G.hop=Math.max(0,G.hop-dt*4);G.shake=Math.max(0,G.shake-dt*2);G.flash=Math.max(0,G.flash-dt*3.5);
  if(G.mode==='count'){
    const a=Math.ceil(G.count);G.count-=dt;const b=Math.ceil(G.count);
    if(b!==a&&b>0&&b<4){toast(b,'big');SFX.count()}
    if(G.count<=0){toast('出發！','big');SFX.go();G.boost=1;burst(0,.6,-2,16,'puff',[[1,1,1]],3,.8,.5);drive()}
  }
  let want={title:24,count:0,drive:G.boost?BOOST:CRUISE,ask:SLOW,feedback:12,final:Math.min(70,Math.max(0,(G.endAt-G.pos)*1.3+3)),end:0}[G.mode];
  if(G.hit)want*=.45;
  G.v=ease(G.v,want,dt*(G.mode==='final'||G.mode==='end'?5:want>G.v?2.4:3));
  G.pos+=G.v*dt;
  const px=G.x;G.x=ease(G.x,(G.lane-1)*LW,dt*8.5);G.vx=ease(G.vx,(G.x-px)/Math.max(dt,.001),dt*14);
  const zn=zoneAt(G.pos+12);if(zn!==G.zone){G.zone=zn;if(G.mode!=='title')toast(ZONES[zn].name)}
  const z=ZONES[zn];for(const k of['top','low','amb','gnd','sun','disc','hill','cloud'])for(let j=0;j<3;j++)env[k][j]=ease(env[k][j],z[k][j],dt*1.3);env.wet=ease(env.wet,z.wet,dt*1.3);
  if(G.zone==='颱風淹水'&&!calm&&Math.random()<dt*.16)G.flash=.55;
  // 隊友
  RV.forEach((r,j)=>{
    const ahead=G.rank-1-j,sp=G.mode==='final'||G.mode==='end'?6.5:G.mode==='count'?6.5:14;
    const fin=G.mode==='end'||(G.mode==='final'&&G.endAt-G.pos<70),goal=G.mode==='title'?[7,-7,-13][j]:fin?[2.5,2.5,8][j]:ahead>0?sp*ahead+(G.mode==='ask'?3:0):sp*(ahead-1)-3;
    r.off+=clamp(goal-r.off,-13*dt,13*dt);
    if(fin);else if(r.off<21&&r.off>-7&&r.lane===G.lane&&G.mode!=='title'&&G.mode!=='count')r.lane=G.lane===1?(j&1?0:2):G.lane===0?(j&1?1:2):(j&1?1:0);
    else if(Math.random()<dt*.22&&r.off>21&&G.mode==='drive')r.lane=Math.random()*3|0;
    if(G.mode==='title')r.lane=[0,2,0][j];
    const q=r.x;r.x=ease(r.x,fin?[-4.4,4.4,2.2][j]:(r.lane-1)*LW,dt*(fin?2.5:5));r.vx=ease(r.vx,(r.x-q)/Math.max(dt,.001),dt*12);
  });
  // 撿東西
  for(const o of G.objs){
    if(o.done||o.lane===undefined||o.z>G.pos+1.2)continue;o.done=true;if(o.lane!==G.lane)continue;
    const x=(o.lane-1)*LW;
    if(o.k==='star'){o.gone=1;G.stars++;SFX.star();burst(x,1.2,o.z,6,'spark',[[1,.85,.25]],4,.4,.12)}
    else if(o.k==='crate'){o.gone=1;G.stars+=3;SFX.crate();burst(x,1.4,o.z,22,'cube',PARTY,6,1,.24);toast('星星 +3')}
    else if(o.k==='pad'){G.boost=Math.max(G.boost,1.3);SFX.boost()}
    else if(o.k==='cone'){o.gone=1;G.hit=.9;G.shake=1;SFX.bump();burst(x,.8,o.z,12,'puff',[[.9,.9,.92],[1,.6,.3]],4,.7,.35);G.flyCone={x,z:o.z,y:.6,vx:(Math.random()-.5)*14,vy:11,t:0}}
    $('starN').textContent=G.stars;
  }
  G.objs=G.objs.filter(o=>!o.gone&&o.z+(o.len||0)>G.pos-26);
  if(G.flyCone){const f=G.flyCone;f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy-=22*dt;f.z+=G.v*.8*dt;if(f.t>1.4)G.flyCone=null}
  // 粒子
  if(G.boost&&G.mode!=='title')for(const s of[-1,1])if(G.parts.length<240)G.parts.push({x:G.x+s*.42,y:.95,z:G.pos-2,vx:0,vy:.5,vz:G.v*.55,life:.25,max:.25,size:.26,c:Math.random()<.5?[1,.75,.2]:[1,.4,.1],m:'spark',g:0,r:0});
  if(G.zone==='火災'&&Math.random()<dt*16&&G.parts.length<200)G.parts.push({x:(Math.random()-.5)*50,y:Math.random()*4,z:G.pos+10+Math.random()*70,vx:Math.random()*2-1,vy:2+Math.random()*2,vz:0,life:3,max:3,size:.09,c:[1,.55,.15],m:'spark',g:-.5,r:0});
  if(G.mode==='end'&&!calm&&Math.random()<dt*3)burst((Math.random()-.5)*16,9+Math.random()*4,G.pos+6+Math.random()*8,16,'cube',PARTY,5,2.6,.26,.4);
  for(const p of G.parts){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;p.r+=dt*7;if(p.m==='cube'){p.vy=Math.max(p.vy,-3.5);p.vx*=1-dt}if(p.y<.1&&p.g>0){p.y=.1;p.vy*=-.3}}
  G.parts=G.parts.filter(p=>p.life>0);
  if(G.mode==='drive'&&G.pos>G.askAt)ask();
  else if(G.mode==='ask'){$('time').firstChild.style.transform=`scaleX(${clamp((G.gate.z-G.pos)/(G.gate.z-G.askFrom),0,1)})`;if(G.pos>=G.gate.z-.5)answer()}
  else if(G.mode==='feedback'&&G.fbT>0&&(G.fbT-=dt)<=0){show('fb',true);$('next').focus({preventScroll:true})}
  else if(G.mode==='final'&&G.pos>G.endAt-1.5)finish();
  else if(G.mode==='end'&&$('end').hidden&&(G.endT+=dt)>2.4){show('end',true);$('end').scrollTop=0;$('again').focus({preventScroll:true})}
}
