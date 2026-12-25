(function(){
  var $=function(i){return document.getElementById(i)};
  var page=(new URLSearchParams(location.search).get('from')||'').slice(0,160);
  if(page) $('from').textContent='لە: '+page;
  function say(t){$('msg').textContent=t}
  ZCloud.user().then(function(u){ $(u?'form':'login').hidden=false }).catch(function(){say('نەتوانرا پەیوەندی بکرێت. ئینتەرنێت بپشکنە.')});
  $('send').onclick=function(){
    var t=$('body').value.trim(); if(t.length<3) return say('کێشەکە بنووسە');
    $('send').disabled=true;
    ZCloud.sb.from('reports').insert({page:page,body:t}).then(function(r){
      $('send').disabled=false;
      if(r.error) return say(/too many/.test(r.error.message)?'ئەمڕۆ ڕاپۆرتی زۆرت ناردووە. سبەی هەوڵ بدەرەوە.':'نەنێردرا. دووبارە هەوڵ بدەرەوە.');
      $('body').value=''; say('نێردرا ✅ سوپاس');
    });
  };
})();
