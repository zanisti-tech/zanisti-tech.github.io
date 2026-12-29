/* Shared course engine.  Lessons live in courses/<id>.md  (see courses/FORMAT.md) */

const COURSES = {
  html:       { file:'courses/html.md',       icon:'🌐', title:'HTML',              desc:'بنەمای دروستکردنی وێبسایت: تێگ، لینک، وێنە، خشتە، فۆڕم و پڕۆژەی کۆتایی، لە سفرەوە بە ٢٤ وانە.', group:'programming' },
  css:        { file:'courses/css.md',        icon:'🎨', title:'CSS',               desc:'دیزاین و جوانکاری وێبسایت: ڕەنگ، فۆنت، Flexbox، Grid و ڕیسپۆنسیڤ.', group:'programming' },
  javascript: { file:'courses/javascript.md', icon:'⚡', title:'JavaScript',        desc:'پرۆگرامسازیی وێب: گۆڕاو، فەنکشن، DOM و دروستکردنی پەڕەی کارلێککار.', group:'programming' },
  python:     { file:'courses/python.md',     icon:'🐍', title:'Python',            desc:'زمانی ئاسان و بەهێز بۆ ئۆتۆمەیشن، داتا و زیرەکی دەستکرد.', group:'programming' },
  sql:        { file:'courses/sql.md',        icon:'🗄️', title:'SQL',               desc:'بەڕێوەبردنی داتابەیس: خوێندنەوە، زیادکردن، نوێکردنەوە و پەیوەستکردنی خشتەکان.', group:'programming' },
  php:        { file:'courses/php.md',        icon:'🐘', title:'PHP',               desc:'دروستکردنی سیستەمی وێب لە لای سێرڤەر: فۆڕم، داتابەیس و ئاسایش.', group:'programming' },
  computer:   { file:'courses/computer.md',   icon:'🖥️', title:'کۆمپیوتەر',         desc:'کۆمپیوتەر لە سفرەوە: پارچەکان، سیستەم، ئینتەرنێت، ئاسایش و چارەسەری کێشە.', group:'other' },
  ai:         { file:'courses/ai.md',         icon:'🧠', title:'زیرەکی دەستکرد',    desc:'لە بنەماوە تا مۆدێلە زمانییەکان: فێربوونی ئامێر، داتا، ئەخلاق و بەکارهێنانی AI.', group:'other' },
  network:    { file:'courses/network.md',    icon:'🌐', title:'تۆڕ و ئینتەرنێت',   desc:'تۆڕی کۆمپیوتەر لە سفرەوە: IP، DNS، Wi-Fi، پرۆتۆکۆڵەکان و ئاسایشی تۆڕ.', group:'other' },
  'proj-html': { file:'courses/proj-html.md', icon:'🌐', title:'پڕۆژە: پۆرتفۆلیۆی HTML', desc:'ماڵپەڕی کەسیی خۆت لە سفرەوە دروست بکە.', group:'projects' },
  'proj-css': { file:'courses/proj-css.md', icon:'🎨', title:'پڕۆژە: لاندینگ پەیج بە CSS', desc:'پەڕەیەکی دیزاینی ڕیسپۆنسیڤ دروست بکە.', group:'projects' },
  'proj-javascript': { file:'courses/proj-javascript.md', icon:'⚡', title:'پڕۆژە: ئەپی To-Do بە JavaScript', desc:'ئەپێکی کارا بۆ ئەرکەکان لەگەڵ هەڵگرتنی داتا.', group:'projects' },
  'proj-python': { file:'courses/proj-python.md', icon:'🐍', title:'پڕۆژە: بەڕێوەبەری نمرە بە Python', desc:'ئەپێکی ترمینال بۆ نمرەی قوتابیان.', group:'projects' },
  'proj-sql': { file:'courses/proj-sql.md', icon:'🗄️', title:'پڕۆژە: داتابەیسی کتێبخانە بە SQL', desc:'داتابەیسێکی تەواو بۆ کتێبخانەی قوتابخانە.', group:'projects' },
  'proj-php': { file:'courses/proj-php.md', icon:'🐘', title:'پڕۆژە: فۆڕمی پەیوەندی بە PHP', desc:'فۆڕمێکی پارێزراو لەگەڵ هەڵگرتنی نامەکان.', group:'projects' },
  'proj-ai': { file:'courses/proj-ai.md', icon:'🧠', title:'پڕۆژە: پۆلێنکەری دەق بە AI', desc:'مۆدێلێکی فێربوونی ئامێر بۆ پۆلێنکردنی دەق.', group:'projects' },
  'proj-network': { file:'courses/proj-network.md', icon:'📡', title:'پڕۆژە: پلانی تۆڕی نووسینگەیەکی بچووک', desc:'تۆڕێکی بچووک دیزاین بکە و بەڵگەنامەی بکە.', group:'projects' },
  'proj-computer': { file:'courses/proj-computer.md', icon:'🖥️', title:'پڕۆژە: دروستکردنی کۆمپیوتەر', desc:'پلان و کۆکردنەوە و چارەسەری کۆمپیوتەر.', group:'projects' }
};

const params = new URLSearchParams(location.search);
const courseId = COURSES[params.get('c')] ? params.get('c') : 'css';
const course = COURSES[courseId];
const KEY = 'course:' + courseId;

let lessons = [];
let completed = new Set();
let currentLesson = -1;

/* ---------- helpers ---------- */
function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function inline(s){
  s = esc(s);
  const codes = [];
  // protect `code` spans first, so characters like * or ** inside them are never treated as bold
  s = s.replace(/`([^`]+)`/g,(m,c)=>{ codes.push(c); return '\u0000'+(codes.length-1)+'\u0000'; });
  s = s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  s = s.replace(/\u0000(\d+)\u0000/g,(m,i)=>'<code>'+codes[+i]+'</code>');
  return s;
}
function toggleMenu(){ document.getElementById('nav').classList.toggle('show'); }
function showToast(text){
  const t = document.getElementById('toast');
  t.textContent = text; t.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>t.classList.remove('show'), 2600);
}
function load(){ try{ return JSON.parse(localStorage.getItem(KEY) || '{}'); }catch(e){ return {}; } }
function save(extra){
  try{
    const old = load();
    localStorage.setItem(KEY, JSON.stringify(Object.assign(old, { done:[...completed], v:2 }, extra||{})));
  }catch(e){}
}

/* ---------- markdown-ish parser ---------- */
function parseCourse(text){
  const out = [];
  let cur = null, para = [], list = null, code = null;

  const flushPara = ()=>{ if(para.length){ cur.html += '<p>'+inline(para.join(' '))+'</p>'; para = []; } };
  const flushList = ()=>{ if(list){ const t = list.type; cur.html += '<'+t+'>'+list.items.map(i=>'<li>'+inline(i)+'</li>').join('')+'</'+t+'>'; list = null; } };
  const flush = ()=>{ flushPara(); flushList(); };

  for(const raw of text.replace(/\r/g,'').split('\n')){
    if(code){
      if(raw.trim().startsWith('```')){
        cur.html += '<div class="code-box"><div class="code-head"><span>'+esc(code.lang||'code')+'</span>'
                 + (/^(python|py|sql)$/i.test(code.lang||'')?'<button class="copy-btn run-btn" onclick="runInline(this)">▶ کاری پێ بکە</button>':'')
                 + (/^(html|css|js|javascript)$/i.test(code.lang||'')?'<button class="copy-btn run-btn" onclick="runCode(this)">▶ تاقی بکەرەوە</button>':'')
                 + '<button class="copy-btn" onclick="copyCode(this)">کۆپی</button></div><pre>'
                 + esc(code.lines.join('\n'))+'</pre></div>';
        code = null;
      } else code.lines.push(raw);
      continue;
    }
    const line = raw.trim();
    let m;
    if((m = line.match(/^# (.+)/))){
      flush();
      cur = { title:m[1], time:'', level:'سەرەتایی', practice:'', quizzes:[], html:'' };
      out.push(cur);
      continue;
    }
    if(!cur) continue;                       // ignore anything before the first lesson
    if(line.startsWith('```')){ flush(); code = { lang:line.slice(3).trim(), lines:[] }; continue; }
    if((m = line.match(/^@(time|level|practice|quiz):\s*(.*)$/))){
      flush();
      if(m[1]==='quiz'){
        const parts = m[2].split('|').map(x=>x.trim()).filter(Boolean);
        if(parts.length >= 3){
          const opts = parts.slice(1).map(p=>({ text:p.replace(/^\*/,''), right:p.startsWith('*') }));
          cur.quizzes.push({ q:parts[0], opts });
        }
      } else cur[m[1]] = m[2];
      continue;
    }
    if(line === ''){ flush(); continue; }
    if((m = line.match(/^###\s+(.+)/))){ flush(); cur.html += '<h3>'+inline(m[1])+'</h3>'; continue; }
    if((m = line.match(/^>\s?(.*)/))){ flush(); cur.html += '<div class="tip">💡 '+inline(m[1])+'</div>'; continue; }
    if((m = line.match(/^[-*]\s+(.+)/))){
      flushPara();
      if(!list || list.type!=='ul'){ flushList(); list = { type:'ul', items:[] }; }
      list.items.push(m[1]); continue;
    }
    if((m = line.match(/^\d+[.)]\s+(.+)/))){
      flushPara();
      if(!list || list.type!=='ol'){ flushList(); list = { type:'ol', items:[] }; }
      list.items.push(m[1]); continue;
    }
    flushList(); para.push(line);
  }
  flush();
  return out;
}

/* ---------- rendering ---------- */
function renderLessons(){
  const list = document.getElementById('lessonList');
  list.innerHTML = '';
  lessons.forEach((l,i)=>{
    const b = document.createElement('button');
    b.className = 'lesson-item' + (i===currentLesson?' active':'') + (completed.has(i)?' done':'');
    b.innerHTML = '<span class="lesson-number">'+(completed.has(i)?'✓':i+1)+'</span><span>'+inline(l.title)+'</span>';
    b.onclick = ()=>openLesson(i);
    list.appendChild(b);
  });
  renderTable();
  updateProgress();
}

function lvClass(l){ return l==='پێشکەوتوو'?'adv':(l==='ناوەندی'?'mid':'easy'); }
/* بەشەکانی هەر کۆرس: [ژمارەی یەکەم وانە, ناو] */
const UNITS = {
  html:[[0,'بنەماکان'],[5,'دەق، لینک و خشتە'],[12,'فۆڕمەکان'],[16,'پێکهاتە و میدیا'],[21,'وێبی هاوچەرخ']],
  css:[[0,'بنەماکان'],[4,'ڕیزکردن (Layout)'],[8,'جوانکاری و پڕۆژە']],
  javascript:[[0,'بنەماکان'],[5,'Array و Object'],[7,'DOM و ڕووداو'],[10,'داتا و پڕۆژە']],
  python:[[0,'بنەماکان'],[5,'داتا و فەنکشن'],[9,'پێشکەوتوو و پڕۆژە']],
  sql:[[0,'بنەماکان'],[3,'گەڕان و گۆڕین'],[6,'پەیوەندییەکان و پڕۆژە']],
  php:[[0,'بنەماکان'],[4,'داتا و فەنکشن'],[6,'وێبی دینامیک و پڕۆژە']],
  computer:[[0,'ناساندن'],[3,'ڕەقەکاڵا'],[6,'سیستەم و نەرمەکاڵا'],[12,'ئینتەرنێت و ئاسایش'],[18,'کێشە و داتا'],[24,'داهاتوو و پڕۆژە']],
  ai:[[0,'ناساندن'],[7,'بەکارهێنانی AI'],[12,'فێربوونی ماشین'],[19,'Deep Learning و LLM'],[25,'Agent و پڕۆژە']],
  network:[[0,'بنەماکان'],[6,'پرۆتۆکۆڵ و Wi-Fi'],[12,'چینەکان و Subnetting'],[17,'Routing و ئامێرەکان'],[24,'خزمەتگوزاری و ئاسایش']]
};

function renderTable(){
  const g = document.getElementById('lessonTable');
  if(!g) return;
  g.innerHTML = '';
  const units = UNITS[courseId] || [];
  const project = n => {
    const p = ((window.ZTPROJ||{})[courseId]||[])[n]; if(!p) return;
    const id = courseId+':'+n; let done = []; try{ done = JSON.parse(localStorage.getItem('zt-proj'))||[]; }catch(e){}
    const d = document.createElement('details'); d.className = 'lt-proj'+(done.includes(id)?' done':'');
    d.innerHTML = '<summary><span>'+(done.includes(id)?'✅':'🛠️')+'</span><div><small>پڕۆژەی بەشی '+(n+1)+'</small><b>'+inline(p[0])+'</b></div></summary>'
      + '<ol>'+p[1].map(s=>'<li>'+inline(s)+'</li>').join('')+'</ol><button type="button">'+(done.includes(id)?'هەڵوەشاندنەوە':'تەواوم کرد ✓')+'</button>';
    d.querySelector('button').onclick = ()=>{
      const had = done.includes(id), next = had ? done.filter(x=>x!==id) : done.concat(id);
      try{ localStorage.setItem('zt-proj', JSON.stringify(next)); }catch(e){}
      if(!had && window.ZTX) ZTX.point('p:'+id);
      renderTable();
    };
    g.appendChild(d);
  };
  lessons.forEach((l,i)=>{
    const u = units.findIndex(x=>x[0]===i);
    if(u>=0){
      const end = u+1<units.length ? units[u+1][0] : lessons.length;
      let n = 0; for(let k=i;k<end;k++) if(completed.has(k)) n++;
      const h = document.createElement('div'); h.className = 'lt-unit';
      h.innerHTML = '<small>بەشی '+(u+1)+'</small><b>'+units[u][1]+'</b><span>'+n+' لە '+(end-i)+' تەواو</span>';
      g.appendChild(h);
    }
    const b = document.createElement('button');
    b.className = 'lt-card' + (i===currentLesson?' active':'') + (completed.has(i)?' done':'') + (i===lessons.findIndex((x,k)=>!completed.has(k))?' next':'');
    b.innerHTML = '<span class="lt-num">'+(completed.has(i)?'✓':i+1)+'</span>'
      + '<span class="lt-title">'+inline(l.title)+'</span>'
      + '<span class="lt-foot"><span class="lt-lv '+lvClass(l.level)+'">'+inline(l.level||'')+'</span>'
      + (l.time?'<span class="lt-time">⏱ '+inline(l.time)+'</span>':'')+'</span>';
    b.onclick = ()=>openLesson(i);
    g.appendChild(b);
    const nx = units.findIndex(x=>x[0]===i+1);
    if(nx>0) project(nx-1); else if(units.length && i===lessons.length-1) project(units.length-1);
  });
  const j = document.getElementById('ltJump');
  if(j) j.onclick = ()=>{ const t = g.querySelector('.lt-card.next') || g.querySelector('.lt-card'); if(t) t.scrollIntoView({behavior:'smooth',block:'center'}); };
  const c = document.getElementById('ltCount');
  if(c) c.textContent = lessons.length+' وانە';
}

function updateProgress(){
  const total = lessons.length || 1;
  const pct = Math.round(completed.size/total*100);
  document.getElementById('progressPercent').textContent = pct+'%';
  document.getElementById('progressText').textContent = completed.size+' لە '+lessons.length+' وانە تەواو کراوە';
  let cb = document.getElementById('certBtn');
  if(!cb){
    cb = document.createElement('a'); cb.id='certBtn'; cb.className='action-btn';
    cb.style.cssText='display:none;margin-top:12px;font-size:12px;padding:8px 14px;text-decoration:none;text-align:center';
    document.getElementById('progressText').after(cb);
  }
  cb.href = 'certificate.html?c='+courseId;
  cb.textContent = '🎓 بڕوانامە وەربگرە';
  cb.style.display = (lessons.length && completed.size>=lessons.length) ? 'block' : 'none';
  document.getElementById('progressCircle').style.background =
    'conic-gradient(var(--red) '+(pct*3.6)+'deg,#223543 '+(pct*3.6)+'deg)';
}

function quizHTML(list){
  return '<div class="quiz-box"><h3>🧪 پرسیارەکان ('+list.length+')</h3>'
    + list.map((q,n)=>'<div class="quiz-item" data-q="'+n+'"><p>'+(n+1)+'. '+inline(q.q)+'</p>'
      + q.opts.map((o,i)=>[Math.random(),'<button class="quiz-opt" data-i="'+i+'">'+inline(o.text)+'</button>']).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')
      + '<div class="quiz-msg"></div></div>').join('')
    + '<div class="quiz-score" id="quizScore"></div></div>';
}

function openLesson(i, scroll=true){
  if(i<0 || i>=lessons.length) return;
  currentLesson = i;
  const l = lessons[i];
  const last = i===lessons.length-1;

  document.getElementById('lessonContent').innerHTML =
    '<article class="lesson-body">'
    + '<div class="lesson-meta"><span class="meta">📘 وانەی '+(i+1)+'</span>'
    + (l.time?'<span class="meta">⏱ '+inline(l.time)+'</span>':'')
    + '<span class="meta">⭐ ئاستی '+inline(l.level)+'</span></div>'
    + '<h2>'+inline(l.title)+'</h2>'
    + l.html
    + (l.practice?'<div class="practice"><h3>🛠️ ئەرکی کرداری</h3><p>'+inline(l.practice)+'</p></div>':'')
    + '<div id="exSlot"></div>'
    + '<div id="ntSlot"></div>'
    + '<p style="text-align:center;margin:14px 0"><a href="report.html?from='+encodeURIComponent(courseId+' · وانەی '+(i+1))+'" style="color:inherit;opacity:.75;font-size:13px">⚠️ هەڵەیەک لەم وانەیەدا هەیە؟</a></p>'
    + (l.quizzes.length?quizHTML(l.quizzes):'')
    + '<div class="lesson-actions">'
    + '<button class="action-btn secondary" id="prevBtn" '+(i===0?'disabled':'')+'>← وانەی پێشوو</button>'
    + '<button class="action-btn" id="doneBtn">'+(completed.has(i)?'✓ وانەکە تەواوە':'تەواوکردنی وانە ✓')+'</button>'
    + '<button class="action-btn secondary" id="nextBtn" '+(last?'disabled':'')+'>وانەی دواتر ←</button>'
    + '</div></article>';

  document.getElementById('prevBtn').onclick = ()=>openLesson(i-1);
  document.getElementById('nextBtn').onclick = ()=>openLesson(i+1);
  try{ localStorage.setItem('zt-last', JSON.stringify({ c:courseId, i:i, title:lessons[i].title, t:Date.now() })); }catch(e){}
  document.getElementById('doneBtn').onclick = ()=>{
    const wasDone = completed.has(i);
    if(wasDone) completed.delete(i); else completed.add(i);
    save({ last:i });
    openLesson(i,false);
    if(!wasDone){
      if(window.ZTX) ZTX.point('l:'+courseId+':'+i);
      if(completed.size===lessons.length) showToast('🎉 پیرۆزە! هەموو وانەکانت تەواو کرد');
      else showToast('✓ وانەکە تەواو کرا');
    }
  };
  if(window.ZTN) ZTN.mount(courseId, i, l.title.replace(/[*`]/g,''), document.getElementById('ntSlot'));
  if(window.ZTEXmount) ZTEXmount(courseId, i, document.getElementById('exSlot'), inline);
  let answered = 0, good = 0;
  document.querySelectorAll('.quiz-item').forEach(item=>{
    const q = l.quizzes[+item.dataset.q], btns = item.querySelectorAll('.quiz-opt');
    btns.forEach(btn=>{
      btn.onclick = ()=>{
        const opt = q.opts[+btn.dataset.i];
        btns.forEach(b=>{ b.disabled = true; if(q.opts[+b.dataset.i].right) b.classList.add('right'); });
        if(!opt.right) btn.classList.add('wrong');
        item.querySelector('.quiz-msg').textContent = opt.right ? '✅ ڕاستە! زۆر باشە.' : '❌ نەخێر، وەڵامی ڕاست بە سەوز دیاری کراوە.';
        answered++; if(opt.right) good++;
        if(window.ZTX) ZTX.answer(courseId, i, q.q, opt.right);
        if(answered===l.quizzes.length) document.getElementById('quizScore').textContent = 'ئەنجام: '+good+' لە '+answered+(good===answered?' 🎉':' — وانەکە دووبارە ببینە و هەوڵ بدەوە.');
      };
    });
  });

  renderLessons();
  save({ last:i });
  if(scroll) document.getElementById('lessonContent').scrollIntoView({ behavior:'smooth', block:'start' });
}

function welcomeHTML(){
  return '<div class="lesson-welcome"><h2>بەخێربێیت بۆ کۆرسی '+inline(course.title)+' ❤️</h2>'
    + '<p>ئەگەر پێشتر هیچت نەزانیبێت، کێشە نییە. وانەکان بە ڕیزبەندی بخوێنە، کۆدەکان خۆت تاقی بکەرەوە، و لە کۆتایی هەر وانەیەک پرسیارە خێراکە وەڵام بدەوە.</p>'
    + '<h3>چۆن باش فێر ببیت؟</h3><ul><li>ڕۆژی یەک وانە بخوێنە، بە ئارامی.</li><li>کۆدەکە خۆت بنووسەوە و شتێکی تێدا بگۆڕە.</li><li>ئەرکی کرداری بەبێ سەیرکردنی وەڵام بکە.</li><li>پرسیارەکە وەڵام بدەوە؛ ئەگەر هەڵە بوو، وانەکە دووبارە ببینە.</li></ul>'
    + '<div class="tip">💡 پێشکەوتنەکەت لەسەر ئەم ئامێرە پاشەکەوت دەکرێت.</div>'
    + '<button class="action-btn" id="startBtn">دەست پێکردن ←</button></div>';
}

function runCode(button){
  const box = button.closest('.code-box');
  const l = box.querySelector('.code-head span').textContent.toLowerCase();
  const lang = l==='css' ? 'css' : (l==='html' ? 'html' : 'js');
  const src = box.querySelector('pre').textContent;
  try{
    if(lang==='js') sessionStorage.setItem('zt-js-in', src);
    else sessionStorage.setItem('zt-play-in', JSON.stringify({ lang:lang, code:src }));
  }catch(e){}
  location.href = lang==='js' ? 'js-live.html' : 'playground.html';
}

/* Python و SQL لە هەمان شوێن کار دەکەن */
function runInline(button){
  const box = button.closest('.code-box'), sql = box.querySelector('.code-head span').textContent.toLowerCase()==='sql';
  const src = box.querySelector('pre').textContent;
  let out = box.querySelector('.run-out');
  if(!out){ out = document.createElement('div'); out.className = 'run-out'; box.appendChild(out); }
  out.innerHTML = '<p>⏳ کار دەکات... (یەکەم جار کەمێک دەخایەنێت)</p>'; button.disabled = true;
  /* SQL: کۆدەکانی پێشووی هەمان وانە یەکەم جێبەجێ دەکرێن تا خشتەکان هەبن */
  const before = [];
  if(sql){
    const add = root => { for(const b of root.querySelectorAll('.code-box')){ if(b===box) return; if(b.querySelector('.code-head span').textContent.toLowerCase()==='sql') b.querySelector('pre').textContent.split(';').forEach(s=>before.push(s)); } };
    for(let k=0;k<currentLesson;k++){ const d = document.createElement('div'); d.innerHTML = lessons[k].html; add(d); }
    add(box.parentElement);
  }
  else for(const b of box.parentElement.querySelectorAll('.code-box')){ if(b===box) break; if(/^(python|py)$/i.test(b.querySelector('.code-head span').textContent)) before.push(b.querySelector('pre').textContent); }
  (sql ? ZTRun.sql(src,[],before) : ZTRun.python(src,[],before)).then(o=>{ out.innerHTML = ZTRun.show(o); button.disabled = false; });
}

function copyCode(button){
  const code = button.closest('.code-box').querySelector('pre').textContent;
  const ok = ()=>{ button.textContent='کۆپی کرا ✓'; setTimeout(()=>button.textContent='کۆپی',1500); };
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(code).then(ok).catch(()=>fallbackCopy(code,ok));
  } else fallbackCopy(code,ok);
}
function fallbackCopy(code,ok){
  const a = document.createElement('textarea');
  a.value = code; document.body.appendChild(a); a.select();
  try{ document.execCommand('copy'); ok(); }catch(e){}
  a.remove();
}

function renderMore(){
  const box = document.getElementById('moreCourses');
  const links = [
    ...Object.entries(COURSES).filter(([id])=>id!==courseId).map(([id,c])=>['course.html?c='+id,c.icon,c.title,c.desc.split(':')[0]])
  ];
  box.innerHTML = links.map(l=>'<a class="course" href="'+l[0]+'"><div class="course-icon">'+l[1]+'</div><h3>'+l[2]+'</h3><p>'+l[3]+'</p><small>بیکەرەوە ←</small></a>').join('');
}

/* ---------- start ---------- */
(async function init(){
  document.title = course.title + ' | زانستی تەکنەلۆژیا';
  document.getElementById('courseTitle').innerHTML = 'فێربوونی <span>'+inline(course.title)+'</span>';
  document.getElementById('courseDesc').textContent = course.desc;
  document.getElementById('courseIcon').textContent = course.icon;

  try{
    const res = await fetch(course.file, { cache:'default' });
    if(!res.ok) throw new Error(res.status);
    lessons = parseCourse(await res.text());
    if(!lessons.length) throw new Error('empty');
  }catch(e){
    document.getElementById('lessonContent').innerHTML = '<div class="error-box">⚠️ نەتوانرا وانەکان بار بکرێن. ئینتەرنێتەکەت بپشکنە و دووبارە هەوڵ بدەوە.</div>';
    return;
  }

  let saved = load();
  if(courseId==='html' && !saved.done){            // import progress saved by the old HTML page
    try{
      const old = JSON.parse(localStorage.getItem('programmingHTMLCompleted') || '[]');
      const last = Number(localStorage.getItem('programmingHTMLLastLesson'));
      if(Array.isArray(old) && old.length){ saved = { done:old, last:Number.isInteger(last)?last:-1 }; localStorage.setItem(KEY, window.ZTmigrate?ZTmigrate(JSON.stringify(saved)):JSON.stringify(saved)); saved = load(); }
    }catch(e){}
  }
  completed = new Set((saved.done||[]).filter(i=>i>=0 && i<lessons.length));

  const mins = lessons.reduce((n,l)=>n+(parseInt(String(l.time).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),10)||0),0);
  document.getElementById('heroStats').innerHTML =
    '<div class="hero-stat"><b>'+lessons.length+'</b>وانە</div>'
    + (mins?'<div class="hero-stat"><b>'+Math.round(mins/60*10)/10+'</b>کاتژمێر</div>':'')
    + '<div class="hero-stat"><b>'+lessons.reduce((n,l)=>n+l.quizzes.length,0)+'</b>پرسیار</div>';

  document.getElementById('lessonContent').innerHTML = welcomeHTML();
  document.getElementById('startBtn').onclick = ()=>openLesson(Math.min(saved.last>=0 && saved.last<lessons.length ? saved.last : 0, lessons.length-1));
  document.getElementById('resetBtn').onclick = ()=>{
    if(confirm('دڵنیایت دەتەوێت پێشکەوتنەکەت سفر بکەیتەوە؟')){
      completed = new Set(); save({ last:-1 }); currentLesson = -1;
      document.getElementById('lessonContent').innerHTML = welcomeHTML();
      document.getElementById('startBtn').onclick = ()=>openLesson(0);
      renderLessons();
    }
  };
  renderLessons();
  const wanted = parseInt(params.get('l'),10);
  if(wanted>=1 && wanted<=lessons.length) openLesson(wanted-1);
  else if(saved.last>=0 && saved.last<lessons.length) openLesson(saved.last,false);
})();
