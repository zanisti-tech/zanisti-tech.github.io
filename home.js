/* Home page: course cards, real progress from localStorage, badges, reveal animations */

const TRACKS = [
  { id:'html',       icon:'🌐', title:'HTML',             desc:'بنەمای دروستکردنی وێبسایت',                  href:'course.html?c=html',      total:24, color:'hsl(calc(194 + var(--dh,0)),90.3%,calc(63.5% + var(--dl,0%)))', done:()=>{ const d=(courseState('html').done||[]); return d.length?d:readArr('programmingHTMLCompleted'); } },
  { id:'css',        icon:'🎨', title:'CSS',              desc:'دیزاین و جوانکاری وێبسایت',                  href:'course.html?c=css',        total:12, color:'hsl(calc(211 + var(--dh,0)),100.0%,calc(65.1% + var(--dl,0%)))' },
  { id:'javascript', icon:'⚡', title:'JavaScript',       desc:'کارلێککردن و ئەپی وێب',                      href:'course.html?c=javascript', total:13, color:'hsl(calc(208 + var(--dh,0)),89.6%,calc(62.4% + var(--dl,0%)))' },
  { id:'python',     icon:'🐍', title:'Python',           desc:'زمانی ئاسان بۆ ئۆتۆمەیشن و داتا',            href:'course.html?c=python',     total:13, color:'#3ddc97' },
  { id:'sql',        icon:'🗄️', title:'SQL',              desc:'بەڕێوەبردنی داتابەیس و داتا',                href:'course.html?c=sql',        total:10, color:'#b388ff' },
  { id:'php',        icon:'🐘', title:'PHP',              desc:'دروستکردنی سیستەمی وێب لە لای سێرڤەر',        href:'course.html?c=php',        total:10, color:'hsl(calc(231 + var(--dh,0)),100.0%,77.5%)' },
  { id:'ai',         icon:'🧠', title:'زیرەکی دەستکرد',   desc:'لە بنەماوە تا مۆدێلە زمانییەکان',            href:'course.html?c=ai',         total:30, color:'#ff5fa2' },
  { id:'network',    icon:'📡', title:'تۆڕ و ئینتەرنێت',  desc:'IP، DNS، Wi-Fi و ئاسایشی تۆڕ',               href:'course.html?c=network',    total:30, color:'hsl(calc(186 + var(--dh,0)),79.3%,calc(52.7% + var(--dl,0%)))' },
  { id:'computer',   icon:'🖥️', title:'کۆمپیوتەر',        desc:'پارچە، سیستەم، ئاسایش و چارەسەری کێشە',     href:'course.html?c=computer',   total:30, color:'hsl(calc(192 + var(--dh,0)),89.6%,calc(69.8% + var(--dl,0%)))' }
];

function readArr(key){
  try{ const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; }catch(e){ return []; }
}
function readNum(key){
  try{ const v = localStorage.getItem(key); return v === null ? -1 : Number(v); }catch(e){ return -1; }
}
function courseState(id){
  try{ return JSON.parse(localStorage.getItem('course:' + id) || '{}'); }catch(e){ return {}; }
}
function doneCount(t){
  const arr = t.done ? t.done() : (courseState(t.id).done || []);
  return Math.min(arr.length, t.total);
}
function lastLesson(t){
  if(t.last) return t.last();
  const s = courseState(t.id);
  return typeof s.last === 'number' ? s.last : -1;
}
function lastTrackId(){ try{ return localStorage.getItem('zt:lastTrack'); }catch(e){ return null; } }

const LEVELS = [
  [0,   'دەستپێک'],
  [10,  'فێرخواز'],
  [30,  'ناوەندی'],
  [60,  'پێشکەوتوو'],
  [90,  'شارەزا']
];

function render(){
  const tracks = TRACKS.map(t => Object.assign({}, t, { n: doneCount(t) }));
  const total = tracks.reduce((a,t)=>a+t.total,0);
  const done  = tracks.reduce((a,t)=>a+t.n,0);
  const pct = Math.round(done/total*100);

  // hero numbers
  document.getElementById('statTracks').textContent = tracks.length;
  document.getElementById('statLessons').textContent = total;

  // fields (4 big cards): programming = six courses merged
  const by = id => tracks.find(t=>t.id===id);
  const prog = ['html','css','javascript','python','sql','php'].map(by);
  const FIELDS = [
    { key:'programming', icon:'💻', title:'پرۆگرامسازی', cover:'img/quiz-programming.svg', href:'programming.html', c:'hsl(calc(195 + var(--dh,0)),100.0%,calc(50.0% + var(--dl,0%)))',
      desc:'شەش کۆرس لە یەک شوێن: لە HTML تا داتابەیس و سێرڤەر، بە نموونەی کۆد و تاقیکردنەوەی ڕاستەوخۆ.', parts:prog },
    { key:'computer', icon:'🖥️', title:'کۆمپیوتەر', cover:'img/quiz-computer.svg', href:'course.html?c=computer', c:'hsl(calc(199 + var(--dh,0)),89.7%,calc(62.0% + var(--dl,0%)))',
      desc:'پارچەکان، سیستەم، ئینتەرنێت، ئاسایش و چارەسەری کێشە، بە ٣٠ وانەی کرداری.', parts:[by('computer')] },
    { key:'ai', icon:'🧠', title:'زیرەکی دەستکرد', cover:'img/quiz-ai.svg', href:'course.html?c=ai', c:'hsl(calc(195 + var(--dh,0)),100.0%,calc(65.5% + var(--dl,0%)))',
      desc:'لە مێژوو و ML تا Neural Network و LLM و Agent، لەگەڵ کۆدی Python و پڕۆژەی کۆتایی.', parts:[by('ai')] },
    { key:'network', icon:'📡', title:'تۆڕ و ئینتەرنێت', cover:'img/quiz-network.svg', href:'course.html?c=network', c:'hsl(calc(197 + var(--dh,0)),100.0%,calc(41.0% + var(--dl,0%)))',
      desc:'IP و DNS و Subnetting و Routing و Firewall و VPN و ئاسایش، تا دیزاینی تۆڕی ڕێکخراوە.', parts:[by('network')] }
    ,{ key:'quiz', icon:'🎯', title:'خۆت تاقی بکەرەوە', cover:'img/field-quiz.svg', href:'quizzes.html', c:'hsl(calc(195 + var(--dh,0)),100.0%,78.0%)', quiz:true,
      desc:'تاقیکردنەوەی خێرا بۆ هەموو بوارەکان: بزانە چەندت فێر بووە.', parts:[] }
  ];
  document.getElementById('tracks').innerHTML = FIELDS.map(f => {
    const tot = f.parts.reduce((a,t)=>a+t.total,0), n = f.parts.reduce((a,t)=>a+t.n,0);
    const p = tot?Math.round(n/tot*100):0;
    const chips = f.parts.length>1 ? '<div class="f-chips">'+f.parts.map(t=>'<a href="'+t.href+'" data-id="'+t.id+'" class="f-chip'+(t.n>=t.total?' ok':'')+'">'+t.icon+' '+t.title+'<small>'+t.total+'</small></a>').join('')+'</div>' : '';
    return '<article class="field reveal" data-ico="'+f.icon+'" style="--c:'+f.c+'">'
      + '<div class="f-cover"><img src="'+f.cover+'" alt="" loading="lazy" width="400" height="240"><span class="f-ico">'+f.icon+'</span></div>'
      + '<div class="f-body"><h3><a class="f-link" href="'+f.href+'" data-id="'+f.key+'">'+f.title+'</a></h3>'
      + '<p>'+f.desc+'</p>'
      + (f.quiz?'<div class="f-stats"><span>📝 چەندین پرسیار</span><span>دەست پێ بکە ←</span></div>':'<div class="f-stats"><span>📚 '+(f.parts.length>1?f.parts.length+' کۆرس · ':'')+tot+' وانە</span><span>'+(n?n+' تەواو · '+p+'٪':'دەست پێ بکە ←')+'</span></div>'
      + '<div class="bar"><i style="width:'+p+'%"></i></div>')+chips+'</div></article>';
  }).join('');

  // remember which course was opened last
  document.querySelectorAll('.f-link,.f-chip').forEach(a=>{
    a.addEventListener('click',()=>{ try{ const id=a.dataset.id; if(id && id!=='programming') localStorage.setItem('zt:lastTrack', id); }catch(e){} });
  });

  // overall ring + level
  const level = LEVELS.filter(l=>pct>=l[0]).pop()[1];
  document.getElementById('ring').style.setProperty('--p', pct);
  document.getElementById('ringPct').textContent = pct + '%';
  document.getElementById('levelName').textContent = 'ئاست: ' + level;
  document.getElementById('overallMeta').textContent = done + ' لە ' + total + ' وانە تەواو کراوە';

  // continue card: last opened unfinished course, else first with progress, else HTML
  let pick = tracks.find(t => t.id === lastTrackId() && t.n < t.total)
          || tracks.find(t => t.n > 0 && t.n < t.total)
          || tracks[0];
  const card = document.getElementById('continueCard');
  const p = Math.round(pick.n/pick.total*100);
  card.href = pick.href;
  document.getElementById('continueIcon').textContent = pick.icon;
  document.getElementById('continueLabel').textContent = pick.n ? 'بەردەوام بە لە فێربوون' : 'دەستپێکردن';
  document.getElementById('continueTitle').textContent = pick.n ? pick.title : 'لە ' + pick.title + ' دەست پێ بکە';
  document.getElementById('continueBar').style.width = p + '%';
  const l = lastLesson(pick);
  document.getElementById('continueMeta').textContent = pick.n
    ? pick.n + ' لە ' + pick.total + ' وانە تەواو کراوە' + (l >= 0 ? ' · دواهەمین: وانەی ' + (l+1) : '')
    : 'یەکەم وانە چاوەڕێتە';

  // badges
  const BADGES = [
    ['🌱','یەکەم هەنگاو','١ وانە تەواو بکە',     done >= 1],
    ['🔥','گەرم بوویت','١٠ وانە تەواو بکە',       done >= 10],
    ['🚀','بەردەوام','٣٠ وانە تەواو بکە',        done >= 30],
    ['👑','شارەزا','٧٠ وانە تەواو بکە',          done >= 70],
    ['🌐','HTML تەواو','هەموو وانەکانی HTML',     tracks[0].n >= tracks[0].total],
    ['🎨','دیزاینەر','هەموو وانەکانی CSS',        tracks[1].n >= tracks[1].total],
    ['🧠','AI فێربوو','هەموو وانەکانی AI',        tracks[6].n >= tracks[6].total],
    ['🏆','کۆرسێکی تەواو','هەر کۆرسێک تەواو بکە', tracks.some(t=>t.n >= t.total)]
  ];
  document.getElementById('badges').innerHTML = BADGES.map(b =>
    '<div class="badge reveal'+(b[3]?' on':'')+'"><div class="b-icon">'+b[0]+'</div><h3>'+b[1]+'</h3><p>'+b[2]+'</p></div>'
  ).join('');
}

function setupReveal(){
  document.documentElement.classList.add('js');
  const els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  },{ threshold:.08, rootMargin:'0px 0px -30px 0px' });
  els.forEach((e,i)=>{ e.style.transitionDelay = (i%3)*70 + 'ms'; io.observe(e); });
}

try{ render(); }catch(e){ console.error(e); }
setupReveal();
