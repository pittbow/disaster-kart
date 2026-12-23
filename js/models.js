/* ===== 模型 ===== */
const X={};                                  // 所有模型
const FINE=new Set(['kart','wheel','beacon','bear','cat','pango','magpie','star','crate','cone','gate','arch','balloon','hill','cloud','shelter']);   // 主角與大型物件保持精細
const mk=(name,fn,noShadow)=>{
  Mesh.fine=FINE.has(name);const m=new Mesh();fn(m);m.done();m.noShadow=!!noShadow;X[name]=m;
  if(!noShadow&&!['balloon','hill','cloud','shelter','arch'].includes(name)&&name[0]!=='s'||name==='shop'||name==='school'||name==='star'||name==='stall'){Mesh.fine=false;Mesh.lod=1;const l=new Mesh();fn(l);Mesh.lod=0;l.done();l.noShadow=true;m.lo=l}
};
const {GLOSS,GLOW,WATER,ROAD,GRASS}=MAT,CH=24;
const PG={mat:GLOSS,paint:1},GL={mat:GLOSS},EM={mat:GLOW},EP={mat:GLOW,paint:1},PT={paint:1};

function buildModels(){
  /* --- 賽道與地面（每段 24 公尺） --- */
  mk('road',b=>{
    b.plane(-6.7,6.7,.06,.06,0,CH,12,0x59616f,{mat:ROAD});
    for(const s of[-1,1]){
      for(let i=0;i<8;i++)b.rbox(s*7.05,.14,i*3+1.5,.95,.42,2.98,.14,i&1?0xffffff:0xf0452f,GL);
      b.plane(s*6.35-.09,s*6.35+.09,.075,.075,0,CH,12,0xffffff);
    }
    for(const x of[-2,2])for(let i=0;i<3;i++)b.plane(x-.11,x+.11,.075,.075,i*8+1,i*8+5.5,3,0xffffff);
  },true);
  mk('gTown',b=>{b.plane(-140,140,0,0,0,CH,8,0x6cc04a,{mat:GRASS});for(const s of[-1,1])b.plane(s*9.2-1.6,s*9.2+1.6,.05,.05,0,CH,8,0xe9d3a4,{mat:ROAD})},true);
  mk('gCoast',b=>{b.plane(-140,11,0,0,0,CH,8,0x5fae62,{mat:GRASS});b.plane(11,17,0,-.5,0,CH,8,0xf0d9a0,{mat:ROAD});b.plane(17,25,-.5,-3,0,CH,8,0xdcc083,{mat:ROAD});b.plane(-10.6,-7.6,.05,.05,0,CH,8,0xe6d2a6,{mat:ROAD})},true);
  mk('sea',b=>b.plane(16,170,-.95,-.95,0,CH,8,0x1c86a8,{mat:WATER}),true);
  mk('gMount',b=>{b.plane(-140,140,0,0,0,CH,8,0x86a64a,{mat:GRASS});for(const s of[-1,1])b.plane(s*9-1.5,s*9+1.5,.05,.05,0,CH,8,0xb08a5a,{mat:ROAD})},true);
  mk('mud',b=>b.plane(-19.5,-12,.09,.09,0,CH,8,0x8a5a30,{mat:WATER}),true);
  mk('gCity',b=>{b.plane(-140,140,0,0,0,CH,8,0x8a93a0,{mat:ROAD});for(const s of[-1,1]){b.plane(s*9.6-2,s*9.6+2,.12,.12,0,CH,8,0xd3c9bd,{mat:ROAD});b.plane(s*13-1.4,s*13+1.4,.1,.1,0,CH,8,0x7fb255,{mat:GRASS})}},true);

  /* --- 卡丁車 --- */
  mk('kart',b=>{
    b.rbox(0,.52,0,1.7,.32,3.1,.14,0xffffff,PG);
    b.rbox(0,.66,1.35,1.25,.46,1.2,.22,0xffffff,PG);b.rbox(0,.42,1.95,1.9,.26,.36,.12,0xffffff,GL);
    b.rbox(0,.93,1.2,.34,.06,.95,.03,0xffffff,GL);
    for(const s of[-1,1]){b.rbox(s*.98,.62,-.05,.5,.5,1.55,.2,0xffffff,GL);b.rbox(s*1.2,.64,-.05,.1,.18,1.3,.05,0xffffff,PG);
      b.ball(s*.42,.74,1.92,.15,.15,.1,0xfff3b0,EM);
      b.cyl(s*.42,.86,-1.72,.17,.21,.62,0xc9d1d6,{...GL,rot:[-1.25,0,0]});b.cyl(s*.42,.96,-2.02,.13,.13,.05,0x2a2d33,{rot:[-1.25,0,0]});
      b.rbox(s*.78,.55,-1.83,.32,.18,.08,.04,0xff3026,EM)}
    b.rbox(0,.86,-1.2,1.35,.62,.72,.18,0x39424e,GL);b.rbox(0,.45,-1.72,1.95,.3,.3,.13,0xffffff,GL);
    b.rbox(0,1.02,-1.58,.66,.56,.12,.06,0x00a06a,GL);b.rbox(0,1.02,-1.66,.13,.4,.06,.03,0xffffff,EM);b.rbox(0,1.02,-1.66,.4,.13,.06,.03,0xffffff,EM);
    b.rbox(0,1.12,-.78,1,.95,.26,.12,0x2c333d,GL);b.torus(0,1.22,.62,.3,.055,0x23272e,{rot:[.5,0,0]});
    b.cyl(.72,1.5,-1.35,.025,.02,1.5,0xe8eef0);
  });
  mk('flag',b=>b.prism(.42,0,0,[[-.4,-.24],[.4,0],[-.4,.24]],.05,0xffffff,PT));
  mk('wheel',b=>{b.cyl(0,0,0,.5,.5,.46,0x262a31,{rot:[0,0,Math.PI/2],seg:18});b.torus(-.2,0,0,.4,.11,0x262a31,{rot:[0,Math.PI/2,0]});b.torus(.2,0,0,.4,.11,0x262a31,{rot:[0,Math.PI/2,0]});
    for(const s of[-1,1]){b.cyl(s*.235,0,0,.27,.27,.04,0xffd23f,{...GL,rot:[0,0,Math.PI/2]});b.box(s*.262,0,0,.02,.44,.1,0xffffff);b.box(s*.262,0,0,.02,.1,.44,0xffffff)}});
  mk('beacon',b=>b.ball(0,0,0,.17,.2,.17,0xffffff,EP));
  /* --- 駕駛（原創角色） --- */
  const body=(b,c,vest)=>{b.ball(0,1.32,-.22,.48,.56,.4,c);b.ball(0,1.28,-.23,.5,.42,.43,vest,GL);for(const s of[-1,1]){b.ball(s*.45,1.36,.1,.16,.17,.42,c,{rot:[.25,-s*.35,0]});b.ball(s*.26,1.22,.52,.14,.14,.14,0xffffff)}};
  const helmet=(b,c)=>{b.ball(0,2.12,-.14,.66,.62,.66,c,{...GL,half:1,seg:20});b.torus(0,2.12,-.14,.65,.06,0xffffff,{rot:[Math.PI/2,0,0],...GL});b.rbox(0,2.72,-.14,.2,.1,.8,.05,0xffffff,GL)};
  const eyes=(b,y,z,x=.21,r=.1)=>{for(const s of[-1,1]){b.ball(s*x,y,z,r,r*1.25,r*.6,0xffffff,GL);b.ball(s*x*.95,y-.01,z+.05,r*.6,r*.8,r*.4,0x15181d,GL)}};
  mk('bear',b=>{body(b,0x24262c,0xff7a1f);b.prism(0,1.42,.2,[[-.26,.2],[-.1,-.02],[0,-.12],[.1,-.02],[.26,.2],[0,.02]],.06,0xfff6dc);
    b.ball(0,2.06,-.1,.6,.56,.56,0x24262c);b.ball(0,1.93,.38,.25,.2,.2,0xc9a880);b.ball(0,2.01,.55,.09,.07,.06,0x111318,GL);eyes(b,2.12,.4);helmet(b,0xff7a1f);
    for(const s of[-1,1]){b.ball(s*.5,2.62,-.14,.2,.21,.11,0x24262c);b.ball(s*.5,2.62,-.05,.11,.12,.06,0x8a6a55)}});
  mk('cat',b=>{body(b,0xc99a5b,0x2f7be0);b.ball(0,2.06,-.1,.58,.54,.54,0xcfa264);b.ball(0,1.93,.36,.24,.18,.18,0xfff4e2);b.ball(0,1.99,.52,.06,.05,.04,0xe07a7a);eyes(b,2.12,.4);helmet(b,0x2f7be0);
    for(const s of[-1,1]){b.cyl(s*.46,2.66,-.14,.2,.02,.42,0xa87840,{seg:8,rot:[0,0,-s*.25]});b.ball(s*.49,2.66,-.27,.09,.12,.05,0xffffff);b.box(s*.12,2.4,.4,.06,.2,.04,0x5d3f20)}
    b.ball(0,1.2,-.95,.12,.5,.12,0xa87840,{rot:[-.3,0,.3]})});
  mk('pango',b=>{body(b,0x9a7048,0x35b06a);b.ball(0,2.04,-.1,.52,.5,.52,0xa87c50);b.cyl(0,1.92,.55,.2,.09,.7,0xd9b48a,{rot:[Math.PI/2+.1,0,0]});b.ball(0,1.89,.9,.09,.08,.07,0x2a211a);eyes(b,2.1,.36);helmet(b,0x35b06a);
    for(let r=0;r<3;r++)for(let i=-1;i<2;i++)b.cyl(i*.25+(r&1)*.12-.06,1.7-r*.3,-.62-r*.05,.17,.02,.34,0x7d5733,{seg:6,rot:[-2.3,0,0]})});
  mk('magpie',b=>{body(b,0x2a62c9,0xe8418a);b.ball(0,2.05,-.1,.54,.52,.52,0x1a1d28);b.cyl(0,1.95,.58,.13,.02,.5,0xff4030,{...GL,rot:[Math.PI/2,0,0]});eyes(b,2.12,.36,.2,.1);helmet(b,0xe8418a);
    for(let i=-1;i<2;i++)b.ball(i*.14,1.15,-1.05,.09,.06,.62,i?0x2a62c9:0xffffff,{rot:[.35,i*.12,0]})});

  /* --- 道具 --- */
  mk('star',b=>{const p=[];for(let i=0;i<5;i++){const a=i*TAU/5+Math.PI/2,c=Math.cos(a)*.75,s=Math.sin(a)*.75,l=a-TAU/10,r=a+TAU/10;b.prism(0,0,0,[[0,0],[Math.cos(l)*.36,Math.sin(l)*.36],[c,s],[Math.cos(r)*.36,Math.sin(r)*.36]],.3,0xffd02e,GL)}b.ball(0,0,0,.36,.36,.24,0xffe682,GL);for(const s of[-1,1])for(const z of[-1,1])b.ball(s*.13,.05,z*.22,.05,.1,.04,0x3a2a08)});
  mk('crate',b=>{b.rbox(0,0,0,1.35,1.35,1.35,.2,0xffffff,PG);for(const s of[-1,1]){b.rbox(0,0,s*.7,.24,.78,.08,.04,0xffffff,EM);b.rbox(0,0,s*.7,.78,.24,.08,.04,0xffffff,EM);b.rbox(s*.7,0,0,.08,.78,.24,.04,0xffffff,EM);b.rbox(s*.7,0,0,.08,.24,.78,.04,0xffffff,EM)}for(const x of[-1,1])for(const y of[-1,1]){b.rbox(x*.62,y*.62,0,.2,.2,1.46,.08,0xffffff,GL);b.rbox(0,y*.62,x*.62,1.46,.2,.2,.08,0xffffff,GL);b.rbox(x*.62,0,y*.62,.2,1.46,.2,.08,0xffffff,GL)}});
  mk('cone',b=>{b.rbox(0,.1,0,1.15,.2,1.15,.08,0x2d3138);b.cyl(0,.75,0,.42,.1,1.2,0xff6a1a,GL);b.cyl(0,.72,0,.345,.24,.32,0xffffff,GL);b.cyl(0,1.14,0,.21,.15,.18,0xffffff,GL)});
  mk('pad',b=>{b.rbox(0,.09,0,3.1,.08,5,.04,0x20408f,GL);for(let i=0;i<3;i++)for(const s of[-1,1])b.box(s*.58,.16,i*1.45-1.35,1.35,.05,.42,0xffffff,{...EP,rot:[0,s*.62,0]})},true);
  mk('cube',b=>b.box(0,0,0,1,1,1,0xffffff,PT),true);
  mk('puff',b=>b.ball(0,0,0,1,1,1,0xffffff,{...PT,seg:9,ring:6}),true);
  mk('spark',b=>b.ball(0,0,0,1,1,1,0xffffff,{...EP,seg:6,ring:4}),true);
  mk('flame',b=>{b.cyl(0,.5,0,.42,.02,1.4,0xff7a14,{...EM,seg:9});b.cyl(0,.35,.05,.28,.02,.95,0xffd64a,{...EM,seg:8});b.cyl(.22,.3,0,.24,.01,.8,0xff5a10,{...EM,seg:7,rot:[0,0,-.3]});b.cyl(-.22,.25,0,.22,.01,.7,0xff5a10,{...EM,seg:7,rot:[0,0,.3]})},true);

  /* --- 答案門 --- */
  mk('gate',b=>{
    for(const x of[-6.9,-2,2,6.9]){b.cyl(x,2.6,0,.26,.2,5.2,0xffffff,GL);b.cyl(x,.35,0,.5,.42,.7,0x00805a,GL);b.ball(x,5.9+.75,0,.3,.3,.3,0xffd23f,GL)}
    b.rbox(0,5.75,0,14.6,1.7,.55,.22,0x00805a,GL);b.rbox(0,6.52,0,14.8,.16,.66,.07,0xffffff,GL);b.rbox(0,4.98,0,14.8,.16,.66,.07,0xffffff,GL);
    for(const x of[-4,0,4])b.rbox(x,5.75,-.28,2.2,1.32,.1,.05,0x00503a);
  });
  mk('sym0',b=>b.cyl(0,0,0,.52,.52,.3,0xffd23f,{mat:GLOW,rot:[Math.PI/2,0,0],seg:24}));
  mk('sym1',b=>b.prism(0,-.05,0,[[-.62,-.48],[.62,-.48],[0,.62]],.3,0xff7a54,EM));
  mk('sym2',b=>b.rbox(0,0,0,.96,.96,.3,.05,0x5ccaff,EM));
  mk('beam',b=>b.plane(-1.85,1.85,.1,.1,-7,0,3,0xffffff,EP),true);
  mk('arch',b=>{                                              // 場景入口充氣拱門
    for(let i=0;i<=16;i++){const a=i/16*Math.PI,c=Math.cos(a)*9.3,s=Math.sin(a)*7.6+.6;b.ball(c,s,0,1.15,1.15,1.15,i&1?0xffffff:0xf3f3f3,i&1?GL:PG)}
    for(const s of[-1,1])b.rbox(s*9.3,.5,0,2.6,1,2.6,.3,0xffffff,PG)});
  const sign=(k,s)=>mk(k,b=>{b.rbox(0,0,0,s.length*1.75+1.4,2.5,.5,.24,0xffffff,GL);b.rbox(0,0,-.22,s.length*1.75+.9,2.05,.22,.1,0x143b63,GL);b.text(s,0,.02,-.4,1.6,0xffffff,EM)});
  sign('s地震','地震小鎮');sign('s颱風淹水','颱風海岸');sign('s土石流','土石山谷');sign('s火災','火場城市');sign('sStart','防災賽車');
  mk('checker',b=>{for(let i=0;i<14;i++)for(let j=0;j<3;j++)b.plane(-6.65+i*.95,-5.7+i*.95,.085,.085,j*.95,j*.95+.95,1,(i+j)&1?0xffffff:0x1d2127)},true);
  mk('shelter',b=>{
    b.rbox(0,4.2,0,26,8.4,9,.4,0xfff4de);b.prism(0,8.3,0,[[-14.5,0],[14.5,0],[0,6]],10.5,0x00906a,GL);b.rbox(0,8.35,0,29.4,.5,11,.2,0xffffff,GL);
    b.rbox(0,2.7,-4.5,6.4,5.4,.4,.2,0xffffff,GL);b.rbox(0,2.6,-4.68,5.4,4.9,.2,.1,0xffe7a0,EM);
    for(const x of[-9.4,-5.6,5.6,9.4]){b.rbox(x,4.6,-4.5,2.6,2.8,.4,.15,0xffffff,GL);b.rbox(x,4.6,-4.68,2.1,2.3,.2,.08,0xffdf8a,EM);b.box(x,4.6,-4.8,.14,2.3,.1,0xffffff);b.box(x,4.6,-4.8,2.1,.14,.1,0xffffff);b.rbox(x,2.9,-4.75,2.7,.5,.6,.15,0x9a6236);for(let i=-2;i<3;i++)b.ball(x+i*.5,3.3,-4.8,.26,.26,.26,i&1?0xff6f91:0xffd23f)}
    b.text('避難所',0,10.4,-5.4,2.7,0xffffff,EM)});

  /* --- 共用景物 --- */
  mk('tree',b=>{b.cyl(0,1,0,.32,.22,2,0x8a5a2e);b.ball(0,3.1,0,1.5,1.4,1.5,0x3fa34d);b.ball(-.8,2.6,.3,1,.95,1,0x4db85a);b.ball(.85,2.7,-.2,1,.95,1,0x379446);b.ball(.15,4,.1,1.05,1,1.05,0x5cc968);for(const[x,y,z]of[[-.7,3.3,-1.2],[.6,2.8,-1.2],[.2,3.9,-.95]])b.ball(x,y,z,.16,.16,.16,0xff5a4a,GL)});
  mk('pine',b=>{b.cyl(0,.6,0,.3,.24,1.2,0x7a4e28);[[1.75,1.9,2],[1.4,3,1.9],[1,4.1,1.8]].forEach(([r,y,h],i)=>{b.cyl(0,y,0,r,.12,h,[0x2f7a45,0x378a4f,0x43a05d][i],{seg:11})})});
  mk('bush',b=>{b.ball(0,.45,0,.8,.65,.7,0x4bb05a);b.ball(.6,.35,.1,.55,.5,.5,0x3f9c4e);b.ball(-.6,.35,-.1,.55,.5,.5,0x5cc268);for(const[x,y]of[[-.4,.85],[.2,.95],[.65,.65]])b.ball(x,y,-.45,.13,.13,.13,0xff7fa8)});
  mk('flower',b=>{for(const[x,z,c]of[[0,0,0xff5d7a],[.6,.4,0xffd23f],[-.5,.3,0xffffff],[.3,-.5,0xb07cff]]){b.cyl(x,.25,z,.04,.04,.5,0x3f9c4e,{seg:5});for(let i=0;i<5;i++)b.ball(x+Math.cos(i*TAU/5)*.14,.55,z+Math.sin(i*TAU/5)*.14,.11,.07,.11,c,{seg:6,ring:4});b.ball(x,.57,z,.09,.08,.09,0xffb52e,{seg:6,ring:4})}});
  mk('fence',b=>{for(let i=0;i<4;i++)b.rbox(0,.55,i*1.5-2.25,.16,1.1,.42,.07,0xffffff);b.rbox(0,.75,0,.1,.16,6,.04,0xffffff);b.rbox(0,.35,0,.1,.16,6,.04,0xffffff)});
  mk('tyres',b=>{[[0,0,.28],[0,1,.28],[0,2,.28]].forEach((_,i)=>{for(const z of[-1.1,0,1.1])b.torus(0,.28+i*.5,z,.4,.22,i&1?0xffffff:0xe8412f,{rot:[Math.PI/2,0,0],seg:14})})});
  mk('lamp',b=>{b.cyl(0,2.6,0,.13,.09,5.2,0x3c4a5a,GL);b.cyl(0,.25,0,.3,.22,.5,0x3c4a5a,GL);b.rbox(-.75,5.15,0,1.6,.14,.18,.06,0x3c4a5a,GL);b.ball(-1.4,4.98,0,.36,.26,.3,0xfff1b0,EM);b.prism(-.55,3.9,0,[[-.45,-.7],[.45,-.7],[.45,.7],[-.45,.7]],.08,0xffffff,PT)});
  mk('balloon',b=>{b.ball(0,0,0,3,3.4,3,0xffffff,{...PG,seg:18,ring:12});for(let i=0;i<6;i++)b.torus(0,0,0,3.15,.22,0xffffff,{rot:[0,i*Math.PI/6,0],seg:26,mat:GLOSS});b.rbox(0,-5.2,0,1.5,1.1,1.5,.2,0x9a6236);for(const x of[-.6,.6])for(const z of[-.6,.6])b.cyl(x,-4,z,.04,.04,1.8,0x6a4a2a,{seg:5})});
  mk('cloud',b=>{for(const[x,y,z,r]of[[0,0,0,5],[5,-.8,.5,3.8],[-5,-.6,0,4],[2.4,2.2,.6,3.8],[-2.4,1.8,-.4,3.6],[8.6,-1.6,0,2.4],[-8.6,-1.5,0,2.5]])b.ball(x,y,z,r,r*.78,r*.8,0xffffff,PT)},true);
  mk('hill',b=>{b.ball(0,0,0,1,1,1,0xffffff,{...PT,seg:22,ring:10});b.ball(.5,-.1,-.5,.62,.7,.5,0xf0f0f0,PT);b.ball(-.55,-.1,-.4,.6,.6,.5,0xe6e6e6,PT)},true);

  /* --- 地震小鎮（正面朝 -x） --- */
  const win=(b,x,y,z,w=.95,h=1.15,lit)=>{b.rbox(x,y,z,.16,h+.28,w+.28,.06,0xffffff);b.rbox(x-.07,y,z,.1,h,w,.04,lit?0xffe08a:0x8fd4f2,lit?EM:GL);b.box(x-.14,y,z,.05,h,.07,0xffffff);b.box(x-.14,y,z,.05,.07,w,0xffffff)};
  mk('house',b=>{b.rbox(0,2,0,5,4,5.6,.25,0xffffff,PT);b.prism(0,3.9,0,[[-3.2,0],[3.2,0],[0,2.5]],6.6,0xd9573f,{rot:[0,Math.PI/2,0],...GL});b.rbox(0,.25,0,5.3,.5,5.9,.12,0xb9ada0);
    b.rbox(-2.5,1.35,0,.2,2.2,1.25,.08,0x8a4f2a,GL);b.ball(-2.65,1.35,.4,.08,.08,.08,0xffd23f,GL);win(b,-2.5,1.8,-1.8);win(b,-2.5,1.8,1.8);b.ball(-2.5,4.6,0,.12,.5,.5,0x8fd4f2,GL);b.rbox(1.2,5.8,1.4,.8,1.8,.8,.1,0xb8573f);
    for(const z of[-1.8,1.8]){b.rbox(-2.75,1,z,.45,.3,1.4,.1,0x9a6236);for(let i=-1;i<2;i++)b.ball(-2.8,1.25,z+i*.38,.2,.2,.2,[0xff6f91,0xffd23f,0xffffff][i+1])}});
  mk('shop',b=>{b.rbox(0,2.4,0,5,4.8,6.4,.25,0xffffff,PT);b.rbox(0,4.95,0,5.4,.5,6.8,.18,0xffffff,GL);b.rbox(-2.5,1.6,.9,.2,2,3.6,.08,0x8fd4f2,GL);b.rbox(-2.5,1.45,-2,.2,2.5,1.3,.08,0x3a6ea5,GL);
    for(let i=0;i<8;i++)b.rbox(-3.1,2.95,i*.8-2.8,1.5,.14,.8,.05,i&1?0xffffff:0xf0452f,{rot:[0,0,.42],...GL});b.rbox(-2.62,3.95,0,.25,.95,4.6,.1,0xffc83d,GL);for(let i=0;i<5;i++)b.ball(-2.8,3.95,i*.8-1.6,.12,.24,.24,[0xf0452f,0xffffff,0x2f7be0,0xffffff,0x35b06a][i]);
    for(const z of[-.4,1,2.3])b.ball(-2.65,1.2,z,.1,.4,.4,[0xff9f43,0xe8418a,0x35b06a][Math.round(z+.4)%3])});
  mk('flat',b=>{b.rbox(0,5.2,0,6,10.4,7,.3,0xffffff,PT);b.rbox(0,10.5,0,6.4,.5,7.4,.18,0xffffff);for(let f=0;f<4;f++)for(const z of[-2.2,0,2.2]){win(b,-3,1.8+f*2.4,z,1.1,1.2);if(f)b.rbox(-3.35,1+f*2.4,z,.7,.5,1.6,.08,0xf7f2e8)}
    b.cyl(.8,12,-1.6,.95,.95,2,0xd5dde2,GL);b.ball(.8,13,-1.6,.95,.35,.95,0xe8eef2,GL);for(const s of[-1,1])b.cyl(.8+s*.6,10.9,-1.6,.07,.07,1,0x7b868e,{seg:5})});
  mk('school',b=>{b.rbox(0,3.4,0,6,6.8,16,.3,0xffe2b0);b.rbox(0,6.9,0,6.5,.5,16.6,.18,0xd9573f,GL);b.rbox(-.6,5,0,6.2,10,4.4,.3,0xffcf8a);b.prism(-.6,10,0,[[-3,0],[3,0],[0,2.4]],7,0xd9573f,{rot:[0,Math.PI/2,0],...GL});b.cyl(-3.75,8,0,1.2,1.2,.2,0xffffff,{rot:[0,0,Math.PI/2],seg:24,...GL});b.box(-3.9,8.35,0,.06,.8,.14,0x2a2d33);b.box(-3.9,8,.3,.06,.14,.66,0x2a2d33);
    for(const f of[0,1])for(const z of[-6.4,-4.2,4.2,6.4])win(b,-3,1.8+f*2.7,z,1.3,1.3);b.rbox(-3.7,1.5,0,.2,2.8,2.4,.08,0x3a6ea5,GL);win(b,-3.7,4.8,0,2,1.2)});
  mk('mail',b=>{for(const[z,c]of[[-.45,0x1f8a55],[.45,0xe23b3b]]){b.rbox(0,1,z,.7,1.3,.75,.16,c,GL);b.rbox(-.36,1.3,z,.06,.1,.5,.02,0x1c1f24);b.cyl(0,.2,z,.1,.1,.4,0x4b5560,{seg:6})}});
  mk('pole',b=>{b.cyl(0,4,0,.2,.15,8,0xa7a39b);b.rbox(0,7.4,0,.16,.16,2.8,.05,0x7b7871);b.rbox(0,6.6,0,.16,.16,2.2,.05,0x7b7871);b.cyl(-.42,5.7,0,.32,.32,.95,0x8d99a3,GL);for(let i=0;i<4;i++)b.cyl(-.165*Math.cos(i),.6+i*.3,0,.215,.215,.15,i&1?0x24262c:0xffd23f)});
  mk('crack',b=>{let x=0,z=-2;for(let i=0;i<6;i++){const nx=(i&1?.5:-.45),l=Math.hypot(nx-x,.75);b.box((x+nx)/2,.07,z+.37,.2-.015*i,.02,l+.1,0x3a2f26,{rot:[0,Math.atan2(nx-x,.75),0]});x=nx;z+=.75}},true);

  /* --- 颱風海岸 --- */
  mk('palm',b=>{let x=0,y=0;for(let i=0;i<6;i++){b.cyl(x,y+.5,0,.3-.02*i,.24-.02*i,1.12,i&1?0xa87848:0x966838,{rot:[0,0,-.06*i],seg:9});y+=1;x+=.06*i}
    for(let i=0;i<8;i++){const a=i*TAU/8+.2,c=Math.cos(a),s=Math.sin(a);b.ball(x+c*1.15,y+.2,s*1.15,1.35,.1,.34,i&1?0x3fae5a:0x2f9449,{rot:[0,-a,-.32]});b.ball(x+c*2.35,y-.42,s*2.35,.75,.08,.24,i&1?0x3fae5a:0x2f9449,{rot:[0,-a,-.75]})}for(let i=0;i<3;i++)b.ball(x+Math.cos(i*2.1)*.32,y-.15,Math.sin(i*2.1)*.32,.23,.25,.23,0x7a4e28,GL)});
  mk('tetra',b=>{for(const r of[[0,0,0],[0,0,1.95],[1.95,0,-1],[-1.95,0,-1]])b.cyl(Math.sin(-r[2])*Math.cos(r[0])*.6,1+Math.cos(r[2])*Math.cos(r[0])*.6,Math.sin(r[0])*.6,.46,.34,1.5,0xb9bfc2,{rot:r,seg:9})});
  mk('light',b=>{for(let i=0;i<5;i++)b.cyl(0,1.6+i*2.6,0,1.9-i*.22,1.68-i*.22,2.6,i&1?0xffffff:0xf0452f,{...GL,seg:18});b.cyl(0,14.4,0,1.2,1.2,.3,0x2c333d);b.cyl(0,15.3,0,.7,.7,1.6,0xfff2b0,EM);b.cyl(0,16.7,0,1.15,.05,1.2,0xf0452f,GL);b.rock(0,-.2,0,4.4,1.4,4.4,0x8d8f90,3)});
  mk('ray',b=>b.cyl(0,0,11,.4,2.2,22,0xfff6c9,{...EM,rot:[Math.PI/2,0,0]}),true);
  mk('boat',b=>{b.rbox(0,.35,0,2,1.1,5.4,.45,0xffffff,PG);b.rbox(0,.85,0,2.2,.24,5.6,.1,0xffffff,GL);b.rbox(0,1.7,-.7,1.4,1.5,1.8,.2,0xffffff,GL);b.rbox(0,1.95,-.7,1.46,.5,1.5,.08,0x6fd0ff,GL);b.rbox(0,2.55,-.7,1.7,.2,2.1,.08,0xf0452f,GL);b.cyl(0,3.4,.9,.07,.05,3.6,0x7a4e28);b.ball(-1.05,.8,1.3,.16,.36,.36,0xff7a1f);b.ball(-1.05,.8,0,.16,.36,.36,0xff7a1f)});
  mk('hut',b=>{for(const x of[-1.8,1.8])for(const z of[-1.8,1.8])b.cyl(x,.7,z,.2,.2,1.6,0x7a4e28,{seg:7});b.rbox(0,1.5,0,4.8,.3,4.8,.1,0xa87848);b.rbox(0,3.1,0,4,3,4,.2,0xffffff,PT);b.cyl(0,5.5,0,3.7,.2,2.2,0x3d7fae,{...GL,seg:4,rot:[0,Math.PI/4,0]});win(b,-2,3.2,-1,1,1.1,1);b.rbox(-2,2.7,1,.16,2.1,1,.06,0x8a4f2a);for(const z of[-1.9,1.9])b.box(-2.2,3.2,z*.52-(.02*z),.08,1.5,.12,0xe9c27a,{rot:[.6,0,0]})});
  mk('sand',b=>{for(const[y,n]of[[.22,4],[.62,3],[1.02,2]])for(let i=0;i<n;i++)b.ball(0,y,(i-(n-1)/2)*1.05,.42,.25,.56,i&1?0xd9c08a:0xcdb27a)});

  /* --- 土石山谷 --- */
  mk('cliff',b=>{b.rock(0,4,0,7,9,7,0xa98459,1);b.rock(-1,1.6,6,5,5,4.6,0x93704a,2);b.rock(1.4,2,-6,5.4,6.4,5,0xb8946a,5);b.rock(3,9,1,5,6,6,0x9c7a50,7);b.ball(.6,13.4,.4,4.8,1.5,5,0x74a544);b.ball(-1.2,6.2,6,3.6,1,3.4,0x82b24e);b.ball(1.4,7.9,-6,4,1.1,3.8,0x6b9b3f)});
  mk('rock',b=>{b.rock(0,.6,0,1.2,1,1.1,0xa08a6c,4);b.rock(1,.3,.6,.7,.6,.7,0x8c7759,6)});
  mk('boulder',b=>b.rock(0,0,0,1.6,1.6,1.6,0x9c7f5c,9));
  mk('warn',b=>{b.cyl(0,1.4,0,.1,.1,2.8,0x9aa3a8,{seg:8,...GL});b.prism(0,3.2,0,[[-1.15,-.8],[1.15,-.8],[0,1.15]],.14,0xe8412f,GL);b.prism(0,3.12,-.06,[[-.78,-.56],[.78,-.56],[0,.76]],.12,0xffd23f,EM);b.rock(-.12,2.85,-.16,.22,.17,.07,0x2a2d33,1);b.rock(.2,3.12,-.16,.16,.13,.07,0x2a2d33,2);b.rock(-.02,3.4,-.16,.11,.1,.06,0x2a2d33,3)});
  mk('logs',b=>{for(const[x,y]of[[-.5,.4],[.5,.4],[0,1.15]]){b.cyl(x,y,0,.44,.44,3.6,0x8a5a2e,{rot:[Math.PI/2,0,0]});for(const s of[-1,1])b.cyl(x,y,s*1.81,.34,.34,.03,0xe3bb83,{rot:[Math.PI/2,0,0]})}});
  mk('rail',b=>{for(let i=0;i<3;i++)b.cyl(0,.6,i*2-2,.16,.14,1.2,0x7a4e28,{seg:7});for(const y of[.5,.95])b.cyl(0,y,0,.1,.1,6,0xa5713f,{seg:7,rot:[Math.PI/2,0,0]})});
  mk('gauge',b=>{b.cyl(0,2,0,.12,.12,4,0xd5dde2,GL);b.rbox(0,2.3,-.1,.7,1,.4,.08,0xffffff,GL);b.rbox(0,3.8,0,1.4,.08,1,.03,0x274b8a,{...GL,rot:[-.5,0,0]});b.cyl(.6,3.2,0,.2,.2,.6,0x35b06a,GL);b.ball(0,2.4,-.32,.1,.1,.05,0x4dff88,EM)});

  /* --- 火場城市 --- */
  mk('tower',b=>{b.rbox(0,9,0,8,18,8,.35,0xffffff,PT);b.rbox(0,18.2,0,8.6,.6,8.6,.2,0xffffff,PT);b.rbox(0,1.2,0,8.4,2.4,8.4,.2,0x4a4452);for(let f=0;f<6;f++)for(let i=0;i<4;i++){const z=i*1.8-2.7,l=hash(f*7+i*3);b.rbox(-4,4.1+f*2.35,z,.12,1.5,1.15,.05,l>.35?0xffd982:0x5d7a96,l>.35?EM:GL);b.rbox(z,4.1+f*2.35,-4,1.15,1.5,.12,.05,l<.6?0xffd982:0x5d7a96,l<.6?EM:GL)}b.cyl(1.6,19.6,1.6,.9,.9,2,0xd5dde2,GL);b.cyl(-2,20.6,-1,.07,.05,4.4,0xc0c6cc,{seg:5});b.ball(-2,22.8,-1,.2,.2,.2,0xff3026,EM)});
  mk('brick',b=>{b.rbox(0,4.6,0,6,9.2,7.4,.25,0xffffff,PT);b.rbox(0,9.3,0,6.5,.6,7.9,.2,0xf4e3cf);for(let f=0;f<3;f++)for(const z of[-2.4,0,2.4])win(b,-3,2+f*2.8,z,1.2,1.5,hash(f*5+z)>.3);for(let f=0;f<2;f++){b.rbox(-3.6,3.3+f*2.8,0,1.2,.12,6.4,.04,0x3c4a5a,GL);b.rbox(-4.15,3.85+f*2.8,0,.08,.08,6.4,.03,0x3c4a5a,GL);b.box(-3.6,4.7+f*2.8,1.2*(f?-1:1),.4,.1,3.4,0x3c4a5a,{rot:[(f?-1:1)*.95,0,0]})}});
  mk('burnt',b=>{b.rbox(0,6,0,7,12,8,.3,0x8f5f52);b.rbox(0,12.1,0,7.4,.5,8.4,.2,0x5a4038);for(let f=0;f<4;f++)for(const z of[-2.6,0,2.6]){b.rbox(-3.5,2.2+f*2.7,z,.16,1.8,1.6,.06,0x3a2622);b.rbox(-3.58,2.2+f*2.7,z,.1,1.5,1.3,.05,f>0?0xff9a2e:0x5d7a96,f>0?EM:GL)}});
  mk('truck',b=>{b.rbox(0,1.6,-.9,2.5,2.1,5,.2,0xe5322b,GL);b.rbox(0,1.5,2.5,2.5,1.9,1.8,.28,0xe5322b,GL);b.rbox(0,1.95,2.9,2.55,.85,1.1,.15,0x8fd4f2,GL);b.rbox(0,1.05,0,2.56,.24,6.8,.06,0xffffff,GL);b.rbox(0,2.95,-.9,.9,.24,5.6,.08,0xe6ebee,{...GL,rot:[.07,0,0]});for(let i=0;i<8;i++)b.box(0,3.12+i*-.045+.15,-3.2+i*.68,.86,.08,.1,0x9aa7b0);for(const s of[-1,1]){b.rbox(s*1.26,1.75,-1.1,.08,1,3.6,.03,0xd5dde2,GL);for(const z of[-2.3,2.1]){b.cyl(s*1.1,.58,z,.58,.58,.5,0x24262c,{rot:[0,0,Math.PI/2]});b.cyl(s*1.36,.58,z,.28,.28,.04,0xd5dde2,{rot:[0,0,Math.PI/2],...GL})}}});
  mk('hydrant',b=>{b.cyl(0,.55,0,.3,.26,1.1,0xe5322b,GL);b.ball(0,1.12,0,.31,.27,.31,0xe5322b,GL);b.cyl(0,.1,0,.42,.42,.2,0xe5322b,GL);b.cyl(0,.75,0,.15,.15,.95,0xffd23f,{...GL,rot:[Math.PI/2,0,0]});b.ball(0,1.42,0,.11,.11,.11,0xffd23f,GL)});
  mk('exitSign',b=>{b.cyl(0,1.5,0,.1,.1,3,0x9aa3a8,{seg:8});b.rbox(0,3.4,0,3,1.3,.24,.1,0x08a35c,GL);b.text('出口',.35,3.4,-.2,.85,0xffffff,EM);b.prism(-1,3.4,-.16,[[-.35,0],[.12,-.36],[.12,.36]],.1,0xffffff,EM)});
}
