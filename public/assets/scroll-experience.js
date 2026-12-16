(function(){
  function init(){
    const hero=document.querySelector('.hero');
    if(!hero) return;
    const rail=document.createElement('div');
    rail.className='scroll-stickers'; rail.setAttribute('aria-hidden','true');
    ['burst','tag','circle'].forEach(function(kind){
      const original=hero.querySelector('.sticker.'+kind);
      if(original){const copy=original.cloneNode(true); rail.appendChild(copy);}
    });
    document.body.appendChild(rail);
    if('IntersectionObserver' in window){
      const heroObserver=new IntersectionObserver(function(entries){
        rail.classList.toggle('is-visible',!entries[0].isIntersecting && entries[0].boundingClientRect.bottom<=0);
      });
      heroObserver.observe(hero);
      const motionObserver=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){entry.target.classList.toggle('motion-paused',!entry.isIntersecting);});
      },{rootMargin:'160px 0px'});
      document.querySelectorAll('.hero,.section,.contact-section,.moving-ribbon').forEach(function(el){motionObserver.observe(el);});
    }
    // Avoid continuously repainting SVG path geometry on scroll.
    document.querySelectorAll('.water-art,.wave-divider svg').forEach(function(svg){
      if(typeof svg.pauseAnimations==='function') svg.pauseAnimations();
    });
    if(!('ontouchstart' in window)) return;
    const indicator=document.createElement('div');
    indicator.className='pull-indicator'; indicator.setAttribute('aria-hidden','true');
    indicator.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/></svg>';
    document.body.appendChild(indicator);
    let startX=0,startY=0,tracking=false,distance=0,frame=0;
    function reset(){
      tracking=false;distance=0;
      document.removeEventListener('touchmove',onMove);
      if(frame) cancelAnimationFrame(frame);
      frame=0;indicator.classList.remove('is-pulling');
    }
    document.addEventListener('touchstart',function(e){
      if(e.touches.length!==1 || window.scrollY>1 || document.querySelector('dialog[open]')) return;
      if(e.target.closest('input,textarea,select,[contenteditable]')) return;
      startX=e.touches[0].clientX;startY=e.touches[0].clientY;tracking=true;distance=0;
      document.addEventListener('touchmove',onMove,{passive:false});
    },{passive:true});
    function onMove(e){
      if(!tracking || e.touches.length!==1){reset();return;}
      const dx=e.touches[0].clientX-startX,dy=e.touches[0].clientY-startY;
      if(dy<=0 || Math.abs(dx)>Math.max(32,dy*.7) || window.scrollY>1){reset();return;}
      if(dy>0 && e.cancelable) e.preventDefault();
      distance=Math.min(dy,145);
      if(!frame) frame=requestAnimationFrame(function(){
        frame=0; if(!tracking) return;
        indicator.style.setProperty('--pull',Math.min(distance*.46,60)+'px');
        indicator.style.setProperty('--turn',Math.min(distance/85,1)*240+'deg');
        indicator.classList.add('is-pulling');
      });
    }
    document.addEventListener('touchend',function(){
      if(!tracking) return;
      const refresh=distance>=85;
      reset();
      if(refresh){indicator.classList.add('is-refreshing');window.location.reload();}
    },{passive:true});
    document.addEventListener('touchcancel',reset,{passive:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
