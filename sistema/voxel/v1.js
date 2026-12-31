import {THREE,scene,box,group,sign,tex,label,person,act,cl,ease,lerp,pop,view,lower,mat,start} from './engine.js';
const S="¿Puedes:0:.32 contar:.44 monedas:.72 sin:1.2 que:1.32 te:1.44 engañen?:1.52:2.16 Quédate:2.4 y:2.88 aprende:3.04 a:3.32 usar:3.4 el:3.64 dato:3.84 que:4.12 casi:4.28 todos:4.72 ignoran.:5.16:5.8 Juan:6.08 tiene:6.4 29:6.64 soles:7.2 en:7.6 12:7.84 monedas:8.08 de:8.6 1,:8.8:9.28 2:9.4 y:9.68 5:9.84 soles.:10.08:10.6 Las:10.72 monedas:10.96 que:11.36 no:11.52 son:11.68 de:11.92 5:12.08 suman:12.48 14:12.8 soles.:13.28:13.8 ¿Cuántas:13.92 monedas:14.32 de:14.68 un:14.8 sol:14.96 tiene?:15.2:15.92 A,:16.04 uno.:16.56:17.28 B,:17.4 cinco.:17.92:18.72 C,:18.84 tres.:19.36:20.16 D,:20.28 dos.:20.8:21.52 E,:21.64 cuatro.:22.08:22.96 Pausa.:23.07:23.44 Pista::23.92 no:24.72 empieces:24.88 por:25.36 las:25.52 de:25.64 un:25.76 sol.:25.96:26.16 Si:26.4 las:26.56 otras:26.68 suman:26.96 14,:27.2:27.84 las:27.88 de:28 5:28.16 suman:28.48 15.:28.8:29.44 Son:29.52 3:29.68 monedas.:29.92:30.52 Quedan:30.64 9:31 monedas:31.28 que:31.76 suman:31.92 14.:32.16:32.88 ¿Y:32.91 ahora?:33.04:33.52 Si:33.68 las:33.84 9:34 fueran:34.24 de:34.56 un:34.68 sol,:34.8:35.12 sumarían:35.2 9.:35.68:36.24 Faltan:36.29 5::36.64:37.2 son:37.28 5:37.52 monedas:37.84 de:38.24 2:38.44 y:38.72 4:38.92 de:39.28 un:39.44 sol.:39.64:40.16 Respuesta::40.24:41.12 E.:41.24:41.52 Comenta:41.68 si:42.08 la:42.2 sacaste:42.28 antes:42.84 del:43.04 final.:43.28:43.68";
// palabra:inicio[:fin]  (sin fin = hasta la siguiente)
const raw=S.split(' ').map(s=>{const m=s.match(/^(.*?):(\.?\d[\d.]*)(?::(\d[\d.]*))?$/);return [m[1],+m[2],m[3]?+m[3]:null]});
raw.forEach((w,i)=>{if(w[2]===null)w[2]=raw[i+1][1]-.04});
// monedas: 0-3 valen 1, 4-8 valen 2, 9-11 valen 5
const TX={};const face=v=>TX[v]||(TX[v]=tex(256,256,(c)=>{c.fillStyle=v==='?'?'#8d99ae':v==5?'#F5B700':v==2?'#e9e9ee':'#d98a3d';c.fillRect(0,0,256,256);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=16;c.beginPath();c.arc(128,128,100,0,7);c.stroke();c.fillStyle='#0B2545';c.font='900 140px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(v,128,138)}));
const CG=new THREE.CylinderGeometry(.62,.62,.28,18);
function coin(){const top=new THREE.MeshLambertMaterial({map:face('?')});const side=mat('#b98512');const m=new THREE.Mesh(CG,[side,top,side]);m.rotation.set(Math.PI/2,Math.PI/2,0);const g=new THREE.Group();g.add(m);m.castShadow=true;scene.add(g);g.top=top;g.set=v=>{if(g.v!==v){g.v=v;top.map=face(v)}};return g}
const coins=[...Array(12)].map(coin);
const rain=[...Array(26)].map((_,i)=>{const c=coin();c.set([1,2,5][i%3]);c.scale.setScalar(.6);return c});
const juan=person('#13315C','#2b2f45','#1d130c'),friend=person('#ef5b5b','#333a55','#2a1a10');
const grid=i=>[-2.25+(i%4)*1.5,6.3-Math.floor(i/4)*1.45,0];
// grupos: derecha = las tres de 5 (9,10,11); izquierda = nueve (0-8)
const split=i=>i<9?[-2.9+(i%3)*1.35,6.5-Math.floor(i/3)*1.4,0]:[2.6,6.5-(i-9)*1.4,0];
const V={dur:43.73,gap:{at:23.66,len:2},words:raw,party:40.3,
 heads:[[0,'El reto de Juan','¿Sabes <span class="y">contar monedas</span>?'],[6.08,'Álgebra','<span class="y">S/ 29</span> en 12 monedas'],[10.72,'Dato clave','Las que no son de 5<br>suman <span class="y">S/ 14</span>'],[13.92,'La pregunta','¿Cuántas son de <span class="y">S/ 1</span>?'],[23.9,'Pista','Empieza por las <span class="y">de 5</span>'],[30.6,'Paso 2','9 monedas suman <span class="y">S/ 14</span>'],[40.24,'Respuesta','<span class="y">E) 4 monedas</span>']],
 opts:{from:16,to:23.7,at:[16.04,17.4,18.84,20.28,21.64],list:['1','5','3','2','4'],right:4,ansAt:99},
 over:(a)=>{let s='';const chip=(txt,y,since)=>{if(a>=since)s+=`<div class="chip" style="top:${y}px;transform:scale(${pop((a-since)/.35)})"><span>${txt}</span></div>`};
   if(a>=10.72&&a<13.9)chip('S/ 14  +  las de 5  =  S/ 29',1250,12.8);
   if(a>=26.4&&a<30.6){chip(a<28.8?'29 − 14 = ?':'29 − 14 = <b class="y">15</b>',540,27.2);chip('15 ÷ 5 = <b class="y">3 monedas</b>',1240,29.5)}
   if(a>=33.6&&a<36.3)chip('9 × 1 = <b class="y">9</b> (faltan…)',1240,34.8);
   if(a>=36.3&&a<40.2){chip('14 − 9 = <b class="y">5</b>',540,36.4);chip('<b class="y">5</b> de S/ 2  y  <b class="y">4</b> de S/ 1',1240,38.9)}
   if(a>=40.24)chip('E) <b class="y">4</b> monedas de S/ 1',540,40.24);return s},
 cover:'<span class="pill">Álgebra · Admisión</span><div class="big">29 soles<br>12 monedas<br><span class="y">¿Cuántas de S/ 1?</span></div>',
 endText:'Pregunta del examen de admisión<br><span class="y">UNMSM 2024-II</span>',
 update(a,t,end){
  rain.forEach((c,i)=>{const u=((t*.45+i*.137)%1);c.visible=a<6.1||end;c.position.set(Math.sin(i*12.9)*5.5,13-u*14,-2+Math.cos(i*7.3)*2.5);c.rotation.set(Math.sin(t*3+i)*.5,t*3+i,0)});
  coins.forEach((c,i)=>{
    c.visible=a>=6.08&&!end;if(!c.visible)return;
    const g=grid(i),s=split(i),fly=ease((a-6.3-i*.07)/.6),sp=ease((a-11.4-i*.03)/.8),back=ease((a-13.9)/.8);
    let x=lerp(0,g[0],fly),y=lerp(10,g[1],fly),z=0;const m=sp*(1-back);
    x=lerp(x,s[0],m);y=lerp(y,s[1],m);
    const sm=ease((a-26.4-i*.02)/.8);x=lerp(x,s[0],sm);y=lerp(y,s[1],sm);
    let v='?',flipAt=null;
    if(i>=9&&a>=29.5+(i-9)*.18){v=5;flipAt=29.5+(i-9)*.18}
    if(i<9&&a>=34+i*.07){v=1;flipAt=34+i*.07}
    if(i>=4&&i<9&&a>=37.5+(i-4)*.14){v=2;flipAt=37.5+(i-4)*.14}
    c.set(v);let j=0,r=0;if(flipAt!==null){const u=cl((a-flipAt)/.4);j=Math.sin(u*Math.PI)*.9;r=(1-u)*Math.PI*2}
    if(a>=40.3&&i<4){j+=Math.abs(Math.sin(t*6+i))*.5;c.scale.setScalar(1.15)}else c.scale.setScalar(a>=40.3?.8:1);
    c.position.set(x,y+j+Math.sin(t*3+i*.7)*.07,z+Math.sin(t*2+i)*.1);c.rotation.set(0,r+Math.sin(t*1.6+i*.5)*.22,0);
  });
  // personajes y cámara siempre en movimiento
  lower(230);
  if(a<6.08){const u=ease(a/2.6);juan.position.set(lerp(-6,-.9,u),0,2.5);juan.rotation.y=lerp(1.4,0,ease((a-2)/.7));act(juan,t,{walk:a<2.5?1:0,face:a<2.4?'smile':'curious',pose:a>2.6?'talk':'idle'});
    friend.position.set(2.1,0,1.5);friend.rotation.y=-.45;act(friend,t,{face:'wow',pose:'wow'});
    const k=ease(a/6);view(lerp(-5,2,k),lerp(7,5,k),lerp(22,16,k),lerp(-1,0,k),3.6,0)}
  else{const win=a>=40.3||end;juan.position.set(-2.3,0,2.8);juan.rotation.y=.35+Math.sin(t*.9)*.2;friend.position.set(2.5,0,2.4);friend.rotation.y=-.45+Math.sin(t*.7)*.2;
    const pz=a>=23.66&&a<23.9||(t>=23.66&&t<25.66);
    act(juan,t,{face:win?'happy':pz?'think':a<26?'curious':'smile',pose:win?'cheer':pz?'think':(Math.floor(a/3)%2?'talk':'point')});
    act(friend,t,{ph:2,face:win?'happy':a>29&&a<33?'wow':'curious',pose:win?'cheer':(Math.floor(a/4)%2?'think':'idle')});
    const d=Math.sin(t*.42)*3.2,z=25+Math.sin(t*.63)*2.2-(a>=40.3?3:0);view(d,5.2+Math.sin(t*.5)*.8,z,0,3.5,0)}
 }};
start(V);
