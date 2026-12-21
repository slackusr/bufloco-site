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

  /* footer links: only those with a real URL */
  var fl=$('#foot-links'), links=C.footerLinks||{}, items=[['Support','support'],['Contact','contact'],['Privacy','privacy'],['Terms','terms']];
  items.forEach(function(i){var u=links[i[1]];if(u){var li=document.createElement('li'),a=document.createElement('a');a.textContent=i[0];a.href=u;li.appendChild(a);fl.appendChild(li)}});
  var yr=$('#yr'); if(yr) yr.textContent=new Date().getFullYear();

  /* hero video: silent loop with no controls; stays still for reduced motion and pauses offscreen */
  var v=$('#hero-video');
  function play(){v.preload='auto';var r=v.play();if(r&&r.catch)r.catch(function(){});}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){if(!es[0].isIntersecting)v.pause();else if(!RM.matches)play()},{threshold:.25}).observe(v);
  } else if(!RM.matches){play()}
  RM.addEventListener&&RM.addEventListener('change',function(){if(RM.matches)v.pause()});

  /* FAQ accordion (buttons, aria-expanded) */
  document.querySelectorAll('.acc-q').forEach(function(q){
    q.addEventListener('click',function(){
      var open=q.getAttribute('aria-expanded')==='true';
      q.setAttribute('aria-expanded',!open);q.closest('.acc-item').classList.toggle('open',!open);
    });
  });
})();
