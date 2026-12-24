/* ڕۆژە بەردەوامەکان، ئامانجی ڕۆژانە و هەڵەکان (هەمووی لەسەر ئامێرەکە) */
(function(){
  var GOAL=3;
  function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function day(n){var d=new Date();d.setDate(d.getDate()-(n||0));return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  var X=window.ZTX={
    point:function(id){ /* هەر کارێک تەنها جارێک لە ڕۆژێکدا دەژمێردرێت */
      var t=day(), seen=get('zt-seen',{}); if(seen.d!==t) seen={d:t,ids:{}};
      if(seen.ids[id]) return; seen.ids[id]=1; set('zt-seen',seen);
      var a=get('zt-activity',{}); a[t]=(a[t]||0)+1; set('zt-activity',a); X.card();
    },
    streak:function(){var a=get('zt-activity',{}), i=a[day()]?0:1, n=0; while(a[day(i)]){n++;i++} return n},
    today:function(){return get('zt-activity',{})[day()]||0},
    wrong:function(){return get('zt-wrong',[])},
    tally:function(right){ /* ژمارەی پرسیارە وەڵامدراوەکان: {ڕۆژ:[هەموو,ڕاست]} */
      var a=get('zt-answers',{}), t=day(), v=a[t]||[0,0]; a[t]=[v[0]+1,v[1]+(right?1:0)]; set('zt-answers',a);
    },
    answer:function(c,l,q,right){
      X.tally(right);
      var w=X.wrong().filter(function(x){return !(x[0]===c&&x[1]===l&&x[2]===q)});
      if(right) X.point('q:'+c+':'+l+':'+q); else w.push([c,l,q]);
      set('zt-wrong',w.slice(-200));
    },
    card:function(){
      var el=document.getElementById('ztStreak'); if(!el) return;
      var n=X.today(), s=X.streak(), w=X.wrong().length;
      el.innerHTML='<div class="st-top"><span class="st-fire">🔥</span><div><b>'+s+' ڕۆژی بەردەوام</b><small>'+(n>=GOAL?'ئامانجی ئەمڕۆ تەواو بوو 🎉':'ئامانجی ئەمڕۆ: '+n+' لە '+GOAL)+'</small></div></div>'
        +'<div class="st-bar"><i style="width:'+Math.min(100,n/GOAL*100)+'%"></i></div>'
        +'<small class="st-hint">هەر وانەیەکی تەواوکراو، وەڵامی ڕاست یان ئەرکی سەرکەوتوو یەک خاڵە.</small>'
        +(w?'<a href="review.html">🔁 '+w+' پرسیار چاوەڕێی پێداچوونەوەن ←</a>':'')
        +'<a href="profile.html#dash">📊 داشبۆردی فێربوون ←</a>';
    }
  };
  /* کاتی فێربوون: تەنها کاتێک پەڕەی فێربوون دیارە و بەکارهێنەر چالاکە */
  if(/(course|review|quizzes)\.html/.test(location.pathname)){
    var seenAt=Date.now();
    ['pointerdown','scroll','keydown','touchstart'].forEach(function(n){addEventListener(n,function(){seenAt=Date.now()},{passive:true,capture:true})});
    setInterval(function(){
      if(document.visibilityState!=='visible'||Date.now()-seenAt>120000) return;
      var a=get('zt-time',{}), t=day(); a[t]=(a[t]||0)+15; set('zt-time',a);
    },15000);
  }
  if(document.readyState!=='loading') X.card(); else document.addEventListener('DOMContentLoaded',X.card);
  window.addEventListener('pageshow',X.card);
})();
