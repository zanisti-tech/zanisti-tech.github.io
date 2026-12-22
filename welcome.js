/* پەنجەرەی بەخێرهاتن: تەنها یەکجار بۆ ئەوانەی هێشتا هەژماریان نییە */
(function(){
  var SKIP='zt-welcome-skip', DONE='zt-welcome-done';
  try{
    for(var i=0;i<localStorage.length;i++){ if(/^sb-.*-auth-token$/.test(localStorage.key(i))) return }
    if(localStorage.getItem(DONE)) return;
    var sk=+localStorage.getItem(SKIP)||0; if(sk && Date.now()-sk<3*86400000) return;
  }catch(e){ return }
  var page=location.pathname.split('/').pop()||'index.html';
  if(/^(account|admin|assistant)\.html$/.test(page)||/\/learn\//.test(location.pathname)) return;

  function build(){
    var css=document.createElement('style');
    css.textContent='.zw{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:16px;background:rgba(4,17,31,.78);backdrop-filter:blur(6px);direction:rtl;font-family:inherit;animation:zwf .3s}@keyframes zwf{from{opacity:0}}.zw-b{width:100%;max-width:400px;max-height:92vh;overflow:auto;background:var(--zcard,#123b5d);border:1px solid rgba(var(--acr,0,191,255),.45);border-radius:24px;padding:20px;color:var(--ztx,#f4f8fc);box-shadow:0 30px 80px rgba(0,0,0,.6);animation:zwu .4s cubic-bezier(.2,.9,.3,1.1)}@keyframes zwu{from{transform:translateY(30px) scale(.96);opacity:0}}.zw h2{font-size:21px;font-weight:900;text-align:center}.zw h2 span{color:var(--act,#4fd4ff)}.zw p.s{text-align:center;color:#a9c3da;font-size:13.5px;margin:4px 0 10px}.zw-t{display:flex;gap:6px;margin:8px 0}.zw-t button{all:unset;flex:1;text-align:center;cursor:pointer;padding:7px;border-radius:12px;border:1px solid rgba(var(--acr,0,191,255),.45);font-weight:800;font-size:13.5px;color:var(--act,#4fd4ff)}.zw-t button.on{background:var(--ac,#00bfff);color:#071a2e}.zw label{display:block;font-weight:800;font-size:13px;margin:8px 0 3px;color:var(--act,#8fe3ff)}.zw input{width:100%;box-sizing:border-box;background:var(--zbg,#071a2e);border:1.5px solid rgba(var(--acr,0,191,255),.4);border-radius:12px;color:var(--ztx,#f4f8fc);font:inherit;font-size:15px;padding:9px 12px;outline:0;direction:ltr;text-align:left}.zw input.k{direction:rtl;text-align:right}.zw input:focus{border-color:var(--ac,#00bfff)}.zw-go{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:block;text-align:center;margin-top:14px;padding:11px;border-radius:14px;font-weight:900;background:linear-gradient(135deg,var(--act,#4fd4ff),var(--ac-d,#0096d1));color:#071a2e}.zw-sk{all:unset;display:block;margin:10px auto 0;cursor:pointer;color:#a9c3da;font-size:13px;text-decoration:underline}.zw-m{margin-top:8px;text-align:center;font-weight:800;font-size:13.5px;min-height:18px}.zw-h{color:#7f9db8;font-size:11.5px;text-align:center;margin-top:6px}';
    document.head.appendChild(css);
    var d=document.createElement('div');d.className='zw';
    d.innerHTML='<div class="zw-b"><h2>👋 بەخێربێیت بۆ <span>زانستی تەکنەلۆژیا</span></h2><p class="s">هەژمارێک دروست بکە تا پێشکەوتنەکانت هەمیشە پاشەکەوت بن و لە هەموو ئامێرێک بگەڕێنەوە. تەنها یەکجار.</p><div class="zw-t"><button class="on" data-m="s">هەژماری نوێ</button><button data-m="l">چوونەژوورەوە</button></div><div id="zwn"><label>ناو</label><input class="k" id="zwName" maxlength="40" autocomplete="name"></div><label>ئیمەیڵ</label><input id="zwEm" type="email" autocomplete="email"><label>پاسۆرد (لانیکەم ٨ پیت)</label><input id="zwPw" type="password" autocomplete="new-password"><button class="zw-go" id="zwGo">دروستکردنی هەژمار</button><div class="zw-m" id="zwMsg"></div><button class="zw-sk" id="zwSk">دواتر</button><div class="zw-h">هیچ زانیارییەکی تر (وەک پاسپۆرت) داوا ناکرێت.</div></div>';
    document.body.appendChild(d);
    var mode='s',$=function(i){return document.getElementById(i)};
    function say(t,ok){$('zwMsg').textContent=t;$('zwMsg').style.color=ok?'#4be28a':'#ff8a7e'}
    [].forEach.call(d.querySelectorAll('.zw-t button'),function(b){b.onclick=function(){mode=b.dataset.m;[].forEach.call(d.querySelectorAll('.zw-t button'),function(x){x.classList.toggle('on',x===b)});$('zwn').style.display=mode=='s'?'block':'none';$('zwGo').textContent=mode=='s'?'دروستکردنی هەژمار':'چوونەژوورەوە';$('zwPw').autocomplete=mode=='s'?'new-password':'current-password';say('')}});
    function close(){d.remove()}
    $('zwSk').onclick=function(){try{localStorage.setItem(SKIP,String(Date.now()))}catch(e){}close()};
    $('zwGo').onclick=function(){
      var e=$('zwEm').value.trim(),p=$('zwPw').value,n=$('zwName').value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return say('ئیمەیڵەکە دروست نییە');
      if(p.length<8) return say('پاسۆرد دەبێت لانیکەم ٨ پیت بێت');
      if(mode=='s'&&n.length<2) return say('ناوەکەت بنووسە');
      $('zwGo').disabled=true; say('...',1);
      ZCloud.ready.then(function(){return mode=='s'?ZCloud.signUp(n,e,p):ZCloud.signIn(e,p)}).then(function(){
        try{localStorage.setItem(DONE,'1')}catch(x){}
        say('بەخێربێیت ✅ هەژمارەکەت پاشەکەوت کرا',1);
        ZCloud.sync().catch(function(){}).then(function(){setTimeout(function(){close();location.reload()},900)});
      }).catch(function(x){ $('zwGo').disabled=false; if(x.exists){mode='l';d.querySelector('[data-m=l]').click();} say(x.message||'هەڵە') });
    };
  }
  function start(){
    function go(){ if(window.ZCloud) build(); }
    if(window.ZCloud) return setTimeout(go,1200);
    var s=document.createElement('script'); s.src=(/\/learn\//.test(location.pathname)?'../':'')+'cloud.js'; s.onload=function(){setTimeout(go,1000)}; document.head.appendChild(s);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
