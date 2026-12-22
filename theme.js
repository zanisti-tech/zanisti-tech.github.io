/* ڕێکخستنی ڕووکار: دۆخ، ڕەنگ، قەبارەی نووسین - لە سەرەتاوە بەکار دێت */
(function(){
  var ACC={blue:'#00bfff',green:'#22c58b',purple:'#9b7bff',pink:'#ff6fa8',red:'#ff4d5e',gold:'#e6b84d'};
  function get(){ try{ return JSON.parse(localStorage.getItem('zt-theme')||'{}') }catch(e){ return {} } }
  function rgb(h){ h=h.replace('#',''); return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)}) }
  function hex(a){ return '#'+a.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+v.toString(16)}).join('') }
  function mix(a,b,t){ return a.map(function(v,i){return v+(b[i]-v)*t}) }
  function apply(t){
    t=t||get();
    var dark=true, m=t.mode||'dark';
    if(m==='light') dark=false;
    else if(m==='auto') dark=!(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches);
    if(document.documentElement.hasAttribute('data-dark')) dark=true; /* پەڕەکانی وانە و کۆد هەمیشە تاریکن */
    var base=rgb(ACC[t.ac]||ACC.blue);
    var css=':root{--ac:'+hex(base)+';--acr:'+base.join(',')+';--ac-d:'+hex(mix(base,[0,0,0],.25))+';--act:'+hex(dark?mix(base,[255,255,255],.45):mix(base,[0,0,0],.4))+';';
    if(!dark) css+='--zbg:#eef4fa;--zcard:#ffffff;--ztx:#0b2238;--ztx2:#44607a;--w:7,26,46;--tb:rgba(255,255,255,.97);color-scheme:light;';
    else css+='--tb:rgba(9,30,52,.97);color-scheme:dark;';
    css+='}';
    if(!dark) css+='html,body{background:#eef4fa!important;color:#0b2238}';
    var st=document.getElementById('zt-theme-css');
    if(!st){ st=document.createElement('style'); st.id='zt-theme-css'; document.head.appendChild(st) }
    st.textContent=css;
    var d=document.documentElement;
    d.classList.toggle('zt-light',!dark);
    d.style.webkitTextSizeAdjust=d.style.textSizeAdjust=(t.fs==='l'?'115%':t.fs==='xl'?'130%':'');
    d.classList.toggle('lite',!!t.rm||d.getAttribute('data-lite')==='1');
    var meta=document.querySelector('meta[name=theme-color]'); if(meta) meta.setAttribute('content',dark?'#071a2e':'#eef4fa');
  }
  window.ZTheme={get:get,ACC:ACC,apply:apply,set:function(k,v){ var t=get(); t[k]=v; try{localStorage.setItem('zt-theme',JSON.stringify(t))}catch(e){} apply(t) },reset:function(){ try{localStorage.removeItem('zt-theme')}catch(e){} apply({}) }};
  apply();
  if(window.matchMedia) try{ matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){ if(get().mode==='auto') apply() }) }catch(e){}
})();
