/* Mounts the separately built interactive demo into #rigview-demo.
   Configure in js/config.js -> demo. Nothing here simulates RigView itself. See INTEGRATION.md. */
(function(){
  'use strict';
  var slot=document.getElementById('rigview-demo'), cfg=(window.RIGVIEW_CONFIG||{}).demo||{};
  if(!slot||!cfg.src) return; /* no component yet: placeholder stays */
  var note=document.getElementById('demo-note');
  var loaded=false;
  function ready(){if(failed)return;loaded=true;slot.setAttribute('data-demo-state','ready');if(note)note.hidden=false;document.dispatchEvent(new CustomEvent('rigview:demo-ready'))}
  /* Same-origin only: inject the website theme and follow the content height. Silently skipped otherwise. */
  function themeAndSize(f){
    try{
      var d=f.contentDocument;if(!d||!d.documentElement)return;
      var sec=d.querySelector('section');if(sec&&cfg.instruction&&!d.getElementById('rv-inst')){var ins=d.createElement('p');ins.id='rv-inst';ins.textContent=cfg.instruction;sec.parentNode.insertBefore(ins,sec)}
      if(cfg.theme){var l=d.createElement('link');l.rel='stylesheet';l.href=new URL(cfg.theme,location.href).href;d.head.appendChild(l)}
      /* Follow the simulator's real content height. Re-measured on any size change, orientation change, font load or parent resize. */
      var raf=0,last=0,m=d.querySelector('main')||d.body;
      var measure=function(){raf=0;var h=Math.ceil(Math.max(m.getBoundingClientRect().height,d.body.scrollHeight));if(h>200&&h!==last){last=h;f.style.height=h+'px'}};
      var fit=function(){if(!raf)raf=requestAnimationFrame(measure)};
      f.contentWindow.addEventListener('resize',fit);
      window.addEventListener('resize',fit);window.addEventListener('orientationchange',fit);
      if('ResizeObserver' in window){var ro=new ResizeObserver(fit);ro.observe(m);ro.observe(d.body);ro.observe(f)}
      if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
      measure();
      setTimeout(fit,50);setTimeout(fit,400);
    }catch(e){}
  }
  /* Fallback: if the demo file cannot be fetched, or has not loaded after 12 s, keep the static preview, say so and link to the demo page. */
  var failed=false;
  function fail(){if(loaded||failed)return;failed=true;var f=slot.querySelector('iframe');if(f)f.remove();slot.setAttribute('data-demo-state','failed');var m=document.getElementById('demo-msg');if(m)m.textContent='The interactive demo could not load here. Reload the page, or open it on its own page.'}
  function failSoon(){setTimeout(fail,12000);if(window.fetch&&cfg.mode!=='script')fetch(cfg.src,{cache:'no-store'}).then(function(r){if(!r.ok)fail()}).catch(fail)}
  function mount(){
    failSoon();
    if(cfg.mode==='script'){
      var s=document.createElement('script');s.src=cfg.src;s.async=true;
      s.onload=function(){if(window.RigViewDemo&&window.RigViewDemo.mount){window.RigViewDemo.mount(slot,cfg.options||{});ready()}};
      document.body.appendChild(s);
    } else {
      var f=document.createElement('iframe');f.src=cfg.src;f.title=cfg.title||'RigView interactive demo';f.loading='eager';
      f.allow='fullscreen';f.setAttribute('referrerpolicy','no-referrer');
      f.addEventListener('load',function(){themeAndSize(f);ready()});slot.appendChild(f);
      window.addEventListener('message',function(e){
        if(e.source!==f.contentWindow||!e.data||e.data.type!=='rigview-demo:height')return;
        var h=Number(e.data.height);if(h>200&&h<2400)f.style.height=h+'px';
      });
    }
  }
  /* Load the demo as soon as the page itself has loaded, so it is ready before visitors scroll to it. */
  if(document.readyState==='complete')mount();else window.addEventListener('load',mount);
})();
