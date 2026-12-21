/* سەرەوەی هاوبەش */
(function(){
  var inLearn=/\/learn\//.test(location.pathname), r=inLearn?'../':'';
  var page=location.pathname.split('/').pop()||'index.html';
  var sub={'index.html':'فێربوون · دروستکردن · داهێنان','programming.html':'پرۆگرامسازی','quizzes.html':'تاقیکردنەوەکان','computer.html':'کۆمپیوتەر','search.html':'گەڕان','library.html':'کتێبخانە','projects.html':'پڕۆژەکان','videos.html':'ڤیدیۆکان','assistant.html':'یاریدەدەر','admin.html':'بەڕێوەبردن','account.html':'هەژمارەکەم','playground.html':'HTML و CSS','js-live.html':'JavaScript ڕاستەوخۆ','profile.html':'پڕۆفایلی من','certificate.html':'بڕوانامە','course.html':'وانەکان'};
  var s=sub[page]||(inLearn?'وانەکان':'فێربوونی تەکنەلۆژیا بە کوردی');
  var ic={
    search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    code:'<svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>'
  };
  var links=[['وانەکان','programming.html'],['تاقیکردنەوە','quizzes.html'],['کۆمپیوتەر','computer.html'],['HTML و CSS','playground.html'],['JavaScript','js-live.html'],['کتێبخانە','library.html'],['پڕۆژەکان','projects.html'],['ڤیدیۆ','videos.html'],['یاریدەدەر','assistant.html'],['گەڕان','search.html'],['پڕۆفایل','profile.html'],['هەژمار','account.html']];
  var h=document.createElement('header'); h.className='zt-head';
  h.innerHTML='<img class="zt-bg" src="'+r+'img/header-anim.svg" alt="" aria-hidden="true">'
   +'<div class="zt-in"><a class="zt-brand" href="'+r+'index.html" aria-label="زانستی تەکنەلۆژیا">'
   +'<span class="zt-mark"><svg viewBox="0 0 32 32"><path d="M16 3c1 8 5 12 13 13-8 1-12 5-13 13-1-8-5-12-13-13 8-1 12-5 13-13z" fill="#071a2e"/></svg></span>'
   +'<span class="zt-t"><b>زانستی تەکنەلۆژیا</b><small>'+s+'</small></span></a>'
   +'<div class="zt-act"><a class="zt-ic" href="'+r+'search.html" aria-label="گەڕان">'+ic.search+'</a><a class="zt-ic" href="'+r+'profile.html" aria-label="پڕۆفایل">'+ic.user+'</a></div></div>'
   +'<nav class="zt-nav" aria-label="مینیو">'+links.map(function(l){return '<a href="'+r+l[1]+'"'+(l[1]===page?' class="on"':'')+'>'+l[0]+'</a>'}).join('')+'</nav>';
  document.body.insertBefore(h,document.body.firstChild);
  /* پەنجەرەی بەخێرهاتن (تەنها بۆ ئەوانەی هەژمارەکەیان نییە) */
  try{ if(!document.querySelector('script[src$="welcome.js"]')){ var w=document.createElement('script'); w.src=r+'welcome.js'; document.head.appendChild(w) } }catch(e){}
  /* یاریدەدەری لەسەر شاشە لەسەر هەموو پەڕەکان (جگە لە پەڕەی یاریدەدەر خۆی) */
  try{
    if(!inLearn && page!=='assistant.html' && page!=='admin.html' && !window.__ztaMounted){
      var a=document.createElement('script'); a.src=r+'assistant.js';
      a.onload=function(){ if(window.ZTA) ZTA.mountFloating() };
      document.head.appendChild(a);
    }
  }catch(e){}
  /* ئەگەر بەکارهێنەر چووبێتە ژوورەوە، هاوکاتکردنی خۆکار لەسەر هەموو پەڕەکان کار بکە */
  try{
    var on=false; for(var i=0;i<localStorage.length;i++){ if(/^sb-.*-auth-token$/.test(localStorage.key(i))) on=true }
    if(on && !window.ZCloud && !document.querySelector('script[src$="cloud.js"]')){ var s=document.createElement('script'); s.src=r+'cloud.js'; document.head.appendChild(s) }
  }catch(e){}
})();
