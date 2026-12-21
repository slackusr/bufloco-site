(function(){
  'use strict';
  var C = window.RIGVIEW_CONFIG || {};
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function(s,r){return (r||document).querySelector(s)};

  /* nav: sticky style + mobile menu */
  var nav=$('#nav'), tog=$('#nav-toggle');
  function onScroll(){nav.classList.toggle('scrolled', window.scrollY>12)}
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});
  function setMenu(o){nav.classList.toggle('open',o);tog.setAttribute('aria-expanded',o);tog.setAttribute('aria-label',o?'Close menu':'Open menu')}
  tog.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('.nav-links a'))setMenu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);tog.focus()}});

  /* beta links: real TestFlight link when configured */
  if(C.testflightUrl){
    document.querySelectorAll('[data-beta-link]').forEach(function(a){a.href=C.testflightUrl;a.target='_blank';a.rel='noopener'});
  }

  /* footer links: only those with a real URL */
  var fl=$('#foot-links'), links=C.footerLinks||{}, items=[['Support','support'],['Contact','contact'],['Privacy','privacy'],['Terms','terms']];
  items.forEach(function(i){var u=links[i[1]];if(u){var li=document.createElement('li'),a=document.createElement('a');a.textContent=i[0];a.href=u;li.appendChild(a);fl.appendChild(li)}});
  var li=document.createElement('li'),a=document.createElement('a');a.textContent='Join the Beta';a.href=C.testflightUrl||'#beta';if(C.testflightUrl){a.target='_blank';a.rel='noopener'}li.appendChild(a);fl.appendChild(li);
  var yr=$('#yr'); if(yr) yr.textContent=new Date().getFullYear();

  /* hero video: silent loop, pause/play, reduced motion, offscreen pause */
  var v=$('#hero-video'), b=$('#hero-toggle'), userPaused=false, vis=true;
  var PLAY='<svg aria-hidden="true" viewBox="0 0 18 18"><path d="M4 2V16L16 9Z"/></svg>', PAUSE='<svg aria-hidden="true" viewBox="0 0 18 18"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>';
  function ui(){var p=!v.paused;b.innerHTML=p?PAUSE:PLAY;b.setAttribute('aria-label',p?'Pause demo':'Play demo')}
  function play(){v.preload='auto';var r=v.play();if(r&&r.catch)r.catch(function(){});}
  b.addEventListener('click',function(){if(v.paused){userPaused=false;play()}else{userPaused=true;v.pause()}ui()});
  v.addEventListener('play',ui);v.addEventListener('pause',ui);
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(!vis)v.pause();else if(!userPaused&&!RM.matches)play()},{threshold:.25}).observe(v);
  } else if(!RM.matches){play()}
  RM.addEventListener&&RM.addEventListener('change',function(){if(RM.matches)v.pause();ui()});
  ui();

  /* FAQ accordion (buttons, aria-expanded) */
  document.querySelectorAll('.acc-q').forEach(function(q){
    q.addEventListener('click',function(){
      var open=q.getAttribute('aria-expanded')==='true';
      q.setAttribute('aria-expanded',!open);q.closest('.acc-item').classList.toggle('open',!open);
    });
  });
})();
