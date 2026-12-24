// ---------- Hopf view: S³ (stereographic), CP¹ and the Eguchi–Hanson fibre surface ----------
// z = e^{iδ}(cos θ/2, e^{iφ} sin θ/2),  e = z†σz = (sin θ cos φ, sin θ sin φ, cos θ).
// Picture axes: (x, y, z) of the formulas is drawn as (x, z, −y), so θ = 0 is up.
const HP=(()=>{
const ES=1.3,E0=-.72,EN=400,RAD=Math.PI/180,SAMPLES=[30,60,90,120],TMAX=178;
const el=[0,1,2].map(i=>{const e=$('h'+i),c=e.querySelector('canvas');return{e,c,g:c.getContext('2d')};});
let on=load('hopf')==='1'||location.hash==='#hopf',th=90,fi=0,many=false,follow=false,key='',geo=null;
// geometry of the map, in formula axes
const stereo=(t,f,d)=>{const a=Math.cos(t/2),b=Math.sin(t/2),k=1/(1-b*Math.sin(d+f));return[a*Math.cos(d)*k,a*Math.sin(d)*k,b*Math.cos(d+f)*k];};
const base=(t,f)=>[Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f),Math.cos(t)],ax=v=>[v[0],v[2],-v[1]];
const major=t=>1/Math.cos(t/2),minor=t=>Math.tan(t/2),outer=t=>major(t)+minor(t);
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
// A fibre is a circle in space: centre at distance tan(θ/2) from the origin, radius sec(θ/2). p and q are its farthest and nearest points.
function fibre(t,f){const p=stereo(t,f,Math.PI/2-f),q=stereo(t,f,-Math.PI/2-f),c=p.map((v,i)=>(v+q[i])/2),R=Math.hypot(...sub(p,c)),a=unit(sub(p,c)),r=sub(stereo(t,f,-f),c),k=dot(r,a),b=unit(r.map((v,i)=>v-k*a[i]));return{c,R,a,b};}
// Eguchi–Hanson fibre surface in bolt units: u = √(y⁴−1), y² = √(1+u²), fibre radius u/(2√(y²)), proper distance dλ = du/(2√(y²)); h is the height that embeds it without distortion.
const EH=(()=>{const o=[[0,0]],w=u=>u/2/(1+u*u)**.25;let h=0;for(let i=1;i<=700;i++){const u=i/100,dl=.01/2/(1+(u-.005)**2)**.25,dw=w(u)-w(u-.01);h+=Math.sqrt(Math.max(0,dl*dl-dw*dw));o.push([w(u),h]);}return o;})(),CUT=EH[100];
class Mesh{constructor(){this.v=new Float32Array(4e5);this.x=new Uint32Array(4e5);this.n=this.k=0;this.vao=gl.createVertexArray();this.b=[gl.createBuffer(),gl.createBuffer()];gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.b[0]);[3,3,4].reduce((o,s,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,40,o);return o+4*s;},0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.b[1]);}
 clear(){this.n=this.k=0;return this;}
 put(p,n,c){if(this.n+10>this.v.length){const o=this.v;this.v=new Float32Array(2*o.length);this.v.set(o);}const v=this.v,i=this.n;v[i]=p[0];v[i+1]=p[1];v[i+2]=p[2];v[i+3]=n[0];v[i+4]=n[1];v[i+5]=n[2];v[i+6]=c[0];v[i+7]=c[1];v[i+8]=c[2];v[i+9]=c[3]??1;this.n+=10;}
 surf(nu,nv,f){const s=this.n/10;if(this.k+6*nu*nv>this.x.length){const o=this.x;this.x=new Uint32Array(2*o.length+6*nu*nv);this.x.set(o);}for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)this.put(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*(nu+1)+i,b=a+nu+1;this.x.set([a,b,a+1,a+1,b,b+1],this.k);this.k+=6;}}
 ring({c,R,a,b},r,col,nu=96,nv=8){const N=cross(a,b);this.surf(nu,nv,(u,v)=>{const A=6.283185307*u,B=6.283185307*v,C=Math.cos(A),D=Math.sin(A),E=Math.cos(B),F=Math.sin(B),n=[0,1,2].map(i=>E*(C*a[i]+D*b[i])+F*N[i]);return[[0,1,2].map(i=>c[i]+R*(C*a[i]+D*b[i])+r*n[i]),n,col];});}
 ball(c,r,col,q=14){this.surf(q,q,(u,v)=>{const n=[Math.sin(Math.PI*v)*Math.cos(6.283185307*u),Math.cos(Math.PI*v),Math.sin(Math.PI*v)*Math.sin(6.283185307*u)];return[n.map((x,i)=>c[i]+r*x),n,col];});}
 send(){gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.b[0]);gl.bufferData(gl.ARRAY_BUFFER,this.v.subarray(0,this.n),gl.DYNAMIC_DRAW);if(this.k)gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,this.x.subarray(0,this.k),gl.DYNAMIC_DRAW);}
}
const vs=`#version 300 es
precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;uniform mat4 V;uniform vec4 T;uniform float ps;out vec3 P,N;out vec4 C;void main(){P=p*T.w+T.xyz;N=n;C=c;gl_Position=V*vec4(P+vec3(0,.25,0),1);gl_PointSize=ps;}`,
fs=`#version 300 es
precision highp float;in vec3 P,N;in vec4 C;uniform vec3 eye;uniform float ps,cut;out vec4 o;void main(){if(ps>0.){if(length(gl_PointCoord-.5)>.5)discard;o=vec4(C.rgb*C.a,C.a);return;}
 if(cut>0.&&abs(atan(P.x,P.z)-.62)<cut)discard;vec3 n=normalize(N),l=normalize(vec3(.4,1.,.5)),e=normalize(eye-P-vec3(0,.25,0));if(dot(n,e)<0.)n=-n;float d=.62+.45*max(dot(n,l),0.),s=pow(max(dot(n,normalize(l+e)),0.),40.)*.22;o=vec4((C.rgb*d+s)*C.a,C.a);}`;
let pr=null,q={};
function init(){if(geo)return;pr=program(vs,fs);for(const n of['V','T','ps','eye','cut'])q[n]=gl.getUniformLocation(pr,n);geo=[0,1,2].map(()=>({o:new Mesh,t:new Mesh}));geo.bead=new Mesh;geo.pt=new Mesh;}
const rgb=n=>{const v=parseInt(CO[n].slice(1),16);return[v>>16&255,v>>8&255,v&255].map(x=>x/255);},mix=(a,b,s)=>a.map((v,i)=>v+(b[i]-v)*s),hue=x=>[0,.36,.68].map(o=>.55+.42*Math.cos(6.283185307*(x+o))),ramp=t=>{const s=t/180,m=[.60,.33,.72];return s<.5?mix([.14,.36,.95],m,2*s):mix(m,[1,.36,.14],2*s-1);};
const show=()=>many?[...SAMPLES.filter(v=>Math.abs(v-tg())>.5),tg()]:[tg()],tg=()=>Math.min(TMAX,th),fit=()=>1.2/Math.max(...show().map(v=>outer(v*RAD)));
function build(){
 const ink=rgb('ink'),hot=rgb('hot'),blue=rgb('blue'),fl=mix(rgb('line'),ink,.12),L=show(),k=fit(),sc=o=>({c:ax(o.c).map(v=>v*k),R:o.R*k,a:ax(o.a),b:ax(o.b)}),[A,B,C]=geo;for(const g of geo){g.o.clear();g.t.clear();}
 for(const v of L){const t=v*RAD,R=major(t)*k,r=minor(t)*k,sel=v===L[L.length-1],n=many?16:24;
  (many?A.o:A.t).surf(120,48,(a,b)=>{const x=6.283185307*a,y=6.283185307*b,N=[Math.cos(y)*Math.cos(x),Math.sin(y),Math.cos(y)*Math.sin(x)];return[[(R+r*Math.cos(y))*Math.cos(x),r*Math.sin(y),(R+r*Math.cos(y))*Math.sin(x)],N,many?ramp(v):[...mix(fl,ramp(v),.35),.42]];});
  for(let i=0;i<n;i++){const f=fi*RAD+6.283185307*i/n,c=many?mix(ramp(v),dark?[1,1,1]:[0,0,0],.32):hue(f/6.283185307);if(i||!sel)A.o.ring(sc(fibre(t,f)),many?.007:.011,c,many?72:96,6);B.o.ball(ax(base(t,f)),many?.026:.034,c,8);}
  B.o.ring({c:[0,Math.cos(t),0],R:Math.sin(t),a:[1,0,0],b:[0,0,1]},sel?.014:.010,many?ramp(v):sel?ink:fl,120,6);}
 B.t.surf(64,40,(u,v)=>{const n=[Math.sin(Math.PI*v)*Math.cos(6.283185307*u),Math.cos(Math.PI*v),Math.sin(Math.PI*v)*Math.sin(6.283185307*u)];return[n,n,[...fl,.42]];});
 for(let i=0;i<4;i++){const a=i*Math.PI/4;B.o.ring({c:[0,0,0],R:1,a:[Math.cos(a),0,Math.sin(a)],b:[0,1,0]},.0035,mix(fl,ink,.25),96,4);}
 B.o.ball(ax(base(tg()*RAD,fi*RAD)),.075,hot);
 const s=ES,y0=E0;C.o.surf(96,70,(a,b)=>{const i=Math.round(EN*b*b),j=Math.min(EN-1,Math.max(1,i)),dw=EH[j+1][0]-EH[j-1][0],dh=EH[j+1][1]-EH[j-1][1],x=6.283185307*a;return[[s*EH[i][0]*Math.cos(x),y0+s*EH[i][1],s*EH[i][0]*Math.sin(x)],unit([-dh*Math.cos(x),dw,-dh*Math.sin(x)]),i<=100?mix(rgb('line'),hot,.6):rgb('line')];});
 const rg=(e,r,c)=>C.o.ring({c:[0,y0+s*e[1],0],R:s*e[0],a:[1,0,0],b:[0,0,1]},r,c,96,6);rg(CUT,.017,hot);for(const u of[200,300,EN])rg(EH[u],.006,mix(fl,ink,.35));C.o.ball([0,y0,0],.045,blue);
 geo.sel=sc(fibre(tg()*RAD,fi*RAD));geo.bead.clear().ball([0,0,0],1,ink);geo.bead.send();for(const g of geo){g.o.send();g.t.send();}}
// the live cloud on CP¹: n·e and n on the grid, interpolated between two stored states
function dir(s){if(s.ne)return s.ne;const F=s.F,m=M*M,st=M>60?2:1,o=[];for(let j=0;j<M;j+=st)for(let i=0;i<M;i+=st){const p=j*M+i,a=F[p],b=F[m+p],c=F[2*m+p],d=F[3*m+p];o.push(2*(a*c+b*d),2*(a*d-b*c),a*a+b*b-c*c-d*d,a*a+b*b+c*c+d*d);}return s.ne=Float32Array.from(o);}
function cloud(){const[a,b,s]=find(ph),A=dir(S[a]),B=dir(S[b]),v=[],c=rgb('ink');let mxn=0,X=0,Y=0,Z=0;for(let i=0;i<A.length;i+=4){const w=j=>A[i+j]*(1-s)+B[i+j]*s,n=w(3);mxn=Math.max(mxn,n);v.push([w(0),w(1),w(2),n]);X+=w(0);Y+=w(1);Z+=w(2);}
 geo.pt.clear();for(const p of v)if(p[3]>.002*mxn){const e=unit(p.slice(0,3));geo.pt.put(ax(e).map(x=>x*1.012),e,[...c,.25+.65*Math.sqrt(p[3]/mxn)]);}geo.pt.send();return[X,Y,Z];}
const lookup=(m,v)=>{const e=[0,1,3].map(i=>m[i]*v[0]+m[4+i]*(v[1]+.25)+m[8+i]*v[2]+m[12+i]);return[(e[0]/e[2]+1)/2,(1-e[1]/e[2])/2];};
let last=null;
function frame(){if(!on||err)return;dpr=Math.min(2,devicePixelRatio||1);const box=el.map(o=>{const r=o.c.getBoundingClientRect();return r.bottom<0||r.top>innerHeight||!r.width?null:[Math.round(r.width*dpr),Math.round(r.height*dpr)];});if(!box.some(Boolean))return;
 init();const W=Math.max(cv.width,...box.map(v=>v?v[0]:0)),H=Math.max(cv.height,...box.map(v=>v?v[1]:0));if(W>cv.width||H>cv.height){cv.width=W;cv.height=H;}
 if(readN){const a=cloud();if(follow&&Math.hypot(...a)>1e-9){const e=unit(a);th=Math.acos(Math.max(-1,Math.min(1,e[2])))/RAD;if(Math.hypot(e[0],e[1])>1e-6)fi=Math.atan2(e[1],e[0])/RAD;nums();}}
 const k=[th.toFixed(2),fi.toFixed(2),many,dark].join();if(k!==key){key=k;build();}
 gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);gl.enable(gl.SCISSOR_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const T=(x=0,y=0,z=0,w=1)=>gl.uniform4f(q.T,x,y,z,w),tri=m=>{if(!m.k)return;gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.k,gl.UNSIGNED_INT,0);};
 el.forEach((o,j)=>{if(!box[j])return;const[w,h]=box[j];if(o.c.width!==w||o.c.height!==h){o.c.width=w;o.c.height=h;}gl.viewport(0,0,w,h);gl.scissor(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const c=view(cams[3+j],w/h,1,j?-.3:-.06);if(j===1)last=c;gl.uniformMatrix4fv(q.V,false,c.m);gl.uniform3f(q.eye,...c.e);gl.uniform1f(q.ps,0);gl.uniform1f(q.cut,!j&&many?.95:0);T();tri(geo[j].o);
  if(!j){gl.uniform1f(q.cut,0);tri(selMesh());if(kind==='free'||kind==='carried'){const[a,b,s]=find(ph),f=readN?(S[a].phi||0)*(1-s)+(S[b].phi||S[a].phi||0)*s:0,p=ax(stereo(tg()*RAD,fi*RAD,-f)).map(v=>v*fit());T(...p,.05);tri(geo.bead);T();}}
  if(j===1&&readN){gl.enable(gl.BLEND);gl.uniform1f(q.ps,4.5*dpr);gl.bindVertexArray(geo.pt.vao);gl.drawArrays(gl.POINTS,0,geo.pt.n/10);gl.uniform1f(q.ps,0);gl.disable(gl.BLEND);}
  if(geo[j].t.k){gl.enable(gl.BLEND);gl.depthMask(false);gl.enable(gl.CULL_FACE);for(const f of[gl.FRONT,gl.BACK]){gl.cullFace(f);tri(geo[j].t);}gl.disable(gl.CULL_FACE);gl.depthMask(true);gl.disable(gl.BLEND);}
  const g=o.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.drawImage(cv,0,cv.height-h,w,h,0,0,w,h);g.setTransform(dpr,0,0,dpr,0,0);g.font='500 14px "IBM Plex Sans","IBM Plex Sans Arabic","IBM Plex Sans JP","Segoe UI",sans-serif';g.fillStyle=CO.ink;g.direction='ltr';
  const lab=(s,v,dx,dy,al='left')=>{const[x,y]=lookup(c.m,v);g.textAlign=al;g.fillText(s,x*w/dpr+dx,y*h/dpr+dy);};
  if(!j&&many&&Math.cos(cams[3].y-.62)>.2)for(const v of show()){if(v!==tg()&&Math.abs(v-tg())<14)continue;const t=v*RAD,k=fit();if(minor(t)*k<.05)continue;lab(v.toFixed(0)+'°',[major(t)*k*Math.sin(.62-.95),minor(t)*k,major(t)*k*Math.cos(.62-.95)],0,-5,'center');}
  if(j===1){lab('θ = 0',[0,1,0],0,-9,'center');lab('180°',[0,-1,0],0,20,'center');}
  if(j===2){const s=ES,y0=E0;lab(t('hBolt')+' y = 1',[0,y0,0],0,36,'center');const a=cams[5].y,R=s*CUT[0];lab('y = ⁴√2',[R*Math.cos(a),y0+s*CUT[1],-R*Math.sin(a)],14,6);}});
 gl.bindVertexArray(vao0);}
let sm=null,smk='';function selMesh(){sm??=new Mesh;if(smk!==key){smk=key;sm.clear().ring(geo.sel,.026,rgb('hot'),120,10);sm.send();}return sm;}
// ---------- controls ----------
function nums(){const v=Math.round(th);put($('hth'),v+'°');if($('hr').value!=v)$('hr').value=v;const t=th*RAD;put($('hz'),`|z₁| = ${Math.cos(t/2).toFixed(3)}   |z₂| = ${Math.sin(t/2).toFixed(3)}`);}
function set(t,f){th=t;if(f!==undefined)fi=f;if(follow){follow=false;ui();}nums();}
function ui(){$('hopf').hidden=!on;$('hb').setAttribute('aria-pressed',on);if(!on)return;segs($('hm'),[[false,t('hOne')],[true,t('hMany')]],many,v=>many=v);$('hf').setAttribute('aria-pressed',follow);el.forEach((o,i)=>{o.c.setAttribute('role','img');o.c.setAttribute('aria-label',t('hc'+i));});nums();}
$('hb').onclick=()=>{on=!on;save('hopf',on?'1':'0');ui();if(on)$('hopf').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});};
$('hr').oninput=()=>set(+$('hr').value);$('hf').onclick=()=>{follow=!follow;ui();};
function pick(ev){const r=el[1].c.getBoundingClientRect(),X=2*(ev.clientX-r.left)/r.width-1,Y=1-2*(ev.clientY-r.top)/r.height,{e,b:[x,y,z],a,k,sh}=last,d=unit([0,1,2].map(i=>x[i]*X/a+y[i]*(Y-sh)/k-z[i])),o=[e[0],e[1]-.25,e[2]],B=dot(o,d),D=B*B-dot(o,o)+1;return{hit:D>=0,near:Math.hypot(...(()=>{const p=lookup(last.m,ax(base(th*RAD,fi*RAD)));return[p[0]*r.width-ev.clientX+r.left,p[1]*r.height-ev.clientY+r.top];})())<30,n:unit(o.map((v,i)=>v+d[i]*(-B-Math.sqrt(Math.max(0,D)))))};}
const aim=n=>set(Math.min(TMAX,Math.acos(Math.max(-1,Math.min(1,n[1])))/RAD),Math.atan2(-n[2],n[0])/RAD);
el.forEach((o,j)=>grab(o.c,()=>3+j,j===1?{down:e=>last&&pick(e).near,move:e=>aim(pick(e).n),click:e=>{const p=last&&pick(e);if(p&&p.hit)aim(p.n);}}:{}));
return{frame,ui,set,get on(){return on},set on(v){on=v;ui();},get state(){return{th,fi,many,follow};},set many(v){many=v;ui();},set follow(v){follow=v;ui();},stereo,base,fibre,EH,major,minor};
})();
