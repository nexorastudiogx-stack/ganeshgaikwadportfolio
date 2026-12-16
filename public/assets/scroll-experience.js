(function(){
  function init(){
    const hero=document.querySelector('.hero');
    if(!hero) return;
    if('IntersectionObserver' in window){
      const motionObserver=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){entry.target.classList.toggle('motion-paused',!entry.isIntersecting);});
      },{rootMargin:'160px 0px'});
      document.querySelectorAll('.hero,.section,.contact-section,.moving-ribbon,.wave-divider').forEach(function(el){motionObserver.observe(el);});
    }
    // Keep the original and alternate water shapes static. Blend and move
    // the rendered layers instead of recalculating SVG paths each frame.
    function prepareWater(){
      const surface=document.querySelector('.water-art');
      if(surface && !document.querySelector('.water-art-alt')){
        const alternate=surface.cloneNode(true);
        alternate.classList.add('water-art-alt');
        alternate.querySelectorAll('animate').forEach(function(animation){
          const values=(animation.getAttribute('values')||'').split(';');
          if(values[1] && animation.parentElement) animation.parentElement.setAttribute('d',values[1]);
          animation.remove();
        });
        const ids=new Map();
        alternate.querySelectorAll('[id]').forEach(function(el){const id=el.id;ids.set(id,id+'-alternate');el.id=id+'-alternate';});
        alternate.querySelectorAll('*').forEach(function(el){
          Array.from(el.attributes).forEach(function(attr){
            let value=attr.value;
            ids.forEach(function(replacement,id){value=value.split('url(#'+id+')').join('url(#'+replacement+')');});
            if(value!==attr.value) el.setAttribute(attr.name,value);
          });
        });
        surface.parentNode.appendChild(alternate);
      }
      document.querySelectorAll('.water-art animate').forEach(function(el){el.remove();});
      document.querySelectorAll('.wave-divider svg .edge-wave').forEach(function(path){
        const animation=path.querySelector('animate');
        if(animation && !path.parentNode.querySelector('.wave-alternate')){
          const values=(animation.getAttribute('values')||'').split(';');
          if(values[1]){
            const alternate=path.cloneNode(false);
            alternate.setAttribute('class','wave-alternate');
            alternate.setAttribute('d',values[1]);
            alternate.style.fill=getComputedStyle(path).fill;
            path.parentNode.appendChild(alternate);
          }
        }
        if(animation) animation.remove();
      });
    }
    prepareWater();
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',prepareWater);
    document.addEventListener('animationend',function(event){
      if(event.animationName==='card-enter' && event.target.matches('.project-card,.service-card')){
        event.target.classList.remove('in-view');
        event.target.style.removeProperty('--enter-delay');
      }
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

/* Optional tactile and audio feedback. Nothing plays during scrolling. */
(function(){
  function setup(){
    const button=document.createElement('button');
    button.type='button';button.className='feedback-toggle';
    const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="sound-waves" d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
    button.innerHTML=icon+'<span>Sound off</span>';
    const status=document.createElement('div');status.className='feedback-status';
    status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    document.body.append(button,status);
    let enabled=false,context=null,lastTap=0,statusTimer=0;
    try{enabled=localStorage.getItem('portfolio-feedback')==='on';}catch(e){}
    function render(){
      button.setAttribute('aria-pressed',String(enabled));
      button.setAttribute('aria-label',enabled?'Turn sound and haptics off':'Turn sound and haptics on');
      button.title=enabled?'Sound and haptics on':'Sound and haptics off';
      button.querySelector('span').textContent=enabled?'Sound on':'Sound off';
      button.querySelector('.sound-waves').style.opacity=enabled?'1':'.35';
    }
    function tap(strong){
      const now=performance.now();if(now-lastTap<90)return;lastTap=now;
      try{
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(Audio){
          if(!context) context=new Audio();
          if(context.state==='suspended') context.resume().catch(function(){});
          const t=context.currentTime+.005;
          [0,.035].forEach(function(offset,i){
            const osc=context.createOscillator(),gain=context.createGain();
            osc.type='sine';osc.frequency.setValueAtTime(i?980:720,t+offset);
            osc.frequency.exponentialRampToValueAtTime(i?680:430,t+offset+.025);
            gain.gain.setValueAtTime(.0001,t+offset);
            gain.gain.exponentialRampToValueAtTime(strong ? .035 : .022,t+offset+.004);
            gain.gain.exponentialRampToValueAtTime(.0001,t+offset+.03);
            osc.connect(gain);gain.connect(context.destination);
            osc.start(t+offset);osc.stop(t+offset+.032);
            osc.onended=function(){osc.disconnect();gain.disconnect();};
          });
        }
      }catch(e){}
      try{if(navigator.vibrate) navigator.vibrate(strong?12:7);}catch(e){}
    }
    button.addEventListener('click',function(){
      enabled=!enabled;render();
      try{localStorage.setItem('portfolio-feedback',enabled?'on':'off');}catch(e){}
      if(enabled)tap(true);
      status.textContent=enabled?'Sound on · Haptics on supported devices':'Sound and haptics off';
      status.classList.add('show');clearTimeout(statusTimer);
      statusTimer=setTimeout(function(){status.classList.remove('show');},2100);
    });
    document.addEventListener('click',function(event){
      if(!enabled || button.contains(event.target))return;
      const target=event.target.closest && event.target.closest('button,a,summary,[role="button"]');
      if(target)tap(false);
    },{passive:true});
    document.addEventListener('visibilitychange',function(){
      if(document.hidden && context && context.state==='running')context.suspend().catch(function(){});
    });
    render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
