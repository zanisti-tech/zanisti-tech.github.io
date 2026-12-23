/* پرسیار و وەڵام لەژێر هەر وانەیەک */
(function(){
  var cid=(new URLSearchParams(location.search).get('c'))||'css';
  var box=null,lastIdx=-2;
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function css(){if(document.getElementById('qa-css'))return;var s=document.createElement('style');s.id='qa-css';s.textContent='.qa{margin-top:22px;background:var(--zcard,hsl(calc(207 + var(--dh,0)),67.6%,21.8%));border:1px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.3);border-radius:18px;padding:14px}.qa h3{color:var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%))));font-size:16px;margin-bottom:8px}.qa textarea{width:100%;min-height:70px;background:var(--zbg,hsl(calc(211 + var(--dh,0)),73.6%,10.4%));border:1.5px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.35);border-radius:12px;color:var(--ztx,hsl(calc(210 + var(--dh,0)),57.1%,97.3%));font:inherit;font-size:15px;padding:9px 12px;outline:0;resize:vertical}.qa button{all:unset;cursor:pointer;margin-top:6px;padding:6px 16px;border-radius:12px;font-weight:900;font-size:13.5px;background:linear-gradient(135deg,var(--act,hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%)))),var(--ac-d,hsl(calc(197 + var(--dh,0)),100.0%,calc(41.0% + var(--dl,0%)))));color:hsl(calc(211 + var(--dh,0)),73.6%,10.4%)}.qa button.g{background:none;border:1px solid hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.5);color:var(--ac,hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%))));margin-inline-start:6px}.qa .q{border-top:1px solid rgba(var(--w,255,255,255),.08);padding:10px 0}.qa .q p{margin:0;font-size:14.5px;white-space:pre-wrap}.qa .a{margin:6px 14px 0 0;padding:6px 10px;border-radius:10px;background:hsla(calc(195 + var(--dh,0)),100%,calc(50% + var(--dl,0%)),.08);font-size:14px;white-space:pre-wrap}.qa small{color:hsl(calc(208 + var(--dh,0)),28.6%,61.0%);font-size:11.5px}.qa .m{color:hsl(calc(208 + var(--dh,0)),39.8%,75.9%);font-size:13.5px}';document.head.appendChild(s)}
  function render(i){
    css(); var host=document.getElementById('lessonContent'); if(!host||!host.querySelector('.lesson-body'))return;
    if(box&&box.parentNode)box.remove();
    box=document.createElement('section');box.className='qa';box.innerHTML='<h3>💬 پرسیار و وەڵام</h3><div class="m">چاوەڕێ بکە...</div>';
    host.appendChild(box);
    ZCloud.user().then(function(u){
      return ZCloud.sb.from('questions').select('id,body,created_at,user_id').eq('course',cid).eq('lesson',i).order('created_at',{ascending:false}).limit(30).then(function(r){
        if(r.error)throw r.error; var qs=r.data||[]; var ids=qs.map(function(q){return q.id});
        var p=ids.length?ZCloud.sb.from('answers').select('id,question_id,body,created_at').in('question_id',ids).order('created_at').then(function(a){return a.data||[]}):Promise.resolve([]);
        return p.then(function(as){draw(i,u,qs,as)});
      });
    }).catch(function(e){box.innerHTML='<h3>💬 پرسیار و وەڵام</h3><div class="m">نەتوانرا بار بکرێت: '+esc(e.message||e)+'</div>'});
  }
  function draw(i,u,qs,as){
    var h='<h3>💬 پرسیار و وەڵام</h3>';
    h+=u?'<textarea id="qaT" maxlength="1000" placeholder="پرسیارێکت هەیە لەسەر ئەم وانەیە؟"></textarea><button id="qaS">ناردن</button>':'<div class="m">بۆ پرسیارکردن و وەڵامدانەوە <a href="account.html" style="color:var(--ac,hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%))))">بچۆ ژوورەوە</a>.</div>';
    if(!qs.length) h+='<div class="m" style="margin-top:8px">هێشتا پرسیار نییە. یەکەم بە.</div>';
    qs.forEach(function(q){
      h+='<div class="q"><p>'+esc(q.body)+'</p><small>'+new Date(q.created_at).toLocaleDateString('ckb')+'</small>';
      as.filter(function(a){return a.question_id===q.id}).forEach(function(a){h+='<div class="a">'+esc(a.body)+'</div>'});
      if(u) h+='<div><button class="g" data-r="'+q.id+'">وەڵامدانەوە</button>'+(q.user_id===u.id?'<button class="g" data-d="'+q.id+'">سڕینەوە</button>':'')+'</div>';
      h+='</div>';
    });
    box.innerHTML=h;
    var s=box.querySelector('#qaS'); if(s) s.onclick=function(){var t=box.querySelector('#qaT').value.trim(); if(t.length<3)return; s.disabled=true;
      ZCloud.sb.from('questions').insert({course:cid,lesson:i,body:t}).then(function(r){if(r.error)alert('هەڵە: '+r.error.message);render(i)})};
    [].forEach.call(box.querySelectorAll('[data-r]'),function(b){b.onclick=function(){var t=prompt('وەڵامەکەت:'); if(!t||t.trim().length<2)return;
      ZCloud.sb.from('answers').insert({question_id:+b.dataset.r,body:t.trim()}).then(function(r){if(r.error)alert('هەڵە: '+r.error.message);render(i)})}});
    [].forEach.call(box.querySelectorAll('[data-d]'),function(b){b.onclick=function(){if(!confirm('دڵنیایت؟'))return;
      ZCloud.sb.from('questions').delete().eq('id',+b.dataset.d).then(function(){render(i)})}});
  }
  var host=document.getElementById('lessonContent');
  new MutationObserver(function(){ if(typeof currentLesson==='undefined'||currentLesson<0)return; if(host.querySelector('.qa'))return; if(!host.querySelector('.lesson-body'))return; render(currentLesson)}).observe(host,{childList:true});
})();
