// ===== TU CARTA: escribe entre las comillas invertidas =====
const CARTA = `Para ti, Solanch… ❤️

No sé cómo empezar a escribir todo lo que llevo dentro. Hay tantas cosas que quisiera expresar, tantos sentimientos que a veces ni yo mismo sé cómo explicar.

Estoy escribiendo estas palabras con lágrimas en los ojos y el corazón lleno de emociones. No porque quiera que sientas pena por mí, sino porque cuando pienso en ti, en nosotros y en todo lo que vivimos, es imposible que mis sentimientos se queden en silencio.

Solanch, te amo. Y no es algo que diga por costumbre ni una palabra que escriba sin pensar. Es algo que llevo dentro desde hace mucho tiempo. A veces quisiera poder explicarte con palabras todo lo que significas para mí, pero siento que ninguna carta, ninguna fotografía ni ninguna canción podría expresar completamente lo que hay en mi corazón.

Recuerdo nuestras llamadas interminables, aquellas conversaciones en las que podíamos pasar horas hablando de cualquier cosa, nuestras salidas, las risas, las miradas y esos pequeños momentos que hacían que un día común se volviera especial. Recuerdo cómo me sentía al hablar contigo, cómo esperaba nuestras conversaciones y cómo tantas cosas sencillas se volvieron recuerdos que guardo con muchísimo cariño.

Hay cosas que quizá nunca te dije de la manera correcta. Sentimientos que me guardé, palabras que no supe expresar y momentos en los que pude haber hecho las cosas mejor. Si pudiera volver a vivir algunos de esos instantes, quisiera hacerlo con más madurez, más comprensión y con la capacidad de escuchar que hoy estoy aprendiendo a desarrollar.

No quiero que conozcas solamente mis palabras. Quisiera que pudieras conocer todo aquello que hay detrás de ellas: mis pensamientos, mis sueños, mis errores, mis aprendizajes y esa parte de mí que tantas veces no supe mostrar.

A veces me quedo mirando nuestras fotografías y sonrío sin darme cuenta. Otras veces una canción me hace recordar una conversación, una salida o alguna tontería que nos hacía reír. Es increíble cómo ciertos pequeños detalles pueden guardar emociones tan grandes.

Por eso hice este pequeño lugar. Cada detalle, cada fotografía y cada palabra fueron elegidos con cariño. Mientras lo creaba, pensaba en esos momentos y en lo especial que se sentían. Quería que todo tuviera un poquito de esa magia que yo encontraba cuando compartíamos tiempo juntos.

Si pudiera expresar mi corazón sin quedarme corto, te diría tantas cosas… Te hablaría de cuánto te quiero, de cuánto significas para mí, de las veces que me haces sonreír incluso cuando solamente recuerdo algo que vivimos, y de todas esas pequeñas cosas tuyas que hicieron que te enamoraras de una manera tan profunda dentro de mí.

No sé si alguna vez podré encontrar las palabras perfectas para describirlo.

Pero hay algo que sí sé.

Mi cariño por ti es sincero. Y cada palabra que estás leyendo nació de un corazón que todavía guarda muchísimo amor por ti.

Con todo el sentimiento que llevo dentro. ❤️

— Steve`;

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const cancion = $('#cancion'), video = $('#cine video');
const mmss = s => isFinite(s) ? Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0') : '0:00';
cancion.volume = .7;

// Bienvenida y reproductor
$('#entrar').onclick = () => { $('#bienvenida').classList.add('fuera'); document.body.classList.remove('cerrado'); cancion.play().catch(()=>{}); };
$('#play').onclick = () => cancion.paused ? cancion.play().catch(()=>{}) : cancion.pause();
const estado = () => { const on = !cancion.paused; $('#musica').classList.toggle('sonando',on); $('#play').textContent = on?'❚❚':'▶'; $('#estado').textContent = on?'Sonando':'En pausa'; };
cancion.onplay = cancion.onpause = estado;
cancion.onerror = () => $('#estado').textContent = 'Añade assets/audio/cancion.mp3';
cancion.ontimeupdate = cancion.onloadedmetadata = () => { $('#tiempo').textContent = mmss(cancion.currentTime)+' / '+mmss(cancion.duration); $('#barra').value = cancion.currentTime/cancion.duration*100 || 0; };
$('#barra').oninput = e => { if (cancion.duration) cancion.currentTime = e.target.value/100*cancion.duration; };
$('#vol').oninput = e => cancion.volume = e.target.value;

// Galería y visor
const fotos = $$('.galeria figure'); let actual = 0;
fotos.forEach((f,i) => {
  const img = f.querySelector('img');
  const falta = () => { const d=document.createElement('div'); d.className='falta'; d.textContent=`Añade recuerdo${i+1}.jpg`; img.replaceWith(d); };
  img.complete && !img.naturalWidth ? falta() : img.onerror = falta;
  f.tabIndex = 0; f.onclick = () => ver(i); f.onkeydown = e => e.key==='Enter' && ver(i);
});
function ver(i, paso=1){
  for (let k=0;k<fotos.length;k++){
    actual = (i+fotos.length)%fotos.length;
    const img = fotos[actual].querySelector('img');
    if (img){ $('#visor img').src=img.src; $('#visor figcaption').textContent=fotos[actual].textContent.trim(); $('#visor').hidden=false; return; }
    i += paso;
  }
}
$('#ant').onclick = () => ver(actual-1,-1); $('#sig').onclick = () => ver(actual+1);

// Recuerdo especial: detiene la música y abre el video
$('#ver').onclick = () => { cancion.pause(); $('#cine').hidden=false; video.currentTime=0; video.play().catch(()=>{}); };
const cerrar = () => { video.pause(); $$('.capa').forEach(c=>c.hidden=true); };
$$('.cerrar').forEach(b => b.onclick = cerrar);
addEventListener('keydown', e => { if(e.key==='Escape') cerrar(); if(!$('#visor').hidden){ if(e.key==='ArrowLeft') ver(actual-1,-1); if(e.key==='ArrowRight') ver(actual+1); } });

// Carta con escritura progresiva
$('#sobre').onclick = function(){
  if (this.classList.contains('abierto')) return;
  this.classList.add('abierto'); const p=$('#papel'); p.classList.add('abierta'); let i=0;
  const id=setInterval(()=>{ p.textContent=CARTA.slice(0,++i); if(i>=CARTA.length) clearInterval(id); },30);
  p.onclick=()=>{ clearInterval(id); p.textContent=CARTA; };
};

// Aparición al desplazarse, progreso y parallax
const ob = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); ob.unobserve(e.target); } }));
$$('main h2, .linea li, .galeria figure:not(.flotante)').forEach(el => { el.classList.add('revela'); ob.observe(el); });
addEventListener('scroll', () => { $('#progreso').style.width = scrollY/(document.body.scrollHeight-innerHeight)*100+'%'; $('.esquina').style.transform=`translateY(${scrollY*.25}px)`; }, {passive:true});

// La música intenta sonar al abrir; si el navegador lo bloquea, empieza con el primer toque o tecla
let iniciada = false;
cancion.addEventListener('playing', () => iniciada = true);
const primero = e => { if (!iniciada && !(e.target.closest && e.target.closest('#play,#ver'))) cancion.play().catch(()=>{}); };
addEventListener('click', primero, true); addEventListener('keydown', primero, true);
cancion.play().catch(()=>{});

// Pétalos de cerezo, destellos y corazones
const c=$('#cielo'), x=c.getContext('2d'), quieto=matchMedia('(prefers-reduced-motion: reduce)').matches; let W,H;
const medir=()=>{ W=c.width=innerWidth; H=c.height=innerHeight; }; medir(); addEventListener('resize',medir);
const P=Array.from({length:innerWidth<700?55:100},(_,i)=>({x:Math.random(),y:Math.random(),s:Math.random()*6+5,f:Math.random()*6,d:i%3===0}));
let B=[];
addEventListener('click', e => { if(!quieto) for(let i=0;i<9;i++) B.push({x:e.clientX,y:e.clientY,vx:Math.random()*4-2,vy:-Math.random()*3-1,v:1}); });
function petalo(s){ x.beginPath(); x.moveTo(0,s); x.bezierCurveTo(-s,s*.3,-s*.8,-s,-s*.2,-s*.8); x.lineTo(0,-s*.5); x.lineTo(s*.2,-s*.8); x.bezierCurveTo(s*.8,-s,s,s*.3,0,s); x.fill(); }
function dibujar(t){
  x.clearRect(0,0,W,H);
  P.forEach(p=>{
    if(p.d){ x.globalAlpha=Math.abs(Math.sin(t/900+p.f)); x.fillStyle='#fff'; x.font=p.s*1.8+'px serif'; x.fillText('✦',p.x*W,p.y*H); return; }
    p.y=(p.y+p.s/9000)%1.05; p.x=(p.x+.0004)%1;
    x.save(); x.translate(p.x*W+Math.sin(t/900+p.f)*35, p.y*H-20); x.rotate(t/1100+p.f); x.scale(Math.cos(t/600+p.f)*.5+.6,1);
    x.globalAlpha=.85; x.fillStyle=p.s>8?'#ff9ec0':'#ffc2d6'; petalo(p.s); x.restore();
  });
  B=B.filter(b=>b.v>0);
  B.forEach(b=>{ x.globalAlpha=b.v; x.fillStyle='#f0608f'; x.font='20px serif'; x.fillText('♥',b.x,b.y); b.x+=b.vx; b.y+=b.vy; b.vy+=.05; b.v-=.015; });
  if(!quieto) requestAnimationFrame(dibujar);
}
requestAnimationFrame(dibujar);

// Adornos pequeños de fondo
$$('main section, #portada').forEach(s => ['✿','🌸','💌','❀','🎐','🕊️'].forEach((a,i) => {
  const e=document.createElement('span'); e.className='adorno'; e.textContent=a; e.setAttribute('aria-hidden','true');
  e.style.cssText=`${i%2?'right':'left'}:${2+i%3*4}%;top:${6+i*15}%;animation-delay:-${i}s`; s.append(e);
}));
