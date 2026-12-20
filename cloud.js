/* پەیوەندی بە Supabase: هەژمار، هاوکاتکردنی پێشکەوتن، پرسیار و وەڵام.
   تەنها کلیلی گشتی لێرەیە؛ ئاسایش لە سیاسەتەکانی RLS ی داتابەیسدایە. */
(function(){
  var URL_='https://zmokluibqbxhfuxtfjkx.supabase.co', KEY='sb_publishable_NBBgKyQkJZCnXbteUzjFmg_nTxtWXTE';
  var Z={ready:null,sb:null};
  Z.ready=new Promise(function(res,rej){
    if(window.supabase) return res();
    var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload=res;s.onerror=function(){rej(new Error('نەتوانرا پەیوەندی بکرێت'))};document.head.appendChild(s);
  }).then(function(){Z.sb=window.supabase.createClient(URL_,KEY,{auth:{persistSession:true,autoRefreshToken:true}});return Z.sb});
  Z.user=function(){return Z.ready.then(function(sb){return sb.auth.getSession()}).then(function(r){return r.data.session?r.data.session.user:null})};
  var RX=/^(course:|ztComputer|programmingHTML|zt-cert-name|zt-avatar)/;
  Z.local=function(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(RX.test(k))o[k]=localStorage.getItem(k)}return o};
  function merge(a,b){ /* پێشکەوتن: یەکخستنی وانە تەواوکراوەکان */
    var o=Object.assign({},b);
    Object.keys(a).forEach(function(k){
      if(!(k in o)){o[k]=a[k];return}
      try{var x=JSON.parse(a[k]),y=JSON.parse(o[k]);
        if(x&&y&&Array.isArray(x.done)&&Array.isArray(y.done)){var s={};x.done.concat(y.done).forEach(function(n){s[n]=1});y.done=Object.keys(s).map(Number).sort(function(p,q){return p-q});if(x.last!=null)y.last=x.last;o[k]=JSON.stringify(y)}
        else if(Array.isArray(x)&&Array.isArray(y)){var t={};x.concat(y).forEach(function(n){t[JSON.stringify(n)]=n});o[k]=JSON.stringify(Object.keys(t).map(function(q){return t[q]}))}
      }catch(e){}
    });return o;
  }
  Z.sync=function(){
    return Z.user().then(function(u){ if(!u) throw new Error('سەرەتا بچۆ ژوورەوە');
      return Z.sb.from('progress').select('data').eq('user_id',u.id).maybeSingle().then(function(r){
        if(r.error) throw r.error;
        var all=merge(Z.local(),(r.data&&r.data.data)||{});
        Object.keys(all).forEach(function(k){if(RX.test(k))localStorage.setItem(k,all[k])});
        return Z.sb.from('progress').upsert({user_id:u.id,data:all,updated_at:new Date().toISOString()}).then(function(w){if(w.error)throw w.error;return Object.keys(all).length});
      });
    });
  };
  window.ZCloud=Z;
})();
