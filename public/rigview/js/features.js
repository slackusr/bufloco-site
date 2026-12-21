/* Animated mini-displays for the feature panels. Display-only illustrations; they are not the interactive demo. */
(function(){
  'use strict';
  var RM=window.matchMedia('(prefers-reduced-motion: reduce)');
  var RIGS=['LP Clean','LP Clean+','LP Crunch','LP Crunch+','LP Lead'];
  var FX=['Wah Wah','Kemper Drive','Full OC','Lead Booster','Air Chorus','Legacy Reverb'];
  var PRESET=[[0,0,0,0,1,1],[0,0,0,0,1,1],[1,1,0,0,0,1],[1,1,1,0,1,1],[1,1,0,1,0,1]];
  function el(t,c,css,txt){var e=document.createElement(t);if(c)e.className=c;if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
  function box(p,c,x,y,w,h,txt){var e=el('div',c,'left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px',txt);p.appendChild(e);return e}
  function segs(n,w,h){var s=el('div','rv-seg','height:'+h+'px');for(var i=0;i<n;i++){s.appendChild(el('b','','width:'+w+'px;height:'+h+'px'))}return s}
  function fill(s,k,g){var b=s.children;for(var i=0;i<b.length;i++){var on=i<k;b[i].className=on?('on'+(g?(i>=b.length-2?' r':i>=b.length-5?' a':''):'')):''}}

  var builders={
    rig:function(S){
      S.style.background='#0a1236';
      var np=box(S,'rv-np',32,30,300,24,'Now playing');
      var nm=box(S,'rv-name',32,66,640,130,RIGS[2]);nm.style.fontSize='128px';
      var slot=box(S,'rv-bank',32,222,170,58);slot.style.cssText+=';font-size:30px;display:grid;place-items:center';slot.textContent='Rig 3 of 5';
      var dots=el('div','', 'left:230px;top:240px;display:flex;gap:10px');S.appendChild(dots);
      var d=[];for(var i=0;i<5;i++){var x=el('div','', 'width:44px;height:20px;border-radius:5px;background:#1b2e72;transition:background .2s');dots.appendChild(x);d.push(x)}
      return function(t){var i=t%5;nm.classList.add('sw');setTimeout(function(){nm.textContent=RIGS[i];nm.classList.remove('sw')},170);slot.textContent='Rig '+(i+1)+' of 5';d.forEach(function(x,k){x.style.background=k===i?'#ffe933':'#1b2e72'})}
    },
    fx:function(S){
      S.style.background='#0a1236';
      var cells=[];FX.forEach(function(n,i){var c=box(S,'rv-fx',24+(i%3)*174,24+Math.floor(i/3)*122,162,110,n);cells.push(c)});
      var tag=box(S,'rv-k',24,268,500,20,'');tag.style.cssText+=';font-size:15px';
      return function(t){var i=t%5,p=PRESET[i];cells.forEach(function(c,k){c.classList.toggle('on',!!p[k])});tag.textContent=RIGS[i]}
    },
    tuner:function(S){
      S.style.background='#0a1236';
      box(S,'rv-k',20,18,200,20,'Live tuner');
      var row=box(S,'rv-tun',20,70,320,56);var L=[],R=[];
      for(var i=0;i<3;i++){var a=el('b','','font-size:42px','◀');L.push(a);row.appendChild(a)}
      var dm=el('span','dm','font-size:40px','◆');row.appendChild(dm);
      for(var j=0;j<3;j++){var r=el('b','','font-size:42px','▶');R.push(r);row.appendChild(r)}
      var lab=box(S,'rv-tl',20,156,320,24,'FLAT');lab.style.fontSize='22px';
      var pos=-3;
      return {tick:function(){pos++;if(pos>3)pos=-3;var c=Math.abs(pos)===0;L.forEach(function(x,k){x.classList.toggle('lit',pos<0&&k>=3+pos+0&&k<3&&(3-k)<=-pos)});
        R.forEach(function(x,k){x.classList.toggle('lit',pos>0&&k<pos)});
        dm.classList.toggle('ok',c);lab.className='rv-tl'+(c?' ok':' warn');lab.textContent=c?'IN TUNE':(pos<0?'FLAT':'SHARP')},ms:520};
    },
    levels:function(S){
      S.style.background='#0a1236';
      var p=box(S,'rv-panel',16,16,328,100);
      box(p,'rv-k',14,10,80,16,'Vol');box(p,'rv-k',14,56,80,16,'Gain');
      var v=segs(14,14,18),g=segs(14,14,18);v.style.cssText+=';left:62px;top:8px';g.style.cssText+=';left:62px;top:54px';p.appendChild(v);p.appendChild(g);
      box(S,'rv-k',16,132,200,16,'Signal');
      var m1=segs(16,16,16),m2=segs(16,16,16);m1.style.cssText+=';left:16px;top:154px';m2.style.cssText+=';left:16px;top:178px';S.appendChild(m1);S.appendChild(m2);
      fill(v,9);fill(g,7);var a=0;
      return {tick:function(){a+=1;var l=7+Math.round(5*Math.abs(Math.sin(a*.7)))+(a%5===0?3:0),r=6+Math.round(5*Math.abs(Math.sin(a*.5+1)));fill(m1,Math.min(16,l),1);fill(m2,Math.min(16,r),1)},ms:170};
    },
    boost:function(S){
      S.style.background='#0a1236';
      box(S,'rv-np',20,22,300,20,'Now playing');
      var n=box(S,'rv-name',20,50,330,60,'LP Crunch+');n.style.fontSize='58px';
      var bo=box(S,'rv-badge',20,138,160,80);bo.innerHTML='BOOST<small>+3 dB</small>';
      var mo=box(S,'rv-badge',196,138,144,80,'Morph');
      return function(t){var s=t%4;bo.classList.toggle('off',!(s===1||s===2));mo.classList.toggle('off',!(s===2||s===3))}
    },
    bank:function(S){
      S.style.background='#0a1236';
      var c=[];for(var i=0;i<5;i++){var x=box(S,'rv-cell',12+i*100,18,92,114);x.innerHTML='<div class="ct">RIG '+(i+1)+'</div><div class="cn" style="font-size:25px;white-space:normal;line-height:1.02;margin-top:6px">'+RIGS[i]+'</div>';c.push(x)}
      return function(t){c.forEach(function(x,k){x.classList.toggle('on',k===t%5)})}
    }
  };

  function setup(host){
    var W=+host.dataset.w,H=+host.dataset.h,S=el('div','scene app','width:'+W+'px;height:'+H+'px');
    host.appendChild(S);host.style.height='0';host.style.aspectRatio=W+'/'+H;host.style.height='auto';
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
