// Carpetas: [icono, nombre es, nombre en, pestaña es, pestaña en, texto es, texto en, fondo, letra, [ [archivo, título es, en, detalle es, en] ]]
const K='#141414',H='#FAF8F4',G='#D3CFC7';
const CARPETAS=[
['casa','Real estate','Real estate','Real estate','Real estate','Recorridos, departamentos e inmobiliarias.','Tours, apartments and agencies.',K,H,[
 ['tour-aura','Departamentos','Apartments','Recorrido','Tour'],['tour-casa','Casa de lujo','Luxury home','Recorrido','Tour'],['tour-apts','Departamentos','Apartments','Recorrido con títulos','Tour with titles'],['tour-recamara','Recámara a medida','Custom bedroom','Recorrido','Tour'],['tour-detalle','Interiores','Interiors','Detalles','Details'],['epk-beliving','Departamentos','Apartments','Recorrido con presentadora','Hosted tour'],['indoma-duke','Inmobiliaria','Real estate agency','Animaciones profesionales','Motion graphics'],['indoma-tarifa','Inmobiliaria','Real estate agency','Animaciones profesionales','Motion graphics'],['indoma-decisiones','Inmobiliaria','Real estate agency','Gráficos animados','Animated graphics']]],
['lampara','Cocinas y muebles','Kitchens & furniture','Cocinas','Kitchens','Cocinas y gabinetes hechos a medida.','Custom kitchens and cabinets.',H,K,[
 ['gm-nuevo','Gabinetes','Cabinets','Animaciones y color','Motion and color'],['tkw1','Cocinas','Kitchens','Producto','Product'],['gm-cocina','Gabinetes','Cabinets','Materiales','Materials'],['tkw3','Gabinetes a medida','Custom cabinets','Producto','Product']]],
['corazon','Salud y belleza','Health & beauty','Salud','Health','Clínicas y tratamientos que se entienden.','Clinics and treatments made clear.',G,K,[
 ['capilar-1','Clínica capilar','Hair clinic','Gráficos animados','Animated graphics'],['estetica-4','Clínica estética','Aesthetic clinic','B-roll de esculturas','Sculpture b-roll'],['nova-errores','Clínica dental','Dental clinic','Animaciones 3D','3D animation'],['hype-cristal','Investigación clínica','Clinical research','B-roll 3D de cristal','3D glass b-roll'],['kv-pestanas','Pestañas','Lashes','Antes y después','Before and after']]],
['escudo','Seguros','Insurance','Seguros','Insurance','Temas difíciles, explicados fácil.','Hard topics, made simple.',K,H,[
 ['judith-fin','Seguros','Insurance','Animaciones profesionales','Motion graphics'],['whi4','Seguros','Insurance','Subtítulos y color','Captions and color'],['claudia1','Seguros','Insurance','Iconos animados','Animated icons'],['why2','Seguros','Insurance','Subtítulos animados','Animated captions']]],
['burger','Comida','Food','Comida','Food','Producto, antojo y personalidad.','Product, craving and personality.',H,K,[
 ['taberna','Taberna','Tavern','Historia y producto','Story and product'],['bakery1','Panadería','Bakery','Producto','Product'],['selecta-resena','Restaurante','Restaurant','Animaciones profesionales','Motion graphics'],['bakery2','Panadería','Bakery','Historia de marca','Brand story'],['selecta-almendra','Restaurante','Restaurant','Producto','Product']]],
['pesa','Deporte','Sports','Deporte','Sports','Técnica, ritmo y energía.','Technique, rhythm and energy.',G,K,[
 ['clan','Jiu-jitsu','Jiu-jitsu','Títulos detrás de la persona','Titles behind the subject'],['sergio','Entrenador personal','Personal trainer','Análisis de técnica','Technique breakdown'],['emilia','Fitness','Fitness','Inicio de impacto','Impact opening']]],
['micro','Podcast y eventos','Podcast & events','Podcast','Podcast','Conversaciones, galas y escenario.','Conversations, galas and stage.',K,H,[
 ['podcast-1','Podcast','Podcast','Reel con animaciones','Animated reel'],['galeria-arte','Galería de arte','Art gallery','Semana del arte','Art week'],['evento-gala','Evento','Event','Aniversario','Anniversary'],['comedia','Comediante','Comedian','Gira de teatro','Theater tour']]],
['estrella','Marcas y cultura','Brands & culture','Marcas','Brands','Personas, ideas y lugares.','People, ideas and places.',H,K,[
 ['escape','Escape room','Escape room','Animaciones profesionales','Motion graphics'],['amigo-secreto','Tienda de cultura','Culture shop','Fotos animadas','Animated photos'],['miranda','Marca personal','Personal brand','Edición','Editing'],['havana','Viajes','Travel','B-roll','B-roll'],['veinte','Escuela','School','Animaciones profesionales','Motion graphics']]]
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const dos=(es,en)=>`data-es="${es}" data-en="${en}"`;
$('#indice').innerHTML=CARPETAS.map((c,i)=>`<button class="fol" data-ir="${i}" style="--n:${i%4};--g:${i%2?4:-4}deg"><span class="cuerpo"><span class="atras"></span>${c[9].slice(0,3).map((r,k)=>`<img class="asoma" style="--k:${k}" src="assets/posters/${r[0]}.jpg" alt="" loading="lazy">`).join('')}<span class="frente"><canvas data-icono="${c[0]}" width="380" height="380"></canvas></span></span><span class="pie"><b ${dos(c[1],c[2])}></b><i>${c[9].length} reels</i></span></button>`).join('');
$('#archivero').innerHTML=CARPETAS.map((c,i)=>`<article class="carpeta" style="--i:${i};--c:${c[7]};--t:${c[8]}"><button class="pestana" data-ir="${i}" data-n="${i+1}" aria-label="${c[1]}" ${dos(c[3],c[4])}></button><div class="hoja"><div class="lado"><canvas data-icono="${c[0]}" width="600" height="600" aria-hidden="true"></canvas><div><h3 class="serif" ${dos(c[1],c[2])}></h3><p ${dos(c[5],c[6])}></p><div class="flechas"><button aria-label="Anterior">←</button><button aria-label="Siguiente">→</button></div></div></div><div class="tira">${c[9].map((r,k)=>`<button class="reel" style="--k:${k}" data-id="${r[0]}"><span class="v"><img src="assets/posters/${r[0]}.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="assets/videos/${r[0]}.mp4"></video></span><b ${dos(r[1],r[2])}></b><small ${dos(r[3],r[4])}></small></button>`).join('')}</div></div></article>`).join('');

// idioma
let idioma='es';
function poner(){document.documentElement.lang=idioma;$$('[data-es]').forEach(e=>e.textContent=e.dataset[idioma]);$('#lang').textContent=idioma==='es'?'EN':'ES'}
$('#lang').onclick=()=>{idioma=idioma==='es'?'en':'es';poner()};poner();

// ir a una carpeta (están apiladas: se calcula desde el contenedor)
const arch=$('#archivero'),caps=$$('.carpeta'),barra=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barra'));
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const suave=quieto?'auto':'smooth';
$$('[data-ir]').forEach(b=>b.onclick=()=>scrollTo({top:arch.offsetTop-barra()+b.dataset.ir*caps[0].offsetHeight+2,behavior:suave}));
$$('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:suave})});

// flechas de cada carpeta
caps.forEach(c=>{const t=c.querySelector('.tira'),f=c.querySelector('.flechas'),[a,s]=f.children;
 const ver=()=>{f.classList.toggle('no',t.scrollWidth<=t.clientWidth+4);a.disabled=t.scrollLeft<8;s.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-8};
 const paso=d=>t.scrollBy({left:d*(t.children[0].offsetWidth+18)*2,behavior:suave});a.onclick=()=>paso(-1);s.onclick=()=>paso(1);t.addEventListener('scroll',ver,{passive:true});addEventListener('resize',ver);ver();addEventListener('load',ver)});

// carpeta activa: entra lo suyo y se mueven solo sus videos
let activa=-1;window.CARPETA=()=>activa;
function correr(v,si){if(si){if(!v.src)v.src=v.dataset.src;v.play().then(()=>v.closest('.reel').classList.add('va')).catch(()=>{})}else if(!v.paused)v.pause()}
function visibles(){caps.forEach((c,i)=>{const t=c.querySelector('.tira').getBoundingClientRect();c.querySelectorAll('video').forEach(v=>{const r=v.getBoundingClientRect();correr(v,i===activa&&!abierto&&r.right>t.left+40&&r.left<innerWidth-40)})})}
$$('.tira').forEach(t=>{let z;t.addEventListener('scroll',()=>{clearTimeout(z);z=setTimeout(visibles,120)},{passive:true})});
const foto=$('.mi .foto img');
function mover(){const h=caps[0].offsetHeight,y=(scrollY-arch.offsetTop+barra())/h;
 caps.forEach((c,i)=>{const d=y-i,hoja=c.querySelector('.hoja');const tapa=Math.min(1,Math.max(0,d));
  if(!quieto)hoja.style.transform=i<caps.length-1&&tapa>0&&tapa<1?`scale(${1-tapa*.045})`:'';
  c.style.setProperty('--e',d>-.45?0:150);c.classList.toggle('sube',d<-.004&&d>-1.2)});
 const n=y>-.55&&y<caps.length-.3?Math.max(0,Math.min(caps.length-1,Math.round(y))):-1;if(n!==activa){activa=n;visibles()}
 document.querySelector('nav').classList.toggle('claro',fin.getBoundingClientRect().top<40);const f=foto.parentNode.getBoundingClientRect();if(f.top<innerHeight&&f.bottom>0&&!quieto)foto.style.transform=`translateY(${-10*Math.min(1,Math.max(0,(innerHeight-f.top)/(innerHeight+f.height)))}%)`}
addEventListener('scroll',mover,{passive:true});addEventListener('resize',mover);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ver');io.unobserve(e.target)}}),{threshold:.12});$$('.fol').forEach(f=>io.observe(f));
requestAnimationFrame(()=>$('.inicio').classList.add('ya'));

// visor con sonido
let abierto=false,lista=[],cual=0,foco;const visor=$('#visor'),vv=$('#vv');
function pon(k){cual=(k+lista.length)%lista.length;const r=lista[cual];vv.src=`assets/completos/${r.dataset.id}.mp4`;vv.poster=`assets/posters/${r.dataset.id}.jpg`;$('#vb').textContent=r.querySelector('b').textContent;$('#vs').textContent=r.querySelector('small').textContent;vv.play().catch(()=>{})}
$$('.reel').forEach(r=>r.onclick=()=>{foco=r;lista=[...r.parentNode.children];abierto=true;visibles();visor.classList.add('abre');document.body.classList.add('cerrado');pon(lista.indexOf(r));$('#cerrar').focus()});
function cerrar(){if(!abierto)return;abierto=false;visor.classList.remove('abre');document.body.classList.remove('cerrado');vv.pause();vv.removeAttribute('src');vv.load();visibles();foco&&foco.focus({preventScroll:true})}
$('#cerrar').onclick=cerrar;$('#antes').onclick=()=>pon(cual-1);$('#sigue').onclick=()=>pon(cual+1);visor.onclick=e=>{if(e.target===visor)cerrar()};
addEventListener('keydown',e=>{if(!abierto)return;if(e.key==='Escape')cerrar();if(e.key==='ArrowRight')pon(cual+1);if(e.key==='ArrowLeft')pon(cual-1)});

// fotos que se pegan en el final
const fin=$('.final'),ids=CARPETAS.flatMap(c=>c[9].map(r=>r[0]));let lx=0,ly=0;
fin.addEventListener('pointermove',e=>{if(quieto||e.pointerType==='touch')return;const b=fin.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(Math.hypot(x-lx,y-ly)<110)return;lx=x;ly=y;
 const d=document.createElement('div');d.className='pegado';d.style.cssText=`left:${x}px;top:${y}px;--r:${(Math.random()*26-13).toFixed(1)}deg`;d.innerHTML=`<img alt="" src="assets/posters/${ids[Math.random()*ids.length|0]}.jpg">`;fin.appendChild(d);setTimeout(()=>d.remove(),2200)});
mover();
// sin 3D disponible: la entrada queda corta y se ve solo el nombre
if(!document.createElement('canvas').getContext('webgl2'))$('.inicio').style.height='100vh';
