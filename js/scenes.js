/* ===== 場景加強：地標、動態物件、觀眾 =====
   建築正面一律朝 -x（面向賽道），左側的會自動轉 180 度 */
function buildScenes(){
  const L=0xffffff,W=0x7a4e28;
  /* --- 共用 --- */
  mk('fan',b=>{b.ball(0,.55,0,.36,.5,.36,L,PT);b.ball(-.02,1.3,0,.4,.38,.4,0xfff1dc);for(const s of[-1,1]){b.ball(-.36,1.36,s*.15,.05,.08,.06,0x16181d,GL);b.ball(0,1.72,s*.24,.1,.24,.1,0xfff1dc);b.ball(-.12,1.05,s*.42,.09,.3,.09,L,{...PT,rot:[s*-.5,0,0]})}b.ball(-.4,1.22,0,.06,.05,.07,0xff8a7a)});
  mk('bleach',b=>{for(let i=0;i<3;i++)b.rbox(i*1.3,.45+i*.45,0,1.4,.9+i*.9,11,.1,i&1?0xe9eef5:0xffffff);for(const z of[-5.3,5.3])for(const x of[-.4,3.2])b.cyl(x,3,z,.1,.1,6,0x3c5a8a,GL);for(let i=0;i<11;i++)b.rbox(1.4,6.15,i-5,5,.16,1.02,.06,i&1?0xffffff:0x2f8fe0,{rot:[0,0,-.12],...GL})});
  mk('bird',b=>{b.ball(0,0,0,.16,.14,.5,0xffffff);b.cyl(0,0,.55,.06,.01,.2,0xffb52e,{rot:[Math.PI/2,0,0]})},true);
  mk('wing',b=>b.prism(.55,0,0,[[-.55,-.05],[.6,0],[-.55,.05]],.42,0xf2f6fa),true);
  mk('tuft',b=>{for(let i=0;i<5;i++)b.cyl((i-2)*.17,.26,(i%2)*.18,.09,.01,.55+(i%3)*.12,i&1?0x59b646:0x7acb55,{seg:4,rot:[0,0,(2-i)*.2]})},true);
  mk('pebble',b=>{b.rock(0,.1,0,.3,.22,.28,0xb7ab98,2);b.rock(.45,.07,.2,.18,.14,.17,0x9a8f7e,5)},true);
  mk('arrow',b=>{b.plane(-.17,.17,.078,.078,-1.6,.5,1,0xffffff);for(let i=0;i<6;i++)b.plane(-.62+i*.1,.62-i*.1,.078,.078,.5+i*.2,.7+i*.2,1,0xffffff)},true);
  mk('zebra',b=>{for(let i=0;i<9;i++)b.plane(-6.1+i*1.42,-5.3+i*1.42,.079,.079,-2,2,1,0xffffff)},true);
  mk('bunting',b=>{for(const s of[-1,1]){b.cyl(s*10.4,5.4,0,.16,.12,10.8,0xffffff,GL);b.ball(s*10.4,10.9,0,.28,.28,.28,0xffd23f,GL)}const C=[0xff5a4a,0xffd23f,0x35b06a,0x2f8fe0,0xffffff];for(let i=0;i<20;i++){const x=-9.9+i*1.04,y=10.6-1.5*(1-(x/10.4)**2);b.box(x,y,0,1.06,.05,.05,0x4b5560,{rot:[0,0,x*.028]});b.prism(x,y,0,[[-.36,0],[0,-.85],[.36,0]],.05,C[i%5])}});
  mk('carp',b=>{b.rbox(0,.72,0,1.9,.75,4,.3,L,PG);b.rbox(0,1.32,-.15,1.62,.75,2.1,.3,0x243447,GL);b.rbox(0,1.7,-.15,1.5,.1,1.7,.05,L,PG);for(const s of[-1,1]){for(const z of[-1.25,1.25]){b.cyl(s*.86,.38,z,.38,.38,.3,0x22252b,{rot:[0,0,Math.PI/2]});b.cyl(s*1.02,.38,z,.2,.2,.03,0xd8dfe5,{rot:[0,0,Math.PI/2]})}b.ball(s*.62,.8,2,.18,.14,.08,0xfff3b0,EM);b.rbox(s*.62,.82,-2,.36,.16,.06,.03,0xff3026,EM)}});
  mk('signal',b=>{b.cyl(9.4,4.4,0,.18,.14,8.8,0x5a6672,GL);b.rbox(5.4,8.7,0,8.2,.2,.2,.06,0x5a6672,GL);for(const x of[2.2,5.6]){b.rbox(x,9.3,0,2.7,1,.4,.2,0x262c34,GL);[0x7a1c16,0x7a6414,0x35ff7a].forEach((c,i)=>b.ball(x+(i-1)*.82,9.3,-.22,.3,.3,.12,c,i===2?EM:GL))}});

  /* --- 地震小鎮 --- */
  mk('viaduct',b=>{b.rbox(0,8.3,12,5,.8,24.1,.1,0xe4ded2);for(const s of[-1,1])b.rbox(s*2.4,9,12,.25,1,24.1,.05,0xf4efe6);b.cyl(0,4,12,1.1,.95,8,0xd2cbbd);b.rbox(0,7.6,12,4.2,.9,2,.2,0xd2cbbd);for(const x of[-.7,.7])b.box(x,8.75,12,.14,.12,24.1,0x6b7480)});
  mk('train',b=>{b.rbox(0,1.7,0,2.9,2.9,11.4,.5,L,GL);b.rbox(0,1.1,0,2.96,.6,11.2,.1,0xff7a1f,GL);for(const s of[-1,1])for(let i=0;i<6;i++)b.rbox(s*1.44,2.1,i*1.75-4.4,.1,.95,1.2,.05,0x2b4a6a,GL);b.rbox(0,2.2,-5.68,2,.9,.1,.05,0x2b4a6a,GL);b.rbox(0,2.2,5.68,2,.9,.1,.05,0x2b4a6a,GL);b.rbox(0,3.25,0,1.5,.3,4,.1,0xc9d1d6)});
  mk('ferris',b=>{b.torus(0,0,0,11,.32,L,{...PG,seg:32});b.torus(0,0,0,8.2,.2,0xffffff,{...GL,seg:28});for(let i=0;i<10;i++)b.box(0,0,0,.2,22,.2,0xffffff,{rot:[0,0,i*Math.PI/10]});b.cyl(0,0,0,1.2,1.2,1.4,0xffd23f,{...GL,rot:[Math.PI/2,0,0]});for(let i=0;i<20;i++){const a=i*TAU/20;b.ball(Math.cos(a)*11,Math.sin(a)*11,-.4,.28,.28,.2,0xfff0a0,EM)}});
  mk('ferrisLeg',b=>{for(const s of[-1,1])for(const z of[-1.5,1.5])b.cyl(s*3.2,6.4,z,.4,.3,13.6,0x3c6fb0,{...GL,rot:[0,0,s*.47]});b.rbox(0,.4,0,12,.8,6,.2,0xd5dde6)});
  mk('gondola',b=>{b.rbox(0,-1.1,0,1.7,1.2,1.7,.3,L,PG);b.rbox(0,-.05,0,1.8,.22,1.8,.1,L,PG);for(const x of[-.7,.7])b.cyl(x,-.4,0,.05,.05,.9,0xffffff)});
  mk('temple',b=>{b.rbox(0,.4,0,8,.8,13,.15,0xd9d0c0);for(const z of[-5,-2.2,2.2,5]){b.cyl(-3,2.6,z,.36,.36,3.8,0xd8342a,GL);b.ball(-3,4.3,z,.5,.3,.5,0xffd23f,GL)}b.rbox(.8,2.7,0,5,4,11,.2,0xe8c9a0);b.rbox(-1.8,2.2,0,.2,3,2.6,.08,0x9e2018,GL);for(const s of[-1,1])b.ball(-2,2.3,s*.6,.1,.16,.16,0xffd23f,GL);
    for(const[y,h,l,d]of[[4.7,1.9,14.6,8.6],[7,1.7,9,5.6]]){b.prism(0,y,0,[[-d/2-.4,.35],[-d*.25,.25],[d*.25,.25],[d/2+.4,.35],[0,h]],l,0xf08a24,{...GL});b.rbox(0,y+h,0,.5,.4,l+.4,.15,0x2f9e62,GL);for(const s of[-1,1]){b.cyl(0,y+h+.5,s*(l/2),.24,.03,1.3,0x2f9e62,{...GL,rot:[s*.6,0,0]});b.ball(-d/2-.4,y+.5,s*(l/2-.2),.25,.4,.25,0xffd23f,GL)}}b.rbox(0,6.8,0,4,1.2,7.6,.15,0xd8342a);b.ball(0,9.4,0,.5,.6,.5,0xffd23f,GL);for(const z of[-3.6,3.6]){b.ball(-3.6,3.5,z,.5,.6,.5,0xff3b2a,EM);b.cyl(-3.6,2.8,z,.05,.03,.4,0xffd23f)}});
  mk('stall',b=>{b.rbox(0,.7,0,2.2,1.4,3.4,.1,L,PT);b.rbox(-.3,1.45,0,2.6,.14,3.6,.05,0xd9a066);for(const z of[-1.6,1.6])b.cyl(.9,1.8,z,.07,.07,3.6,0x8a5a2e,{seg:6});for(let i=0;i<6;i++)b.rbox(-.3,3.5,i*.64-1.6,3.4,.14,.64,.05,i&1?0xffffff:L,{rot:[0,0,.22],...(i&1?GL:PG)});for(let i=0;i<4;i++){b.ball(-1.9,2.85,i-1.5,.24,.28,.24,i&1?0xffc23a:0xff4a34,EM)}for(let i=0;i<5;i++)b.ball(-.7+(i&1)*.4,1.68,i*.6-1.2,.2,.2,.2,[0xff5a4a,0xffb52e,0x6cc04a,0xff8fb0,0xffffff][i],GL)});
  mk('play',b=>{for(const x of[-1,1])for(const z of[-1,1])b.cyl(x,1.9,z,.12,.12,3.8,0x2f8fe0,GL);b.rbox(0,1.9,0,2.3,.2,2.3,.08,0xffd23f,GL);b.cyl(0,4.5,0,2,.05,1.5,0xf0452f,{...GL,seg:4,rot:[0,Math.PI/4,0]});b.rbox(0,1.2,-2.7,1,.14,4,.06,0xff7a1f,{...GL,rot:[-.52,0,0]});for(const s of[-1,1])b.rbox(s*.5,1.4,-2.7,.12,.35,4,.05,0xffd23f,{...GL,rot:[-.52,0,0]});
    for(const s of[-1,1])for(const k of[-1,1])b.cyl(k*.8,1.6,4+s*2,.09,.09,3.4,0x35b06a,{...GL,rot:[0,0,k*.4]});b.cyl(0,3.2,4,.1,.1,4.4,0x35b06a,{...GL,rot:[Math.PI/2,0,0]});for(const z of[3,5]){b.box(0,1.9,z-.3,.04,2.5,.04,0x6b7480);b.box(0,1.9,z+.3,.04,2.5,.04,0x6b7480);b.rbox(0,.7,z,.4,.1,.8,.04,0xf0452f)}b.cyl(0,.06,0,7,7,.1,0xf0dba6,{seg:22});b.ball(-3,.5,1,.5,.5,.5,0xff5a8a,GL)});

  /* --- 颱風海岸 --- */
  mk('turbine',b=>{b.cyl(0,11,0,.8,.4,22,0xf6f9fb,{...GL,seg:12});b.rbox(0,22.2,.4,1.2,1.2,2.8,.4,0xf6f9fb,GL)});
  mk('blades',b=>{b.ball(0,0,0,.6,.6,.7,0xf6f9fb,GL);for(let i=0;i<3;i++){const a=i*TAU/3;b.rbox(-Math.sin(a)*5,Math.cos(a)*5,0,.8,9.4,.16,.08,0xffffff,{rot:[0,0,a]});b.rbox(-Math.sin(a)*8.6,Math.cos(a)*8.6,0,.82,1.4,.18,.08,0xf0452f,{rot:[0,0,a]})}});
  mk('ship',b=>{b.rbox(0,1.6,0,6.4,4,26,1,0x2a4f86,GL);b.rbox(0,.2,0,6.5,1.2,25,.4,0xc93a2c,GL);const C=[0xf08a24,0x35b06a,0xe8412f,0xffd23f,0x5ccaff];for(let i=0;i<6;i++)for(let j=0;j<2;j++)for(let k=0;k<2+(i%2);k++)b.rbox(j*2.8-1.4,4.6+k*1.9,i*3.1-10,2.6,1.8,2.9,.08,C[(i+j*2+k*3)%5]);b.rbox(0,7,10,5,7,3.4,.3,0xffffff,GL);b.rbox(0,9.2,8.25,4.4,.9,.1,.05,0x2b4a6a,GL);b.cyl(0,11.6,10.6,.7,.7,2.6,0xf0452f,GL)});
  mk('dolphin',b=>{b.ball(0,0,0,.5,.55,1.7,0x5a86ad,GL);b.ball(0,-.15,.2,.42,.42,1.4,0xe8f1f7,GL);b.ball(0,-.05,1.75,.17,.15,.5,0x5a86ad,GL);b.prism(0,.75,-.1,[[-.05,0],[.05,0],[0,.6]],.6,0x4a7398,GL);b.rbox(0,0,-1.75,1.3,.12,.5,.05,0x4a7398,GL)},true);
  mk('swell',b=>{b.ball(0,0,0,1.7,.95,9,0x2b9ab8,GL);b.ball(-.55,.5,0,.75,.42,7.6,0xf4fcff)},true);
  mk('buoy',b=>{b.cyl(0,.4,0,.9,.9,.7,0xf0452f,GL);b.cyl(0,1.7,0,.5,.18,2,0xffd23f,GL);b.ball(0,2.9,0,.25,.25,.25,0xfff0a0,EM)});
  mk('parasol',b=>{b.cyl(0,1.5,0,.07,.07,3,0xffffff,{seg:6});for(let i=0;i<8;i++){const a=i*TAU/8;b.ball(Math.cos(a)*.75,2.9,Math.sin(a)*.75,.85,.28,.6,i&1?0xffffff:L,{...(i&1?GL:PG),rot:[0,-a,-.3]})}});
  mk('floodgate',b=>{for(const s of[-1,1]){b.rbox(s*10.6,6.8,0,3.2,13.6,4.4,.25,0xc9d0d4);b.rbox(s*10.6,13.8,0,4,.6,5.2,.2,0x2f8fe0,GL);b.rbox(s*9.2,3,-2.3,.5,5.4,.12,.05,0xffd23f,GL);for(let i=0;i<4;i++)b.rbox(s*10.6,2+i*2.7,-2.25,1.5,1.1,.12,.05,0x9ed3ee,GL)}
    b.rbox(0,10.4,0,18.4,2.6,.8,.1,0x3a7fc4,GL);for(let i=0;i<9;i++)b.rbox(-8+i*2,10.4,-.45,.24,2.5,.2,.05,0x2b63a0,GL);for(let i=0;i<14;i++)b.box(-8.4+i*1.3,9.05,-.42,.66,.36,.1,i&1?0xffd23f:0x262c34,{rot:[0,0,0]});b.rbox(0,13.2,0,19,1,2.6,.2,0xe3e8ea);b.text('水門',0,10.45,-.62,1.7,0xffffff,EM)});
  mk('pump',b=>{b.rbox(0,1.3,0,2.4,1.7,5,.2,0xffc62e,GL);b.rbox(0,1.6,3.2,2.4,2.3,1.6,.25,0xffc62e,GL);b.rbox(0,2.05,3.7,2.45,.8,.8,.1,0x8fd4f2,GL);b.cyl(0,2.6,-.6,.85,.85,3,0x3a7fc4,{...GL,rot:[Math.PI/2,0,0]});for(const s of[-1,1])for(const z of[-1.7,2.8])b.cyl(s*1.05,.5,z,.5,.5,.5,0x24262c,{rot:[0,0,Math.PI/2]});b.torus(-1.9,.5,-2.5,1.1,.24,0x2c74c9,{...GL,rot:[Math.PI/2,0,0]});b.torus(-1.9,.95,-2.5,.9,.24,0x2c74c9,{...GL,rot:[Math.PI/2,0,0]})});

  /* --- 土石山谷 --- */
  mk('tunnel',b=>{const N=9;for(let i=0;i<=N;i++){const a=i/N*Math.PI,c=Math.cos(a),s=Math.sin(a);b.rock(c*12.6,s*11.2+.6,3,3.6,3.3,4.6,i&1?0x9b7a52:0xac8a60,i+1)}for(const s of[-1,1])b.rock(s*13,1,3,3.6,4,4.6,0x8f6f4a,s+4);for(const s of[-1,1])b.ball(s*7.7,5.6,3,.3,.3,.7,0xffdf8a,EM);b.rbox(0,8,3,1,.3,2.4,.1,0xffe7a8,EM)});
  mk('portal',b=>{for(let i=0;i<=12;i++){const a=i/12*Math.PI;b.rbox(Math.cos(a)*10.2,Math.sin(a)*9+.6,0,2.7,1.9,1.6,.2,i&1?0xd8d2c4:0xc3bcac,{rot:[0,0,a+Math.PI/2]})}b.rbox(0,11.9,-2.4,7.4,1.8,.6,.2,0x00805a,GL);b.text('平安隧道',0,11.9,-2.85,1.3,0xffffff,EM)});
  mk('fall',b=>{b.rock(6,9,-9,7,11,7,0xa07c52,3);b.rock(6,9,9,7,11,7,0x94714a,8);b.rock(9,9,0,7,10,9,0x8a6843,5);b.ball(8,18.6,-3,8,1.6,12,0x74a544);b.plane(-3.4,3.4,0,0,0,17,1,0x9adcf5,{mat:WATER,at:[.6,.4,0],rot:[-Math.PI/2,Math.PI/2,0]});b.cyl(-1.5,.12,0,6,6,.2,0x58b8dc,{mat:WATER,seg:22});for(let i=0;i<9;i++){const a=i/8*Math.PI+Math.PI/2;b.rock(-1.5+Math.cos(a)*6,.3,Math.sin(a)*6,.8,.7,.8,0x9a9184,i)}});
  mk('hang',b=>{for(let i=0;i<22;i++){const x=-21+i*2,y=14+(x/21)**2*2.2;b.rbox(x,y,0,1.7,.16,2,.05,i&1?0xa5713f:0x8f5f33,{rot:[0,0,x*.01]});for(const z of[-1,1]){b.cyl(x,y+.8,z,.04,.04,1.6,0x6a4a2a,{seg:4});b.box(x,y+1.6,z,2.05,.08,.08,0xc9a26a,{rot:[0,0,x*.01]})}}for(let i=0;i<9;i++)b.prism(-16+i*4,14+((-16+i*4)/21)**2*2.2+1.3,-1.1,[[-.5,0],[0,-1],[.5,0]],.05,[0xff5a4a,0xffd23f,0x2f8fe0][i%3])});
  mk('cabin',b=>{for(let i=0;i<7;i++)b.rbox(0,.5+i*.55,0,5,.56,6,.24,i&1?0xa5713f:0x946335);b.prism(0,4.2,0,[[-3.4,0],[3.4,0],[0,2.7]],7,0x3f8a56,{rot:[0,Math.PI/2,0]});b.rbox(-2.55,1.5,0,.2,2.5,1.3,.08,0x5f3d1e);for(const z of[-1.9,1.9]){b.rbox(-2.55,2.1,z,.2,1.2,1.2,.06,0xffffff);b.rbox(-2.62,2.1,z,.2,.95,.95,.05,0xffe08a,EM)}b.rbox(1.3,6,1.8,.9,2.4,.9,.1,0x9a9184)});
  mk('deer',b=>{b.ball(0,1.35,0,.42,.45,.85,0xb8793f);for(const x of[-.22,.22])for(const z of[-.5,.5])b.cyl(x,.5,z,.09,.07,1,0x9a6232,{seg:6});b.cyl(0,2,.75,.24,.17,1,0xb8793f,{rot:[.5,0,0]});b.ball(0,2.5,1.05,.24,.24,.36,0xb8793f);b.ball(0,2.44,1.4,.1,.08,.07,0x22201d);for(const s of[-1,1]){b.ball(s*.3,2.68,.95,.2,.09,.06,0xc98a50);b.ball(s*.17,2.58,1.25,.05,.07,.05,0x16181d,GL);b.cyl(s*.2,3,.9,.04,.03,.8,0xe8d5b0,{seg:5,rot:[0,0,-s*.35]});b.cyl(s*.42,3.2,.9,.03,.02,.45,0xe8d5b0,{seg:5,rot:[0,0,-s*1]})}for(let i=0;i<8;i++)b.ball((i&1?.34:-.34),1.5+(i%3)*.12,-.6+i*.17,.09,.08,.09,0xfff1d6)});
  mk('digger',b=>{for(const s of[-1,1]){b.rbox(s*1.1,.5,0,.7,1,3.8,.4,0x2d3138)}b.rbox(0,1.3,0,2.4,.5,2.8,.1,0xffb81f,GL);b.rbox(.5,2.3,-.3,1.2,1.6,1.7,.2,0xffc62e,GL);b.rbox(.5,2.5,.6,1,1,.12,.05,0x8fd4f2,GL);b.rbox(-.5,2,-.9,1.4,1.2,1.4,.2,0xffb81f,GL)});
  mk('arm',b=>{b.rbox(0,1.6,1.5,.42,.5,4,.12,0xffb81f,{...GL,rot:[-.75,0,0]});b.rbox(0,1.9,3.9,.36,.42,3,.1,0xffb81f,{...GL,rot:[.95,0,0]});b.rbox(0,.75,4.7,1.2,.9,1,.2,0x59636e,GL)});
  mk('dam',b=>{for(let i=0;i<5;i++)b.rbox(-4+i*2,1.6,0,1.1,3.2,1.8,.15,0xc4c8c6);b.rbox(0,.4,.2,11,.8,2.4,.15,0xb2b7b5);for(const s of[-1,1])b.rbox(s*5.8,2,0,1.8,4,2.6,.2,0xc4c8c6);b.rbox(0,3.3,0,11.4,.4,2,.1,0xd5d9d7)});
  mk('terrace',b=>{for(let i=0;i<5;i++){const r=13-i*2.3;b.cyl(0,i*1.7+.85,0,r,r-.5,1.7,0x9a7446,{seg:20});b.cyl(0,i*1.7+1.72,0,r-.4,r-.6,.12,0x86bf4c,{seg:20});for(let k=0;k<20-i*3;k++){const a=k*TAU/(20-i*3);b.ball(Math.cos(a)*(r-1.2),i*1.7+2,Math.sin(a)*(r-1.2),.85,.5,.85,k&1?0x3f9444:0x4fa850,{seg:7,ring:5})}}});
  mk('gond2',b=>{b.rbox(0,-1.7,0,2,1.9,2.6,.45,L,PG);b.rbox(0,-1.45,0,2.06,.8,2.1,.1,0x8fd4f2,GL);b.cyl(0,-.4,0,.07,.07,1.1,0x59636e);b.rbox(0,.1,0,.3,.24,.9,.08,0x59636e)});
  mk('cable',b=>{b.box(0,0,12,.07,.07,24.1,0x59636e)},true);
  mk('pylon',b=>{for(const x of[-1,1])for(const z of[-1,1])b.cyl(x*.8,10,z*.8,.16,.1,20,0xc9d1d6,{seg:5});for(let i=0;i<6;i++)b.rbox(0,2+i*3.2,0,2,.16,2,.05,0xc9d1d6);b.rbox(0,20,0,5,.4,1,.1,0xf0452f,GL)});

  /* --- 火場城市 --- */
  mk('overpass',b=>{b.rbox(0,10.6,0,64,1,9,.15,0xc3c8d0);for(const s of[-1,1]){b.rbox(0,11.6,s*4.4,64,1.1,.3,.08,0xe6e9ee);for(const x of[-12.5,12.5,-28,28])b.cyl(x,5,s*2.6,.9,.8,10.2,0xaab0ba);b.rbox(0,10.6,s*4.55,64,.3,.12,.04,0xffb52e,EM)}b.rbox(0,9.6,-4.65,9,1.9,.3,.12,0x00805a,GL);b.text('避難所 直行',0,9.6,-4.95,1.2,0xffffff,EM)});
  mk('heli',b=>{b.ball(0,0,0,1.3,1.3,2.3,0xe5322b,GL);b.ball(0,.15,1.1,1.05,.95,1.4,0x9fdcf7,GL);b.cyl(0,.35,-3.5,.18,.42,4.4,0xe5322b,{...GL,rot:[Math.PI/2,0,0]});b.rbox(0,1,-5.5,.14,1.7,.8,.06,0xffffff,GL);b.rbox(0,-.1,0,2.7,.3,1.6,.1,0xffffff,GL);for(const s of[-1,1]){b.cyl(s*.95,-1.65,0,.08,.08,3.6,0x3a4048,{rot:[Math.PI/2,0,0],seg:6});for(const z of[-.9,.9])b.cyl(s*.8,-1.2,z,.06,.06,.9,0x3a4048,{seg:5})}b.cyl(0,1.5,0,.12,.12,.6,0x3a4048);b.cyl(0,-3.6,0,.03,.03,4,0x3a4048,{seg:4});b.cyl(0,-6.2,0,.8,1.1,1.6,0xff7a1f,GL)});
  mk('rotor',b=>{b.rbox(0,0,0,11,.08,.4,.03,0x3a4048);b.rbox(0,0,0,.4,.08,11,.03,0x3a4048)},true);
  mk('firefighter',b=>{b.ball(0,.95,0,.42,.6,.36,0xf0a81f);b.rbox(0,.95,0,.86,.13,.76,.05,0xf3ff9a,EM);for(const s of[-1,1]){b.cyl(s*.2,.25,0,.17,.17,.55,0x2f3540,{seg:8});b.ball(s*.42,1.05,-.25,.14,.14,.42,0xf0a81f)}b.ball(0,1.75,0,.38,.37,.38,0xf5c9a0);b.ball(0,1.85,.02,.46,.4,.48,0xe5322b,{...GL,half:1});b.cyl(0,1.86,.05,.6,.55,.08,0xe5322b,GL);b.rbox(0,1.05,.42,.5,.7,.28,.12,0xffd23f,GL);b.cyl(0,1.1,-.8,.09,.07,.9,0xd5dde2,{...GL,rot:[Math.PI/2,0,0]})});
  mk('hospital',b=>{b.rbox(0,6,0,7,12,15,.35,0xf6f8fb);b.rbox(0,12.2,0,7.5,.6,15.5,.2,0x35b06a,GL);b.rbox(-2.4,1.9,0,5,3.8,6,.25,0xffffff,GL);b.rbox(-5.4,3.9,0,2.4,.35,6.6,.12,0x35b06a,GL);b.rbox(-4.95,1.6,0,.14,2.8,3,.05,0x8fd4f2,GL);b.rbox(-3.6,9.2,0,.24,3.6,1.1,.1,0x12b76a,EM);b.rbox(-3.6,9.2,0,.24,1.1,3.6,.1,0x12b76a,EM);for(let f=0;f<4;f++)for(const z of[-6,-4,4,6]){b.rbox(-3.5,2.2+f*2.6,z,.16,1.5,1.3,.05,(f+z)%3?0xffe08a:0x8fd4f2,(f+z)%3?EM:GL)}});
  mk('board119',b=>{for(const x of[-3,3])b.cyl(x,2.6,0,.18,.18,5.2,0x59636e,{seg:7});b.rbox(0,6.8,0,9,4,.4,.2,0xffffff,GL);b.rbox(0,6.8,-.2,8.4,3.4,.2,.12,0xd8262a,GL);b.text('小心火燭',0,6.8,-.4,1.75,0xffffff,EM)});
  mk('garden',b=>{b.rbox(0,.35,0,2.2,.7,5,.15,0xd8cbb8);for(let i=0;i<9;i++)b.ball((i%3-1)*.5,.85,(i-4)*.52,.42,.38,.42,[0x4fa850,0xff7fa8,0x3f9444,0xffd23f,0x4fa850][i%5])});
}

/* 每 120 公尺重複的特色區塊：[起點, 長度, 哪一側]，一般建築會自動讓開 */
const SLOTS={'地震':[[8,24,1],[34,24,-1],[70,26,1],[88,26,-1]],'颱風淹水':[[28,22,-1],[82,26,-1]],'土石流':[[20,34,1],[78,28,1]],'火災':[[8,22,-1],[36,26,1],[82,30,-1]]};
const inSlot=(t,z,s)=>{const m=((z%120)+120)%120;return SLOTS[t].some(q=>q[2]===s&&m>=q[0]&&m<=q[0]+q[1])};
// 跨越賽道的建築：每題開始時排在視野外，附近的房子會讓開
const SPANS={'地震':['bunting','signal'],'颱風淹水':['floodgate','bunting'],'土石流':['tunnel','hang'],'火災':['overpass','signal']};
const SPAN={tunnel:{len:43,wide:3},overpass:{len:0,wide:7},floodgate:{len:0,wide:4}};
function addSpans(z,t,i){SPANS[t].forEach((_,k)=>{const n=SPANS[t][(k+i)%2];G.objs.push({k:'span',n,z:z+k*112,...SPAN[n]})})}
const busy=(z,pad=0)=>G.objs.some(o=>(o.k==='span'&&o.wide||o.k==='shelter')&&z>o.z-(o.wide||10)-pad&&z<o.z+(o.len||0)+(o.wide||10)+pad);
function drawSpan(o,z){
  const T=G.time;
  if(o.n==='tunnel'){put(X.portal,0,0,z-.6);for(let k=0;k<7;k++)put(X.tunnel,0,0,z+k*6);put(X.portal,0,0,z+43)}
  else if(o.n==='overpass'){put(X.overpass,0,0,z);for(let k=0;k<4;k++){const d=k&1?1:-1,x=((((T*13*d+k*17)%64)+64)%64)-32;put(X.carp,x,11.1,z+d*2,d*Math.PI/2,0,0,1,1,1,FLAGS[k])}}
  else if(o.n==='floodgate')put(X.floodgate,0,-.2,z);
  else if(o.n==='hang')put(X.hang,0,-1.6,z);
  else{put(X[o.n],0,0,z);if(o.n==='signal')put(X.zebra,0,0,z-4)}
}
const FANC=[0xff6f61,0x3fa9f5,0xffc62e,0x57c26b,0xb57cff,0xff8fc0].map(hex);
function scenes(z0,z1){
  const p=G.pos,T=G.time,face=s=>s>0?0:Math.PI;
  const every=(gap,ph,zone,fn,pad=0)=>{for(let i=Math.floor((p+z1+pad-ph)/gap);i*gap+ph>=p+z0-pad;i--){const z=i*gap+ph;if((!zone||zoneAt(z)===zone)&&!(pad>=12&&pad<=22&&busy(z,pad)))fn(z-p,i,hash(i*3.3+ph))}};
  const crowd=(x,z,s,n,seed)=>{for(let i=0;i<n;i++){const h=hash(seed+i*1.7),r=i%3,hop=calm?0:Math.abs(Math.sin(T*(5+h*3)+h*9))*.3;put(X.fan,x+s*r*1.3,(r+1)*.9+hop,z-4.8+(i/n)*9.6+h*.3,face(s)+Math.sin(T*2+h*9)*.2,0,0,1,1,1,pickC(FANC,h))}};
  const stand=(x,z,s,seed)=>{put(X.bleach,x,0,z,face(s));crowd(x,z,s,21,seed)};
  const flock=(x,y,z,n,sc)=>{for(let i=0;i<n;i++){const a=T*.7+i,fx=x+Math.abs(i-(n>>1))*-1.2+i*2,fz=z+Math.abs(i-(n>>1))*1.6,fy=y+Math.sin(a)*.6,w=Math.sin(T*8+i)*.6;put(X.bird,fx,fy,fz,.4,0,0,sc);put(X.wing,fx,fy,fz,.4,0,w,sc);put(X.wing,fx,fy,fz,.4+Math.PI,0,w,sc)}};

  /* 地面細節 */
  every(4,1,null,(z,i,h)=>{if(z>95)return;const t=zoneAt(z+p);for(const s of[-1,1]){const n=hash(i*7.7+s),x=s*(11.3+n*13);
    if(t==='火災'){if(n<.12)put(X.garden,s*13,.05,z)}else if(t==='颱風淹水'&&s>0){if(n<.4)put(X.pebble,11.5+n*8,-.15-n*.5,z,n*6,0,0,1.6)}else if(n<.72)put(X.tuft,x,0,z,n*6,0,0,1.3+n*.7,undefined,undefined,WHITE,.25);else put(X.pebble,s*(8.2+n*2),.05,z,n*6,0,0,1.2)}});
  every(84,40,null,z=>{for(let l=-1;l<2;l++)put(X.arrow,l*LW,0,z)});

  /* 地震小鎮 */
  every(24,0,'地震',z=>put(X.viaduct,-52,0,z),24);
  {const q=(((T*34-p*.2)%420)+420)%420-110;for(let c=0;c<4;c++){const z=q+c*11.8;if(z>z0-20&&z<z1&&zoneAt(z+p)==='地震')put(X.train,-52,8.8,z,0,0,0,1,1,1)}}
  every(120,20,'地震',(z,i)=>i&1?put(X.school,20,0,z,0):put(X.temple,18.5,0,z,0),20);
  every(120,46,'地震',(z,i)=>stand(14,z,-1,i),12);
  every(120,82,'地震',(z,i,h)=>{put(X.play,18,0,z,-.4);put(X.tree,25,0,z-6,1,0,0,1.5,undefined,undefined,WHITE,.1);put(X.tree,25,0,z+8,2,0,0,1.7,undefined,undefined,WHITE,.1);for(let k=0;k<4;k++)put(X.fan,13.5+hash(i+k)*3,Math.abs(Math.sin(T*5+k*2))*.3,z-7+k*4.6,k,0,0,.9,.9,.9,pickC(FANC,hash(i*2+k)))},12);
  every(120,101,'地震',(z,i)=>{for(let k=0;k<5;k++){put(X.stall,-13.6,0,z-9.5+k*4.7,Math.PI,0,0,1,1,1,FLAGS[(k+i&3)]);if(k<4)put(X.fan,-11.4,0,z-7+k*4.7,Math.PI+k,0,0,.95,.95,.95,pickC(FANC,hash(k+i*3)))}},14);
  every(240,150,'地震',(z,i)=>{const x=46,y=14,r=calm?0:T*.22;put(X.ferrisLeg,x,0,z+1.2,-.5,0,0,1.15);put(X.ferris,x,y,z,-.5,0,r,1.15,1.15,1.15,hex(0xff6f91));for(let k=0;k<10;k++){const a=r+k*TAU/10,c=Math.cos(a)*12.6;put(X.gondola,x+c*Math.cos(.5),y+Math.sin(a)*12.6,z+c*Math.sin(.5),-.5,0,0,1.25,1.25,1.25,FLAGS[k&3])}},20);
  every(30,13,'地震',(z,i,h)=>{const s=i&1?1:-1;put(X.carp,s*11.4,.02,z,s>0?Math.PI:0,0,0,.95,.95,.95,pickC(FLAGS,h))},3);

  /* 颱風海岸 */
  every(120,39,'颱風淹水',(z,i)=>stand(14,z,-1,i+40),12);
  // 左側觀眾席與防汛站
  every(120,95,'颱風淹水',(z,i)=>{put(X.pump,-13.5,0,z-6,.1);put(X.pump,-13.5,0,z+5,-.1);for(let k=0;k<4;k++)put(X.firefighter,-11,0,z-9+k*5,Math.PI/2+k,0,0,1.05);for(let k=0;k<5;k++)put(X.sand,-18,0,z-9+k*4.4,0,0,0,1.3)},14);
  every(62,20,'颱風淹水',(z,i,h)=>{const x=58+h*34,s=1.1+h*.4;put(X.turbine,x,-1,z,0,0,0,s);put(X.blades,x,-1+22.2*s,z-1.2*s,0,0,T*(calm?.1:2.4)+i,s)},10);
  every(62,51,'颱風淹水',(z,i,h)=>{put(X.turbine,-44-h*20,0,z);put(X.blades,-44-h*20,22.2,z-1.2,0,0,T*(calm?.1:2.2)+i*2)},10);
  every(190,120,'颱風淹水',(z,i)=>put(X.ship,74,-1.2+Math.sin(T*.9+i)*.5,z+Math.sin(T*.1)*8,.35,Math.sin(T*.8)*.03,Math.sin(T*.7)*.04,1.3),30);
  every(30,6,'颱風淹水',(z,i,h)=>{const u=(T*.13+h)%1,k=Math.sin(u*Math.PI);put(X.swell,60-u*37,-1.5+k*.75,z,.08,0,0,1+k*.7,.5+k*.9,1.1)},10);
  every(56,33,'颱風淹水',(z,i,h)=>{const u=(T*.42+h)%1.6;if(u<1)for(let k=0;k<2;k++){const a=u*Math.PI-k*.35;if(a>0)put(X.dolphin,29+h*8+k*2.4,-2+Math.sin(a)*4.2,z+u*13-k*2.6,0,-Math.cos(a)*.95,0,1.25)}put(X.buoy,27+h*7,-.9+Math.sin(T*2+i)*.35,z-14,0,Math.sin(T*1.7)*.14,Math.sin(T*1.3)*.2)});
  every(18,9,'颱風淹水',(z,i,h)=>{if(h<.55)put(X.parasol,13.2+h*2,-.3,z,h*6,.3,-.42+Math.sin(T*6+i)*.12,.95,.95,.95,pickC(FLAGS,h))});
  if(G.zone==='颱風淹水'&&!calm)for(let i=0;i<26;i++){const u=(T*(.4+hash(i)*.35)+hash(i+7))%1,z=16+hash(i+30)*60;put(X.cube,30-u*62,1.5+hash(i+3)*9+Math.sin(u*14+i)*1.3,z,T*6+i,T*5,i,.34,.04,.2,i&1?[.35,.62,.25]:[.62,.7,.25])}

  /* 土石山谷 */
  every(120,37,'土石流',(z,i)=>{if(i%2===0){put(X.fall,25,0,z);for(let k=0;k<7;k++){const u=(T*.5+k/7)%1;put(X.puff,21+Math.sin(k*5)*2,.4+u*2.6,z+Math.sin(k*3)*3.4,0,0,0,.5+u*1.1,undefined,undefined,[.92,.97,1])}put(X.deer,13.5,0,z-7,2.4);put(X.deer,14.5,0,z-10,1.6,0,0,.7)}else{put(X.terrace,32,-.2,z);put(X.cabin,16,0,z-7,.2);for(let k=0;k<3;k++)put(X.fan,12.4,Math.abs(Math.sin(T*5+k))*.25,z-1+k*2.2,k*.5,0,0,1,1,1,pickC(FANC,hash(k+i)))}},22);
  every(120,92,'土石流',(z,i)=>{put(X.digger,15,0,z,.9);put(X.arm,15,.2+Math.sin(T*1.1)*.3,z,.9+Math.sin(T*.5)*.3,Math.sin(T*1.1)*.14);put(X.rock,18.5,0,z+3,1,0,0,2.4);put(X.cabin,20,0,z+11,.1,0,0,1.1);put(X.firefighter,12,0,z-5,-1.3,0,0,1.05);put(X.warn,11,0,z-8);for(let k=0;k<4;k++)put(X.cone,10.6,0,z-6+k*3,0,0,0,.8)},16);
  every(75,30,'土石流',z=>put(X.dam,-15.7,-.2,z,0,0,0,.82),6);
  every(24,0,'土石流',z=>{put(X.cable,-19,19.8,z);put(X.cable,-23,19.8,z)},24);every(96,48,'土石流',z=>put(X.pylon,-21,0,z));
  for(let k=0;k<8;k++){const d=k&1?1:-1,z=((((T*7*d+k*46-p)%368)+368)%368)-60;if(z<z1&&z>z0&&zoneAt(z+p)==='土石流')put(X.gond2,k&1?-19:-23,19.7,z,0,0,Math.sin(T*1.4+k)*.06,1.15,1.15,1.15,FLAGS[k>>1&3])}

  /* 火場城市 */
  every(120,19,'火災',(z,i)=>stand(14,z,-1,i+80),12);
  every(120,49,'火災',z=>{put(X.hospital,21,.1,z);put(X.carp,12.6,.1,z-5,Math.PI,0,0,1.1,1.1,1.1);put(X.spark,12.6,2.15,z-5,0,0,0,.28,.2,.28,Math.sin(T*9)>0?[1,.2,.15]:[.2,.45,1]);put(X.garden,13,.1,z+8)},14);
  every(120,97,'火災',(z,i)=>{                   // 消防隊滅火
    put(X.burnt,-23,0,z,Math.PI,0,0,1.15);for(let k=0;k<4;k++)put(X.flame,-18.8,3.4+(k%3)*3.1,z+(k%3-1)*3,T*3+k,0,0,1.3,1.5+.5*Math.sin(T*9+k*2),1.3);put(X.flame,-23,13.9,z,T*2,0,0,3,3.4+Math.sin(T*8)*.5,3);
    for(let k=0;k<5;k++){const a=(T*.35+k/5)%1;put(X.puff,-23+a*8,16+a*20,z,k,0,0,1.5+a*4.4,undefined,undefined,[.42-.1*a,.36-.06*a,.42])}
    put(X.truck,-12.6,.1,z-9,.15,0,0,1.15);put(X.truck,-12.6,.1,z+9,Math.PI-.12,0,0,1.15);for(const q of[-9,9])put(X.spark,-12.6,3.7,z+q+(q<0?3:-3),0,0,0,.32,.32,.32,Math.sin(T*9+q)>0?[1,.2,.15]:[.2,.45,1]);
    for(const q of[-3.2,3.2]){put(X.firefighter,-11.6,.1,z+q,Math.PI/2,0,0,1.15);for(let k=0;k<16;k++){const u=(k/16+T*1.9)%1;put(X.puff,-12.6-u*6.6,1.5+u*9.5-u*u*3.4,z+q*(1-u*.6),0,0,0,.13+u*.24,undefined,undefined,[.72,.9,1])}}},16);
  every(60,28,'火災',(z,i)=>{const s=i&1?1:-1;put(X.board119,s*15.4,0,z,s*.35,0,0,.8)});
  every(26,11,'火災',(z,i,h)=>{const s=i&1?1:-1;put(X.carp,s*12.2,.1,z,s>0?Math.PI:0,0,0,1,1,1,h<.4?hex(0xffc62e):pickC(BRICKS,h))},3);
  if(G.zone==='火災'){const x=Math.sin(T*.25)*17,z=62+Math.sin(T*.4)*16,y=23+Math.sin(T*.9)*1.2,r=Math.cos(T*.25)*.5;put(X.heli,x,y,z,Math.PI/2*Math.sign(r)-r*.4,.08,-r*.2,1.1);put(X.rotor,x,y+2,z,T*(calm?1:26),0,0,1.1)}

  /* 天空 */
  if(G.zone==='地震'||G.zone==='土石流')for(let k=0;k<2;k++)flock(((T*3.2+k*70)%150)-75,24+k*6,85+k*40,7,1.5);
  if(G.zone==='颱風淹水')flock(((T*6)%130)-50,15,60,5,1.3);
}
