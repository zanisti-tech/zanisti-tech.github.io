/* ڕێکخستنی ڕووکار: دۆخ، ڕەنگ، قەبارەی نووسین - لە سەرەتاوە بەکار دێت */
(function(){
  /* کۆرسی HTML لە ٣٠ وانەوە کرا بە ٢٤: ژمارەی وانە تەواوکراوەکان دەگوازرێتەوە */
  var H=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20,3,16,12,15,13,20,19,21,22,23];
  window.ZTmigrate=function(json){ try{ var o=JSON.parse(json||'{}'); if(!o||o.v===2) return json;
      var m=function(i){return H[i]}, s={}; (o.done||[]).forEach(function(i){ if(H[i]!==undefined) s[H[i]]=1 });
      o.done=Object.keys(s).map(Number).sort(function(a,b){return a-b}); if(o.last>=0) o.last=H[o.last]!==undefined?H[o.last]:-1; o.v=2; return JSON.stringify(o) }catch(e){ return json } };
  try{ var old=localStorage.getItem('course:html');
    if(!old){ var lg=JSON.parse(localStorage.getItem('programmingHTMLCompleted')||'[]'); if(lg&&lg.length) old=JSON.stringify({done:lg,last:-1}) }
    if(old){ var nw=window.ZTmigrate(old); if(nw!==localStorage.getItem('course:html')) localStorage.setItem('course:html',nw) } }catch(e){}
  var ACC={blue:'#00bfff',green:'#22c58b',purple:'#9b7bff',pink:'#ff6fa8',red:'#ff4d5e',gold:'#e6b84d'};
  function get(){ try{ return JSON.parse(localStorage.getItem('zt-theme')||'{}') }catch(e){ return {} } }
  /* چەند پلە ڕەنگی شینی بنەڕەتی بسوڕێنرێتەوە */
  var DH={blue:0,green:-48,purple:58,pink:136,red:157,gold:-163};
  var DL={purple:'15%',red:'7%',pink:'5%'};
  function hslHex(h,s,l){ h=((h%360)+360)%360; var a=s*Math.min(l,1-l); return '#'+[0,8,4].map(function(n){ var k=(n+h/30)%12, v=Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))); return (v<16?'0':'')+v.toString(16) }).join('') }
  function apply(t){
    t=t||get();
    var dark=true, m=t.mode||'dark';
    if(m==='light') dark=false;
    else if(m==='auto') dark=!(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches);
    if(document.documentElement.hasAttribute('data-dark')) dark=true; /* پەڕەکانی وانە و کۆد هەمیشە تاریکن */
    var ac=ACC[t.ac]?t.ac:'blue', dh=DH[ac];
    var h=function(n){ return 'calc('+n+' + var(--dh,0))' };
    var css=':root{--dh:'+dh+';--dhd:'+dh+'deg;--dl:'+(DL[ac]||'0%')+';';
    if(!dark) css+='--act:hsl('+h(195)+',100%,34%);--zbg:hsl('+h(207)+',52%,95%);--zcard:#ffffff;--ztx:hsl('+h(209)+',68%,13%);--ztx2:hsl('+h(209)+',28%,37%);--w:7,26,46;--tb:rgba(255,255,255,.97);color-scheme:light;';
    if(!dark) css+='}.zt-head{--act:hsl('+h(195)+',100%,75%)';
    else css+='--tb:hsla('+h(209)+',70%,12%,.97);color-scheme:dark;';
    css+='}';
    if(!dark) css+='html,body{background:var(--zbg)!important;color:var(--ztx)}';
    /* وێنەکانیش (سەرپەڕە، لۆگۆ، کاڤەرەکان) هەمان ڕەنگ وەردەگرن */
    if(dh) css+='.zt-bg,.zt-mark img,img[src*="img/quiz-"],img[src*="img/field-quiz"],img[src*="img/header-anim"],img[src*="img/hero-brain"]{filter:hue-rotate(var(--dhd))}';
    var st=document.getElementById('zt-theme-css');
    if(!st){ st=document.createElement('style'); st.id='zt-theme-css'; document.head.appendChild(st) }
    st.textContent=css;
    var d=document.documentElement;
    d.classList.toggle('zt-light',!dark);
    d.style.webkitTextSizeAdjust=d.style.textSizeAdjust=(t.fs==='l'?'115%':t.fs==='xl'?'130%':'');
    d.classList.toggle('lite',!!t.rm||d.getAttribute('data-lite')==='1');
    if(t.rm) d.setAttribute('data-rm','1'); else d.removeAttribute('data-rm');
    var meta=document.querySelector('meta[name=theme-color]'); if(meta) meta.setAttribute('content',dark?hslHex(207+dh,.72,.1):'#eef4fa');
  }
  window.ZTheme={get:get,ACC:ACC,apply:apply,set:function(k,v){ var t=get(); t[k]=v; try{localStorage.setItem('zt-theme',JSON.stringify(t))}catch(e){} apply(t) },reset:function(){ try{localStorage.removeItem('zt-theme')}catch(e){} apply({}) }};
  apply();
  if(window.matchMedia) try{ matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){ if(get().mode==='auto') apply() }) }catch(e){}
})();
