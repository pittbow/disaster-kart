/* ===== 擺放畫面 ===== */
const PASTEL=[0xffd9a0,0xffb8a6,0xbfe3f5,0xd9cdf5,0xc9ecc0,0xfff0b8].map(hex),BRICKS=[0xd98a6a,0xc9b6d9,0x9fb6cf,0xe6c39a,0x8f86b5].map(hex),FLAGS=[0xff5a4a,0x2f8fe0,0xffc62e,0x35b06a].map(hex);
const pickC=(a,h)=>a[Math.floor(h*997)%a.length];
function scenery(z0,z1){
  const p=G.pos,T=G.time,each=(gap,seed,fn)=>{for(let i=Math.floor((p+z1)/gap);i*gap>=p+z0;i--){const z=i*gap;for(const s of[-1,1])fn(zoneAt(z),z-p,s,hash(i*2.7+s*13.3+seed),hash(i*5.1+s*3.7+seed*2),i)}};
  const face=s=>s>0?0:Math.PI;
  each(6,1,(t,z,s,h,n,i)=>{                   // 路邊
    const x=s*(8.9+n*.4),f=face(s);
    if(t==='地震'){if(i%5===0)put(X.lamp,s*8.9,0,z,f,0,0,1,1,1,FLAGS[(i/5&3)]);else if(h<.4)put(X.fence,s*8.6,0,z);else if(h<.56)put(X.tyres,s*8.7,0,z);else if(h<.72)put(X.flower,x,.05,z,n*6,0,0,1.5);else if(h<.8)put(X.mail,s*9.4,0,z,f);else if(h<.86)put(X.pole,s*10.6,0,z,f);else put(X.bush,s*10.2,0,z,n*6);if(h>.9)put(X.crack,s*8.8,0,z)}
    else if(t==='颱風淹水'){if(s<0){if(i%5===0)put(X.lamp,-8.9,0,z,f,0,0,1,1,1,FLAGS[1]);else if(h<.42)put(X.sand,-8.8,0,z);else if(h<.7)put(X.palm,-9.6,0,z,n*6,0,0,.95,.95,.95,WHITE,1.1)}
      else{put(X.tetra,14.8+n,-.7,z,n*6,0,0,.95);put(X.tetra,17+h,-1.3,z+2.6,h*6,0,0,1.05);if(h<.3)put(X.palm,10.6,0,z,n*6,0,0,1.05,1.05,1.05,WHITE,1.2);else if(h<.6)put(X.rail,8.7,0,z)}}
    else if(t==='土石流'){if(h<.5)put(X.rail,s*8.6,0,z);else if(h<.64)put(X.rock,s*9.4,0,z,n*6);else if(h<.74)put(X.warn,s*9.3,0,z,0,0,0,1.1);else if(h<.8)put(X.gauge,s*9.3,0,z);else if(h<.9)put(X.logs,s*10,0,z,n*.5);else put(X.flower,x,.05,z,n*6,0,0,1.4)}
    else{if(i%5===0)put(X.lamp,s*8.9,.1,z,f,0,0,1,1,1,FLAGS[0]);else if(h<.2)put(X.hydrant,s*8.8,.1,z);else if(h<.3)put(X.exitSign,s*10,.1,z);else if(h<.6)put(X.bush,s*13,.1,z,n*6);else if(h<.72)put(X.flower,s*13,.1,z,n*6,0,0,1.6);else if(h<.8)put(X.tyres,s*8.7,.05,z)}
  });
  each(10,2,(t,z,s,h,n,i)=>{                  // 第一排建築
    const f=face(s);if(inSlot(t,z+p,s)||busy(z+p,4))return;
    if(t==='地震'){const x=s*(15+n*1.5);if(i%17===3&&s<0){put(X.school,-20,0,z,f);return}if(i%17===4&&s<0||i%17===2&&s<0)return;if(h<.36)put(X.house,x,0,z,f,0,0,1,1,1,pickC(PASTEL,n));else if(h<.6)put(X.shop,x,0,z,f,0,0,1,1,1,pickC(PASTEL,n));else if(h<.76)put(X.flat,x+s,0,z,f,0,0,1,1,1,pickC(PASTEL,n));else put(X.tree,x,0,z,n*6,0,0,1.25+h*.3,undefined,undefined,WHITE,.12)}
    else if(t==='颱風淹水'){if(s<0){if(h<.42)put(X.hut,-16-n*2,0,z,f,0,0,1.15,1.15,1.15,pickC(PASTEL,n));else if(h<.56)put(X.house,-16,0,z,f,0,0,1,1,1,pickC(PASTEL,n));else put(X.palm,-14-n*6,0,z,n*6,0,0,1.2+n*.4,undefined,undefined,WHITE,1.1)}
      else if(h<.2)put(X.boat,34+n*30,-1+Math.sin(T*1.6+i)*.45,z,n*6,Math.sin(T*1.3+i)*.09,Math.cos(T*1.1+i)*.12,1.5,1.5,1.5,pickC(FLAGS,n));
      if(s>0&&i%18===5){put(X.light,30,-.6,z);put(X.ray,30,14.7,z,T*1.4)}}
    else if(t==='土石流'){if(s>0){if(i%2)put(X.cliff,24+n*3,-.5,z,Math.PI+n*.5,0,0,1,1+h*.5,1);else put(X.pine,13+n*3,0,z,n*6,0,0,1.1+n*.5,undefined,undefined,WHITE,.1)}
      else{if(h<.5)put(X.pine,-22-n*4,0,z,n*6,0,0,1.2+n*.6,undefined,undefined,WHITE,.1);if(i%3===0){const roll=(T*9+i*37)%60-30;put(X.boulder,-15.8+Math.sin(i*4)*1.6,1.1+Math.abs(Math.sin(T*5+i))*.5,z-roll,n,-T*5,0,.75+h*.6)}if(h>.72)put(X.rock,-11.2,0,z,n*6,0,0,1.3)}}
    else{const x=s*19;if(i%11===4&&s>0){put(X.truck,12,.05,z,Math.PI+.12,0,0,1.15);put(X.spark,11.2,3.6,z+2.9,0,0,0,.3,.3,.3,Math.sin(T*9)>0?[1,.2,.15]:[.2,.45,1])}
      if(i%7===2){put(X.burnt,x,0,z,f);for(let k=0;k<3;k++){const w=.8+.35*Math.sin(T*(9+k)+i+k*2);put(X.flame,x-s*3.7,4.2+k*2.7,z+(k%3-1)*2.6,T*3+k,0,0,1.25,1.5*w,1.25)}put(X.flame,x,12.2,z,T*2,0,0,3,3.4+Math.sin(T*8)*.5,3);
        for(let k=0;k<5;k++){const a=(T*.35+k/5)%1;put(X.puff,x+a*7+Math.sin(k*9)*.8,14.5+a*20,z,k,0,0,1.4+a*4.2,undefined,undefined,[.42-.12*a,.36-.08*a,.42-.05*a])}}
      else if(h<.5)put(X.brick,x-s*.5,0,z,f,0,0,1,1,1,pickC(BRICKS,n));else if(h<.8)put(X.tower,x+s,0,z,f,0,0,1,.75+n*.4,1,pickC(BRICKS,n));else put(X.tree,s*15.5,0,z,n*6,0,0,1.3,undefined,undefined,[1,1,1],.1)}
  });
  each(16,3,(t,z,s,h,n,i)=>{                  // 後排
    const f=face(s);
    if(t==='地震')h<.45?put(X.flat,s*(30+n*14),0,z,f,0,0,1.2,1.1+h,1.2,pickC(PASTEL,n)):put(X.tree,s*(25+n*18),0,z,n*6,0,0,1.8+h,undefined,undefined,WHITE,.1);
    else if(t==='颱風淹水'){if(s<0)h<.4?put(X.house,-28-n*10,0,z,f,0,0,1.1,1.1,1.1,pickC(PASTEL,h)):put(X.tree,-26-n*18,0,z,n*6,0,0,1.6+h,undefined,undefined,WHITE,.7)}
    else if(t==='土石流')s>0?put(X.cliff,42+n*12,0,z,Math.PI+h,0,0,1.7,2+h,1.7):put(X.cliff,-34-n*12,0,z,h*.5,0,0,1.5,1.6+h*1.4,1.5);
    else put(X.tower,s*(32+n*16),0,z,f,0,0,1.25,1.2+h*.9,1.25,pickC(BRICKS,n));
  });
}
function kart(x,z,vx,head,c,{hop=0,boost=0,hit=0,me=0,ph=0,turn=0}={}){
  const T=G.time,ry=turn+clamp(vx*.028,-.38,.38)+(hit?Math.sin(hit*14)*.35*hit:0),rz=clamp(-vx*.012,-.16,.16),y=Math.sin(hop*Math.PI)*.42+(calm?0:Math.sin(T*31+ph)*.018*Math.min(1,G.v/30)),rx=boost?-.07:0;
  put(X.kart,x,y,z,ry,rx,rz,1,1,1,c);put(X[head],x,y+(turn?Math.abs(Math.sin(T*6+ph))*.22:0),z,turn+(ry-turn)*.55,rx+Math.sin(T*6+ph)*.012,rz*1.7,1);
  const cs=Math.cos(ry),sn=Math.sin(ry),sp=(G.pos/.5)%TAU;
  for(const s of[-1,1]){put(X.wheel,x+s*.98*cs+1.12*sn,y*.6+.5,z-s*.98*sn+1.12*cs,ry*2.1,sp,0);put(X.wheel,x+s*1.02*cs-1.12*sn,y*.6+.58,z-s*1.02*sn-1.12*cs,ry,sp,0,1.16);
    const on=(Math.sin(T*8+ph)*s)>0;put(X.beacon,x+s*.98*cs-.6*sn,y+1.02,z-s*.98*sn-.6*cs,0,0,0,1,1,1,on?(s>0?[.25,.6,1]:[1,.25,.2]):(s>0?[.08,.18,.4]:[.4,.08,.07]))}
  put(X.flag,x+.72*cs-1.35*sn,y+2.15,z-.72*sn-1.35*cs,Math.PI/2+ry+Math.sin(T*11+ph)*.35,0,0,1,1,1,c);
  if(boost)for(const s of[-1,1])put(X.flame,x+s*.42*cs-2*sn,y+.98,z-s*.42*sn-2*cs,ry,-1.45,0,.62,1+Math.sin(T*50+s)*.3,.62);
}
function draw(dt){
  const T=G.time,p=G.pos,title=G.mode==='title',back=title?-150:-26,front=title?60:VIEW;
  for(let i=Math.floor((p+back)/CH);i*CH<p+front+4;i++){
    const z=i*CH-p,t=zoneAt(i*CH+CH/2);put(X.road,0,0,z);
    if(t==='地震')put(X.gTown,0,0,z);else if(t==='颱風淹水'){put(X.gCoast,0,0,z);put(X.sea,0,0,z)}else if(t==='土石流'){put(X.gMount,0,0,z);put(X.mud,0,0,z)}else put(X.gCity,0,0,z);
  }
  scenery(back,front);scenes(back,front);
  // 遠景
  if(!title||1){const far=title?-150:236;for(let i=-4;i<=4;i++)put(X.hill,i*46+Math.sin(i*5)*12-((p*.02)%46),-16-(G.zone==='颱風淹水'?8:0),far+Math.sin(i*3)*8,i,0,0,34+hash(i+9)*14,(G.zone==='土石流'?62:38)+hash(i)*18,22,env.hill,0,0,.5);
    for(let i=0;i<9;i++){const x=((i*47+T*(G.zone==='颱風淹水'?9:1.6)+400)%330)-165;put(X.cloud,x,34+hash(i)*34,title?-120-hash(i+3)*30:150+hash(i+3)*70,0,0,0,1.1+hash(i+5)*1.1,undefined,undefined,env.cloud,0,0,.22)}
    if(G.zone==='地震'||title)for(let i=0;i<4;i++)put(X.balloon,[-34,30,-58,52][i],20+i*4+Math.sin(T*.6+i)*2,(title?-70-i*16:90+i*34),T*.1+i,0,0,1,1,1,FLAGS[i],0,1,.8)}
  for(const o of G.objs){
    const z=o.z-p;if(z>front||(o.k==='gate'&&z<-2.5))continue;const x=((o.lane??1)-1)*LW;
    if(o.k==='span')drawSpan(o,z);
    else if(o.k==='star')put(X.star,x,1.25+Math.sin(T*4+o.z)*.14,z,T*3.2+o.z*.1);
    else if(o.k==='crate')put(X.crate,x,1.3+Math.sin(T*3)*.16,z,T*1.5,.2,0,1,1,1,[1,.42+.2*Math.sin(T*3),.15]);
    else if(o.k==='cone')put(X.cone,x,.07,z);
    else if(o.k==='pad')put(X.pad,x,0,z,0,0,0,1,1,1,Math.sin(T*14)>0?[1,.85,.2]:[1,.5,.1]);
    else if(o.k==='banner'){for(const s of[-1,1]){put(X.lamp,s*8.6,0,z,s>0?0:Math.PI,0,0,1,1.35,1,FLAGS[2])}put(X.sStart,0,8.4,z,0,0,0,1.25);put(X.checker,0,0,z);for(let i=-5;i<=5;i++)put(X.flag,i*1.5+.35,6.4-Math.abs(i)*.02,z,0,0,-Math.PI/2,.9,.9,.9,FLAGS[(i+8)%4])}
    else if(o.k==='arch'){put(X.arch,0,0,z,0,0,0,1,1,1,ZONES[o.t].tint);put(X['s'+o.t],0,9.7+Math.sin(T*1.5)*.1,z-1.3)}
    else if(o.k==='gate'){put(X.gate,0,0,z);for(let i=0;i<3;i++){const on=i===G.lane&&G.mode==='ask';put(X['sym'+i],(i-1)*LW,5.75,z-.5,on?Math.sin(T*5)*.5:0,0,0,on?1.12+Math.sin(T*8)*.1:.95);if(G.mode==='ask'&&z>4)for(let k=0;k<4;k++)put(X.beam,(i-1)*LW,0,z-k*9-((T*-7)%9+9)%9,0,0,0,.94,1,.24,BEAMS[i].map(c=>c*(on?1:.55)))}}
    else if(o.k==='shelter'){put(X.shelter,0,0,z);for(const s of[-1,1])for(let k=0;k<3;k++)put(X.tree,s*(11+k*5),0,z-9-k*2,k,0,0,1.2)}
  }
  if(G.flyCone){const f=G.flyCone;put(X.cone,f.x,f.y,f.z-p,f.t*4,f.t*9,f.t*5)}
  const spin=k=>{if(G.mode!=='end')return 0;const u=clamp((G.endT-.2-k*.12)/.9,0,1);return u*u*(3-2*u)*(Math.PI+[-.12,-.35,.35,.1][k])};
  kart(G.x,0,G.vx,'bear',ME,{hop:G.hop,boost:G.boost&&!title,hit:G.hit,me:1,turn:spin(0)});
  RV.forEach((r,i)=>{if(r.off>back&&r.off<front)kart(r.x,r.off,r.vx,r.head,r.c,{ph:i*2+1,turn:spin(i+1)})});
  for(const q of G.parts){const k=q.m==='puff'?q.size*(1.6-q.life/q.max):q.m==='cube'?q.size*Math.min(1,q.life*2):q.size*q.life/q.max;q.m==='cube'?put(X.cube,q.x,q.y,q.z-p,q.r,q.r*1.3,0,k,k*.7,k*.12,q.c):put(X[q.m],q.x,q.y,q.z-p,0,0,0,k,k,k,q.c)}
  if(env.wet>.5&&!title){const w=(env.wet-.5)*2;for(let i=0;i<110*w;i++){const t=(hash(i)+(calm?0:T*(1.5+hash(i+5)*.5)))%1,z=hash(i+50)*42-6;put(X.spark,(hash(i+20)-.5)*46-t*4+G.x*.5,17-t*17,z,0,0,-.18,.022,.75,.022,[.72,.84,.95])}}

  // 攝影機
  const asp=cv.width/cv.height,port=asp<.85;let cam;
  if(title){const a=Math.sin(T*.22)*.35+.5;cam={eye:[Math.sin(a)*8.2+(port?0:-1.5),port?3.6:2.9,Math.cos(a)*8.6+2],target:[port?-.2:-.4,port?2.6:1.5,-1.5],tan:port?.74:.5}}
  else{
    const D=port?11.6:asp<1.5?10:9.2,h=port?6.3:4.9,k=G.boost?1.12:1,cx=G.x*.5,sh=calm?0:G.shake;
    G.kick=ease(G.kick||1,k,dt*4);
    cam={eye:[cx+Math.sin(T*47)*.14*sh,h+Math.cos(T*53)*.14*sh,-D],target:[cx*.72,port?1.5:1.7,port?16:14],tan:(port?clamp(.35/asp,.6,.8):asp<1.5?.6:.52)*G.kick,roll:calm?0:G.vx*.0022};
    if(G.mode==='count'){const u=clamp((G.count-1)/2.6,0,1),e=u*u*(3-2*u);cam.eye=cam.eye.map((t,i)=>t+([9,2.2,6][i]-t)*e);cam.target=cam.target.map((t,i)=>t+([0,1.6,1][i]-t)*e)}
    if(G.mode==='end'){const u=clamp(G.endT/2.2,0,1),e=u*u*(3-2*u),q=port?[1.2,4.2,-13]:[1.6,3.4,-9.5];cam.eye=cam.eye.map((t,i)=>t+(q[i]-t)*e);cam.target=cam.target.map((t,i)=>t+([0,port?1.8:2.9,12][i]-t)*e)}
  }
  const front2=title;env.lz=ease(env.lz??-.45,front2?.6:-.45,dt*2);
  render(cam,{...env,L:[-.5,.78,env.lz],center:[0,0,title?-14:24],radius:title?40:46,T,pos:p,bend:title?[.0009,-.0004]:[Math.sin(p/310)*.0011+Math.sin(p/127)*.0004,-.00042+Math.sin(p/230)*.00022],fog:title?[60,150]:[105,250],flash:G.flash});
  $('lines').style.opacity=calm||title?0:clamp(G.boost*1.4,0,.8);
}
