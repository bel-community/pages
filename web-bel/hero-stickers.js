// Hero con stickers: montones a los costados (ordenador) y arriba y abajo del texto (móvil). Se pueden arrastrar.
// Cada página marca su hero con <section class="hero hero-casos" data-casos="colegios|academias|familias">.
// Los estilos están en hero-stickers.css. Los dibujos salen de Figma · Web · Actual › Resources › Stickers web.
(function(){
  var hero=document.querySelector('.hero-casos');if(!hero)return;

  // Huecos de cada montón: [x, y, ancho, giro] en % del ancho de pantalla. El orden es la altura en la pila.
  // L y R: columnas de ordenador (x se cuenta desde su borde). T y B: arriba y abajo del texto en móvil.
  var HUECOS={
   L:[[1,1,12,-10], [12.5,2,8,4], [18.8,0.5,8.6,10], [0.5,12.2,13.5,-6], [0.8,17.4,7.5,-6], [8,16.8,14.5,5], [7.6,25,8,-5], [15.2,24.6,6.2,8], [11,31.6,14,-5], [0,28.6,9,9], [0.4,38,14,4], [14,39.4,11.4,-6], [1,43.4,13.5,-4]],
   R:[[1,1.2,7,9], [7.4,2,8,-5], [15.6,0.8,6.2,9], [0.5,14.6,14,4], [14.2,10.4,8.6,-7], [1,21.8,8,5], [8.6,20.4,11,-8], [8.4,30.2,15,5], [16.4,36.4,8.8,-7], [8.2,36.4,8,4], [0.6,45.4,14,-3], [1,35.2,7.6,7]],
   T:[[1,1,27,-10], [28,1,21,-4], [49,2,18,8], [76,3,21,6], [1,27.5,42,-6], [52,24,42,5]],
   B:[[1,0,30,-8], [31,3,22,4], [51,0,25,6], [76,3,23,-8], [0,27,21,-6], [21,33.5,37,-6], [57,34,42,5], [79,50.5,20,5], [16,51.5,43,4], [60,53,18,-7], [1,72,35,-7], [38,76,42,4]],
  };
  // v:… es un vídeo de un profe (img/casos), p:… una pantalla de la app (img) y el resto, un sticker (img/stickers)
  var PIEZAS={
   colegios:{
    L:['aro', 'v:flor1-2', 'mes', 'odia', 'problemas', 'wifi', 'v:conceci1-2', 'nota', 'pisa', 'twist', 'aprobar', 'cuenta', 'mirar'],
    R:['logo-b', 'v:rincon-2', 'rayo', 'tampoco', 'fracciones', 'v:klodi-2', 'despeja', 'adivino', 'birrete', 'p:pantalla-plan', 'hotel', 'pitagoras'],
    T:['aro', 'v:flor1-2', 'rayo', 'v:rincon-2', 'odia', 'wifi'],
    B:['mes', 'v:conceci1-2', 'fracciones', 'twist', 'problemas', 'aprobar', 'adivino', 'v:klodi-2', 'pisa', 'nota', 'cuenta', 'mirar'],
   },
   academias:{
    L:['despeja', 'v:flor1-8', 'vel', 'odia', 'problemas', 'adivino', 'v:conceci2-2', 'rayo', 'hotel', 'twist', 'mirar', 'cuenta', 'tampoco'],
    R:['logo-navy', 'v:giuli-8', 'nota', 'aprobar', 'fracciones', 'v:klodi-2', 'birrete', 'pisa', 'mes', 'p:pantalla-porque', 'wifi', 'pitagoras'],
    T:['despeja', 'v:giuli-8', 'nota', 'v:flor1-8', 'odia', 'wifi'],
    B:['birrete', 'v:conceci2-2', 'fracciones', 'twist', 'problemas', 'mirar', 'adivino', 'v:klodi-2', 'pisa', 'rayo', 'cuenta', 'tampoco'],
   },
   familias:{
    L:['aro', 'v:luci-8', 'logo-navy', 'vel', 'problemas', 'wifi', 'v:conceci3-2', 'nota', 'pisa', 'birrete', 'hotel', 'cuenta', 'mirar'],
    R:['logo-am', 'v:giuli-2', 'rayo', 'aprobar', 'despeja', 'v:flor2-2', 'familia', 'adivino', 'mes', 'p:pantalla-plan', '', 'pitagoras'],
    T:['aro', 'v:luci-8', 'mes', 'v:giuli-2', 'mirar', 'wifi'],
    B:['birrete', 'v:flor2-2', 'pitagoras', 'despeja', 'problemas', 'aprobar', 'hotel', 'v:conceci3-2', 'pisa', 'nota', 'cuenta', 'adivino'],
   },
  };
  var P=PIEZAS[hero.dataset.casos]||PIEZAS.colegios;
  function idioma(){return {'es-AR':'ar','en-US':'en','ca-ES':'ca'}[document.documentElement.lang]||'es'}
  function ruta(n,g){return /^logo/.test(n)?'img/stickers/'+n+'.webp':'img/stickers/'+g+'/'+n+'.svg'}

  var html='',g0=idioma();
  ['L','R','T','B'].forEach(function(g){P[g].forEach(function(n,i){
    if(!n)return;
    var h=HUECOS[g][i],x=h[0],y=h[1],w=h[2],movil=g==='T'||g==='B',k;
    if(n==='birrete'){k=movil?.86:.76;x+=w*(1-k)/2;w*=k}
    var left=movil?x+'%':g==='L'?'calc('+x+'*var(--u))':'calc(100% - '+(x+w)+'*var(--u))',
        top=g==='T'?'calc('+(y+2)+'*var(--u))':g==='B'?'calc(100% - '+(107-y)+'*var(--u))':'calc(50% + '+(y-27.6)+'*var(--u))',
        tipo=n.slice(0,2)==='v:'?' video':n.slice(0,2)==='p:'?' pant':'',f=tipo?n.slice(2):n,
        img=tipo===' video'?'src="img/casos/'+f+'.jpg"':tipo?'src="img/'+f+'.png"':'data-sticker="'+f+'" src="'+ruta(f,g0)+'"';
    html+='<div class="hs-p'+tipo+(movil?' movil':' orden')+'" style="left:'+left+';top:'+top+';width:'+(movil?w+'%':'calc('+w+'*var(--u))')+';--r:'+h[3]+'deg;--d:'+(i*40+(g==='B'?260:0))+'ms"><img '+img+' alt="" draggable="false" loading="lazy"></div>';
  })});
  var tab=document.createElement('div');tab.className='hs';tab.setAttribute('aria-hidden','true');tab.innerHTML=html;hero.insertBefore(tab,hero.firstChild);
  var ps=[].slice.call(tab.children);

  // Los stickers cambian con el idioma de la página
  new MutationObserver(function(){var g=idioma();tab.querySelectorAll('[data-sticker]').forEach(function(i){var u=ruta(i.dataset.sticker,g);if(i.getAttribute('src')!==u)i.src=u})}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

  // Se pegan uno tras otro cuando termina el loading
  var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  (window.BEL_LOADING||Promise.resolve()).then(function(){tab.classList.add('listo');if(quieto)return;
    ps.forEach(function(e){e.classList.add('entra');e.addEventListener('animationend',function(){e.classList.remove('entra')},{once:true})})});

  // Arrastrar. Con el dedo hay que distinguir dos gestos, porque los montones ocupan buena parte de la pantalla:
  // un deslizamiento rápido hacia arriba o abajo mueve la página; apoyar un instante o ir hacia un costado levanta el sticker,
  // y desde ahí la página queda quieta hasta soltarlo.
  var z=10,ESPERA=90,MINIMO=6;
  function alzar(e,x0,y0){
    var B=tab.getBoundingClientRect(),l=e.offsetLeft,t=e.offsetTop,w=e.offsetWidth,h=e.offsetHeight,dx=0,dy=0;
    e.classList.remove('entra','suelta');e.style.zIndex=++z;e.classList.add('alza');
    return {
      mover:function(x,y){dx=Math.max(-w*.3,Math.min(B.width-w*.7,l+x-x0))-l;dy=Math.max(-h*.3,Math.min(B.height-h*.7,t+y-y0))-t;e.style.translate=dx+'px '+dy+'px'},
      soltar:function(){e.style.left=(l+dx)/B.width*100+'%';e.style.top=(t+dy)/B.height*100+'%';e.style.translate='';
        e.classList.remove('alza');e.classList.add('suelta');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('suelta')},950)}}}
  ps.forEach(function(e){
    // Mouse
    e.addEventListener('pointerdown',function(p){
      if(p.pointerType!=='mouse'||p.button)return;p.preventDefault();e.setPointerCapture(p.pointerId);
      var a=alzar(e,p.clientX,p.clientY);
      function mueve(v){a.mover(v.clientX,v.clientY)}
      function fin(){a.soltar();e.removeEventListener('pointermove',mueve);e.removeEventListener('pointerup',fin);e.removeEventListener('pointercancel',fin)}
      e.addEventListener('pointermove',mueve);e.addEventListener('pointerup',fin);e.addEventListener('pointercancel',fin)});
    // Dedo
    var a=null,id=null,x0,y0,reloj;
    function dedo(v){for(var i=0;i<v.changedTouches.length;i++)if(v.changedTouches[i].identifier===id)return v.changedTouches[i]}
    function dejar(){clearTimeout(reloj);id=null;if(a){a.soltar();a=null}}
    e.addEventListener('touchstart',function(v){
      if(v.touches.length>1)return dejar();
      var d=v.changedTouches[0];id=d.identifier;x0=d.clientX;y0=d.clientY;clearTimeout(reloj);
      reloj=setTimeout(function(){if(id!==null&&!a)a=alzar(e,x0,y0)},ESPERA)},{passive:true});
    e.addEventListener('touchmove',function(v){
      var d=dedo(v);if(!d)return;
      if(!a){var dx=Math.abs(d.clientX-x0),dy=Math.abs(d.clientY-y0);
        if(dx<MINIMO&&dy<MINIMO)return;
        if(dy>dx*1.3||!v.cancelable)return dejar();
        clearTimeout(reloj);a=alzar(e,x0,y0)}
      if(v.cancelable)v.preventDefault();a.mover(d.clientX,d.clientY)},{passive:false});
    e.addEventListener('touchend',function(v){if(dedo(v))dejar()});e.addEventListener('touchcancel',dejar);
    e.addEventListener('contextmenu',function(v){if(a)v.preventDefault()})});

  // Ordenador: los vídeos se mueven (trocito animado de Mux del mismo profe), cargado después de la página
  var PREF={conceci:'@apruebaconceci',flor:'@matesconflor',giuli:'@giulisinlimite',klodi:'@klodimates',luci:'@lucimaticas',rincon:'@elrincondelaprobado_'};
  addEventListener('load',function(){if(!matchMedia('(min-width:821px)').matches||quieto||!window.BEL_VIDEOS)return;
    var by={},use={};[].concat(BEL_VIDEOS.es||[],BEL_VIDEOS.ar||[]).forEach(function(v){if(!v.mux)return;(by[v.h]=by[v.h]||[]).indexOf(v.mux)<0&&by[v.h].push(v.mux)});
    tab.querySelectorAll('.orden.video img').forEach(function(img,i){var m=/casos\/([a-z]+)/.exec(img.getAttribute('src')||''),ids=m&&by[PREF[m[1]]];if(!ids||!ids.length)return;
      var k=use[m[1]]=(use[m[1]]||0)+1,id=ids[(k-1)%ids.length],pre=new Image();
      pre.onload=function(){img.src=pre.src};pre.src='https://image.mux.com/'+id+'/animated.webp?width=240&start='+(2+(i%3))+'&end='+(5+(i%3))+'&fps=12'});
  });

  // El título nunca pasa de 3 líneas
  var h1=hero.querySelector('h1');
  function fit(){var max=innerWidth<=820?52:innerWidth<=1240?72:88,f=max;h1.style.fontSize=f+'px';while(h1.offsetHeight>f*0.8*3+8&&f>32){f-=2;h1.style.fontSize=f+'px'}}
  window.__heroFit=fit;fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
})();
