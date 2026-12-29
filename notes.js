/* تێبینی و دڵخوازەکان: zt-notes = {"کۆرس:وانە": {f, n, title, t}} */
(function(){
  var K='zt-notes';
  function all(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
  function put(id,title,ch){var a=all(),o=a[id]||{f:0,n:''};for(var k in ch)o[k]=ch[k];o.title=title;o.t=Date.now();a[id]=o;try{localStorage.setItem(K,JSON.stringify(a));return true}catch(e){return false}}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
  function mount(c,i,title,slot){
    if(!slot)return;
    var id=c+':'+i,o=all()[id]||{f:0,n:''};
    slot.innerHTML='<div style="margin:18px 0;padding:12px 14px;border-radius:18px;border:1px solid rgba(127,127,127,.3);background:rgba(127,127,127,.08)">'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between"><button type="button" class="action-btn secondary" data-fav></button><a href="notes.html" style="color:inherit;font-size:13px">هەموو تێبینییەکانم ←</a></div>'
      +'<label style="display:block;margin-top:8px;font-weight:700">📝 تێبینی من<textarea rows="3" maxlength="2000" placeholder="لێرە بنووسە، خۆی پاشەکەوت دەبێت..." style="width:100%;margin-top:4px;padding:10px 12px;border-radius:14px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;font:inherit;font-size:16px;resize:vertical;box-sizing:border-box"></textarea></label><small aria-live="polite" style="opacity:.7"></small></div>';
    var b=slot.querySelector('[data-fav]'),ta=slot.querySelector('textarea'),st=slot.querySelector('small');
    function draw(){b.textContent=o.f?'★ لە دڵخوازەکاندایە':'☆ زیادکردن بۆ دڵخواز';b.setAttribute('aria-pressed',!!o.f)}
    ta.value=o.n||'';draw();
    b.onclick=function(){o.f=o.f?0:1;put(id,title,{f:o.f});draw()};
    ta.oninput=function(){o.n=ta.value;st.textContent=put(id,title,{n:ta.value})?'✓ پاشەکەوت کرا':'⚠️ پاشەکەوت نەکرا'};
  }
  function list(box,tabs){
    var mode='all';
    function draw(){
      var a=all(),ids=Object.keys(a).filter(function(k){var o=a[k];return mode==='f'?o.f:mode==='n'?o.n:(o.f||o.n)}).sort(function(x,y){return a[y].t-a[x].t});
      box.textContent='';
      if(!ids.length){box.appendChild(el('div','cd','هێشتا هیچ نییە. وانەیەک بکەرەوە و دوگمەی ☆ دابگرە یان تێبینی بنووسە.'));var go=el('a','btn','📘 بڕۆ بۆ وانەکان');go.href='programming.html';box.appendChild(go);return}
      ids.forEach(function(k){var o=a[k],p=k.split(':'),d=el('div','cd nt');
        d.appendChild(el('h3','',(o.f?'★ ':'')+o.title));
        d.appendChild(el('small','',p[0].replace('proj-','پڕۆژە · ').toUpperCase()+' · وانەی '+(+p[1]+1)));
        if(o.n)d.appendChild(el('p','',o.n));
        var r=el('div','row'),l=el('a','btn','بیکەرەوە ←');l.href='course.html?c='+encodeURIComponent(p[0])+'&l='+(+p[1]+1);
        var x=el('button','btn','🗑️ سڕینەوە');x.onclick=function(){if(confirm('ئەم تێبینی و دڵخوازە بسڕدرێتەوە؟')){put(k,o.title,{f:0,n:''});draw()}};
        r.appendChild(l);r.appendChild(x);d.appendChild(r);box.appendChild(d)});
    }
    tabs.onclick=function(e){var b=e.target.closest('[data-t]');if(!b)return;mode=b.dataset.t;tabs.querySelectorAll('.btn').forEach(function(q){q.classList.toggle('on',q===b)});draw()};
    addEventListener('pageshow',draw);
    draw();
  }
  window.ZTN={mount:mount,list:list};
})();
