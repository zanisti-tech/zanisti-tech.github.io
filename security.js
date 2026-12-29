/* تاقیکردنەوەی پاسۆرد و پرسیارەکانی ئەمنیەت (هیچ شتێک نانێردرێت) */
(function(){
  var pw=document.getElementById('pw'),out=document.getElementById('pwr');
  pw.addEventListener('input',function(){
    var v=pw.value;if(!v){out.textContent='';return}
    var types=[/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].filter(function(r){return r.test(v)}).length;
    var common=/^(123456|12345678|123456789|password|qwerty|111111|abc123|iloveyou)\d*!*$/i.test(v)||/^(.)\1+$/.test(v);
    var r;
    if(common)r='🔴 زۆر لاوازە: لە باوترین پاسۆردەکانە.';
    else if(v.length<8)r='🔴 لاوازە: زۆر کورتە.';
    else if(v.length<12||types<2)r='🟡 مامناوەندە: درێژتری بکە و جۆری جیاواز تێکەڵ بکە.';
    else r='🟢 باشە: درێژ و تێکەڵە. تەنها لە یەک شوێن بەکاریبهێنە.';
    out.textContent=r;
  });
  /* [پرسیار, فێڵە؟, ڕوونکردنەوە] */
  var Q=[
    ['نامەیەک: «پیرۆزە! ئایفۆنێکت بردەوە، لەم لینکە زانیاری بانکیت بنووسە».',1,'دیاری بێ هۆ لەگەڵ داوای زانیاری بانک نیشانەی ڕوونی فێڵە.'],
    ['تۆ خۆت داوای گۆڕینی پاسۆردت کرد و یەکسەر ئیمەیڵێک لە ماڵپەڕە ڕاستەکەوە هات.',0,'چونکە خۆت داوات کردووە و ناونیشانەکە ڕاستە، ئاساییە. هەر دەبێت ناونیشانەکە بپشکنیت.'],
    ['هاوڕێیەک نامەی ناردووە: «کۆدێک بۆ مۆبایلەکەت هات، بۆم بنێرە».',1,'ئەمە باوترین ڕێگای دزینی هەژمارە. ڕەنگە هەژماری هاوڕێکەت هاک کرابێت. پەیوەندی تەلەفۆنی پێوە بکە.'],
    ['لینکێک: paypa1-secure-login.com داوای چوونەژوورەوە دەکات.',1,'«paypa1» بە ژمارە ١ نووسراوە، نەک پیتی l. ماڵپەڕی ساختەیە.'],
    ['مۆبایلەکەت لە ڕێکخستنەکاندا دەڵێت نوێکردنەوەی سیستەم بەردەستە.',0,'نوێکردنەوە لە ڕێکخستنەکانی خودی مۆبایلەوە ئاساییە و پێویستە.'],
    ['پەنجەرەیەک لە ماڵپەڕێکدا: «مۆبایلەکەت ڤایرۆسی هەیە! ئێستا ئەم بەرنامەیە دابەزێنە».',1,'ماڵپەڕ ناتوانێت مۆبایلەکەت بپشکنێت. پەڕەکە دابخە.']
  ];
  var box=document.getElementById('qz'),done=0,good=0,score=document.createElement('p');score.setAttribute('aria-live','polite');
  Q.forEach(function(q,i){
    var d=document.createElement('div');d.className='cd qb';
    var p=document.createElement('p');p.style.margin='0';p.textContent=(i+1)+'. '+q[0];d.appendChild(p);
    var r=document.createElement('div');r.className='row';var m=document.createElement('div');
    [['🚨 فێڵە',1],['✅ ئاساییە',0]].forEach(function(o){var b=document.createElement('button');b.className='btn';b.textContent=o[0];b.dataset.v=o[1];
      b.onclick=function(){r.querySelectorAll('button').forEach(function(x){x.disabled=true;if(+x.dataset.v===q[1])x.classList.add('r')});var ok=o[1]===q[1];if(!ok)b.classList.add('w');else good++;done++;m.textContent=(ok?'ڕاستە. ':'نەخێر. ')+q[2];if(done===Q.length)score.textContent='ئەنجام: '+good+' لە '+Q.length};
      r.appendChild(b)});
    d.appendChild(r);d.appendChild(m);box.appendChild(d)});
  box.appendChild(score);
})();
