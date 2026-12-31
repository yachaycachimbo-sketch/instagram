import * as THREE from './node_modules/three/build/three.module.js';
export {THREE};
const R=new THREE.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(0.75);R.setSize(1080,1920,false);R.shadowMap.enabled=true;
export const scene=new THREE.Scene();
scene.background=new THREE.Color('#123a6b');scene.fog=new THREE.Fog('#123a6b',32,80);
export const cam=new THREE.PerspectiveCamera(38,1080/1920,.1,200);
scene.add(new THREE.HemisphereLight('#ffffff','#31507d',1.7));
const sun=new THREE.DirectionalLight('#fff3d0',1.9);sun.position.set(8,16,10);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25,far:60});scene.add(sun);
const M={};export const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
export const BG=new THREE.BoxGeometry(1,1,1);
export function box(p,w,h,d,c,x=0,y=0,z=0){const m=new THREE.Mesh(BG,typeof c==='string'?mat(c):c);m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
export function group(p,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g}
export function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
export function label(text,W,H,bg,fg){return tex(W,H,(c)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}c.fillStyle=fg;let s=H*.62;c.font=`900 ${s}px sans-serif`;while(c.measureText(text).width>W*.9){s-=2;c.font=`900 ${s}px sans-serif`}c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H/2)})}
export function sign(p,text,w,h,x,y,z,bg='#F5B700',fg='#0B2545'){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:label(text,512,Math.round(512*h/w),bg,fg),transparent:true}));m.position.set(x,y,z);p.add(m);return m}
const faces={};
for(const k of ['smile','curious','wow','think','happy','worry']) faces[k]=tex(256,256,(c)=>{
  c.fillStyle='#f2bd8c';c.fillRect(0,0,256,256);c.fillStyle='#1b1b2a';c.strokeStyle='#1b1b2a';c.lineWidth=13;c.lineCap='round';
  const eye=(x,r=17)=>{c.beginPath();c.ellipse(x,112,r,r*1.3,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+5,104,5,0,7);c.fill();c.fillStyle='#1b1b2a'};
  const line=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
  if(k==='happy'){for(const x of [80,176]){c.beginPath();c.arc(x,122,24,3.4,6.0);c.stroke()}}
  else if(k==='wow'){eye(80,23);eye(176,23)} else {eye(80);eye(176)}
  if(k==='curious'){line(55,62,108,75);line(148,58,200,45)}
  if(k==='worry'){line(55,80,105,58);line(151,58,201,80)}
  if(k==='wow'){line(55,55,105,48);line(151,48,201,55)}
  if(k==='think'){line(55,70,108,70);line(148,56,200,62)}
  if(k==='smile'||k==='curious'){c.beginPath();c.arc(128,165,38,.3,2.85);c.stroke()}
  if(k==='happy'){c.beginPath();c.arc(128,168,48,0,Math.PI);c.fill();c.fillStyle='#e8605a';c.beginPath();c.arc(128,200,20,3.3,6.1);c.fill()}
  if(k==='wow'){c.beginPath();c.ellipse(128,190,24,32,0,0,7);c.fill()}
  if(k==='think'){line(112,188,170,178)}
  if(k==='worry'){c.beginPath();c.arc(128,212,34,3.7,5.7);c.stroke()}
});
export function person(shirt,pants,hair){
  const g=new THREE.Group(),body=group(g);
  const leg=x=>{const l=group(body,x,1.3,0);box(l,.46,1.2,.5,pants,0,-.6,0);box(l,.5,.24,.7,'#f4f4f4',0,-1.18,.08);return l};
  const lL=leg(-.27),lR=leg(.27);box(body,1.1,1.25,.62,shirt,0,1.93,0);box(body,.5,.3,.05,'#F5B700',0,2.1,.33);
  const arm=x=>{const a=group(body,x,2.45,0);box(a,.36,.6,.44,shirt,0,-.25,0);box(a,.32,.55,.38,'#f2bd8c',0,-.82,0);return a};
  const aL=arm(-.76),aR=arm(.76);const head=group(body,0,3.12,0);
  const fm=new THREE.MeshBasicMaterial({map:faces.smile});const sk=mat('#f2bd8c');
  const h=new THREE.Mesh(BG,[sk,sk,sk,sk,fm,sk]);h.scale.set(1.22,1.12,1.1);h.castShadow=true;head.add(h);
  box(head,1.34,.34,1.22,hair,0,.66,0);box(head,1.34,.8,.3,hair,0,.2,-.52);box(head,.5,.24,.3,hair,-.3,.48,.52);
  scene.add(g);g.u={body,head,aL,aR,lL,lR,fm};return g;
}
export function act(p,t,{face='smile',walk=0,pose='idle',ph=0}={}){
  const u=p.u,s=Math.sin(t*9+ph)*walk;u.fm.map=faces[face];u.lL.rotation.x=s*.7;u.lR.rotation.x=-s*.7;
  let aLx=-s*.7,aRx=s*.7,aLz=-.06,aRz=.06,hz=Math.sin(t*1.7+ph)*.05,hy=Math.sin(t*1.1+ph)*.14,jump=0;
  if(pose==='talk'){aRx=-1.1+Math.sin(t*5)*.35;aRz=.3;aLx=-.3+Math.sin(t*4)*.25}
  if(pose==='think'){aRx=-2.25;aRz=-.55+Math.sin(t*3)*.06;hz=.17}
  if(pose==='cheer'){aLx=aRx=0;aLz=-2.6-Math.sin(t*10)*.25;aRz=2.6+Math.sin(t*10)*.25;jump=Math.abs(Math.sin(t*6+ph))*.8}
  if(pose==='point'){aRx=-1.9+Math.sin(t*3)*.08;aRz=.45}
  if(pose==='wow'){aLz=-1.1;aRz=1.1;aLx=aRx=-.5}
  u.aL.rotation.set(aLx,0,aLz);u.aR.rotation.set(aRx,0,aRz);u.head.rotation.set(0,hy,hz);
  u.body.position.y=jump+Math.abs(Math.sin(t*9+ph))*.12*walk+Math.sin(t*2.4+ph)*.025;
}
export const cl=u=>Math.max(0,Math.min(1,u)),ease=u=>{u=cl(u);return u*u*(3-2*u)},lerp=(a,b,u)=>a+(b-a)*u;
export const pop=u=>{u=cl(u);return u===0?0:1+Math.sin(u*Math.PI)*.18*(1-u)*2-(1-u)**3};
export function view(px,py,pz,tx,ty,tz){cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz)}
export function lower(off){cam.setViewOffset(1080,1920,0,-off,1080,1920)}
// mundo base
for(let i=-14;i<=14;i++)for(let k=-16;k<=12;k++){const b=box(scene,1.96,1,1.96,(i+k)&1?'#1b4a7f':'#235a94',i*2,-.5,k*2);b.castShadow=false}
const clouds=[];for(let i=0;i<9;i++){const g=group(scene,-20+i*5.3,13+(i%3)*2.2,-26-(i%2)*5);box(g,3,.9,1,'#ffffff');box(g,1.8,.9,1,'#ffffff',.5,.7,0);clouds.push(g)}
for(let i=0;i<14;i++){const h=3+((i*7)%6);const x=-26+i*4;box(scene,3,h,3,i%2?'#0e2c52':'#163a69',x,h/2,-24);for(let j=1;j<h-.5;j+=1.4)box(scene,.6,.6,.1,'#F5B700',x-.6,j,-22.45)}
const conf=[];for(let i=0;i<90;i++)conf.push(box(scene,.16,.16,.16,['#F5B700','#ffffff','#5ff0ff','#ef5b5b'][i%4]));
const $=id=>document.getElementById(id);
export function start(V){
  const gap=V.gap||{at:1e9,len:0};
  const orig=t=>t<gap.at?t:t<gap.at+gap.len?gap.at:t-gap.len;
  const real=a=>a<=gap.at?a:a+gap.len;
  const voz=V.dur+gap.len, total=voz+2.6;
  const groups=[];let g=[];
  V.words.forEach((w,i)=>{g.push(w);const n=V.words[i+1];const len=g.map(x=>x[0]).join(' ').length;
    if(!n||/[.?!:]$/.test(w[0])||g.length>=4||len+(n?n[0].length:0)>24||(/,$/.test(w[0])&&len>9)){groups.push(g);g=[]}});
  let last=null;
  window.info={total,voz,gap};
  window.frame=t=>{
    const a=orig(t),end=t>=voz,paused=t>=gap.at&&t<gap.at+gap.len;
    clouds.forEach((c,i)=>c.position.x=((-20+i*5.3+t*.5+30)%60)-30);
    conf.forEach(c=>c.visible=false);
    // subtitulos palabra por palabra
    let k=-1;for(let i=0;i<groups.length;i++)if(a>=groups[i][0][1]-.05)k=i;
    const cap=$('cap');cap.style.display=(!end&&!paused&&k>=0&&t>.5)?'block':'none';
    if(k>=0){cap.innerHTML=groups[k].map(w=>`<span class="${a>=w[1]-.03&&a<w[2]+.1?'on':''}">${w[0]}</span>`).join(' ');
      cap.style.transform=`scale(${.92+.08*pop((a-groups[k][0][1])/.25)})`}
    // titulares
    let h=null;for(const x of V.heads)if(a>=x[0])h=x;
    const hd=$('head');hd.style.display=(t>=.5&&!end&&h&&h[2]!==null)?'block':'none';
    if(h&&h!==last){$('pill').textContent=h[1];$('big').innerHTML=h[2]||'';last=h}
    if(h){const e=ease((a-h[0])/.3);hd.style.opacity=e;hd.style.transform=`translateY(${(1-e)*50}px)`}
    // alternativas
    const op=$('opts');if(V.opts){const on=!end&&a>=V.opts.from&&a<V.opts.to;op.style.display=on?'flex':'none';
      if(on){const ans=a>=V.opts.ansAt;op.innerHTML=V.opts.list.map((o,i)=>{const e=pop((a-V.opts.at[i])/.3);const hit=ans&&i===V.opts.right;
        return `<div class="opt ${hit?'ok':''}" style="transform:scale(${hit?1.12+.04*Math.sin(t*8):e});opacity:${ans&&!hit?.35:e>0?1:0}"><b>${'ABCDE'[i]}</b>${o}</div>`}).join('')}}
    $('num').style.display=paused?'block':'none';
    if(paused){const u=(t-gap.at)/gap.len*3,n=3-Math.floor(Math.min(u,2.99));$('num').textContent=n;$('num').style.transform=`scale(${1+.4*(1-ease((u%1)/.35))})`}
    $('over').innerHTML=(!end&&V.over)?V.over(a,t):'';
    $('cover').style.display=t<.5?'flex':'none';
    $('end').style.display=end?'block':'none';
    if(end){const e=ease((t-voz)/.35);$('end').style.opacity=e;$('end').style.transform=`translateY(${(1-e)*60}px)`}
    V.update(a,t,end);
    if(V.party!==undefined&&a>=V.party){const s=real(V.party);conf.forEach((c,i)=>{c.visible=true;const v=((t-s)*.45+i*.037)%1;c.position.set(Math.sin(i*12.9)*6,12-v*12,Math.cos(i*7.3)*3);c.rotation.set(t*3+i,t*2,i)})}
    R.render(scene,cam);
  };
  $('cover').innerHTML=V.cover;$('end').innerHTML=`<img src="logo.png"><div class="panel">${V.endText}</div><div class="hand">@mentepre.pe</div>`;
  window.ready=true;
}
