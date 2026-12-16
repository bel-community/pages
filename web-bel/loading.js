// Loading con stickers: va justo después de <body>. Sale una vez por visita (pestaña); para volver a verlo: ?loading
// No sale si el link lleva a una parte concreta de la página, ni si la persona pidió menos movimiento.
(function(){
  var h=location.hash,ver=/[?&]loading\b/.test(location.search),visto;
  try{visto=sessionStorage.getItem('belLoading');sessionStorage.setItem('belLoading','1')}catch(e){visto='1'}
  if(!ver&&(visto||(h&&!/^#(es|ar|en|ca)$/.test(h))||matchMedia('(prefers-reduced-motion:reduce)').matches||/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)))return;
  var g={'#ar':'ar','#en':'en','#ca':'ca','#es':'es'}[h];
  if(!g){try{g={ar:'ar',en:'en',es:'es',ca:'ca'}[localStorage.getItem('belLang')]}catch(e){}}
  if(!g){var l=String(navigator.language||'es').toLowerCase();g=/^es-ar/.test(l)?'ar':/^ca/.test(l)?'ca':/^es/.test(l)?'es':'en'}
  var N=[['problemas','#F4D860'],['cuenta','#F4D860'],['nota','#E8ADCA'],['mes','#4074B5'],['aprobar','#4074B5'],['despeja','#F4D7D2']];
  var st=document.createElement('style');
  st.textContent='.bl{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;transition:opacity .35s,background-color .16s}.bl.fuera{opacity:0;pointer-events:none}.bl img{width:190px;height:190px;object-fit:contain;animation:blpop .2s cubic-bezier(.3,1.6,.5,1)}@keyframes blpop{from{transform:scale(.6) rotate(-10deg)}}';
  document.head.appendChild(st);
  var d=document.createElement('div');d.className='bl';d.setAttribute('aria-hidden','true');d.style.backgroundColor=N[0][1];document.body.appendChild(d);
  window.BEL_LOADING=new Promise(function(ok){
    var hecho=false;
    function fin(){if(hecho)return;hecho=true;d.classList.add('fuera');ok();setTimeout(function(){d.remove();st.remove()},400)}
    setTimeout(fin,3500); // pase lo que pase, la página se ve
    var im=N.map(function(n){var i=new Image();i.alt='';i.src='img/stickers/'+g+'/'+n[0]+'.svg';return i}),k=0;
    Promise.race([Promise.all(im.map(function(i){return i.decode().catch(function(){})})),new Promise(function(r){setTimeout(r,900)})]).then(function paso(){
      if(k>=im.length)return setTimeout(fin,160);
      d.style.backgroundColor=N[k][1];d.replaceChildren(im[k++]);setTimeout(paso,210)});
  });
})();
