/* داشبۆردی فێربوون: هەموو ژمارەکان لە داتای ڕاستەقینەی بەکارهێنەرەوە دێن */
(function(){
  var box=document.getElementById('dash'); if(!box) return;
  var COURSES={html:['HTML',24],css:['CSS',12],javascript:['JavaScript',13],python:['Python',13],sql:['SQL',10],php:['PHP',10],ai:['زیرەکی دەستکرد',30],network:['تۆڕ',30],computer:['کۆمپیوتەر',30]};
  var QUIZ={programming:'پرۆگرامسازی',computer:'کۆمپیوتەر',ai:'زیرەکی دەستکرد',network:'تۆڕ'};
  var LEVEL={easy:'ئاسان',medium:'مامناوەند',advanced:'پێشکەوتوو'};
  function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
  function day(n){var d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function sum(obj,days,i){var n=0;for(var k=0;k<days;k++){var v=obj[day(k)];if(v)n+=i===undefined?v:v[i]}return n}
  function dur(s){var m=Math.round(s/60);return m<60?m+' خولەک':Math.floor(m/60)+' کاتژمێر و '+(m%60)+' خولەک'}
  function bar(p){return '<span class="d-bar"><i style="width:'+Math.min(100,p)+'%"></i></span>'}
  function draw(){
    var done=0,total=0,rows=[];
    Object.keys(COURSES).forEach(function(id){
      var n=((get('course:'+id,{}).done)||[]).length, t=COURSES[id][1]; n=Math.min(n,t); done+=n; total+=t;
      rows.push({id:id,name:COURSES[id][0],n:n,t:t,p:Math.round(n/t*100)});
    });
    var time=get('zt-time',{}), secs=Object.keys(time).reduce(function(a,k){return a+time[k]},0);
    var ans=get('zt-answers',{}), at=0, ar=0; Object.keys(ans).forEach(function(k){at+=ans[k][0];ar+=ans[k][1]});
    var last=get('zt-last',null), log=get('zt-quizlog',[]).slice().sort(function(a,b){return a.t-b.t});
    var goals=get('zt-goals',{w:15,m:60}), act=get('zt-activity',{});

    var h='<h3 class="st">📊 داشبۆردی فێربوون</h3><div class="d-grid">'
      +'<div><b>'+done+'</b><span>وانەی تەواوکراو</span></div><div><b>'+(total-done)+'</b><span>وانەی ماوە</span></div>'
      +'<div><b>'+at+'</b><span>پرسیاری وەڵامدراوە'+(at?' ('+Math.round(ar/at*100)+'٪ ڕاست)':'')+'</span></div>'
      +'<div><b class="sm">'+dur(secs)+'</b><span>کاتی فێربوون</span></div></div>';
    if(last&&COURSES[last.c]||last&&/^proj-/.test(last.c))
      h+='<a class="d-card d-last" href="course.html?c='+esc(last.c)+'"><small>دوا وانەی خوێندراوە</small><b>'+esc(last.title)+'</b></a>';

    h+='<div class="d-card"><b>🎯 ئامانجەکان</b>';
    [['w','هەفتانە (٧ ڕۆژ)',7],['m','مانگانە (٣٠ ڕۆژ)',30]].forEach(function(g){
      var n=sum(act,g[2]), goal=goals[g[0]];
      h+='<div class="d-row"><span>'+g[1]+': '+n+' لە '+goal+(n>=goal?' 🎉':'')+'</span><span><button data-g="'+g[0]+'" data-v="-5" aria-label="کەمکردنەوەی ئامانج">−</button><button data-g="'+g[0]+'" data-v="5" aria-label="زیادکردنی ئامانج">+</button></span></div>'+bar(n/goal*100);
    });
    h+='<small>هەر وانە، وەڵامی ڕاست یان ئەرکێکی سەرکەوتوو یەک خاڵە.</small></div>';

    h+='<div class="d-card"><b>📚 ڕێژەی تەواوکردنی کۆرسەکان</b>'+rows.map(function(r){
      return '<a class="d-line" href="course.html?c='+r.id+'"><span>'+r.name+'</span><span>'+r.p+'٪ · '+(r.t-r.n)+' ماوە</span></a>'+bar(r.p)}).join('')+'</div>';

    /* بەهێزی و لاوازی: لە دوا ئەنجامی هەر بەش و ئاستێک */
    var latest={}; log.forEach(function(x){latest[x.c+'.'+x.l]=x});
    var cat={}; Object.keys(latest).forEach(function(k){var x=latest[k];var c=cat[x.c]||(cat[x.c]=[0,0]);c[0]+=x.s;c[1]+=x.n});
    var list=Object.keys(cat).map(function(c){return [QUIZ[c]||c,Math.round(cat[c][0]/cat[c][1]*100)]}).sort(function(a,b){return b[1]-a[1]});
    h+='<div class="d-card"><b>💪 خاڵە بەهێز و لاوازەکان</b>';
    if(!list.length) h+='<p>تاقیکردنەوەیەک تەواو بکە تا دەربکەوێت.</p>';
    else h+=list.map(function(r){return '<div class="d-line"><span>'+(r[1]>=70?'✅ ':'📌 ')+r[0]+(r[1]>=70?'':' — پێویستی بە مەشقە')+'</span><span>'+r[1]+'٪</span></div>'+bar(r[1])}).join('');
    h+='</div>';

    h+='<div class="d-card"><b>📈 ئەنجامی تاقیکردنەوەکان</b>';
    if(!log.length) h+='<p>هێشتا هیچ ئەنجامێک تۆمار نەکراوە.</p>';
    else h+='<div class="d-chart">'+log.slice(-10).map(function(x){var p=Math.round(x.s/x.n*100);
      return '<span title="'+esc((QUIZ[x.c]||x.c)+' · '+(LEVEL[x.l]||x.l)+' · '+x.d)+'"><em>'+p+'٪</em><i style="height:'+Math.max(4,p*0.8)+'px"></i></span>'}).join('')+'</div><small>دوا ١٠ تاقیکردنەوە، لە کۆنەوە بۆ نوێ (چەپ بۆ ڕاست).</small>';
    h+='</div>';
    box.innerHTML=h;
    [].forEach.call(box.querySelectorAll('button[data-g]'),function(b){b.onclick=function(){
      var g=get('zt-goals',{w:15,m:60}); g[b.dataset.g]=Math.max(5,g[b.dataset.g]+(+b.dataset.v)); g.t=Date.now(); set('zt-goals',g); draw();
    }});
  }
  draw(); window.addEventListener('pageshow',draw);
})();
