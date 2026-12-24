/* پۆرتفۆلیۆی فێرخواز. هەموو دەقی بەکارهێنەر بە textContent پیشان دەدرێت. */
(function(){
  var app=document.getElementById('app'), slug=new URLSearchParams(location.search).get('u');
  var NAMES={html:'پۆرتفۆلیۆی HTML',css:'لاندینگ پەیج بە CSS',javascript:'ئەپی To-Do بە JavaScript',python:'بەڕێوەبەری نمرە بە Python',sql:'داتابەیسی کتێبخانە بە SQL',php:'فۆڕمی پەیوەندی بە PHP',ai:'پۆلێنکەری دەق بە AI',network:'پڕۆژەی تۆڕ',computer:'پڕۆژەی کۆمپیوتەر'};
  function el(tag,attrs,text,parent){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(text)e.textContent=text;(parent||app).appendChild(e);return e}
  function safeUrl(u){return /^https:\/\/[^\s"'<>]+$/.test(u||'')?u:''}
  function safeImg(u){return /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(u||'')?u:''}
  function fail(t){app.textContent='';el('p',{class:'sub'},t)}

  function view(d){
    app.textContent='';
    el('h1',{},d.name||'فێرخواز');
    if(d.bio) el('p',{class:'sub txt'},d.bio);
    if(d.skills&&d.skills.length){var t=el('div',{class:'tags'});d.skills.forEach(function(s){el('i',{},String(s),t)})}
    (d.projects||[]).forEach(function(p){
      var c=el('div',{class:'card'}); el('h3',{},p.title,c);
      if(safeImg(p.img)) el('img',{class:'shot',src:p.img,alt:'وێنەی پڕۆژە',loading:'lazy'},'',c);
      if(p.desc) el('p',{class:'txt'},p.desc,c);
      var r=el('div',{class:'row'},'',c);
      [['demo','🔗 دیمۆ'],['github','💻 GitHub']].forEach(function(l){ if(safeUrl(p[l[0]])) el('a',{class:'b o',href:p[l[0]],target:'_blank',rel:'noopener noreferrer nofollow'},l[1],r) });
    });
  }

  if(slug){
    ZCloud.ready.then(function(sb){return sb.rpc('get_portfolio',{p_slug:slug})}).then(function(r){
      if(r.error) throw r.error;
      if(!r.data) return fail('ئەم پۆرتفۆلیۆیە نەدۆزرایەوە یان گشتی نییە.');
      view(r.data);
    }).catch(function(){fail('نەتوانرا پەیوەندی بکرێت. ئینتەرنێتەکەت بپشکنە.')});
    return;
  }

  var user, D;
  function field(box,label,key,obj,type,max){
    var id='f'+Math.random().toString(36).slice(2,8);
    el('label',{for:id},label,box);
    var i=el(type==='area'?'textarea':'input',{id:id,maxlength:max||200},'',box);
    if(type!=='area'){i.type=type||'text'; if(type==='url'){i.dir='ltr';i.placeholder='https://'}}
    i.value=obj[key]||''; i.oninput=function(){obj[key]=i.value}; return i;
  }
  function check(box,label,obj,key,invert){
    var l=el('label',{class:'ck'},'',box), i=el('input',{type:'checkbox'},'',l); el('span',{},label,l);
    i.checked=invert?!obj[key]:!!obj[key]; i.onchange=function(){obj[key]=invert?!i.checked:i.checked};
  }
  function shrink(file,done){ /* وێنە بچووک دەکرێتەوە پێش هەڵگرتن */
    var img=new Image(), url=URL.createObjectURL(file);
    img.onload=function(){var s=Math.min(1,600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;
      var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);done(c.toDataURL('image/jpeg',0.7))};
    img.onerror=function(){done('')}; img.src=url;
  }
  function say(t){var m=document.getElementById('pmsg');if(m)m.textContent=t}
  function link(){return location.origin+location.pathname+'?u='+D.saved}

  function editor(){
    app.textContent='';
    el('h1',{},'🗂️ پۆرتفۆلیۆکەم');
    el('p',{class:'sub'},'هیچ شتێک گشتی نابێت تا خۆت «گشتی» هەڵنەبژێریت و پاشەکەوت نەکەیت. ژمارەی مۆبایل و ناونیشانی ماڵ مەنووسە.');
    if(D.blocked) el('p',{class:'msg'},'⚠️ بەڕێوەبەر ئەم پۆرتفۆلیۆیەی لە گشتی لابردووە.');
    var c=el('div',{class:'card'});
    field(c,'ناو','name',D,'text',60);
    var s=field(c,'ناوی لینک (پیتی ئینگلیزی، ژمارە، -)','slug',D,'text',30); s.dir='ltr';
    field(c,'ناساندنی کورت','bio',D,'area',400); check(c,'ناساندنەکە لە پەڕەی گشتیدا دەربکەوێت',D,'show_bio');
    field(c,'زمانەکان و تواناکان (بە کۆما جیایان بکەوە)','skillText',D,'text',300); check(c,'تواناکان لە پەڕەی گشتیدا دەربکەون',D,'show_skills');
    D.projects.forEach(function(p,n){
      var box=el('div',{class:'card'}); el('h3',{},'پڕۆژەی '+(n+1),box);
      field(box,'ناونیشان','title',p,'text',80); field(box,'ڕوونکردنەوە','desc',p,'area',300);
      field(box,'لینکی دیمۆ','demo',p,'url'); field(box,'لینکی GitHub','github',p,'url');
      var id='img'+n; el('label',{for:id},'وێنەی پڕۆژە',box);
      var f=el('input',{id:id,type:'file',accept:'image/*'},'',box);
      f.onchange=function(){ if(f.files[0]) shrink(f.files[0],function(u){ if(!u) return say('وێنەکە نەخوێندرایەوە'); p.img=u; editor() }) };
      if(safeImg(p.img)){el('img',{class:'shot',src:p.img,alt:'وێنەی پڕۆژە'},'',box); el('button',{class:'b d',type:'button'},'لابردنی وێنە',box).onclick=function(){p.img='';editor()}}
      check(box,'ئەم پڕۆژەیە شاراوە بێت',p,'hidden');
      el('button',{class:'b d',type:'button'},'🗑️ سڕینەوەی پڕۆژە',box).onclick=function(){ if(confirm('ئەم پڕۆژەیە بسڕدرێتەوە؟')){D.projects.splice(n,1);editor()} };
    });
    var r=el('div',{class:'row'});
    el('button',{class:'b o',type:'button'},'➕ پڕۆژەی نوێ',r).onclick=function(){ if(D.projects.length>=12) return say('زۆرترین ١٢ پڕۆژە'); D.projects.push({title:''}); editor() };
    el('button',{class:'b o',type:'button'},'✅ پڕۆژە تەواوکراوەکانم زیاد بکە',r).onclick=addDone;
    var pub=el('div',{class:'card'});
    check(pub,'🌍 پۆرتفۆلیۆکەم گشتی بێت (هەر کەسێک لینکەکەی هەبێت دەیبینێت)',D,'is_public');
    var r2=el('div',{class:'row'},'',pub);
    el('button',{class:'b',type:'button'},'💾 پاشەکەوتکردن',r2).onclick=save;
    el('button',{class:'b o',type:'button'},'👁️ پێشبینین',r2).onclick=function(){
      view({name:D.name,bio:D.show_bio?D.bio:'',skills:D.show_skills?skills():[],projects:D.projects.filter(function(p){return !p.hidden})});
      el('button',{class:'b',type:'button'},'← گەڕانەوە بۆ دەستکاری').onclick=editor;
    };
    if(D.saved&&D.savedPublic&&!D.blocked) el('button',{class:'b o',type:'button'},'🔗 کۆپیکردنی لینک',r2).onclick=function(){
      var u=link(); (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){say('لینک کۆپی کرا ✅')}).catch(function(){prompt('لینکەکەت:',u)}) };
    if(D.saved) el('button',{class:'b d',type:'button'},'سڕینەوەی پۆرتفۆلیۆ',r2).onclick=function(){
      if(!confirm('هەموو پۆرتفۆلیۆکەت بسڕدرێتەوە؟'))return;
      ZCloud.sb.from('portfolios').delete().eq('user_id',user.id).then(function(x){ if(x.error) return say('نەسڕایەوە'); D=blank(); editor(); say('سڕایەوە') }) };
    el('div',{class:'msg',id:'pmsg',role:'status'},'',pub);
  }
  function skills(){return String(D.skillText||'').split(/[,،]/).map(function(x){return x.trim()}).filter(Boolean).slice(0,20)}
  function addDone(){
    var n=0;
    Object.keys(NAMES).forEach(function(k){
      var done=[];try{done=JSON.parse(localStorage.getItem('course:proj-'+k)).done||[]}catch(e){}
      if(done.length>=7&&D.projects.length<12&&!D.projects.some(function(p){return p.title===NAMES[k]})){D.projects.push({title:NAMES[k]});n++}
    });
    editor(); say(n?n+' پڕۆژە زیاد کرا':'پڕۆژەی تەواوکراوی نوێ نییە');
  }
  function save(){
    var sl=String(D.slug||'').trim().toLowerCase();
    if(!/^[a-z0-9-]{3,30}$/.test(sl)) return say('ناوی لینک: ٣ تا ٣٠ پیتی ئینگلیزی، ژمارە یان -');
    if(D.is_public&&!String(D.name||'').trim()) return say('بۆ گشتیکردن ناو بنووسە');
    var bad=D.projects.some(function(p){return ['demo','github'].some(function(k){return p[k]&&!safeUrl(p[k])})});
    if(bad) return say('لینکەکان دەبێت بە https:// دەست پێ بکەن');
    var row={user_id:user.id,slug:sl,is_public:!!D.is_public,name:String(D.name||'').trim(),bio:D.bio||'',show_bio:!!D.show_bio,show_skills:!!D.show_skills,
      skills:skills(),projects:D.projects.filter(function(p){return String(p.title||'').trim()}),updated_at:new Date().toISOString()};
    say('پاشەکەوت دەکرێت...');
    ZCloud.sb.from('portfolios').upsert(row).then(function(x){
      if(x.error) return say(x.error.code==='23505'?'ئەم ناوی لینکە گیراوە':'پاشەکەوت نەکرا. ئینتەرنێت یان قەبارەی وێنەکان بپشکنە');
      D.slug=D.saved=sl; D.savedPublic=row.is_public; D.projects=row.projects; editor(); say(row.is_public?'پاشەکەوت کرا ✅ گشتییە':'پاشەکەوت کرا ✅ تایبەتە');
    });
  }
  function blank(){return {slug:'u-'+Math.random().toString(36).slice(2,8),name:'',bio:'',skillText:'',show_bio:true,show_skills:true,projects:[],is_public:false}}

  ZCloud.user().then(function(u){
    if(!u){ app.textContent=''; el('h1',{},'🗂️ پۆرتفۆلیۆ'); el('p',{class:'sub'},'بۆ دروستکردنی پۆرتفۆلیۆ سەرەتا بچۆ ژوورەوە.'); var r=el('div',{class:'row'}); el('a',{class:'b',href:'account.html'},'چوونەژوورەوە',r); return }
    user=u;
    return ZCloud.sb.from('portfolios').select('*').eq('user_id',u.id).maybeSingle().then(function(r){
      if(r.error) throw r.error;
      D=blank(); var x=r.data;
      if(x){D=x;D.saved=x.slug;D.savedPublic=x.is_public;D.skillText=(x.skills||[]).join('، ')}
      else D.name=(u.user_metadata&&u.user_metadata.name)||'';
      editor();
    });
  }).catch(function(){fail('نەتوانرا پەیوەندی بکرێت. ئینتەرنێتەکەت بپشکنە.')});
})();
