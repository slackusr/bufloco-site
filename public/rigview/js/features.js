/* Animated mini-displays for the feature panels. Display-only illustrations (sample data); not the interactive demo. */
(function(){
  'use strict';
  var RM=window.matchMedia('(prefers-reduced-motion: reduce)');
  var RIGS=['JR Clean','JR Clean+','JR Crunch','JR Crunch+','JR Crunch+'];
  var FX=[['Wah Wah','#ff9a3d'],['Graphic<br>Equalizer','#ffdc47'],['Kemper<br>Drive','#ff9a3d'],['Lead<br>Booster','#ff9a3d'],['Single<br>Delay','#70d9fa'],['Legacy<br>Reverb','#70d9fa']];
  var PRESET=[[0,0,0,0,0,1],[1,1,0,0,0,1],[0,0,1,0,0,1],[0,1,1,0,1,1],[1,1,1,1,0,1]];
  function el(t,c,css,txt){var e=document.createElement(t);if(c)e.className=c;if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
  function box(p,c,x,y,w,h,txt){var e=el('div',c,'left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px',txt);p.appendChild(e);return e}
  function segs(n,w,h,k){var s=el('div','rv-seg '+(k||''),'height:'+h+'px');for(var i=0;i<n;i++){s.appendChild(el('b','','width:'+w+'px;height:'+h+'px'))}return s}
  function fill(s,k){var b=s.children;for(var i=0;i<b.length;i++)b[i].className=i<k?'on':''}

  var builders={
    rig:function(S){
      box(S,'rv-np',32,30,300,24,'Now playing');
      var nm=box(S,'rv-name',32,64,640,132,RIGS[2]);nm.style.fontSize='124px';
      var slot=box(S,'rv-blue',32,226,190,56);slot.style.cssText+=';font-size:28px;display:grid;place-items:center';
      var dots=el('div','','left:246px;top:244px;display:flex;gap:10px');S.appendChild(dots);
      var d=[];for(var i=0;i<5;i++){var x=el('div','','width:44px;height:20px;border-radius:5px;background:#1a1f29;transition:background .2s');dots.appendChild(x);d.push(x)}
      return function(t){var i=t%5;nm.classList.add('sw');setTimeout(function(){nm.textContent=RIGS[i].toUpperCase();nm.classList.remove('sw')},170);slot.textContent='Rig '+(i+1)+' of 5';d.forEach(function(x,k){x.style.background=k===i?'#5b93f8':'#1a1f29'})}
    },
    fx:function(S){
      var cells=[];FX.forEach(function(f,i){var c=box(S,'rv-fx',24+(i%3)*174,24+Math.floor(i/3)*122,162,110);c.innerHTML=f[0];c.style.setProperty('--edge',f[1]);cells.push(c)});
      var tag=box(S,'rv-k',24,268,500,20,'');
      return function(t){var i=t%5,p=PRESET[i];cells.forEach(function(c,k){c.classList.toggle('on',!!p[k])});tag.textContent=RIGS[i]}
    },
    tuner:function(S){
      box(S,'rv-k',20,18,200,20,'Live tuner');
      var row=box(S,'rv-tun',16,74,328,56);var L=[],R=[];
      for(var i=0;i<5;i++){var a=el('b','','','>');L.push(a);row.appendChild(a)}
      var dm=el('span','dm','','◆');row.appendChild(dm);
      for(var j=0;j<5;j++){var r=el('b','','','<');R.push(r);row.appendChild(r)}
      var lab=box(S,'rv-tl',20,156,320,24,'FLAT');
      var pos=-4;
      return {tick:function(){pos++;if(pos>4)pos=-4;var c=pos===0,col=pos<0?'#ff6262':'#ffdc47';
        L.forEach(function(x,k){var on=pos<0&&k>=5+pos;x.classList.toggle('lit',on);x.style.setProperty('--tc',col)});
        R.forEach(function(x,k){var on=pos>0&&k<pos;x.classList.toggle('lit',on);x.style.setProperty('--tc',col)});
        dm.classList.toggle('ok',c);lab.style.color=c?'#5bf08e':col;lab.textContent=c?'IN TUNE':(pos<0?'FLAT':'SHARP')},ms:420};
    },
    levels:function(S){
      var p=box(S,'rv-panel',16,16,328,104);
      box(p,'rv-k',16,12,80,16,'Vol');box(p,'rv-k',16,58,80,16,'Gain');
      var v=segs(14,14,14,'y'),g=segs(14,14,14,'y');v.style.cssText+=';left:70px;top:12px';g.style.cssText+=';left:70px;top:58px';p.appendChild(v);p.appendChild(g);
      box(S,'rv-k',16,138,200,16,'Stack / Rig out');
      var m1=segs(16,16,16,'g'),m2=segs(16,16,16,'g');m1.style.cssText+=';left:16px;top:160px';m2.style.cssText+=';left:16px;top:184px';S.appendChild(m1);S.appendChild(m2);
      fill(v,14);fill(g,4);var a=0;
      return {tick:function(){a+=1;var l=7+Math.round(5*Math.abs(Math.sin(a*.7)))+(a%5===0?3:0),r=6+Math.round(5*Math.abs(Math.sin(a*.5+1)));fill(m1,Math.min(16,l));fill(m2,Math.min(16,r))},ms:170};
    },
    boost:function(S){
      box(S,'rv-np',20,22,300,20,'Now playing');
      var n=box(S,'rv-name',20,50,330,60,'JR CRUNCH+');n.style.fontSize='58px';
      var bo=box(S,'rv-badge',20,138,160,80);bo.innerHTML='BOOST<small>+3 dB</small>';
      var mo=box(S,'rv-badge',196,138,144,80,'Morph');
      return function(t){var s=t%4;bo.classList.toggle('off',!(s===1||s===2));mo.classList.toggle('off',!(s===2||s===3))}
    },
    bank:function(S){
      var c=[];for(var i=0;i<5;i++){var x=box(S,'rv-tile',12+i*100,18,92,114);x.innerHTML='<div class="ct">0'+(i+1)+'</div><div class="cn" style="font-size:24px;white-space:normal;line-height:1.02;margin-top:8px">'+RIGS[i]+'</div>';c.push(x)}
      return function(t){c.forEach(function(x,k){x.classList.toggle('on',k===t%5)})}
    }
  };

  function setup(host){
    var W=+host.dataset.w,H=+host.dataset.h,S=el('div','scene','width:'+W+'px;height:'+H+'px');
    host.appendChild(S);host.style.aspectRatio=W+'/'+H;
    function fit(){S.style.transform='scale('+host.clientWidth/W+')'}fit();
    if('ResizeObserver' in window)new ResizeObserver(fit).observe(host);else window.addEventListener('resize',fit);
    var r=builders[host.dataset.scene](S),step,ms=1900,t=0,timer=null;
    if(typeof r==='function'){step=r}else{step=r.tick;ms=r.ms}
    step(2);if(RM.matches)return;t=2;
    function start(){if(timer)return;timer=setInterval(function(){t++;step(t)},ms)}
    function stop(){clearInterval(timer);timer=null}
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){es[0].isIntersecting?start():stop()},{threshold:.2}).observe(host);else start();
  }
  document.querySelectorAll('.scaler[data-scene]').forEach(setup);
})();
