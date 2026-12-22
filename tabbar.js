/* شریتی خوارەوە - دروستکردن و جوڵە */
(function(){
  var inLearn = /\/learn\//.test(location.pathname);
  var root = inLearn ? '../' : '';
  var page = location.pathname.split('/').pop() || 'index.html';
  var onIndex = !inLearn && (page === '' || page === 'index.html');
  var icons = {
    home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h6"/>',
    trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3.5 3.5 0 0 0 3.8 4"/><path d="M16 6h3.5a3.5 3.5 0 0 1-3.8 4"/><path d="M12 14v4"/><path d="M8.5 21h7"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    quiz:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="m8.5 9 1.8 1.8L14 7.5"/><path d="M8.5 15.5h7"/>'
  };
  var tabs = [
    ['سەرەکی', root+'index.html', 'home'],
    ['وانەکان', root+'programming.html', 'book'],
    ['پێشکەوتن', root+'index.html#progress', 'trophy'],
    ['تاقیکردنەوە', root+'quizzes.html', 'quiz'],
    ['ڕێکخستن', root+'settings.html', 'gear']
  ];
  var cur = 0;
  if(/settings\.html$/.test(page)) cur = 4;
  else if(/quizzes\.html$/.test(page)) cur = 3;
  else if(/profile\.html$|certificate\.html$/.test(page)) cur = 2;
  else if(!onIndex) cur = 1;
  var prev = cur;
  try{ var p = sessionStorage.getItem('ztTab'); if(p !== null) prev = +p; }catch(e){}

  var nav = document.createElement('nav');
  nav.className = 'zt-tabbar';
  nav.setAttribute('aria-label','مینیوی خوارەوە');
  var html = '<span class="zt-ind" style="--i:'+prev+'"></span>';
  tabs.forEach(function(t,i){
    html += '<a href="'+t[1]+'" data-i="'+i+'"'+(i===prev?' class="active"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[t[2]]+'</svg><span>'+t[0]+'</span></a>';
  });
  nav.innerHTML = html;
  document.body.appendChild(nav);
  document.body.classList.add('zt-has-tabbar');

  var ind = nav.querySelector('.zt-ind');
  var links = [].slice.call(nav.querySelectorAll('a'));

  function setActive(i, anim){
    if(anim){ ind.classList.remove('squash'); void ind.offsetWidth; ind.classList.add('squash'); }
    ind.style.setProperty('--i', i);
    links.forEach(function(a,k){ a.classList.toggle('active', k===i); });
    if(anim){ var a = links[i]; a.classList.remove('bounce'); void a.offsetWidth; a.classList.add('bounce'); }
    cur = i;
    try{ sessionStorage.setItem('ztTab', i); }catch(e){}
  }
  // لە لاپەڕەی تر هاتووە: بجوڵێ بۆ شوێنی ئێستا
  if(prev !== cur){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ setActive(cur, true); }); }); }
  else { try{ sessionStorage.setItem('ztTab', cur); }catch(e){} }

  links.forEach(function(a,i){
    a.addEventListener('click', function(e){
      var r = a.getBoundingClientRect(), s = Math.max(r.width, r.height) * 1.6;
      var d = document.createElement('i'); d.className = 'zt-rip';
      d.style.cssText = 'width:'+s+'px;height:'+s+'px;left:'+(e.clientX - r.left - s/2)+'px;top:'+(e.clientY - r.top - s/2)+'px';
      a.appendChild(d); setTimeout(function(){ d.remove(); }, 650);
      var href = a.getAttribute('href');
      var samePage = (i < 3) && onIndex;
      setActive(i, true);
      if(samePage){
        e.preventDefault();
        var id = ['home','courses','progress'][i];
        var el = document.getElementById(id);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); else window.scrollTo({top:0,behavior:'smooth'});
        return;
      }
      if(i === cur && !onIndex && href.indexOf('#') < 0 && page === href.split('/').pop()) { e.preventDefault(); return; }
      e.preventDefault();
      setTimeout(function(){ location.href = href; }, 280);
    });
  });

  // لە پەڕەی سەرەکی: بەپێی ئەو بەشەی دەیبینیت چالاک بێت
  if(onIndex && 'IntersectionObserver' in window){
    var map = [['home',0],['courses',1],['progress',2]];
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(!en.isIntersecting) return;
        var m = map.filter(function(x){ return x[0] === en.target.id; })[0];
        if(m && m[1] !== cur) setActive(m[1], false);
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    map.forEach(function(m){ var el = document.getElementById(m[0]); if(el) io.observe(el); });
  }
  window.addEventListener('pageshow', function(e){ if(e.persisted){ setActive(cur,false); } });
})();
