import * as T from 'three';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>{const x=lim((p-a)/(b-a));return x*x*(3-2*x)},mez=(a,b,k)=>a+(b-a)*k;
const logo=await fetch('assets/js/logo.json').then(r=>r.json());

function motor(canvas,w,h){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true});r.setPixelRatio(1);r.setSize(w,h,false);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;return r}
// estudio: cuarto claro con paneles negros, para que el metal tenga contraste
function estudio(r){const s=new T.Scene(),p=(w,h,x,y,z,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c,c,c),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(30,32,16),new T.MeshBasicMaterial({color:new T.Color(.62,.61,.6),side:T.BackSide})));
 for(let i=0;i<7;i++)p(1.1+i%3*.7,26,-9+i*3.1,(i%2)*2,13-Math.abs(i-3)*.9,[.02,2.4,.05,.9,.015,2,.04][i]);p(9,14,-12,2,4,.015);p(5,16,11,0,7,.02);p(16,4,0,-11,4,.03);p(14,7,2,12,3,4.2);p(4,12,-6,3,11,2.6);p(3,10,6,2,-12,3);
 const g=new T.PMREMGenerator(r),t=g.fromScene(s,.025).texture;g.dispose();return t}
const cromo=new T.MeshStandardMaterial({color:0xf1f1f1,metalness:1,roughness:.13});
const negro=new T.MeshPhysicalMaterial({color:0x111111,metalness:.25,roughness:.34,clearcoat:1,clearcoatRoughness:.16});
const mate=new T.MeshStandardMaterial({color:0x1a1a1a,metalness:.1,roughness:.62});
const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const saca=(s,d,b=.05,seg=5)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:seg,curveSegments:28});g.translate(0,0,-d/2);return g};
function redondo(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function hacerLogo(m1=cromo,m2=cromo){const g=new T.Group(),v=o=>o.p.map(q=>new T.Vector2(q[0],q[1])),ext=logo.filter(o=>!o.hueco).sort((a,b)=>Math.max(...b.p.map(q=>q[1]))-Math.max(...a.p.map(q=>q[1])));
 const aro=new T.Shape(v(ext[0]));aro.holes.push(new T.Path(v(logo.find(o=>o.hueco))));g.add(M(saca(aro,.16,.022,4),m1),M(saca(new T.Shape(v(ext[1])),.13,.014,3),m2));return g}
function estrella(n=.17){const s=new T.Shape();s.moveTo(0,1);[[1,0],[0,-1],[-1,0],[0,1]].forEach(([x,y],i)=>{const a=(45-90*i)*Math.PI/180;s.quadraticCurveTo(Math.cos(a)*n,Math.sin(a)*n,x,y)});return saca(s,.05,.075,7)}

// ---------- iconos ----------
const I={
 casa(){const g=new T.Group(),s=new T.Shape();[[-.72,-.75],[.72,-.75],[.72,.12],[0,.72],[-.72,.12]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const h=new T.Path();h.moveTo(-.2,-.7);h.lineTo(.2,-.7);h.lineTo(.2,-.12);h.absarc(0,-.12,.2,0,Math.PI);h.lineTo(-.2,-.7);s.holes.push(h);g.add(M(saca(s,.72,.05),cromo));
  const t=new T.Shape();[[-1.02,.02],[0,.9],[1.02,.02],[.9,-.12],[0,.66],[-.9,-.12]].forEach((p,i)=>i?t.lineTo(...p):t.moveTo(...p));g.add(M(saca(t,.98,.05),negro));g.add(M(new T.BoxGeometry(.2,.46,.2),cromo,.5,.72,-.1));
  const puerta=new T.Group();puerta.position.set(-.2,-.42,.3);puerta.add(M(new T.BoxGeometry(.38,.6,.05),negro,.19,0,0),M(new T.SphereGeometry(.035,16,12),cromo,.31,0,.05));g.add(puerta);g.userData.a=t=>puerta.rotation.y=-.9-.75*Math.sin(t*1.3);return g},
 lampara(){const g=new T.Group(),p=new T.Group();p.position.y=1.15;p.add(M(new T.CylinderGeometry(.022,.022,.95,12),cromo,0,-.42,0));const perfil=[[.12,.0],[.2,-.06],[.34,-.22],[.72,-.72],[.84,-.86],[.8,-.88],[.66,-.7],[.3,-.2],[.12,-.04]].map(q=>new T.Vector2(...q));const m=cromo.clone();m.side=2;p.add(M(new T.LatheGeometry(perfil,56),m,0,-.84,0),M(new T.SphereGeometry(.25,32,24),new T.MeshBasicMaterial({color:0xfff6dd}),0,-1.62,0),M(new T.CylinderGeometry(.13,.13,.2,32),negro,0,-.85,0));g.add(p,M(new T.CylinderGeometry(.26,.26,.07,40),negro,0,1.15,0));g.userData.a=t=>{p.rotation.z=.2*Math.sin(t*1.5);p.rotation.x=.08*Math.cos(t*1.5)};return g},
 corazon(){const g=new T.Group(),s=new T.Shape();s.moveTo(0,-.88);s.bezierCurveTo(-.36,-.5,-1.02,-.16,-1.0,.36);s.bezierCurveTo(-.98,.9,-.28,1.0,0,.46);s.bezierCurveTo(.28,1.0,.98,.9,1.0,.36);s.bezierCurveTo(1.02,-.16,.36,-.5,0,-.88);g.add(M(saca(s,.16,.2,12),cromo));const c=new T.Group();c.add(M(saca(redondo(.52,.16,.03),.08,.02),negro),M(saca(redondo(.16,.52,.03),.08,.02),negro));c.position.set(0,.12,.32);g.add(c);g.scale.setScalar(.9);g.userData.a=t=>{const b=Math.pow(Math.max(0,Math.sin(t*3.4)),10);g.children[0].scale.setScalar(1+.035*b)};return g},
 escudo(){const g=new T.Group(),f=k=>{const s=new T.Shape();s.moveTo(0,1*k);s.bezierCurveTo(.3*k,.82*k,.6*k,.74*k,.86*k,.74*k);s.bezierCurveTo(.92*k,-.1*k,.62*k,-.7*k,0,-1.02*k);s.bezierCurveTo(-.62*k,-.7*k,-.92*k,-.1*k,-.86*k,.74*k);s.bezierCurveTo(-.6*k,.74*k,-.3*k,.82*k,0,1*k);return s};g.add(M(saca(f(1),.22,.07),cromo),M(saca(f(.78),.1,.04),negro,0,0,.17));const c=new T.Shape();[[-.4,.02],[-.27,.15],[-.09,-.04],[.29,.38],[.42,.25],[-.09,-.31]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));const v=M(saca(c,.08,.03),cromo,0,0,.31);g.add(v);g.userData.a=t=>{v.position.z=.33+.09*Math.abs(Math.sin(t*1.6))};return g},
 burger(){const g=new T.Group(),pan=M(new T.SphereGeometry(.92,56,28,0,Math.PI*2,0,Math.PI/2),cromo);pan.scale.y=.68;const arriba=new T.Group();arriba.add(pan,M(new T.CylinderGeometry(.92,.9,.05,56),cromo));for(let i=0;i<13;i++){const a=i*2.4,r=.14+.052*i,s=M(new T.SphereGeometry(.05,12,8),negro,Math.cos(a)*r,.68*Math.sqrt(Math.max(0,.846-r*r))+.012,Math.sin(a)*r);s.scale.set(1.3,.6,.9);arriba.add(s)}
  const hoja=new T.TorusGeometry(.86,.1,12,90),q=hoja.attributes.position;for(let i=0;i<q.count;i++){const a=Math.atan2(q.getY(i),q.getX(i));q.setZ(i,q.getZ(i)*.7+.06*Math.sin(a*11))}hoja.computeVertexNormals();const l=M(hoja,cromo);l.rotation.x=Math.PI/2;
  const carne=M(new T.CylinderGeometry(.9,.9,.24,56),negro),queso=M(saca(redondo(1.34,1.34,.05),.03,.015),cromo);queso.rotation.set(Math.PI/2,0,.5);const abajo=M(new T.CylinderGeometry(.92,.8,.28,56),cromo);g.add(arriba,l,queso,carne,abajo);g.position.y=0;g.userData.a=t=>{const k=.5+.5*Math.sin(t*1.5),e=k*k*.13;abajo.position.y=-.62-e*1.6;carne.position.y=-.33-e*.7;queso.position.y=-.18;l.position.y=-.06+e*.7;arriba.position.y=.05+e*1.7};return g},
 pesa(){const g=new T.Group(),b=new T.Group(),c=(r,l,m,x)=>{const o=M(new T.CylinderGeometry(r,r,l,56),m,x,0,0);o.rotation.z=Math.PI/2;const a=M(new T.TorusGeometry(r-.03,.04,12,56),m,x,0,0);a.rotation.y=Math.PI/2;b.add(o,a)};c(.1,1.9,cromo,0);[-1,1].forEach(s=>{c(.62,.17,negro,s*.56);c(.46,.15,cromo,s*.75);c(.3,.12,negro,s*.91);c(.17,.1,cromo,s*.4)});b.rotation.z=.42;g.add(b);g.scale.setScalar(.98);g.userData.a=t=>{b.position.y=.13*Math.sin(t*1.8);b.rotation.x=t*.9};return g},
 micro(){const g=new T.Group(),b=new T.Group();const caps=M(new T.CapsuleGeometry(.4,.5,16,48),cromo,0,.38,0);b.add(caps,M(new T.CylinderGeometry(.415,.415,.1,56),negro,0,.3,0));for(let i=0;i<4;i++){const r=M(new T.TorusGeometry(.405-(i>2?.04:0),.014,8,56),negro,0,.5+i*.085,0);r.rotation.x=Math.PI/2;b.add(r)}const u=M(new T.TorusGeometry(.6,.045,16,56,Math.PI),cromo,0,.26,0);u.rotation.z=Math.PI;b.add(u,M(new T.CylinderGeometry(.045,.045,.5,16),cromo,0,-.55,0),M(new T.CylinderGeometry(.4,.46,.1,56),negro,0,-.82,0));g.add(b);const on=[1,2].map(i=>{const m=new T.MeshStandardMaterial({color:0xf1f1f1,metalness:1,roughness:.13,transparent:true}),o=new T.Group();[0,Math.PI].forEach(z=>{const a=M(new T.TorusGeometry(.6+.19*i,.022,10,40,1),m);a.rotation.z=z-.5;o.add(a)});o.position.y=.4;g.add(o);return[o,m]});g.scale.setScalar(.98);g.userData.a=t=>on.forEach(([o,m],i)=>{const k=(t*.8-i*.28)%1;m.opacity=Math.max(0,Math.sin(Math.max(0,k)*Math.PI));o.scale.setScalar(.94+.09*k)});return g},
 estrella(){const g=new T.Group(),e=M(estrella(.2),cromo);e.scale.setScalar(.98);const a=M(new T.TorusGeometry(.86,.05,20,90),negro),b=M(estrella(.2),cromo,.82,.72,.1);b.scale.setScalar(.26);g.add(e,a,b);g.userData.a=t=>{a.rotation.set(1.25+.15*Math.sin(t),.3,0);b.rotation.y=t*1.8;e.rotation.z=.1*Math.sin(t*.9)};return g},
 logo(){return hacerLogo()}
};
const LADO=600,rI=motor(document.createElement('canvas'),LADO,LADO),eI=new T.Scene(),cI=new T.PerspectiveCamera(28,1,.1,50);eI.environment=estudio(rI);cI.position.set(0,.35,5.6);cI.lookAt(0,0,0);
const iconos={};const lienzos=[...document.querySelectorAll('canvas[data-icono]')].map(c=>({c,x:c.getContext('2d'),k:c.dataset.icono,ve:false,f:c.closest('.carpeta')}));
const mira=new IntersectionObserver(es=>es.forEach(e=>{lienzos.find(l=>l.c===e.target).ve=e.isIntersecting}));lienzos.forEach(l=>mira.observe(l.c));
const carpetas=[...document.querySelectorAll('.carpeta')];
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
function pintarIconos(t){const tope=carpetas[0].offsetHeight*.98;lienzos.forEach(l=>{if(!l.ve)return;if(l.f){const s=carpetas[carpetas.indexOf(l.f)+1];if(s&&s.getBoundingClientRect().top<90)return}
  const o=iconos[l.k]||(iconos[l.k]=I[l.k]()),y=l.c.getBoundingClientRect().top/innerHeight;eI.add(o);o.rotation.y=-.3+(y-.3)*.9+.3*Math.sin(t*.8)+mx*.25;o.rotation.x=.12+my*.14;if(o.userData.a)o.userData.a(t);
  const n=l.c.width;rI.setViewport(0,0,n,n);rI.setScissor(0,0,n,n);rI.setScissorTest(true);rI.render(eI,cI);eI.remove(o);l.x.clearRect(0,0,n,n);l.x.drawImage(rI.domElement,0,LADO-n,n,n,0,0,n,n)})}

// ---------- inicio: el logo cae en la carpeta, la carpeta se abre y salen los reels ----------
const zona=document.getElementById('inicio'),lienzo=document.getElementById('mundo'),nombre=document.getElementById('nombre');
const r=motor(lienzo,2,2),e=new T.Scene(),c=new T.PerspectiveCamera(35,1,.1,80);e.environment=estudio(r);c.position.z=10;
let A=10,alto=6.306;function medir(){const w=lienzo.clientWidth,h=lienzo.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,w<800?1.6:1.75));r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix();A=alto*c.aspect}medir();addEventListener('resize',medir);
const L=hacerLogo();e.add(L);
const sueltas=[[-.4,.3,1.2,.42,0],[.43,-.26,.6,.36,0],[-.3,-.34,1.6,.2,0],[.2,.4,-.6,.18,0],[-.45,-.08,-1,.15,0],[.08,-.42,1,.14,0],[-.16,.41,.4,.2,1],[.46,.08,1.1,.17,1],[-.4,-.4,.2,.15,1]].map(([x,y,z,s,aro],i)=>{const o=M(aro?new T.TorusGeometry(.8,.2,20,60):estrella(),cromo);o.userData={x,y,z,s,i,aro};e.add(o);return o});
const F=new T.Group(),FW=4.4,FH=3.1;{const s=new T.Shape(),w=FW/2,h=FH/2,q=.2;s.moveTo(-w+q,-h);s.lineTo(w-q,-h);s.quadraticCurveTo(w,-h,w,-h+q);s.lineTo(w,h-q);s.quadraticCurveTo(w,h,w-q,h);s.lineTo(-w+1.9,h);s.quadraticCurveTo(-w+1.72,h,-w+1.62,h+.2);s.quadraticCurveTo(-w+1.52,h+.36,-w+1.32,h+.36);s.lineTo(-w+q,h+.36);s.quadraticCurveTo(-w,h+.36,-w,h+.16);s.lineTo(-w,-h+q);s.quadraticCurveTo(-w,-h,-w+q,-h);F.add(M(saca(s,.05,.03),mate,0,0,-.12))}
const tapa=new T.Group();tapa.position.set(0,-FH/2,.12);tapa.add(M(saca(redondo(FW,FH*.9,.2),.05,.03),negro,0,FH*.45,0));F.add(tapa);const ancla=new T.Object3D();ancla.position.set(0,FH*.45,.16);tapa.add(ancla);e.add(F);
const RH=4.1,RW=RH*9/16,gR=new T.ShapeGeometry(redondo(RW,RH,.16),10);{const p=gR.attributes.position,u=gR.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/RW+.5,p.getY(i)/RH+.5)}
const cargar=new T.TextureLoader();
const reels=['tour-aura','podcast-1','clan','bakery1','indoma-duke'].map((id,i)=>{const t=cargar.load(`assets/posters/${id}.jpg`);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:t,side:2,toneMapped:false}),o=M(gR,m);e.add(o);
 const v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'none',src:`assets/videos/${id}.mp4`});v.addEventListener('playing',()=>{if(m.map!==o.userData.vt){const vt=new T.VideoTexture(v);vt.colorSpace=T.SRGBColorSpace;o.userData.vt=vt;m.map=vt;m.needsUpdate=true}},{once:true});o.userData={i:i-2,v};return o});
const orden=[0,-1,1,-2,2],va=new T.Vector3(),qa=new T.Quaternion(),q0=new T.Quaternion(),eu=new T.Euler();
let ps=0,entra=0,tocando=false;
function escena(t,dt){const b=zona.getBoundingClientRect(),dentro=b.bottom>0;const meta=lim(-b.top/(b.height-innerHeight));ps=quieto?meta:ps+(meta-ps)*Math.min(1,dt*9);const p=ps;
 if((p>.22&&dentro)!==tocando){tocando=!tocando;reels.forEach(o=>tocando?o.userData.v.play().catch(()=>{}):o.userData.v.pause())}
 if(!dentro)return;entra=Math.min(1,entra+dt/1.5);const en=1-Math.pow(1-entra,4),movil=A<5;
 nombre.style.opacity=1-tr(p,.05,.2);nombre.style.transform=`translateY(${-p*60}vh)`;
 const sube=tr(p,.06,.3),abre=tr(p,.32,.5),baja=tr(p,.6,.84),esc=Math.min(1,A*.86/FW);
 F.scale.setScalar(esc);F.position.set(0,mez(-6.5,-.35,sube)-baja*6.6,-.6);F.rotation.set(mez(-.9,-.1,sube)+my*.04,mez(.7,0,sube)+mx*.09,0);tapa.rotation.x=abre*1.05;F.updateMatrixWorld(true);
 ancla.getWorldPosition(va);ancla.getWorldQuaternion(qa);const pone=tr(p,.08,.31),lx=movil?A*.27:A*.35,ly=movil?1.75:-1.25,ls=movil?.6:.95;
 L.position.set(mez(lx,va.x,pone),mez(ly+(1-en)*4+.07*Math.sin(t*1.1),va.y,pone)+Math.sin(pone*Math.PI)*.5,mez(1,va.z,pone)+Math.sin(pone*Math.PI)*1.2);
 q0.setFromEuler(eu.set(.12+my*.22,-.45+.35*Math.sin(t*.7)+mx*.45+(1-en)*7+p*16*(1-pone),.06*Math.sin(t*.9)));L.quaternion.slerpQuaternions(q0,qa,tr(pone,.55,1));L.scale.setScalar(mez(ls*en,.82*esc,pone));
 sueltas.forEach(o=>{const u=o.userData,k=1-Math.pow(1-lim(entra*1.5-u.i*.05),4);o.position.set(u.x*A*(movil?.96:1)+mx*.12*(u.z+1.5),u.y*alto+(p*(5+u.z*2.4)*1.5)+.1*Math.sin(t*.9+u.i*2),u.z);o.rotation.set(u.aro?.9+t*.4:.1*Math.sin(t+u.i),t*(.5+.08*u.i)+p*8,u.i*.4+.1*Math.sin(t*.6+u.i));o.scale.setScalar(u.s*k*(movil?.72:1))});
 const sep=movil?Math.min(1.5,A*.46):Math.min(2.45,A*.215),rs=movil?Math.min(1,A*.62/RW):Math.min(1,A*.19/RW);
 reels.forEach(o=>{const i=o.userData.i,n=orden.indexOf(i),s=tr(p,.38+n*.028,.6+n*.028),ab=tr(p,.55,.82),gi=(p-.82)*(movil?2.4:.8);const x=(i-gi)*sep*ab+i*.16*(1-ab)*s;
  o.visible=s>0.002;o.position.set(x,mez(F.position.y-.3*esc,.95,s)-ab*.95+.05*Math.sin(t+i),mez(-.62,1.1,tr(s,.6,1))-Math.abs(i-gi)*.42*ab+(2-n)*.03);o.rotation.set(0,-(i-gi)*.2*ab+mx*.05,(1-ab)*s*-i*.07);o.scale.setScalar(rs*mez(.62*esc/Math.max(rs,.01)*.78,1,tr(p,.5,.78)))});
 r.render(e,c)}
let ant=performance.now();function vuelta(a){const dt=Math.min(.05,(a-ant)/1000);ant=a;const t=quieto?0:a/1000;escena(t,dt);pintarIconos(t);requestAnimationFrame(vuelta)}requestAnimationFrame(vuelta);
