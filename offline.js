/* دابەزاندنی کۆرسەکان بۆ خوێندنەوەی بێ ئینتەرنێت (کاشێکی جیا کە لەگەڵ نوێکردنەوەدا ناسڕێتەوە) */
(function(){
  var C=[['html','🌐 HTML'],['css','🎨 CSS'],['javascript','⚡ JavaScript'],['python','🐍 Python'],['sql','🗄️ SQL'],['php','🐘 PHP'],['computer','🖥️ کۆمپیوتەر'],['ai','🧠 زیرەکی دەستکرد'],['network','📡 تۆڕ و ئینتەرنێت']];
  var BASE=['course.html','course.js','course.css','extra.js','exercises.js','miniprojects.js','runner.js','header.js','header.css','tabbar.js','tabbar.css','aurora.css','theme.js'];
  var $=function(i){return document.getElementById(i)}, SIZES={};
  function files(id){return ['courses/'+id+'.md','courses/proj-'+id+'.md']}
  function say(t){$('msg').textContent=t}
  function size(id){var n=0;files(id).forEach(function(f){n+=SIZES[f]||0});return n?Math.ceil(n/1024)+' KB':'قەبارە نەزانراوە'}
  function btn(text,cls,fn){var b=document.createElement('button');b.type='button';b.className='b '+cls;b.textContent=text;b.onclick=fn;return b}
  function card(c,has){
    var d=document.createElement('div');d.className='card';
    var h=document.createElement('h3');h.textContent=c[1];var s=document.createElement('small');s.textContent='وانەکان و پڕۆژە · '+size(c[0]);
    var r=document.createElement('div');r.className='row';
    if(has){var a=document.createElement('a');a.className='b';a.href='course.html?c='+c[0];a.textContent='خوێندنەوە';r.appendChild(a);r.appendChild(btn('سڕینەوە','d',function(){remove(c)}))}
    else r.appendChild(btn('📥 دابەزاندن','',function(){download(c,this)}));
    d.appendChild(h);d.appendChild(s);d.appendChild(r);return d;
  }
  function draw(){
    return caches.open('zt-offline').then(function(cache){
      return Promise.all(C.map(function(c){return cache.match(files(c[0])[0]).then(function(m){return !!m})}));
    }).then(function(have){
      $('have').textContent='';$('all').textContent='';
      C.forEach(function(c,i){$(have[i]?'have':'all').appendChild(card(c,have[i]))});
      if(have.indexOf(true)<0){var p=document.createElement('p');p.className='sub';p.textContent='هێشتا هیچ کۆرسێکت دانەبەزاندووە.';$('have').appendChild(p)}
    });
  }
  function download(c,b){
    b.disabled=true;say('دادەبەزێت...');
    caches.open('zt-offline').then(function(cache){return cache.addAll(files(c[0]).concat(BASE))})
      .then(function(){say(c[1]+' دابەزێنرا ✅');return draw()})
      .catch(function(){b.disabled=false;say('دانەبەزی. ئینتەرنێتەکەت بپشکنە.')});
  }
  function remove(c){
    caches.open('zt-offline').then(function(cache){return Promise.all(files(c[0]).map(function(f){return cache.delete(f)}))})
      /* کاشی گشتیش پاک دەکرێتەوە */
      .then(function(){return caches.keys()}).then(function(keys){return Promise.all(keys.map(function(k){return caches.open(k).then(function(x){return Promise.all(files(c[0]).map(function(f){return x.delete(f)}))})}))})
      .then(function(){say(c[1]+' سڕایەوە');return draw()});
  }
  if(!window.caches||!navigator.serviceWorker){say('ئەم وێبگەڕە خوێندنەوەی ئۆفلاین پشتگیری ناکات.');return}
  fetch('courses/sizes.json').then(function(r){return r.json()}).then(function(s){SIZES=s}).catch(function(){}).then(draw);
})();
