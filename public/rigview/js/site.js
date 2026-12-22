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

  /* "Try RigView" buttons: scroll so the heading shows if the display and controller still fit on screen, otherwise land on the display */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href="#demo"]');if(!a)return;
    var head=$('#demo .sec-head'),slot=$('#rigview-demo');if(!head||!slot)return;
    e.preventDefault();
    var y=window.scrollY,navH=nav.offsetHeight||72,vh=window.innerHeight,
        hTop=head.getBoundingClientRect().top+y,sr=slot.getBoundingClientRect(),sTop=sr.top+y,sBot=sr.bottom+y;
    var t=Math.max(hTop-navH-16,sBot-vh+16);t=Math.min(t,sTop-navH-8);t=Math.max(0,t);
    window.scrollTo({top:t,behavior:RM.matches?'auto':'smooth'});
    if(history.replaceState)history.replaceState(null,'','#demo');
  });

  /* footer links: only those with a real URL */
  var fl=$('#foot-links'), links=C.footerLinks||{}, items=[['Support','support'],['Contact','contact'],['Privacy Policy','privacy'],['Terms of Use','terms'],['Release Notes','releaseNotes']];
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
