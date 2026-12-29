/* سەرەوەی هاوبەش */
(function(){
  var idle=window.requestIdleCallback?function(f){requestIdleCallback(f,{timeout:1500})}:function(f){setTimeout(f,600)};
  try{ var d=document.documentElement; if((navigator.deviceMemory&&navigator.deviceMemory<=3)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=3)) d.classList.add('lite'),d.setAttribute('data-lite','1');
    document.addEventListener('visibilitychange',function(){d.classList.toggle('paused',document.hidden)}) }catch(e){}
  var inLearn=/\/learn\//.test(location.pathname), r=inLearn?'../':'';
  var page=location.pathname.split('/').pop()||'index.html';
  var sub={'index.html':'فێربوون · دروستکردن · داهێنان','programming.html':'پرۆگرامسازی','quizzes.html':'تاقیکردنەوەکان','computer.html':'کۆمپیوتەر','search.html':'گەڕان','library.html':'کتێبخانە','projects.html':'پڕۆژەکان','videos.html':'ڤیدیۆکان','assistant.html':'یاریدەدەر','admin.html':'بەڕێوەبردن','account.html':'هەژمارەکەم','playground.html':'HTML و CSS','js-live.html':'JavaScript ڕاستەوخۆ','profile.html':'پڕۆفایلی من','review.html':'پێداچوونەوە','glossary.html':'فەرهەنگ','certificate.html':'بڕوانامە','course.html':'وانەکان','notes.html':'تێبینییەکانم','typing.html':'ڕاهێنانی کیبۆرد','security.html':'ئەمنیەت'};
  var s=sub[page]||(inLearn?'وانەکان':'فێربوونی تەکنەلۆژیا بە کوردی');
  var ic={
    search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    code:'<svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>'
  };
  var links=[['وانەکان','programming.html'],['تاقیکردنەوە','quizzes.html'],['کۆمپیوتەر','course.html?c=computer'],['HTML و CSS','playground.html'],['JavaScript','js-live.html'],['کتێبخانە','library.html'],['پڕۆژەکان','projects.html'],['ڤیدیۆ','videos.html'],['یاریدەدەر','assistant.html'],['گەڕان','search.html'],['پڕۆفایل','profile.html'],['هەژمار','account.html']];
  var h=document.createElement('header'); h.className='zt-head';
  h.innerHTML='<img class="zt-bg" src="'+r+'img/header-anim.svg" alt="" aria-hidden="true">'
   +'<div class="zt-in"><a class="zt-brand" href="'+r+'index.html" aria-label="زانستی تەکنەلۆژیا">'
   +'<span class="zt-mark"><img src="'+r+'img/logo-mark.webp" alt="" width="50" height="50"></span>'
   +'<span class="zt-t"><b>زانستی تەکنەلۆژیا</b><small>'+s+'</small></span></a>'
   +'<div class="zt-act"><a class="zt-ic" href="'+r+'search.html" aria-label="گەڕان">'+ic.search+'</a><a class="zt-ic" href="'+r+'profile.html" aria-label="پڕۆفایل">'+ic.user+'</a></div></div>'
   +'<nav class="zt-nav" aria-label="مینیو">'+links.map(function(l){return '<a href="'+r+l[1]+'"'+(l[1]===page?' class="on"':'')+'>'+l[0]+'</a>'}).join('')+'</nav>';
  document.body.insertBefore(h,document.body.firstChild);
  /* دوگمەی گەڕانەوە لە هەموو پەڕەکان جگە لە سەرەکی */
  if(page!=='index.html'){
    var st=document.createElement('style');
    st.textContent='.zt-back{position:fixed;z-index:60;left:12px;bottom:calc(104px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border-radius:99px;border:1px solid rgba(255,255,255,.28);background:hsla(calc(243 + var(--dh,0)),55%,24%,.94);color:#fff;font:inherit;font-size:14px;font-weight:800;line-height:1;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent}.zt-back:active{transform:scale(.94)}.zt-back svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}@media print{.zt-back{display:none}}';
    document.head.appendChild(st);
    var bk=document.createElement('button'); bk.type='button'; bk.className='zt-back';
    bk.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg><span>گەڕانەوە</span>';
    bk.onclick=function(){
      var same=false; try{ same=!!document.referrer && new URL(document.referrer).origin===location.origin }catch(e){}
      if(same && history.length>1) history.back(); else location.href=r+'index.html';
    };
    document.body.appendChild(bk);
  }
  /* پەنجەرەی بەخێرهاتن (تەنها بۆ ئەوانەی هەژمارەکەیان نییە) */
  idle(function(){ try{ if(!document.querySelector('script[src$="welcome.js"]')){ var w=document.createElement('script'); w.src=r+'welcome.js'; document.head.appendChild(w) } }catch(e){} });
  /* یاریدەدەری لەسەر شاشە لەسەر هەموو پەڕەکان (جگە لە پەڕەی یاریدەدەر خۆی) */
  try{
    if(!inLearn && page!=='assistant.html' && page!=='admin.html' && !window.__ztaMounted){
      idle(function(){ var a=document.createElement('script'); a.src=r+'assistant.js';
      a.onload=function(){ if(window.ZTA) ZTA.mountFloating() };
      document.head.appendChild(a); });
    }
  }catch(e){}
  /* ئەگەر بەکارهێنەر چووبێتە ژوورەوە، هاوکاتکردنی خۆکار لەسەر هەموو پەڕەکان کار بکە */
  try{
    var on=false; for(var i=0;i<localStorage.length;i++){ if(/^sb-.*-auth-token$/.test(localStorage.key(i))) on=true }
    if(on && !window.ZCloud && !document.querySelector('script[src$="cloud.js"]')){ var s=document.createElement('script'); s.src=r+'cloud.js'; document.head.appendChild(s) }
  }catch(e){}
  /* پێشوەخت بارکردنی لاپەڕە کاتێک پەنجە دەنێیت: کردنەوەی یەکسەر */
  try{
    var seen={};
    var pre=function(e){ var a=e.target.closest&&e.target.closest('a[href]'); if(!a||a.target==='_blank')return;
      var u=new URL(a.href,location.href); if(u.origin!==location.origin||seen[u.pathname+u.search]||u.pathname===location.pathname||!/\.html$|\/$/.test(u.pathname))return;
      seen[u.pathname+u.search]=1; var l=document.createElement('link'); l.rel='prefetch'; l.href=u.pathname+u.search; document.head.appendChild(l) };
    document.addEventListener('touchstart',pre,{passive:true}); document.addEventListener('mouseover',pre,{passive:true});
  }catch(e){}
  /* دامەزراندن وەک بەرنامە */
  try{
    var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
    if(!standalone && !inLearn && !localStorage.getItem('zt-install-no') ){
      var dp=null, show=function(txt,btn){ if(document.querySelector('.zt-install'))return;
        var d=document.createElement('div'); d.className='zt-install'; d.innerHTML='<b>'+txt+'</b>'+(btn?'<button class="go">دامەزراندن</button>':'')+'<button class="x" aria-label="داخستن">✕</button>';
        document.body.appendChild(d);
        d.querySelector('.x').onclick=function(){ d.remove(); try{localStorage.setItem('zt-install-no','1')}catch(e){} };
        var g=d.querySelector('.go'); if(g) g.onclick=function(){ dp.prompt(); d.remove() } };
      window.addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); dp=e; setTimeout(function(){show('وەک بەرنامە دایبمەزرێنە',true)},4000) });
      if(/iphone|ipad|ipod/i.test(navigator.userAgent)) setTimeout(function(){show('بۆ بەرنامە: دوگمەی هاوبەشکردن (⬆️) ← «Add to Home Screen»',false)},6000);
    }
  }catch(e){}
})();
