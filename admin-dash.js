/* داشبۆردی بەڕێوەبەر. ڕێگەپێدان لە داتابەیسدا دەپشکنرێت؛ دەقی بەکارهێنەران تەنها بە textContent پیشان دەدرێت. */
window.ZTAdmin=function(sb){
  var box=document.getElementById('adm');
  function el(tag,cls,text,parent){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined&&text!==null)e.textContent=text;(parent||box).appendChild(e);return e}
  function btn(text,parent,fn){var b=el('button','ab',text,parent);b.type='button';b.onclick=function(){b.disabled=true;Promise.resolve(fn()).then(function(r){if(r&&r.error)alert('نەکرا: '+r.error.message);load()}).catch(function(){alert('نەکرا. ئینتەرنێت بپشکنە.');b.disabled=false})};return b}
  function ask(t,fn){return function(){return confirm(t)?fn():null}}
  function section(title,rows,draw){
    var d=el('details','a-card'); d.open=!!opened[title];
    d.ontoggle=function(){opened[title]=d.open};
    el('summary','',title+' ('+rows.length+')',d);
    if(!rows.length) el('p','sub','هیچ شتێک نییە.',d);
    rows.forEach(function(r){draw(r,el('div','a-item','',d))});
  }
  var opened={};
  function q(p){return p.then(function(r){if(r.error)throw r.error;return r.data||[]})}
  function load(){
    return Promise.all([
      q(sb.rpc('admin_stats')),
      q(sb.from('reports').select('*').eq('done',false).order('created_at',{ascending:false}).limit(50)),
      q(sb.from('portfolios').select('*').order('updated_at',{ascending:false}).limit(50)),
      q(sb.from('questions').select('*').order('created_at',{ascending:false}).limit(50)),
      q(sb.from('answers').select('*').order('created_at',{ascending:false}).limit(50))
    ]).then(function(a){
      var s=a[0]; box.textContent='';
      var g=el('div','a-grid');
      [['هەژمار',s.accounts],['نوێ لە ٧ ڕۆژدا',s.new7],['چالاک لە ٧ ڕۆژدا',s.active7],['پۆرتفۆلیۆی گشتی',s.public_portfolios+' / '+s.portfolios],['پرسیار و وەڵام',s.questions+' / '+s.answers],['ڕاپۆرتی نوێ',s.reports]].forEach(function(x){var c=el('div','',null,g);el('b','',x[1],c);el('span','',x[0],c)});
      section('⚠️ ڕاپۆرتەکان',a[1],function(r,d){
        el('small','',r.page+' · '+r.created_at.slice(0,10),d); el('p','',r.body,d);
        btn('✓ چارەسەر کرا',d,function(){return sb.from('reports').update({done:true}).eq('id',r.id)});
      });
      section('🗂️ پۆرتفۆلیۆکان',a[2],function(p,d){
        el('b','',(p.name||'بێ ناو')+(p.blocked?' 🚫':p.is_public?' 🌍':' 🔒'),d);
        /* تایبەتەکان تەنها ناویان دەردەکەوێت */
        if(p.is_public){
          el('p','',p.bio,d);
          (p.projects||[]).forEach(function(x){ if(!x||x.hidden) return; el('p','','• '+(x.title||'')+' — '+(x.desc||''),d);
            if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x.img||'')){var i=el('img','a-img',null,d);i.src=x.img;i.alt='وێنەی پڕۆژە'}
            [x.demo,x.github].forEach(function(u){if(u) el('small','a-url',u,d)});
          });
        }
        btn(p.blocked?'گەڕاندنەوە بۆ گشتی':'🚫 لابردن لە گشتی',d,ask('دڵنیایت؟',function(){return sb.rpc('admin_set_blocked',{p_user:p.user_id,p_blocked:!p.blocked})}));
      });
      section('❓ پرسیارەکان',a[3],function(r,d){
        el('small','',r.course+' · وانەی '+(r.lesson+1),d); el('p','',r.body,d);
        btn('🗑️ سڕینەوە',d,ask('پرسیارەکە و وەڵامەکانی بسڕدرێنەوە؟',function(){return sb.from('questions').delete().eq('id',r.id)}));
      });
      section('💬 وەڵامەکان',a[4],function(r,d){
        el('p','',r.body,d);
        btn('🗑️ سڕینەوە',d,ask('ئەم وەڵامە بسڕدرێتەوە؟',function(){return sb.from('answers').delete().eq('id',r.id)}));
      });
    }).catch(function(){box.textContent='';el('p','sub','داشبۆرد بارنەبوو. ئینتەرنێت بپشکنە و پەڕەکە نوێ بکەرەوە.')});
  }
  load();
};
