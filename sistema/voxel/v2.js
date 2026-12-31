import {THREE,scene,box,group,sign,tex,label,person,act,cl,ease,lerp,pop,view,lower,mat,start} from './engine.js';
import {words} from './words.js';
const W=words("Hay|0·3|.24·temas|.56·fuera|.96·de|1.44·Habilidad|1.52·Verbal|2.04·en|2.4·los|2.56·que|2.72·tienes|2.96·que|3.36·ser|3.44·experto.|3.76·Quédate|4.68·y|5.2·anótalos.|5.28·Revisamos|6.32·68|6.88·exámenes|7.68·de|8.2·San|8.32·Marcos,|8.56·de|9·2021|9.12·a|10.08·2027.|10.2·Primero:|11.64·forma,|12.52·movimiento|12.88·y|13.6·ubicación.|13.68·Salió|14.64·en|14.92·los|15·68.|15.12·Sobre|16.13·todo|16.4·rutas,|16.8·rotaciones|17.48·y|18.16·simetría.|18.24·Segundo:|19.32·ordenamiento,|20.16·certeza,|21.12·y|21.71·verdades|21.76·y|22.32·mentiras.|22.4·En|23.16·67.|23.28·Pero|24.37·el|24.52·tercero|24.64·se|25.04·descuida|25.2·porque|25.76·parece|26·fácil:|26.4·razones|27.28·y|27.8·porcentajes.|27.92·Salió|28.92·en|29.17·63.|29.28·Descuentos,|30.44·mezclas,|31.36·reparto|31.92·proporcional.|32.36·En|33.44·estos|33.64·no|34·basta|34.19·con|34.48·entender:|34.64·tienes|35.39·que|35.68·ser|35.76·experto.|36.08·¿Cómo|37.01·se|37.2·resuelve|37.36·una|37.76·ruta|37.92·en|38.16·segundos?|38.32·Te|39.08·lo|39.2·muestro|39.36·en|39.68·otro|39.84·video.|40.16·Comenta|40.72·cuál|41.2·te|41.44·cuesta|41.63·más.|41.88",42.4);
const Y='#F5B700',N='#0B2545';
// Isla 0: entrada (x=0) · 1: rutas (x=30) · 2: orden y verdades (x=60) · 3: porcentajes (x=90)
const hero=person('#13315C','#2b2f45','#1d130c'),mate=person('#ef5b5b','#333a55','#2a1a10');
// libros/pilas de exámenes
const books=[...Array(68)].map((_,i)=>{const b=box(scene,1.1,.18,.8,['#ffffff',Y,'#5ff0ff','#ef5b5b'][i%4]);return b});
function pedestal(x,n,col){const g=group(scene,x,0,-4.5);box(g,5,.6,2,col,0,.3,0);sign(g,n,4.4,1.1,0,1.4,1.05,Y,N);return g}
pedestal(30,'1. RUTAS Y FORMAS','#13315C');
// rutas: camino
const path=[[-3,2.5],[2.5,2.5],[2.5,-2]];const tiles=[];
for(let s=0;s<2;s++){const [a,b]=[path[s],path[s+1]];for(let i=0;i<12;i++){const u=i/12;const t=box(scene,.55,.12,.55,Y,30+lerp(a[0],b[0],u),.07,lerp(a[1],b[1],u));tiles.push(t)}}
const diag=[];for(let i=0;i<14;i++){const u=i/13;diag.push(box(scene,.34,.34,.34,'#5ff0ff',30+lerp(-3,2.5,u),.6,lerp(2.5,-2,u)))}
const compass=group(scene,26.3,3.6,-3);sign(compass,'N',1,1,0,1.4,0,'#ffffff',N);sign(compass,'E',1,1,1.4,0,0,'#ffffff',N);sign(compass,'O',1,1,-1.4,0,0,'#ffffff',N);box(compass,.3,2,.3,'#ef5b5b');
const rot=group(scene,33.6,4.2,-3);[[0,0],[1,0],[2,0],[2,1]].forEach(p=>box(rot,.9,.9,.9,'#5bd17a',p[0]-1,p[1]-.5,0));
// orden: fila de personas que cambian de lugar
const line=[['#5bd17a','A'],['#F5B700','B'],['#ffffff','C'],['#8d6bff','D']].map(([c,n])=>{const p=person(c,'#2b2f45','#111111');p.n=sign(p,n,.9,.9,0,4.8,0,'#ffffff',N);return p});
const vsign=sign(scene,'¿VERDAD?',3.4,1,57,6.2,-3,'#3fae6a','#ffffff'),msign=sign(scene,'¿MENTIRA?',3.6,1,63,6.2,-3,'#ef5b5b','#ffffff');
// porcentajes: barras y etiquetas
const bars=[2,2.4,2.88,3.46,4.15].map((h,i)=>{const g=group(scene,87.4+i*1.3,0,-1.5);const b=box(g,.95,1,.95,i===4?Y:'#5ff0ff',0,.5,0);g.h=h;g.b=b;return g});
const tags=['-20%','×1,2','3 : 2'].map((s,i)=>sign(scene,s,2.6,1,87+i*3,6.6,-2.5,'#ffffff',N));
const V={dur:42.42,words:W,party:36.1,
 heads:[[0,'Ojo, postulante','3 temas <span class="y">fuera de<br>Habilidad Verbal</span>'],[6.32,'Dato real','<span class="y">68 exámenes</span><br>entre 2021 y 2027'],[11.64,'Tema 1 · en 68 de 68','Forma, movimiento<br>y <span class="y">ubicación</span>'],[19.32,'Tema 2 · en 67 de 68','Orden, certeza,<br><span class="y">verdades y mentiras</span>'],[24.37,'Tema 3…','El que <span class="y">todos descuidan</span>'],[27.28,'Tema 3 · en 63 de 68','Razones y<br><span class="y">porcentajes</span>'],[33.44,'En estos 3','Tienes que ser<br><span class="y">experto</span>'],[37.01,'Próximo video','¿Cómo resolver una<br><span class="y">ruta en segundos</span>?'],[40.72,'Comenta','¿Cuál te<br><span class="y">cuesta más</span>?']],
 cover:'<span class="pill">San Marcos · 68 exámenes</span><div class="big">3 temas<br>que debes<br><span class="y">dominar</span></div>',
 endText:'Guarda este video<br><span class="y">¿Cuál de los 3 te cuesta más?</span>',
 update(a,t,end){
  const st=a<11.64?0:a<19.32?1:a<24.37?2:a<33.44?3:a<37.01?4:a<40.72?1:0;
  const X=[0,30,60,90,0][st];
  books.forEach((b,i)=>{const u=ease((a-6.4-i*.05)/.5);b.visible=a>6.4&&a<11.64;const col=i%4;b.position.set(-2.4+col*1.6,.1+Math.floor(i/4)*.2+(1-u)*8,-1.5)});
  lower(250);
  hero.visible=mate.visible=true;line.forEach(p=>p.visible=false);
  const win=a>=40.72||end;
  if(st===0){const u=ease(a/2.6);hero.position.set(win?-1.7:lerp(-6,-2.6,u),0,2.6);mate.position.set(2.7,0,2);hero.rotation.y=win?.3:lerp(1.4,.3,ease((a-2)/.8));mate.rotation.y=-.45;
    act(hero,t,{walk:a<2.4?1:0,face:win?'happy':a<6?'smile':'wow',pose:win?'cheer':a<11?'talk':'point'});act(mate,t,{ph:2,face:win?'happy':a<6?'curious':'wow',pose:win?'cheer':a>7?'wow':'think'});
    const s=Math.sin(t*.45)*3;view(s,5.6+Math.sin(t*.6)*.7,a<6?lerp(20,23,a/6):25,0,3.2,0)}
  if(st===1){const q=a>37?cl((a-37.2)/2.2):cl((a-12.5)/5.5);mate.visible=false;
    tiles.forEach((m,i)=>m.scale.y=.12*(i<q*24?2.5:1));
    const p=q<.5?[lerp(-3,2.5,q*2),2.5]:[2.5,lerp(2.5,-2,(q-.5)*2)];hero.position.set(30+p[0],0,p[1]);hero.rotation.y=q<.5?1.57:3.14;
    act(hero,t,{walk:q>0&&q<1?1:0,face:q<1?'curious':'happy',pose:q>=1?'cheer':'idle'});
    diag.forEach((d,i)=>{d.visible=q>=1;d.scale.setScalar(.34*pop((a-(a>37?39.4:18.2)-i*.03)/.3));d.position.y=.8+Math.sin(t*5+i*.5)*.15});
    compass.rotation.y=Math.sin(t*1.5)*.4;rot.rotation.z=-Math.floor(Math.max(0,a-17.4))*Math.PI/2*(a<19.4?1:0)+Math.sin(t)*.1;rot.rotation.y=Math.sin(t*.8)*.5;
    view(30+Math.sin(t*.5)*5,10+Math.sin(t*.7),20,30,2,0)}
  if(st===2){hero.visible=mate.visible=false;
    const step=Math.floor(Math.max(0,a-20.1)/.8);const orders=[[0,1,2,3],[2,0,3,1],[1,3,0,2],[3,2,1,0],[0,2,1,3]];
    const A=orders[step%5],B=orders[Math.max(0,step-1)%5],u=step?ease((Math.max(0,a-20.1)%.8)/.45):1;
    line.forEach((p,i)=>{p.visible=true;const x=lerp(B.indexOf(i),A.indexOf(i),u);p.position.set(57.6+x*1.6,0,Math.sin(u*Math.PI)*(i%2?1.6:-1.6));p.rotation.y=Math.sin(t*2+i)*.3;act(p,t,{ph:i,walk:u<1?.8:0,face:a>21.7?(i%2?'worry':'happy'):'curious',pose:a>22.4&&i===1?'point':'idle'})});
    vsign.visible=msign.visible=a>=21.7;vsign.scale.setScalar(pop((a-21.76)/.4));msign.scale.setScalar(pop((a-22.4)/.4));
    view(60+Math.sin(t*.6)*4,5.5,24,60,3,0)}
  if(st===3||st===4){mate.visible=a>=33.4;
    bars.forEach((g,i)=>{const h=Math.max(.05,g.h*ease((a-25.2-i*.4)/.6));g.b.scale.y=h;g.b.position.y=h/2});
    tags.forEach((s,i)=>{const at=[30.44,31.36,31.92][i];s.visible=a>=at;s.scale.setScalar(pop((a-at)/.4));s.rotation.z=Math.sin(t*3+i)*.08});
    hero.position.set(87.6,0,2.4);hero.rotation.y=.35;act(hero,t,{face:a<27?'think':a<33?'curious':'happy',pose:a<27?'think':a<33?'point':'cheer'});
    mate.position.set(92.6,0,2.4);mate.rotation.y=-.35;act(mate,t,{ph:2,face:'happy',pose:'cheer'});
    view(90+Math.sin(t*.45)*3.5,6+Math.sin(t*.6)*.6,a<33?23:lerp(23,19,(a-33)/4),90,3.2,0)}
 }};
start(V);
