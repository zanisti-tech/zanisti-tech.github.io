/* Home page: course cards, real progress from localStorage, badges, reveal animations */

const TRACKS = [
  { id:'html',       icon:'🌐', title:'HTML',             desc:'بنەمای دروستکردنی وێبسایت',                  href:'course.html?c=html',      total:30, color:'#ff7a45', done:()=>{ const d=(courseState('html').done||[]); return d.length?d:readArr('programmingHTMLCompleted'); } },
  { id:'css',        icon:'🎨', title:'CSS',              desc:'دیزاین و جوانکاری وێبسایت',                  href:'course.html?c=css',        total:12, color:'#4da3ff' },
  { id:'javascript', icon:'⚡', title:'JavaScript',       desc:'کارلێککردن و ئەپی وێب',                      href:'course.html?c=javascript', total:13, color:'#ffd23f' },
  { id:'python',     icon:'🐍', title:'Python',           desc:'زمانی ئاسان بۆ ئۆتۆمەیشن و داتا',            href:'course.html?c=python',     total:13, color:'#3ddc97' },
  { id:'sql',        icon:'🗄️', title:'SQL',              desc:'بەڕێوەبردنی داتابەیس و داتا',                href:'course.html?c=sql',        total:10, color:'#b388ff' },
  { id:'php',        icon:'🐘', title:'PHP',              desc:'دروستکردنی سیستەمی وێب لە لای سێرڤەر',        href:'course.html?c=php',        total:10, color:'#8c9eff' },
  { id:'ai',         icon:'🧠', title:'زیرەکی دەستکرد',   desc:'لە بنەماوە تا مۆدێلە زمانییەکان',            href:'course.html?c=ai',         total:12, color:'#ff5fa2' },
  { id:'network',    icon:'📡', title:'تۆڕ و ئینتەرنێت',  desc:'IP، DNS، Wi-Fi و ئاسایشی تۆڕ',               href:'course.html?c=network',    total:12, color:'#27d3e6' },
  { id:'computer',   icon:'🖥️', title:'کۆمپیوتەر',        desc:'پارچە، سیستەم، ئاسایش و چارەسەری کێشە',   href:'computer.html',            total:100, color:'#ff8a65', done:()=>readArr('ztComputerDone'), last:()=>-1 }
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

  // cards
  document.getElementById('tracks').innerHTML = tracks.map(t => {
    const p = Math.round(t.n/t.total*100);
    return '<a class="track reveal" href="'+t.href+'" data-id="'+t.id+'" style="--c:'+t.color+'">'
      + '<div class="track-icon">'+t.icon+'</div>'
      + '<h3>'+t.title+'</h3>'
      + '<p>'+t.desc+'</p>'
      + '<div class="track-meta"><span>'+t.total+' وانە</span><span>'+(t.n ? t.n+' تەواو · '+p+'٪' : 'دەست پێ بکە')+'</span></div>'
      + '<div class="bar"><i style="width:'+p+'%"></i></div>'
      + '</a>';
  }).join('');

  // remember which course was opened last
  document.querySelectorAll('.track').forEach(a=>{
    a.addEventListener('click',()=>{ try{ localStorage.setItem('zt:lastTrack', a.dataset.id); }catch(e){} });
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
