import {THREE,scene,box,group,sign,tex,label,person,act,cl,ease,lerp,pop,view,lower,mat,start} from './engine.js';
import {words} from './words.js';
const W=words("El|0·error|.28·que|.44·te|.56·quita|.72·este|1·punto:|1.2·convertir|2.04·lo|2.48·que|2.64·no|2.88·te|3.04·piden.|3.2·Quédate|3.92·y|4.56·no|4.8·vuelves|4.96·a|5.32·caer.|5.44·La|6.32·temperatura|6.48·normal|7.04·es|7.52·98,6|7.64·grados|8.88·Fahrenheit.|9.28·Un|10.24·paciente|10.4·con|10.8·fiebre|10.96·marca|11.52·102.|11.76·¿Cuánto|12.8·varió|13.12·en|13.44·grados|13.56·Celsius?|13.84·A,|14.8·2,5.|15.36·B,|16.56·4.|17.12·C,|18.08·3.|18.56·D,|19.48·1,6.|20·E,|21.2·1,9.|21.76·Pausa.|23.04·No|24·conviertas|24.16·102.|24.68·Te|25.6·piden|25.76·la|26·variación:|26.08·102|27.12·menos|27.76·98,6|28·es|29.28·3,4.|29.6·¿Ahora|30.84·restas|31.24·32?|31.52·Tampoco.|32.51·Una|33.44·variación|33.64·solo|34.16·se|34.4·multiplica|34.56·por|35.12·5/9.|35.28·Sale|36.4·1,9.|36.88·Respuesta:|38·E.|39·La|39.6·fija:|39.76·en|40.48·variaciones|40.68·no|41.44·va|41.6·el|41.76·32.|41.88·Comenta|42.88·qué|43.2·marcaste.|43.36",44.08);
const Y='#F5B700',N='#0B2545';
// termómetro gigante
const th=group(scene,0,0,-2.5);
const cyl=(r,h,c,y,o=1)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,14),new THREE.MeshLambertMaterial({color:c,transparent:o<1,opacity:o}));m.position.y=y;th.add(m);return m};
const bulb=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),mat('#ef3b3b'));bulb.position.y=1;th.add(bulb);
cyl(.55,7,'#ffffff',5.2,.35);const liq=cyl(.3,1,'#ef3b3b',2.5);
const H=v=>2.2+(v-96)*.85; // °F -> altura
const fTag=(txt,v,x,bg,fg)=>{const g=group(th,0,H(v),0);box(g,1.6,.1,.1,bg,x>0?.9:-.9,0,0);const s=sign(g,txt,2.5,.85,x,0,0,bg,fg);g.s=s;return g};
const t986=fTag('98,6 °F',98.6,2.7,'#ffffff',N),t102=fTag('102 °F',102,2.7,'#ef3b3b','#ffffff');
const d34=sign(th,'Δ = 3,4 °F',2.7,.9,-2.2,H(100.3),.2,Y,N),dC=sign(th,'Δ = 1,9 °C',2.9,1.05,-2.25,H(100.3),.3,'#3fae6a','#ffffff');
const brace=box(th,.2,H(102)-H(98.6),.2,Y,-1,H(100.3),0);
const x32=group(th,-2.6,7,.3);sign(x32,'− 32',2.4,1,0,0,0,'#ffffff',N);const c1=box(x32,2.8,.22,.12,'#ef3b3b',0,0,.1),c2=box(x32,2.8,.22,.12,'#ef3b3b',0,0,.1);c1.rotation.z=.45;c2.rotation.z=-.45;
const sick=person('#8d99ae','#333a55','#2a1a10'),doc=person('#ffffff','#13315C','#1d130c');
box(doc.u.body,.35,.1,.06,'#ef3b3b',0,2.15,.37);box(doc.u.body,.1,.35,.06,'#ef3b3b',0,2.15,.37);
const stick=box(sick.u.head,.1,.1,.8,'#ffffff',.2,-.32,.8),tip=box(sick.u.head,.14,.14,.2,'#ef3b3b',.2,-.32,1.25);
const V={dur:44.0,gap:{at:23.4,len:2},words:W,party:39,
 heads:[[0,'Cuidado','El error que te<br><span class="y">quita este punto</span>'],[6.32,'Física','Normal: <span class="y">98,6 °F</span>'],[10.24,'El paciente','Fiebre: <span class="y">102 °F</span>'],[12.8,'La pregunta','¿Cuánto varió<br>en <span class="y">°C</span>?'],[24,'Ojo','No conviertas <span class="y">102</span>'],[25.6,'Paso 1','<span class="y">102 − 98,6 = 3,4</span>'],[30.84,'La trampa','¿Restar <span class="y">32</span>? No'],[33.44,'Paso 2','<span class="y">3,4 × 5/9 = 1,9</span>'],[38,'Respuesta','<span class="y">E) 1,9 °C</span>'],[39.6,'La fija','En variaciones<br><span class="y">no va el 32</span>']],
 opts:{from:14.7,to:23.5,at:[14.8,16.56,18.08,19.48,21.2],list:['2,5','4,0','3,0','1,6','1,9'],right:4,ansAt:99},
 cover:'<span class="pill">Física · Admisión</span><div class="big">98,6 °F → 102 °F<br><span class="y">¿Cuánto es<br>en °C?</span></div>',
 endText:'Pregunta del examen de admisión<br><span class="y">UNMSM 2026-II</span>',
 update(a,t,end){
  const fever=ease((a-11)/1.4),v=lerp(98.6,102,fever)+Math.sin(t*6)*.04,h=H(v)-1.2;liq.scale.y=h;liq.position.y=1.2+h/2;bulb.scale.setScalar(1+Math.sin(t*5)*.03*(1+fever));
  t986.visible=a>=7.6;t986.s.scale.setScalar(pop((a-7.6)/.4));t102.visible=a>=11.7;t102.s.scale.setScalar(pop((a-11.7)/.4));
  brace.visible=a>=26;brace.scale.y=(H(102)-H(98.6))*Math.max(.02,ease((a-26.1)/.8));
  d34.visible=a>=29.6&&a<36.9;d34.scale.setScalar(pop((a-29.6)/.4));dC.visible=a>=36.9;dC.scale.setScalar(pop((a-36.9)/.4)*(1+.05*Math.sin(t*7)));
  x32.visible=(a>=31.5&&a<34)||(a>=41.4&&!end);x32.scale.setScalar(pop((a-(a>40?41.4:31.5))/.4));c1.visible=c2.visible=a>=32.5;
  lower(230);const win=a>=38||end,better=a>=38;
  const u=ease(a/2.8);sick.position.set(lerp(-7,-2.6,u),0,1.8);sick.rotation.y=lerp(1.4,.45,ease((a-2.2)/.8));
  stick.visible=tip.visible=a>=10.4&&!better;
  act(sick,t,{walk:a<2.7?1:0,face:better?'happy':a>10.4?'worry':'curious',pose:win?'cheer':a>10.4&&a<14?'think':'idle'});
  doc.position.set(2.7,0,1.8);doc.rotation.y=-.45+Math.sin(t*.8)*.2;act(doc,t,{ph:2,face:win?'happy':a>31&&a<33.4?'worry':a>24?'curious':'smile',pose:win?'cheer':a>24?'point':(Math.floor(a/3)%2?'talk':'think')});
  const s=Math.sin(t*.42)*3.6,z=26+Math.sin(t*.6)*2.4-(a>=38?3:0)-(a<6?4*(1-a/6):0);view(s,5.4+Math.sin(t*.5)*.9,z,0,4,0)
 }};
start(V);
