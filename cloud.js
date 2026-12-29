/* پەیوەندی بە Supabase: هەژمار، هاوکاتکردنی پێشکەوتن، پرسیار و وەڵام.
   تەنها کلیلی گشتی لێرەیە؛ ئاسایش لە سیاسەتەکانی RLS ی داتابەیسدایە. */
(function(){
  if(window.ZCloud) return;
  var URL_='https://zmokluibqbxhfuxtfjkx.supabase.co', KEY='sb_publishable_NBBgKyQkJZCnXbteUzjFmg_nTxtWXTE';
  var Z={ready:null,sb:null};
  Z.ready=new Promise(function(res,rej){
    if(window.supabase) return res();
    var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload=res;s.onerror=function(){rej(new Error('نەتوانرا پەیوەندی بکرێت'))};document.head.appendChild(s);
  }).then(function(){Z.sb=window.supabase.createClient(URL_,KEY,{auth:{persistSession:true,autoRefreshToken:true}});return Z.sb});
  Z.user=function(){return Z.ready.then(function(sb){return sb.auth.getSession()}).then(function(r){return r.data.session?r.data.session.user:null})};
  var RX=/^(course:|ztComputer|programmingHTML|zt-cert-name|zt-avatar|zt-activity|zt-quizbest|zt-lib-fav|zt-time|zt-answers|zt-quizlog|zt-goals|zt-last|zt-notes|zt-typing)/;
  Z.local=function(){var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(RX.test(k))o[k]=localStorage.getItem(k)}return o};
  function merge(a,b){ /* پێشکەوتن: یەکخستنی وانە تەواوکراوەکان */
    var o=Object.assign({},b); if(o['course:html']&&window.ZTmigrate) o['course:html']=ZTmigrate(o['course:html']);
    Object.keys(a).forEach(function(k){
      if(k==='course:html'&&window.ZTmigrate){a[k]=ZTmigrate(a[k]);if(k in o)o[k]=ZTmigrate(o[k])}
      if(!(k in o)){o[k]=a[k];return}
      try{var x=JSON.parse(a[k]),y=JSON.parse(o[k]);
        if(k==='zt-lib-fav'){Object.keys(x).forEach(function(i){if(!y[i]||x[i][1]>y[i][1])y[i]=x[i]});o[k]=JSON.stringify(y);return}
        if(k==='zt-notes'){Object.keys(x).forEach(function(i){if(!y[i]||x[i].t>y[i].t)y[i]=x[i]});o[k]=JSON.stringify(y);return}
        if(k==='zt-typing'){Object.keys(x).forEach(function(i){y[i]=Math.max(x[i],y[i]||0)});o[k]=JSON.stringify(y);return}
        if(k==='zt-goals'||k==='zt-last'){if((x.t||0)>(y.t||0))o[k]=a[k];return}
        if(k==='zt-answers'){Object.keys(x).forEach(function(d){y[d]=!y[d]||x[d][0]>y[d][0]?x[d]:y[d]});o[k]=JSON.stringify(y);return}
        if(k==='zt-activity'||k==='zt-quizbest'||k==='zt-time'){Object.keys(x).forEach(function(d){y[d]=Math.max(x[d],y[d]||0)});o[k]=JSON.stringify(y);return}
        if(x&&y&&Array.isArray(x.done)&&Array.isArray(y.done)){var s={};x.done.concat(y.done).forEach(function(n){s[n]=1});y.done=Object.keys(s).map(Number).sort(function(p,q){return p-q});if(x.last!=null)y.last=x.last;o[k]=JSON.stringify(y)}
        else if(Array.isArray(x)&&Array.isArray(y)){var t={};x.concat(y).forEach(function(n){t[JSON.stringify(n)]=n});o[k]=JSON.stringify(Object.keys(t).map(function(q){return t[q]}))}
      }catch(e){}
    });return o;
  }
  /* ئەوەی بەکارهێنەر تازە لەم ئامێرە گۆڕیویەتی (وەک وێنە یان لابردنی نیشانەی تەواوکردن) نابێت کۆنەکە بیگەڕێنێتەوە */
  var dirty={}, synced=false, applying=false;
  Z.sync=function(){
    return Z.user().then(function(u){ if(!u) throw new Error('سەرەتا بچۆ ژوورەوە');
      return Z.sb.from('progress').select('data').eq('user_id',u.id).maybeSingle().then(function(r){
        if(r.error) throw r.error;
        var all=merge(Z.local(),(r.data&&r.data.data)||{});
        var changed=dirty; dirty={};
        /* تەنها دوای یەکەم هاوکاتکردن، چونکە ئەوکاتە ئامێرەکە داتای سێرڤەری هەیە */
        if(synced) Object.keys(changed).forEach(function(k){var v=localStorage.getItem(k);if(v!==null)all[k]=v});
        applying=true;
        Object.keys(all).forEach(function(k){if(RX.test(k))localStorage.setItem(k,all[k])});
        applying=false;
        return Z.sb.from('progress').upsert({user_id:u.id,data:all,updated_at:new Date().toISOString()}).then(function(w){if(w.error){Object.assign(dirty,changed);throw w.error}synced=true;return Object.keys(all).length});
      });
    });
  };
  /* خۆتۆمارکردن و چوونەژوورەوە (بێ ئیمەیڵی دووپاتکردنەوە) */
  function tr(m){m=String(m||'');if(/invalid login/i.test(m))return 'ئیمەیڵ یان پاسۆرد هەڵەیە';if(/rate limit/i.test(m))return 'هەوڵی زۆر. دواتر هەوڵ بدەرەوە';if(/failed to fetch|network/i.test(m))return 'ئینتەرنێت نییە';return m}
  Z.signIn=function(email,pw){return Z.ready.then(function(sb){return sb.auth.signInWithPassword({email:email,password:pw})}).then(function(r){if(r.error)throw new Error(tr(r.error.message));try{localStorage.setItem('zt-welcome-done','1')}catch(e){}return r.data.user})};
  Z.signUp=function(name,email,pw){
    return fetch(URL_+'/functions/v1/signup',{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify({email:email,password:pw,name:name})})
      .then(function(r){return r.json().then(function(j){return {s:r.status,j:j}})})
      .then(function(x){ if(x.s==409){var e=new Error(x.j.error);e.exists=true;throw e} if(x.s>=400)throw new Error(x.j.error||'هەڵە'); return Z.signIn(email,pw)});
  };
  Z.tr=tr;
  window.ZCloud=Z;

  /* هاوکاتکردنی خۆکار: ئەگەر چووبیتە ژوورەوە، هەموو شتێک پاشەکەوت دەکرێت و لە هەر ئامێرێک دەگەڕێتەوە */
  var hasSess=false;
  try{for(var i=0;i<localStorage.length;i++){if(/^sb-.*-auth-token$/.test(localStorage.key(i)))hasSess=true}}catch(e){}
  if(hasSess){
    var t=null,busy=false;
    function push(){ if(busy)return; busy=true; Z.sync().catch(function(){}).then(function(){busy=false}) }
    try{
      var orig=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){ orig.call(this,k,v); if(this===localStorage&&RX.test(k)){if(!applying)dirty[k]=1;clearTimeout(t);t=setTimeout(push,2500)} };
    }catch(e){}
    /* کە ئینتەرنێت هاتەوە، پێشکەوتن هاوکات دەکرێتەوە */
    window.addEventListener('online',push);
    document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'){clearTimeout(t);push()} });
    var key='zt-autosync-'+location.pathname, before=JSON.stringify(Z.local());
    Z.sync().then(function(){
      /* ئەگەر داتای نوێ لە ئامێرێکی تر هاتبوو، یەکجار پەڕەکە نوێ دەکەینەوە */
      if(JSON.stringify(Z.local())!==before && !sessionStorage.getItem(key)){ sessionStorage.setItem(key,'1'); location.reload() }
    }).catch(function(){});
  }
})();
