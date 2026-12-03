// Hero con casos (estilo Claude): título centrado y, a los costados, situaciones reales que suben despacio.
// Cada página marca su hero con <section class="hero hero-casos" data-casos="colegios|academias|familias">.
(function(){
  var hero=document.querySelector('.hero-casos');if(!hero)return;
  var css=`
.hero.hero-casos{background-color:var(--beige);background-image:linear-gradient(#fff 1.5px,transparent 1.5px),linear-gradient(90deg,#fff 1.5px,transparent 1.5px);background-size:30px 30px;background-position:-1px -1px;padding:0 0 72px;min-height:0}
.hero-casos .hero-visual{display:none}
.hero-casos .hero-grid{display:block;position:relative;z-index:2}
.hero-casos .hc-center{position:relative;max-width:680px;margin:0 auto;min-height:min(760px,calc(100vh - 120px));display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:56px 0 40px}
.hero-casos .eyebrow{background:var(--white);color:var(--navy);font-weight:500;font-size:14px;letter-spacing:0;text-transform:none;padding:7px 14px;border-radius:30px}
.hero-casos h1{max-width:none;width:100%;margin:22px 0 24px}
.hero-casos p.lead{margin:0 auto}
.hero-casos .ctas{justify-content:center}
.hero-casos .note,.hero-casos .trust{justify-content:center}
.hero-casos .case-link,.hero-casos .price-hint{align-self:center}
.hc-col{position:absolute;top:0;bottom:60px;width:180px;z-index:1;overflow:hidden;pointer-events:none;
  -webkit-mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent)}
.hc-track{display:flex;flex-direction:column;animation:hcup var(--d,60s) linear infinite}
@keyframes hcup{from{transform:translateY(0)}to{transform:translateY(-50%)}}
.hc-c1{left:max(8px,calc(50% - 710px))}.hc-c2{left:calc(50% - 535px)}
.hc-c3{right:calc(50% - 535px)}.hc-c4{right:max(8px,calc(50% - 710px))}
.hc-c2 .hc-track{animation-delay:-23s}.hc-c3 .hc-track{animation-delay:-41s}.hc-c4 .hc-track{animation-delay:-9s}
.hc-tile{width:164px;display:flex;flex-direction:column;align-items:center;text-align:center;padding-bottom:64px}
.hc-col .hc-tile:nth-child(odd){transform:translateX(12px)}
.hc-v{position:relative;width:96px;height:96px;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center;margin-bottom:10px;flex:none}
.hc-v img{width:100%;height:100%;object-fit:cover}
.hc-v.circ{border-radius:50%}.hc-v.circ img{width:62%;height:62%;object-fit:contain}
.hc-v.tik{width:92px;height:164px;border-radius:14px}
.hc-v.tik::after{content:"";position:absolute;left:8px;bottom:8px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.92) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 7l9 5-9 5z' fill='%23143949'/%3E%3C/svg%3E") center/14px no-repeat}
.hc-v.screen{width:96px;height:128px;background:var(--white);border:1px solid var(--line)}.hc-v.screen img{object-position:top}
.hc-v.num{flex-direction:column;gap:4px;padding:10px;color:var(--navy)}
.hc-v.num b{font-family:"Roc",Impact,sans-serif;font-weight:900;font-size:44px;line-height:.8}
.hc-v.num small{font-size:12px;font-weight:700;line-height:1.1}
.hc-cap{font-size:15px;line-height:1.3;font-weight:500;color:var(--navy)}
.hc-row{display:none;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.hc-row .hc-track{flex-direction:row;width:max-content;animation-name:hcleft;padding:8px 0}
.hc-row .hc-tile{width:150px;padding:0 10px}
@keyframes hcleft{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (max-width:1240px){.hc-c2,.hc-c3{display:none}}
.hc-orbit{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden}
.hc-orbit .hc-tile{position:absolute;left:0;top:0;width:150px;padding:0;will-change:transform,opacity}
.hc-orbit .hc-v.tik{width:84px;height:150px}
@media (min-width:821px){.has-orbit .hc-col{display:none}}
@media (max-width:820px){.hc-orbit{display:none}}
@media (max-width:820px){
  .hc-col{display:none}
  .hc-row{display:block;margin:0 calc(-1 * var(--gut,16px))}
  .hero.hero-casos{padding-bottom:56px}
  .hc-row.hc-top{padding-top:20px}
  .hero-casos .hc-center{min-height:0;padding:16px 0 28px}.hero-casos .hc-center::before{display:none}
  .hero-casos .note,.hero-casos .case-link,.hero-casos .trust{text-align:left;max-width:330px;margin-left:auto;margin-right:auto}
  .hc-row .hc-track{align-items:flex-start;padding:4px 0}
  .hc-row .hc-tile{width:116px;padding:0 8px}
  .hc-row .hc-v{width:64px;height:64px;border-radius:12px;margin-bottom:8px}
  .hc-row .hc-v.circ{border-radius:50%}
  .hc-row .hc-v.tik{width:64px;height:64px;border-radius:12px}
  .hc-row .hc-v.tik img{object-position:center 30%}
  .hc-row .hc-v.tik::after{width:18px;height:18px;left:5px;bottom:5px;background-size:11px}
  .hc-row .hc-v.screen{width:64px;height:64px}
  .hc-row .hc-v.num{padding:6px;gap:2px}
  .hc-row .hc-v.num b{font-size:28px}
  .hc-row .hc-v.num small{font-size:9px}
  .hc-row .hc-cap{font-size:13px}
}
/* Un color claro por audiencia: colegios crema, academias turquesa, familias rosa clarito (cuadriculado blanco suave) */
.hero.hero-casos[data-casos=academias],.hero.hero-casos[data-casos=familias]{background-image:linear-gradient(rgba(255,255,255,.3) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.3) 1.5px,transparent 1.5px)}
.hero.hero-casos[data-casos=academias]{background-color:var(--tq)}
.hero.hero-casos[data-casos=familias]{background-color:var(--rosa)}
@media (prefers-reduced-motion:reduce){.hc-track{animation:none}}`;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  // Fondos que contrastan con cada ilustración (probados uno por uno)
  var OK={bombilla:['celeste','pink'],candado:['pink','celeste','yellow'],colegio:['celeste','pink'],despertador:['pink','lime'],destino:['yellow','pink','lime'],familia:['lime','yellow'],libreta:['pink','yellow'],partida:['celeste','pink']};
  var NUMOK=['yellow','lime','celeste','rosa','pink'];
  function ilu(n){return {a:OK[n],h:function(c){return '<div class="hc-v circ" style="background:var(--'+c+')"><img src="img/ilus/'+n+'.svg" alt=""></div>'}}}
  function num(b,s){return {a:NUMOK,h:function(c){return '<div class="hc-v num" style="background:var(--'+c+')"><b>'+b+'</b><small>'+s+'</small></div>'}}}
  function video(n){return '<div class="hc-v tik"><img src="img/casos/'+n+'.jpg" alt=""></div>'}
  function pant(n){return '<div class="hc-v screen"><img src="img/'+n+'.png" alt=""></div>'}

  var A={
   colegios:[
    [ilu('destino'),'Examen de ecuaciones el jueves'],[num('9','por reforzar'),'Fracciones que vienen de 1.º'],[ilu('libreta'),'Corrección de deberes'],[video('flor1-2'),'Repaso antes de la evaluación'],
    [ilu('partida'),'Alumno nuevo a mitad de curso'],[pant('pantalla-plan'),'Plan hasta el examen'],[num('3','ritmos'),'Tres ritmos en la misma aula'],[ilu('familia'),'Informe para las familias'],
    [video('luci-2'),'Recuperación de septiembre'],[ilu('colegio'),'Reunión de departamento'],[num('24','alumnos, 3 grupos'),'Grupos para la clase de mañana'],[ilu('bombilla'),'El grupo que va más rápido'],
    [pant('pantalla-pregunta'),'Diagnóstico de inicio de curso'],[video('conceci2-2'),'Notas de la primera evaluación'],[video('conceci1-2'),'Datos para dirección'],[video('rincon-2'),'Preparación de selectividad']],
   academias:[
    [ilu('partida'),'Primer día de un alumno nuevo'],[num('5','alumnos, 5 niveles'),'Un grupo, cinco niveles'],[ilu('destino'),'Examen de su colegio el viernes'],[pant('pantalla-plan'),'Práctica entre clase y clase'],
    [ilu('familia'),'“¿Está avanzando?”'],[video('flor1-8'),'Repaso de logaritmos'],[ilu('despertador'),'Recuperación de septiembre'],[video('conceci2-2'),'Lagunas de cursos anteriores'],
    [video('giuli-8'),'Selectividad en junio'],[video('klodi-2'),'Informe mensual para los padres'],[ilu('colegio'),'Alumnos que se quedan'],[pant('pantalla-porque'),'Por qué se equivocó'],
    [ilu('bombilla'),'El que va sobrado'],[num('+1','alumno'),'Matrícula a mitad de trimestre']],
   familias:[
    [ilu('destino'),'“Mañana tengo examen”'],[ilu('libreta'),'“No entiendo nada”'],[ilu('despertador'),'Deberes a las diez de la noche'],[video('flor2-2'),'Un profe que ya lo conoce'],
    [ilu('familia'),'“No sé cómo ayudarle”'],[ilu('partida'),'El paso de primaria a la ESO'],[video('luci-8'),'Repaso de potencias'],[num('1.ª','evaluación'),'Suspenso en la primera evaluación'],
    [pant('pantalla-plan-rosa'),'Un plan hasta el examen'],[video('giuli-2'),'Clases que conectan con su examen'],[ilu('bombilla'),'Saber qué le cuesta de verdad'],[ilu('candado'),'Recuperación de septiembre'],
    [num('15','min al día'),'Práctica corta, cada día'],[video('conceci3-2'),'“Las mates no son lo mío”']]
  };
  var t=A[hero.dataset.casos]||A.colegios;
  // Ninguna tarjeta del mismo color que el fondo del hero
  var avoid={academias:['tq'],familias:['pink','rosa']}[hero.dataset.casos]||[];
  // Sobre turquesa el lima no contrasta: esas tarjetas pasan a crema
  var swap={academias:{lime:'beige'}}[hero.dataset.casos]||{};

  // Ninguna tarjeta repite el fondo de sus vecinas (misma columna, columna de al lado y el empalme del bucle)
  t.forEach(function(x,i){if(typeof x[0]==='string')return;
    var near=[i-1,i-3,i-4,i-5,i-8,(i+4>=t.length?i%4:-1)].filter(function(j){return j>=0&&j!==i}).map(function(j){return t[j].c});
    var ok=x[0].a.map(function(c){return swap[c]||c}).filter(function(c,k,l){return avoid.indexOf(c)<0&&l.indexOf(c)===k});if(!ok.length)ok=x[0].a;var free=ok.filter(function(c){return near.indexOf(c)<0});x.c=(free.length?free:ok)[0]});
  function tile(x){return '<div class="hc-tile">'+(typeof x[0]==='string'?x[0]:x[0].h(x.c))+'<div class="hc-cap">'+x[1]+'</div></div>'}
  function track(list,d){var h=list.map(tile).join('');return '<div class="hc-track" style="--d:'+d+'s">'+h+h+'</div>'}

  var cols=[[],[],[],[]];t.forEach(function(x,i){cols[i%4].push(x)});
  var sp=[70,56,62,74],html='';
  cols.forEach(function(c,i){html+='<div class="hc-col hc-c'+(i+1)+'" aria-hidden="true">'+track(c,sp[i])+'</div>'});
  hero.insertAdjacentHTML('afterbegin',html);
  var center=hero.querySelector('.hero-grid > div');center.classList.add('hc-center');
  var half=Math.ceil(t.length/2);
  center.insertAdjacentHTML('beforebegin','<div class="hc-row hc-top" aria-hidden="true">'+track(t.slice(0,half),48)+'</div>');
  center.insertAdjacentHTML('afterend','<div class="hc-row" aria-hidden="true">'+track(t.slice(half),54)+'</div>');

  // Ordenador: los casos giran en círculo alrededor del título (en vez de subir en columnas)
  var mqO=matchMedia('(min-width:821px)'),reduceO=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ring=document.createElement('div');ring.className='hc-orbit';ring.setAttribute('aria-hidden','true');
  var half0=Math.floor(t.length/2),olist=t.concat(t.slice(half0),t.slice(0,half0));ring.innerHTML=olist.map(tile).join('');hero.insertBefore(ring,hero.firstChild);hero.classList.add('has-orbit');
  var its=[].slice.call(ring.children),sz=[],cx,cy,R=[],box,ang=0,last=0,txt=hero.querySelector('.hc-center');
  // Dos anillos, como claude.com/product: uno interior y uno exterior, girando despacio
  function measure(){var hr=hero.getBoundingClientRect(),W=hr.width;cx=W/2;cy=(hr.height-72)/2+8;R=[Math.min(W*0.36,520),Math.min(W*0.54,780)];
    var tr=txt.getBoundingClientRect(),m=24;box=[tr.left-hr.left-m,tr.top-hr.top-m,tr.right-hr.left+m,tr.bottom-hr.top+m];
    sz=its.map(function(e){return [e.offsetWidth,e.offsetHeight]})}
  function frame(ts){
    if(mqO.matches){
      if(!sz.length||!sz[0][0])measure();
      if(!reduceO&&last)ang+=(ts-last)*2*Math.PI/90000;last=ts;
      var n=its.length,half=Math.ceil(n/2);
      its.forEach(function(e,i){var k=i%2,j=(i-k)/2,cnt=k?n-half:half,a=(k?ang*0.8+Math.PI/cnt:ang)+j*2*Math.PI/cnt,r=R[k];
        var x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),w=sz[i][0],h=sz[i][1];
        var dx=Math.max(box[0]-(x+w/2),(x-w/2)-box[2],0),dy=Math.max(box[1]-(y+h/2),(y-h/2)-box[3],0),o=Math.min(1,Math.max(dx,dy)/40);
        e.style.transform='translate('+(x-w/2)+'px,'+(y-h/2)+'px)';e.style.opacity=o;e.style.visibility=o?'visible':'hidden'});
    }else last=0;
    requestAnimationFrame(frame)}
  // Ordenador: las tarjetas de vídeo se mueven (trocito animado de Mux del mismo profe), cargado después de la página
  var PREF={conceci:'@apruebaconceci',flor:'@matesconflor',giuli:'@giulisinlimite',klodi:'@klodimates',luci:'@lucimaticas',rincon:'@elrincondelaprobado_'};
  addEventListener('load',function(){if(!mqO.matches||reduceO||!window.BEL_VIDEOS)return;
    var by={};[].concat(BEL_VIDEOS.es||[],BEL_VIDEOS.ar||[]).forEach(function(v){if(!v.mux)return;(by[v.h]=by[v.h]||[]).indexOf(v.mux)<0&&by[v.h].push(v.mux)});
    var use={};
    ring.querySelectorAll('.hc-v.tik img').forEach(function(img,i){var m=/casos\/([a-z]+)/.exec(img.getAttribute('src')||''),ids=m&&by[PREF[m[1]]];if(!ids||!ids.length)return;
      var k=use[m[1]]=(use[m[1]]||0)+1,id=ids[(k-1)%ids.length],old=img.src,pre=new Image();
      pre.onload=function(){img.src=pre.src};pre.src='https://image.mux.com/'+id+'/animated.webp?width=168&start='+(2+(i%3))+'&end='+(5+(i%3))+'&fps=12';});
  });
  addEventListener('resize',function(){sz=[]});if(document.fonts)document.fonts.ready.then(function(){sz=[]});
  requestAnimationFrame(frame);

  // El título nunca pasa de 3 líneas
  var h1=center.querySelector('h1');
  function fit(){var max=innerWidth<=820?52:innerWidth<=1240?72:88,f=max;h1.style.fontSize=f+'px';while(h1.offsetHeight>f*0.8*3+8&&f>32){f-=2;h1.style.fontSize=f+'px'}}
  window.__heroFit=fit;fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
})();
