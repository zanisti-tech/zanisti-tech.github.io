(function(){
  var IDX=[], active='all';
  var q=document.getElementById('q'), res=document.getElementById('results'), cnt=document.getElementById('count'), clr=document.getElementById('clr');
  function norm(s){
    return String(s||'').toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u200c\u200d]/g,'')
      .replace(/ي|ێ/g,'ی').replace(/ك/g,'ک').replace(/ھ|ه/g,'ە').replace(/ۆ/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/ڤ/g,'ف').replace(/ڕ/g,'ر')
      .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)});
  }
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function hl(text,words){
    // highlight on the original text using a loose, normalized comparison, char by char
    var n=''; var map=[]; 
    for(var i=0;i<text.length;i++){var c=norm(text[i]); for(var k=0;k<c.length;k++){n+=c[k];map.push(i)}}
    var mark=new Array(text.length).fill(false);
    words.forEach(function(w){ if(!w) return; var p=0; while((p=n.indexOf(w,p))>-1){ for(var k=p;k<p+w.length;k++) mark[map[k]]=true; p+=w.length; } });
    var out='',on=false;
    for(var j=0;j<text.length;j++){ if(mark[j]&&!on){out+='<mark>';on=true} if(!mark[j]&&on){out+='</mark>';on=false} out+=esc(text[j]); }
    return out+(on?'</mark>':'');
  }
  function snippet(x,words){
    var n=norm(x), pos=-1;
    for(var i=0;i<words.length;i++){ var p=n.indexOf(words[i]); if(p>-1&&(pos<0||p<pos)) pos=p; }
    if(pos<0) return x.slice(0,110);
    var s=Math.max(0,pos-35), e=Math.min(x.length,pos+95);
    return (s>0?'… ':'')+x.slice(s,e)+(e<x.length?' …':'');
  }
  function run(){
    var raw=q.value.trim(); clr.style.display=raw?'block':'none';
    if(raw.length<2){ show(); return; }
    var words=norm(raw).split(/\s+/).filter(Boolean);
    var out=[];
    IDX.forEach(function(d){
      if(active!=='all' && d.c!==active) return;
      var t=d._t, x=d._x, sc=0, ok=true;
      words.forEach(function(w){
        var s=0;
        if(t.indexOf(w)>-1) s+=10; if(d._c.indexOf(w)>-1) s+=3; if(x.indexOf(w)>-1) s+=2;
        if(!s) ok=false; sc+=s;
      });
      if(ok) out.push({d:d,s:sc});
    });
    out.sort(function(a,b){return b.s-a.s});
    cnt.textContent=out.length? (out.length+' ئەنجام'):'';
    if(!out.length){ res.innerHTML='<div class="hint">😕 هیچ ئەنجامێک نەدۆزرایەوە.<br>وشەیەکی تر یان کورتتر تاقی بکەرەوە.</div>'; return; }
    res.innerHTML=out.slice(0,40).map(function(r){
      var d=r.d;
      return '<a class="res" href="course.html?c='+d.c+'&l='+(d.i+1)+'"><small>'+esc(d.cn)+'</small><small class="n">وانەی '+(d.i+1)+'</small>'
       +'<h3>'+hl(d.t,words)+'</h3><p>'+hl(snippet(d.x,words),words)+'</p></a>';
    }).join('');
  }
  function show(){
    cnt.textContent='';
    var S=['Flexbox','فۆڕم','گۆڕاو','IP','داتابەیس','Wi-Fi','فەنکشن','AI'];
    res.innerHTML='<div class="hint">لە هەموو وانەکاندا دەگەڕێت.<div class="sugg">'+S.map(function(s){return '<button>'+s+'</button>'}).join('')+'</div></div>';
    [].forEach.call(res.querySelectorAll('.sugg button'),function(b){b.onclick=function(){q.value=b.textContent;run()}});
  }
  function chips(){
    var names={all:'هەموو',html:'HTML',css:'CSS',javascript:'JavaScript',python:'Python',sql:'SQL',php:'PHP',ai:'AI',network:'تۆڕ'};
    var h=''; for(var k in names) h+='<button class="chip'+(k===active?' on':'')+'" data-k="'+k+'">'+names[k]+'</button>';
    document.getElementById('chips').innerHTML=h;
    [].forEach.call(document.querySelectorAll('.chip'),function(b){b.onclick=function(){active=b.dataset.k;chips();run()}});
  }
  clr.onclick=function(){q.value='';run();q.focus()};
  q.addEventListener('input',run);
  chips(); show();
  fetch('search-index.json').then(function(r){return r.json()}).then(function(j){
    IDX=j; IDX.forEach(function(d){d._t=norm(d.t);d._x=norm(d.x);d._c=norm(d.cn)});
    var p=new URLSearchParams(location.search).get('q'); if(p){q.value=p;run()} else if(matchMedia('(min-width:700px)').matches) q.focus();
  }).catch(function(){res.innerHTML='<div class="hint">⚠️ نەتوانرا ئیندێکس بار بکرێت.</div>'});
})();
