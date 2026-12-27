/* یاریدەدەری ناوخۆیی: لە ناوەڕۆکی وانەکاندا دەگەڕێت و ڕوونیان دەکاتەوە (بێ سێرڤەر) */
(function(){
  var IDX=null, loading=null;
  function norm(s){return String(s||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u200c\u200d]/g,'').replace(/ي|ێ/g,'ی').replace(/ك/g,'ک').replace(/ھ|ه/g,'ە').replace(/ۆ/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ڤ/g,'ف').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
  var STOP='چییە چی چۆن بۆچی کەی لە بە و ئەو ئەم یان کە دەکات دەکرێت ئایا هەیە نییە بۆ لەگەڵ ڕوون بکەرەوە واتە چیە what is how the a of'.split(' ').map(norm);
  function words(q){return norm(q).split(/[\s؟?!.,،:;()"'«»]+/).filter(function(w){return w.length>1&&STOP.indexOf(w)<0})}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function loadIdx(){ if(IDX) return Promise.resolve(IDX); if(!loading) loading=fetch('search-index.json').then(function(r){return r.json()}).then(function(j){IDX=j;return j}); return loading }
  function score(text,ws){var n=norm(text),s=0;ws.forEach(function(w){if(n.indexOf(w)>-1)s+=1+Math.min(2,(n.split(w).length-1)*.3)});return s}
  function sentences(t){return String(t).split(/(?<=[.؟!؛:])\s+|\n+/).map(function(x){return x.trim()}).filter(function(x){return x.length>25})}

  var A={};
  A.askLocal=function(q,scopeText,refsOnly){
    var ws=words(q); if(!ws.length) return Promise.resolve({html:'<p>پرسیارەکەت کورتە. وشەیەکی زیاتر بنووسە، بۆ نموونە: «DNS چییە؟»</p>'});
    var out='',found=false;
    if(scopeText&&!refsOnly){
      var ss=sentences(scopeText).map(function(s){return {s:s,k:score(s,ws)}}).filter(function(x){return x.k>0}).sort(function(a,b){return b.k-a.k}).slice(0,3);
      if(ss.length){found=true;out+='<p><b>لەم وانەیەدا:</b></p><ul>'+ss.map(function(x){return '<li>'+esc(x.s)+'</li>'}).join('')+'</ul>'}
    }
    return loadIdx().then(function(ix){
      var top=ix.map(function(d){return {d:d,k:score(d.t,ws)*4+score(d.x,ws)}}).filter(function(x){return x.k>0}).sort(function(a,b){return b.k-a.k}).slice(0,refsOnly?2:(found?2:4));
      if(top.length){
        out+='<p><b>'+(refsOnly?'📚 بۆ زیاتر بخوێنەوە:':(found?'وانەی پەیوەندیدار:':'ئەم وانانە وەڵامەکەت تێدایە:'))+'</b></p>';
        top.forEach(function(x){
          var best=sentences(x.d.x).filter(function(s){return !/<\/?[a-zA-Z!]|[{}]|=\s*["']/.test(s)}).map(function(s){return {s:s,k:score(s,ws)}}).sort(function(a,b){return b.k-a.k})[0];
          out+='<a class="zta-ref" href="course.html?c='+x.d.c+'&l='+(x.d.i+1)+'"><small>'+esc(x.d.cn)+' · وانەی '+(x.d.i+1)+'</small><b>'+esc(x.d.t)+'</b>'+(best&&best.k?'<span>'+esc(best.s.slice(0,160))+'…</span>':'')+'</a>';
        });
      } else if(!found&&!refsOnly) out='<p>هیچ شتێکم لەو بارەیەوە لە وانەکاندا نەدۆزییەوە 😕. وشەیەکی تر یان ئینگلیزییەکەی تاقی بکەرەوە.</p>';
      return {html:out};
    });
  };


  function fmt(t){
    var parts=String(t).split(/```/);
    return parts.map(function(p,i){
      if(i%2){ p=p.replace(/^[a-zA-Z+#]*\n/,''); return '<pre style="direction:ltr;text-align:left;background:hsl(calc(211 + var(--dh,0)),77.1%,6.9%);border:1px solid rgba(var(--w,255,255,255),.1);border-radius:10px;padding:8px 10px;overflow:auto;font-size:12.5px;margin:6px 0;white-space:pre-wrap">'+esc(p.trim())+'</pre>' }
      return esc(p).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').split(/(`[^`\n]+`)/).map(function(c,j){
        if(j%2) return '<code style="direction:ltr;unicode-bidi:embed;background:rgba(var(--w,255,255,255),.08);padding:0 4px;border-radius:5px">'+c.slice(1,-1)+'</code>';
        return c.replace(/^\s*[-*] /gm,'• ').replace(/(^|[^*\w.])\*(?![\s*])([^*\n]*?[^\s*])\*(?![*\w])/g,'$1<i>$2</i>').replace(/^#{1,4} +(.*)$/gm,'<b>$1</b>');
      }).join('').replace(/\n/g,'<br>');
    }).join('');
  }
  function ai(q,ctx){
    if(!window.ZCloud) return Promise.reject(new Error('noauth'));
    return ZCloud.user().then(function(u){
      if(!u) throw new Error('noauth');
      return ZCloud.sb.auth.getSession().then(function(r){
        return fetch('https://zmokluibqbxhfuxtfjkx.supabase.co/functions/v1/ask',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_NBBgKyQkJZCnXbteUzjFmg_nTxtWXTE','Authorization':'Bearer '+r.data.session.access_token},body:JSON.stringify({q:q,ctx:ctx||''})});
      });
    }).then(function(r){return r.json().then(function(j){ if(!r.ok) throw new Error(j.error||'هەڵە'); return j.answer })});
  }

  /* ---------- UI ---------- */
  var CSS='.zta-fab{position:fixed;z-index:70;right:14px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:54px;height:54px;border-radius:50%;border:0;cursor:pointer;font-size:26px;background:linear-gradient(135deg,var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%)))),var(--ac-d,hsl(calc(197 + var(--dh,0)),100.0%,calc(41.0% + var(--dl,0%)))));box-shadow:0 10px 28px hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.5);animation:ztaP 3s ease-in-out infinite}@keyframes ztaP{50%{transform:scale(1.08)}}'
   +'.zta-sheet{position:fixed;z-index:90;left:0;right:0;bottom:0;max-height:78vh;display:none;flex-direction:column;background:var(--zcard,hsl(calc(207 + var(--dh,0)),67.6%,21.8%));border:1px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.4);border-radius:24px 24px 0 0;box-shadow:0 -20px 50px rgba(0,0,0,.6);direction:rtl;font-family:inherit}.zta-sheet.on{display:flex;animation:ztaU .35s cubic-bezier(.2,.9,.3,1.1)}@keyframes ztaU{from{transform:translateY(60px);opacity:0}}'
   +'.zta-fab{transition:opacity .25s,scale .25s}.zta-fab.zta-read{width:44px;height:44px;font-size:21px;right:-16px}.zta-fab.zta-dim{opacity:.25;scale:.8}'
   +'@media(min-width:700px){.zta-sheet{left:auto;right:20px;bottom:20px;width:420px;border-radius:24px}.zta-fab{bottom:24px}}'
   +'.zta-h{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-weight:900;color:var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%))));border-bottom:1px solid rgba(var(--w,255,255,255),.08)}.zta-h button{all:unset;cursor:pointer;font-size:20px;color:hsl(calc(208 + var(--dh,0)),39.8%,75.9%)}'
   +'.zta-b{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:120px}'
   +'.zta-m{max-width:92%;padding:9px 13px;border-radius:16px;font-size:14px;line-height:1.85;color:var(--ztx,hsl(calc(210 + var(--dh,0)),57.1%,97.3%))}.zta-m p{margin:0 0 4px}.zta-m ul{padding-right:18px;margin:4px 0}.zta-m.bot{background:var(--zcard,hsl(calc(206 + var(--dh,0)),65.9%,25.3%));border:1px solid rgba(var(--w,255,255,255),.08);align-self:flex-start}.zta-m.me{background:linear-gradient(135deg,var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%)))),var(--ac-d,hsl(calc(197 + var(--dh,0)),100.0%,calc(41.0% + var(--dl,0%)))));color:hsl(calc(211 + var(--dh,0)),73.6%,10.4%);font-weight:700;align-self:flex-end}'
   +'.zta-q{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 8px}.zta-q button{all:unset;cursor:pointer;font-size:12.5px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.45);color:var(--ac,hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%))));white-space:nowrap}.zta-q button:active{transform:scale(.95)}'
   +'.zta-f{display:flex;gap:8px;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(var(--w,255,255,255),.08)}.zta-f input{flex:1;min-width:0;background:var(--zbg,hsl(calc(211 + var(--dh,0)),73.6%,10.4%));border:1.5px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.35);border-radius:14px;color:var(--ztx,hsl(calc(210 + var(--dh,0)),57.1%,97.3%));font:inherit;font-size:15px;padding:9px 12px;outline:0}.zta-f button{all:unset;cursor:pointer;background:linear-gradient(135deg,var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%)))),var(--ac-d,hsl(calc(197 + var(--dh,0)),100.0%,calc(41.0% + var(--dl,0%)))));color:hsl(calc(211 + var(--dh,0)),73.6%,10.4%);font-weight:900;padding:0 16px;border-radius:14px;display:grid;place-items:center}'
   +'.zta-ref{display:block;margin:6px 0;padding:8px 10px;border-radius:12px;background:hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.08);border:1px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.25);color:var(--ztx,hsl(calc(210 + var(--dh,0)),57.1%,97.3%));text-decoration:none}.zta-ref small{display:block;color:var(--ac,hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%))));font-weight:800;font-size:11.5px}.zta-ref b{display:block;font-size:13.5px}.zta-ref span{display:block;color:hsl(calc(208 + var(--dh,0)),39.8%,75.9%);font-size:12.5px}'
   +'.zta-opt{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;margin:5px 0;padding:7px 11px;border-radius:12px;border:1.5px solid rgba(var(--w,255,255,255),.14)}.zta-opt.ok{border-color:#4be28a;background:rgba(75,226,138,.15)}.zta-opt.no{border-color:#ff6b5e;background:rgba(255,107,94,.13)}'
   +'.zta-note{font-size:11px;color:hsl(calc(208 + var(--dh,0)),28.6%,61.0%);text-align:center;padding:0 12px 6px}';
  function addCss(){if(document.getElementById('zta-css'))return;var s=document.createElement('style');s.id='zta-css';s.textContent=CSS;document.head.appendChild(s)}

  /* panel: opts {mount, quick:[[label,fn]], scope:fn()->text, greeting} */
  A.panel=function(o){
    addCss();
    var box=o.mount, b=box.querySelector('.zta-b'), inp=box.querySelector('input');
    function say(html,me){var d=document.createElement('div');d.className='zta-m '+(me?'me':'bot');d.innerHTML=html;b.appendChild(d);b.scrollTop=b.scrollHeight;return d}
    function ask(q){ if(!q.trim())return; say(esc(q),1); var t=say('🤔 بیر دەکەمەوە…'); var sc=o.scope&&o.scope();
      ai(q,sc).then(function(ans){
        return A.askLocal(q,sc,true).then(function(r){t.innerHTML=fmt(ans)+(r.html?'<hr style="border:0;border-top:1px solid rgba(var(--w,255,255,255),.1);margin:8px 0">'+r.html:'');b.scrollTop=b.scrollHeight});
      }).catch(function(e){
        var m=e&&e.message==='noauth'?'🔐 بۆ وەڵامی زیرەک <a href="account.html" style="color:var(--ac,hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%))))">بچۆ ژوورەوە</a>. ئێستا لە وانەکاندا دەگەڕێم:':'⚠️ '+esc(e&&e.message||'هەڵە')+'. لە وانەکاندا دەگەڕێم:';
        A.askLocal(q,sc).then(function(r){t.innerHTML='<p>'+m+'</p>'+r.html;b.scrollTop=b.scrollHeight});
      });
    }
    box.querySelector('form').onsubmit=function(e){e.preventDefault();var v=inp.value;inp.value='';ask(v)};
    var q=box.querySelector('.zta-q'); q.innerHTML='';
    (o.quick||[]).forEach(function(x){var bt=document.createElement('button');bt.type='button';bt.textContent=x[0];bt.onclick=function(){say(esc(x[0]),1);var r=x[1]();if(r&&r.then)r.then(function(h){say(h)});else if(r)say(r)};q.appendChild(bt)});
    if(o.greeting) say(o.greeting);
    return {say:say,ask:ask};
  };
  A.shell='<div class="zta-b"></div><div class="zta-q"></div><div class="zta-note">وەڵامەکان بە AI دروست دەکرێن و لەوانەیە هەڵە بن. بۆ شتی گرنگ وانەکە بپشکنە.</div><form class="zta-f"><input aria-label="پرسیارەکەت" placeholder="پرسیارێک بنووسە..." autocomplete="off" enterkeyhint="send"><button>ناردن</button></form>';

  /* ---------- lesson-page floating assistant ---------- */
  A.mountLesson=function(){
    if(window.__ztaMounted)return; window.__ztaMounted=1;
    addCss();
    var fab=document.createElement('button');fab.className='zta-fab';fab.setAttribute('aria-label','یاریدەدەر');fab.textContent='🤖';
    if(/course\.html/.test(location.pathname)){ fab.classList.add('zta-read'); var dimT; addEventListener('scroll',function(){ fab.classList.add('zta-dim'); clearTimeout(dimT); dimT=setTimeout(function(){fab.classList.remove('zta-dim')},900) },{passive:true}) }
    var sh=document.createElement('div');sh.className='zta-sheet';sh.innerHTML='<div class="zta-h"><span>🤖 یاریدەدەری وانە</span><button aria-label="داخستن">✕</button></div>'+A.shell;
    document.body.appendChild(fab);document.body.appendChild(sh);
    var P=null;
    function lessonEl(){return document.querySelector('#lessonContent .lesson-body')}
    function text(){var e=lessonEl();return e?e.innerText:''}
    function summary(){
      var e=lessonEl(); if(!e) return 'یەکەم وانەیەک بکەرەوە.';
      var h='<p><b>'+esc((e.querySelector('h2')||{}).textContent||'')+'</b></p><ul>';
      [].forEach.call(e.querySelectorAll('h3'),function(x){
        var n=x.nextElementSibling,s=''; while(n&&!/^H3$/.test(n.tagName)){ if(n.tagName==='P'){s=n.innerText;break} n=n.nextElementSibling }
        var f=sentences(s)[0]||s; h+='<li><b>'+esc(x.textContent)+':</b> '+esc((f||'').slice(0,170))+'</li>';
      });
      h+='</ul>'; var tips=[].map.call(e.querySelectorAll('blockquote'),function(x){return x.innerText}); if(tips.length) h+='<p>💡 '+esc(tips[0])+'</p>';
      return h;
    }
    function terms(){
      var e=lessonEl(); if(!e) return ''; var set={};
      [].forEach.call(e.querySelectorAll('strong,p code,li code'),function(x){var t=x.textContent.trim(); if(t.length>1&&t.length<40) set[t]=1});
      var k=Object.keys(set).slice(0,14); return k.length?'<p><b>وشە و چەمکە گرنگەکان:</b></p><ul>'+k.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul>':'<p>وشەی تایبەت نەدۆزرایەوە.</p>';
    }
    function examples(){
      var e=lessonEl(); if(!e) return ''; var n=e.querySelectorAll('.code-box').length;
      return n?'<p>لەم وانەیەدا '+n+' نموونەی کۆد هەیە. لە ژێر هەر کۆدێک دوگمەی «▶ تاقی بکەرەوە» دابگرە (بۆ HTML/CSS/JS)، یان «کۆپی».</p>':'<p>ئەم وانەیە نموونەی کۆدی نییە.</p>';
    }
    function quiz(){
      var l=(typeof lessons!=='undefined'&&typeof currentLesson!=='undefined')?lessons[currentLesson]:null;
      if(!l||!l.quizzes||!l.quizzes.length) return '<p>ئەم وانەیە پرسیاری تاقیکردنەوەی نییە.</p>';
      var qz=l.quizzes[Math.floor(Math.random()*l.quizzes.length)];
      var id='q'+Date.now(); var d=document.createElement('div'); d.innerHTML='<p><b>'+esc(qz.q)+'</b></p>';
      qz.opts.slice().sort(function(){return Math.random()-.5}).forEach(function(o){var bt=document.createElement('button');bt.type='button';bt.className='zta-opt';bt.textContent=o.text;bt.onclick=function(){
        [].forEach.call(d.querySelectorAll('.zta-opt'),function(x){x.disabled=true});
        if(o.right){bt.classList.add('ok');P.say('🎉 ڕاستە!')}else{bt.classList.add('no');var r=qz.opts.filter(function(x){return x.right})[0];P.say('وەڵامی ڕاست: <b>'+esc(r.text)+'</b>')}};d.appendChild(bt)});
      return d.innerHTML?(function(){var w=document.createElement('div');w.className='zta-m bot';w.appendChild(d);document.querySelector('.zta-sheet .zta-b').appendChild(w);document.querySelector('.zta-sheet .zta-b').scrollTop=1e6;return null})():null;
    }
    var inLesson=!!document.getElementById('lessonContent');
    fab.onclick=function(){
      if(fab.__moved){fab.__moved=false;return}
      sh.classList.add('on'); fab.style.display='none';
      if(!P) P=A.panel({mount:sh,scope:inLesson?text:null,
        greeting:inLesson?'سڵاو 👋 هەر پرسیارێکت هەیە لەسەر ئەم وانەیە یان تەکنەلۆژیا بیپرسە.':'سڵاو 👋 هەر پرسیارێکت هەیە لەسەر پرۆگرامسازی، کۆمپیوتەر، AI یان تۆڕ بیپرسە.',
        quick:inLesson?[['📝 کورتەی وانە',summary],['🔑 وشە گرنگەکان',terms],['💻 نموونەکان',examples],['🧪 تاقیم بکەرەوە',quiz]]
          :[['DNS چییە؟',function(){P.ask('DNS چییە');return null}],['let و const',function(){P.ask('جیاوازی let و const چییە');return null}],['API چییە؟',function(){P.ask('API چییە');return null}],['SQL چییە؟',function(){P.ask('SQL چییە');return null}]]});
    };
    /* ڕاکێشان: بەکارهێنەر دەتوانێت دوگمەکە بۆ هەر شوێنێک ببات، و لە نزیکترین لێوی چەپ یان ڕاست دەلکێت */
    (function(){
      var read=fab.classList.contains('zta-read'), KEY='zt-fab-pos', sz=read?44:54, m=10, edge=read?-16:10;
      function clamp(y){return Math.max(m+60,Math.min(window.innerHeight-sz-m,y))}
      function place(side,y){fab.style.top=clamp(y)+'px';fab.style.bottom='auto';fab.style.transition='left .25s,right .25s';
        if(side==='l'){fab.style.left=edge+'px';fab.style.right='auto'}else{fab.style.right=edge+'px';fab.style.left='auto'}}
      try{var p=JSON.parse(localStorage.getItem(KEY)||'null'); if(p&&typeof p.y==='number') place(p.side,p.y*window.innerHeight)}catch(e){}
      var drag=null;
      fab.style.touchAction='none';
      fab.addEventListener('pointerdown',function(e){var r=fab.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,sx:e.clientX,sy:e.clientY,on:false};try{fab.setPointerCapture(e.pointerId)}catch(x){}});
      fab.addEventListener('pointermove',function(e){ if(!drag)return;
        if(!drag.on&&Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)<8)return;
        drag.on=true; fab.style.transition='none'; fab.style.animation='none'; fab.style.right='auto'; fab.style.bottom='auto';
        fab.style.left=Math.max(m,Math.min(window.innerWidth-sz-m,e.clientX-drag.dx))+'px'; fab.style.top=clamp(e.clientY-drag.dy)+'px'; e.preventDefault()});
      function end(){ if(!drag)return; var d=drag; drag=null; if(!d.on)return; fab.__moved=true; setTimeout(function(){fab.__moved=false},350);
        var r=fab.getBoundingClientRect(), side=(r.left+sz/2)<window.innerWidth/2?'l':'r', y=r.top;
        place(side,y); try{localStorage.setItem(KEY,JSON.stringify({side:side,y:clamp(y)/window.innerHeight}))}catch(e){} }
      fab.addEventListener('pointerup',end); fab.addEventListener('pointercancel',end);
      window.addEventListener('resize',function(){try{var p=JSON.parse(localStorage.getItem(KEY)||'null'); if(p)place(p.side,p.y*window.innerHeight)}catch(e){}});
    })();
    sh.querySelector('.zta-h button').onclick=function(){sh.classList.remove('on');fab.style.display=''};
  };
  A.mountFloating=A.mountLesson;
  window.ZTA=A;
})();
