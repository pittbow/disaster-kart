/* ===== 3D 引擎（WebGL2，自製，無外部函式庫） ===== */
const cv=$('cv'),gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
const LW=4;                                  // 車道寬
const MAT={GLOSS:1,GLOW:2,WATER:3,ROAD:4,GRASS:5};
const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
const TAU=Math.PI*2;

class Mesh{                                   // 把許多基本形狀合成一個模型
  constructor(){this.v=[];this.i=[];this.n=0}
  add(vs,idx,col,o={}){
    const c=typeof col==='number'?hex(col):col,[x,y,z]=o.at||[0,0,0],[a,b,g]=o.rot||[0,0,0];
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cg=Math.cos(g),sg=Math.sin(g);
    const R=(p,q,r)=>{let t=p*cg-q*sg;q=p*sg+q*cg;p=t;t=q*ca-r*sa;r=q*sa+r*ca;q=t;return[p*cb+r*sb,q,-p*sb+r*cb]};
    for(const k of idx)this.i.push(k+this.n);
    for(const w of vs){const p=R(w[0],w[1],w[2]),n=R(w[3],w[4],w[5]);this.v.push(p[0]+x,p[1]+y,p[2]+z,...n,...c,o.mat||0,o.paint?1:0)}
    this.n+=vs.length;return this;
  }
  box(x,y,z,w,h,d,col,o={}){                  // y 為中心
    const vs=[],id=[];w/=2;h/=2;d/=2;
    for(let ax=0;ax<3;ax++)for(const s of[-1,1]){const b=vs.length;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0],n=[0,0,0];p[ax]=s;p[(ax+1)%3]=i;p[(ax+2)%3]=j;n[ax]=s;vs.push([p[0]*w,p[1]*h,p[2]*d,...n])}id.push(b,b+1,b+2,b,b+2,b+3)}
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  rbox(x,y,z,w,h,d,r,col,o={}){               // 圓角方塊
    if(Mesh.lod===1)return this.box(x,y,z,w,h,d,col,o);
    const H=[w/2,h/2,d/2];r=Math.min(r,...H)*.999;const vs=[],id=[],K=Mesh.fine?6:4;
    const g=H.map(t=>K===6?[-t,-t+r*.42,-t+r,t-r,t-r*.42,t]:[-t,-t+r,t-r,t]);
    for(let ax=0;ax<3;ax++)for(const s of[-1,1]){const b=vs.length,u=(ax+1)%3,v=(ax+2)%3;
      for(let i=0;i<K;i++)for(let j=0;j<K;j++){const q=[0,0,0];q[ax]=s*H[ax];q[u]=g[u][i];q[v]=g[v][j];
        const inn=q.map((t,k)=>clamp(t,-H[k]+r,H[k]-r)),dr=q.map((t,k)=>t-inn[k]),l=Math.hypot(...dr);
        vs.push([...inn.map((t,k)=>t+dr[k]/l*r),...dr.map(t=>t/l)])}
      for(let i=0;i<K-1;i++)for(let j=0;j<K-1;j++){const a=b+i*K+j;id.push(a,a+1,a+K+1,a,a+K+1,a+K)}}
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  cyl(x,y,z,r0,r1,h,col,o={}){                // y 為中心，r0 底、r1 頂
    const N=Mesh.lod?Math.min(6,o.seg||6):o.seg||(Mesh.fine?14:10),vs=[],id=[],sl=(r0-r1)/h,k=Math.hypot(1,sl);
    for(let i=0;i<=N;i++){const a=i/N*TAU,c=Math.cos(a),s=Math.sin(a);vs.push([c*r0,-h/2,s*r0,c/k,sl/k,s/k],[c*r1,h/2,s*r1,c/k,sl/k,s/k])}
    for(let i=0;i<N;i++){const a=i*2;id.push(a,a+1,a+3,a,a+3,a+2)}
    for(const[r,yy,n]of[[r0,-h/2,-1],[r1,h/2,1]]){if(r<.001)continue;const b=vs.length;vs.push([0,yy,0,0,n,0]);for(let i=0;i<=N;i++){const a=i/N*TAU;vs.push([Math.cos(a)*r,yy,Math.sin(a)*r,0,n,0])}for(let i=1;i<=N;i++)id.push(b,b+i,b+i+1)}
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  ball(x,y,z,a,b,c,col,o={}){
    const N=Mesh.lod?6:o.seg||(Mesh.fine?14:10),M=Mesh.lod?4:o.ring||(Mesh.fine?9:7),vs=[],id=[],t1=o.half?Math.PI/2:Math.PI;
    for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const t=j/M*t1,p=i/N*TAU,nx=Math.sin(t)*Math.cos(p),ny=Math.cos(t),nz=Math.sin(t)*Math.sin(p),l=Math.hypot(nx/a,ny/b,nz/c);
      vs.push([nx*a,ny*b,nz*c,nx/a/l,ny/b/l,nz/c/l])}
    for(let j=0;j<M;j++)for(let i=0;i<N;i++){const q=j*(N+1)+i;id.push(q,q+1,q+N+2,q,q+N+2,q+N+1)}
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  torus(x,y,z,R,r,col,o={}){                  // 立在 XY 平面
    const N=Mesh.lod?8:o.seg||(Mesh.fine?20:14),M=Mesh.lod?3:Mesh.fine?8:6,vs=[],id=[],A=o.arc||TAU;
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const p=i/N*A,q=j/M*TAU,c=Math.cos(p),s=Math.sin(p);vs.push([c*(R+r*Math.cos(q)),s*(R+r*Math.cos(q)),r*Math.sin(q),c*Math.cos(q),s*Math.cos(q),Math.sin(q)])}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j;id.push(a,a+1,a+M+2,a,a+M+2,a+M+1)}
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  prism(x,y,z,pts,d,col,o={}){                // XY 多邊形（凸），沿 Z 擠出
    const vs=[],id=[];
    for(const s of[-1,1]){const b=vs.length;for(const p of pts)vs.push([p[0],p[1],s*d/2,0,0,s]);for(let i=1;i<pts.length-1;i++)id.push(b,b+i,b+i+1)}
    pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,n=[(q[1]-p[1])/l,-(q[0]-p[0])/l,0],b=vs.length;vs.push([p[0],p[1],-d/2,...n],[q[0],q[1],-d/2,...n],[q[0],q[1],d/2,...n],[p[0],p[1],d/2,...n]);id.push(b,b+1,b+2,b,b+2,b+3)});
    return this.add(vs,id,col,{...o,at:[x,y,z]});
  }
  plane(x0,x1,y0,y1,z0,z1,nz,col,o={}){       // 地面長條，可左右傾斜
    const vs=[],id=[],l=Math.hypot(x1-x0,y1-y0),n=[-(y1-y0)/l,(x1-x0)/l,0];
    for(let i=0;i<=nz;i++){const z=z0+(z1-z0)*i/nz;vs.push([x0,y0,z,...n],[x1,y1,z,...n])}
    for(let i=0;i<nz;i++){const a=i*2;id.push(a,a+1,a+3,a,a+3,a+2)}
    return this.add(vs,id,col,o);
  }
  rock(x,y,z,a,b,c,col,seed=1){               // 有稜角的石頭
    const L0=Mesh.lod;Mesh.lod=0;const m=new Mesh().ball(0,0,0,1,1,1,0,{seg:8,ring:5});Mesh.lod=L0;const P=k=>{const p=[m.v[k*11],m.v[k*11+1],m.v[k*11+2]],h=hash(Math.round(p[0]*9)*3+Math.round(p[1]*9)*17+Math.round(p[2]*9)*31+seed);return[p[0]*a*(.78+h*.4),p[1]*b*(.78+h*.4),p[2]*c*(.78+h*.4)]};
    const vs=[],id=[];
    for(let i=0;i<m.i.length;i+=3){const A=P(m.i[i]),B=P(m.i[i+1]),C=P(m.i[i+2]),u=B.map((t,k)=>t-A[k]),v=C.map((t,k)=>t-A[k]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n);if(l<1e-6)continue;
      if(n[0]*A[0]+n[1]*A[1]+n[2]*A[2]<0)n=n.map(t=>-t);n=n.map(t=>t/l);const q=vs.length;vs.push([...A,...n],[...B,...n],[...C,...n]);id.push(q,q+1,q+2)}
    return this.add(vs,id,col,{at:[x,y,z]});
  }
  text(s,x,y,z,h,col,o={}){                   // 立體字：由點陣字轉成小方塊
    const px=26,k=document.createElement('canvas'),g=k.getContext('2d',{willReadFrequently:true});k.width=px*s.length+4;k.height=px+6;
    g.font=`900 ${px}px "PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif`;g.textBaseline='middle';g.fillStyle='#fff';g.fillText(s,2,k.height/2+1);
    const d=g.getImageData(0,0,k.width,k.height).data,u=h/px;
    for(let r=0;r<k.height;r++){let st=-1;for(let q=0;q<=k.width;q++){const on=q<k.width&&d[(r*k.width+q)*4+3]>120;if(on&&st<0)st=q;if(!on&&st>=0){this.box(x+((st+q)/2-k.width/2)*u,y+(k.height/2-r)*u,z,(q-st)*u,u*1.04,.18,col,o);st=-1}}}
    return this;
  }
  done(){
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(this.v),gl.STATIC_DRAW);
    [[0,3,0],[1,3,12],[2,4,24],[3,1,40]].forEach(([l,n,f])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,44,f)});
    this.ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.ib);
    for(let l=0;l<6;l++){gl.enableVertexAttribArray(4+l);gl.vertexAttribPointer(4+l,l===5?2:4,gl.FLOAT,false,88,l*16);gl.vertexAttribDivisor(4+l,1)}
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(this.i),gl.STATIC_DRAW);
    this.count=this.i.length;this.v=this.i=null;this.buf=new Float32Array(22*16);this.k=this.s=0;Mesh.all.push(this);return this;
  }
}
Mesh.all=[];Mesh.lod=0;Mesh.fine=false;
const WHITE=[1,1,1];
/* 放置一個模型：位置、旋轉(ry,rx,rz)、縮放、染色、搖擺、是否隨賽道彎曲、霧的比例 */
function put(m,x,y,z,ry=0,rx=0,rz=0,sx=1,sy=sx,sz=sx,tint=WHITE,sway=0,bend=1,fog=1){
  if(z>58&&m.lo)m=m.lo;
  if(m.k*22+22>m.buf.length){const n=new Float32Array(m.buf.length*2);n.set(m.buf);m.buf=n}
  const b=m.buf;let o=m.k++*22;
  if(z<74&&!m.noShadow){const q=m.s++*22;if(q!==o){b.copyWithin(o,q,q+22);o=q}}   // 近處的排前面，只有它們計算陰影
  const ca=Math.cos(rx),sa=Math.sin(rx),cb=Math.cos(ry),sb=Math.sin(ry),cg=Math.cos(rz),sg=Math.sin(rz);
  b[o]=(cg*cb+sg*sa*sb)*sx;b[o+1]=sg*ca*sx;b[o+2]=(-cg*sb+sg*sa*cb)*sx;
  b[o+4]=(-sg*cb+cg*sa*sb)*sy;b[o+5]=cg*ca*sy;b[o+6]=(sg*sb+cg*sa*cb)*sy;
  b[o+8]=ca*sb*sz;b[o+9]=-sa*sz;b[o+10]=ca*cb*sz;
  b[o+12]=x;b[o+13]=y;b[o+14]=z;b[o+3]=b[o+7]=b[o+11]=0;b[o+15]=1;
  b[o+16]=tint[0];b[o+17]=tint[1];b[o+18]=tint[2];b[o+19]=sway;b[o+20]=bend;b[o+21]=fog;
}

const HEAD=`#version 300 es
precision highp float;precision highp int;`;
const VERT=HEAD+`
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;layout(location=3) in float pt;
layout(location=4) in mat4 M;layout(location=8) in vec4 tint;layout(location=9) in vec2 fx;
uniform mat4 VP,SM;uniform vec2 uB;uniform float T;uniform bool depthOnly;
out vec3 N,W,V;out vec4 C;out vec3 S;out float F;
void main(){
  vec4 w=M*vec4(p,1.);
  if(tint.a>0.){float h=max(w.y,0.);w.x+=tint.a*(sin(T*3.1+w.z*.35+M[3].x)*.35+.65)*pow(h,1.4)*.1;}
  W=w.xyz;S=(SM*w).xyz*.5+.5;
  if(depthOnly){gl_Position=SM*w;return;}
  float d=w.z;w.x+=uB.x*d*d*fx.x;w.y+=uB.y*d*d*fx.x;
  N=mat3(M)*n;V=w.xyz;F=fx.y;
  C=vec4(pow(c.rgb*mix(vec3(1.),tint.rgb,pt),vec3(2.2)),c.a);
  gl_Position=VP*w;
}`;
const FRAG=HEAD+`precision highp sampler2DShadow;
in vec3 N,W,V;in vec4 C;in vec3 S;in float F;out vec4 o;
uniform sampler2DShadow sm;uniform vec3 L,sun,skyC,gndC,fogC,eye;uniform float T,pos,wet,flash,shOn;uniform vec2 fogR;
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float shade(){
  if(shOn<.5||any(lessThan(S,vec3(.01)))||any(greaterThan(S,vec3(.99))))return 1.;
  float s=0.,e=1./float(textureSize(sm,0).x);
  for(int i=0;i<5;i++){vec2 k=i==0?vec2(0):i==1?vec2(1.2,.5):i==2?vec2(-1.2,-.5):i==3?vec2(-.5,1.2):vec2(.5,-1.2);s+=texture(sm,vec3(S.xy+k*e,S.z-.0016));}
  vec2 q=abs(S.xy-.5)*2.;return mix(s/5.,1.,smoothstep(.8,.98,max(q.x,q.y)));
}
void main(){
  vec3 n=normalize(N),v=normalize(eye-V),a=C.rgb;int m=int(C.a+.5);vec2 g=vec2(W.x,W.z+pos);float gloss=m==1?1.:0.;
  if(m==2){o=vec4(a*1.25,1);}
  else{
    if(m==5){float k=ns(g*.16)+.5*ns(g*.5);a*=.8+.3*smoothstep(.45,1.,k);a*=.93+.14*step(.5,fract(g.y/12.));a+=vec3(.05,.05,.0)*step(.93,ns(g*2.6));}
    if(m==4){a*=.86+.28*ns(g*5.);a*=.94+.12*ns(g*.35);}
    if(m==3){
      vec2 q=g*.22+vec2(T*.12,-T*.35);float r=ns(q+ns(q*1.7+T*.2)),r2=ns(g*.5-vec2(T*.3,T*.6));
      n=normalize(vec3((r-.5)*.5,1.,(r2-.5)*.5));float foam=smoothstep(.035,.0,abs(r-.5))*.7+smoothstep(.72,.8,r2)*.35;a=mix(a*(.75+.5*r),mix(a,vec3(1.),.75),foam);gloss=.8;}
    float sh=shade(),nl=max(dot(n,L),0.);
    vec3 li=mix(gndC,skyC,n.y*.5+.5)+sun*smoothstep(0.,.75,nl)*sh;
    vec3 col=a*li;vec3 hv=normalize(L+v);
    float fr=pow(1.-max(dot(n,v),0.),3.);
    col+=gloss*(sun*pow(max(dot(n,hv),0.),70.)*.55*sh+skyC*fr*.45);
    col+=a*skyC*fr*.35;
    if(m==4&&wet>.01){float pd=smoothstep(.5,.62,ns(g*.23+3.))*wet;col=mix(col*(1.-.3*wet),fogC*.8,pd*(.35+.5*fr));col+=pd*step(.965,ns(g*3.+vec2(0.,floor(T*9.)*7.)))*.35;}
    col+=a*flash*.7;o=vec4(col,1);
  }
  float f=smoothstep(fogR.x,fogR.y,abs(V.z))*F;
  if(F>=0.)o.rgb=mix(o.rgb,fogC,f);
  o.rgb=pow(clamp(o.rgb,0.,1.),vec3(1./2.2));
}`;
const SKYV=HEAD+`out vec2 q;void main(){q=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(q,.9999,1);}`;
const SKYF=HEAD+`in vec2 q;out vec4 o;uniform vec3 f,r,u,top,low,sunC,L;uniform vec2 tn;uniform float flash;
void main(){vec3 d=normalize(f+r*q.x*tn.x+u*q.y*tn.y);vec3 c=mix(low,top,smoothstep(-.02,.55,d.y));
 vec3 s=normalize(vec3(.35,.26,.9));float k=max(dot(d,s),0.);c+=sunC*(pow(k,900.)*2.+pow(k,40.)*.25+pow(k,6.)*.12);
 o=vec4(pow(clamp(c+flash*.5,0.,1.),vec3(1./2.2)),1);}`;
function program(v,f){
  const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
  const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u};
}
let PR,PS,shTex,shFB,skyVAO,SH=1024,quality=0;
function initGL(){
  PR=program(VERT,FRAG);PS=program(SKYV,SKYF);skyVAO=gl.createVertexArray();
  SH=Math.max(innerWidth,innerHeight)>900?2048:1024;
  shTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shTex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SH,SH);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  shFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.enable(gl.DEPTH_TEST);
}
const nrm=a=>{const l=Math.hypot(...a);return a.map(t=>t/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const lin=c=>c.map(t=>Math.pow(t,2.2));
/* env：天空、光線、霧；cam：eye,target,tan(垂直半視角),roll */
function render(cam,env){
  const f=nrm(cam.target.map((t,i)=>t-cam.eye[i]));let r=nrm(cross([Math.sin(cam.roll||0),Math.cos(cam.roll||0),0],f)),u=cross(f,r);
  const ty=cam.tan,tx=ty*cv.width/cv.height,n=.5,fr=700,e=cam.eye,A=(fr+n)/(fr-n),B=-2*fr*n/(fr-n);
  const row=(a,s)=>[a[0]*s,a[1]*s,a[2]*s,-dot(a,e)*s],X=row(r,1/tx),Y=row(u,1/ty),Wd=row(f,1),Z=[A*Wd[0],A*Wd[1],A*Wd[2],A*Wd[3]+B];
  const VP=[];for(let i=0;i<4;i++)VP.push(X[i],Y[i],Z[i],Wd[i]);
  const L=nrm(env.L),lx=nrm(cross([0,1,0],L)),ly=cross(L,lx),cc=env.center,R=env.radius,SM=[];
  for(let i=0;i<4;i++){const q=i<3?i:-1,g=(a,s)=>q>=0?a[q]*s:-dot(a,cc)*s;SM.push(g(lx,1/R),g(ly,1/R),g(L,-1/(R*2.2)),i===3?1:0)}
  for(const m of Mesh.all)if(m.k){gl.bindBuffer(gl.ARRAY_BUFFER,m.ib);gl.bufferData(gl.ARRAY_BUFFER,m.buf.subarray(0,m.k*22),gl.DYNAMIC_DRAW)}
  const U=PR.u,go=sh=>{for(const m of Mesh.all){const n=sh?m.s:m.k;if(n){gl.bindVertexArray(m.vao);gl.drawElementsInstanced(gl.TRIANGLES,m.count,gl.UNSIGNED_INT,0,n)}}};
  gl.useProgram(PR.p);gl.uniformMatrix4fv(U.SM,false,SM);gl.uniform1f(U.T,env.T);
  gl.activeTexture(gl.TEXTURE0);
  if(quality<2){gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,SH,SH);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(U.depthOnly,1);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);go(true);gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
  gl.bindTexture(gl.TEXTURE_2D,shTex);
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  const top=lin(env.top),low=lin(env.low),v3=(l,a)=>gl.uniform3f(l,a[0],a[1],a[2]);
  gl.useProgram(PR.p);gl.uniform1i(U.depthOnly,0);gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform2f(U.uB,env.bend[0],env.bend[1]);
  v3(U.L,L);v3(U.sun,env.sun);v3(U.skyC,env.amb);v3(U.gndC,env.gnd);v3(U.fogC,low);v3(U.eye,e);gl.uniform1f(U.pos,env.pos);gl.uniform1f(U.wet,env.wet);gl.uniform1f(U.flash,env.flash);gl.uniform1f(U.shOn,quality<2?1:0);gl.uniform2f(U.fogR,env.fog[0],env.fog[1]);gl.uniform1i(U.sm,0);
  go(false);
  gl.useProgram(PS.p);const Q=PS.u;gl.depthFunc(gl.LEQUAL);v3(Q.f,f);v3(Q.r,r);v3(Q.u,u);v3(Q.top,top);v3(Q.low,low);v3(Q.sunC,env.disc);gl.uniform2f(Q.tn,tx,ty);gl.uniform1f(Q.flash,env.flash);
  gl.bindVertexArray(skyVAO);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
  for(const m of Mesh.all)m.k=m.s=0;
}
