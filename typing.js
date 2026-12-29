/* ڕاهێنانی کیبۆرد */
(function(){
  var SETS={
    w:['وشەکان',['the cat sat on the mat and looked at the sun','code is like a recipe that a computer can follow','practice a little every day and you will get better','the keyboard and the mouse are input devices','a good password is long and hard to guess','open the file then save your work before you close it']],
    s:['هێماکان',['{ } [ ] ( ) < > ; : = + - * /','a = [1, 2, 3]; b = {x: 4};','if (x >= 10 && y != 0) { }','"name": "Sara", "age": 20','# @ $ % & _ | \\ ! ? ~ ^','<a href="#top">up</a>']],
    c:['کۆد',['<h1>Hello World</h1>','body { color: blue; margin: 0; }','const name = "Ali"; console.log(name);','for i in range(5): print(i)','SELECT name FROM users WHERE age > 18;','<?php echo "Hello"; ?>']]
  };
  var $=function(i){return document.getElementById(i)},inp=$('inp'),tx=$('tx');
  var lv='w',n=0,target='',t0=0,keys=0,errs=0,prev='',done=false,timer=null;
  function best(){try{return JSON.parse(localStorage.getItem('zt-typing'))||{}}catch(e){return {}}}
  function norm(s){return s.replace(/[\u201C\u201D]/g,'"').replace(/[\u2018\u2019]/g,"'").replace(/\u2014/g,'--').replace(/\u00a0/g,' ')}
  function paint(v){tx.textContent='';for(var i=0;i<target.length;i++){var s=document.createElement('span');s.textContent=target[i];if(i<v.length)s.className=v[i]===target[i]?'ok':'no';else if(i===v.length)s.className='cur';tx.appendChild(s)}}
  function stats(v){var ok=0;for(var i=0;i<v.length;i++)if(v[i]===target[i])ok++;var min=t0?(Date.now()-t0)/60000:0;var w=min>0.02?Math.round(ok/5/min):0,a=keys?Math.round((keys-errs)/keys*100):100;$('wpm').textContent=w;$('acc').textContent=a+'%';return {w:w,a:a}}
  function start(){var list=SETS[lv][1];target=list[n%list.length];t0=0;keys=0;errs=0;prev='';done=false;clearInterval(timer);inp.value='';inp.readOnly=false;paint('');stats('');$('res').textContent='';var b=best()[lv];$('best').textContent=b?b:'–'}
  inp.addEventListener('input',function(){
    if(done)return;var v=norm(inp.value).slice(0,target.length);
    if(!t0&&v){t0=Date.now();timer=setInterval(function(){stats(norm(inp.value).slice(0,target.length))},1000)}
    for(var i=prev.length;i<v.length;i++){keys++;if(v[i]!==target[i])errs++}
    prev=v;paint(v);var s=stats(v);
    if(v===target){done=true;clearInterval(timer);inp.readOnly=true;var b=best(),msg='✅ تەواو! '+s.w+' وشە لە خولەکێک، وردی '+s.a+'%.';
      if(s.a<90)msg+=' سەرەتا وردی بەرز بکەرەوە (٩٠% یان زیاتر)، پاشان خێرایی.';
      else if(s.w>(b[lv]||0)){b[lv]=s.w;try{localStorage.setItem('zt-typing',JSON.stringify(b))}catch(e){}$('best').textContent=s.w;msg+=' 🏆 ڕیکۆردی نوێ!'}
      $('res').textContent=msg}
    else if(v.length===target.length)$('res').textContent='هەڵەکان (سوور) بسڕەوە و چاکیان بکە.';
  });
  Object.keys(SETS).forEach(function(k){var b=document.createElement('button');b.className='btn'+(k===lv?' on':'');b.textContent=SETS[k][0];b.onclick=function(){lv=k;n=0;$('lv').querySelectorAll('.btn').forEach(function(q){q.classList.toggle('on',q===b)});start();inp.focus()};$('lv').appendChild(b)});
  $('next').onclick=function(){n++;start();inp.focus()};
  start();
})();
