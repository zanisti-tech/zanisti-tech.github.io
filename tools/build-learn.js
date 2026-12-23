#!/usr/bin/env node
/* Generates static, crawlable lesson pages (learn/<id>.html) and sitemap.xml
   from courses/*.md.  Run:  node tools/build-learn.js   */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://zanisti-tech.github.io';
const TODAY = new Date().toISOString().slice(0, 10);

const COURSES = {
  html:       { icon:'🌐', title:'HTML',            kw:'HTML, فێربوونی HTML، وێبسایت، HTML5، فۆڕم', desc:'فێربوونی HTML بە کوردی لە سفرەوە: تێگ، لینک، وێنە، خشتە، فۆڕم، Semantic HTML و پڕۆژەی کۆتایی، بە ٢٤ وانە و نموونەی کۆد.' },
  css:        { icon:'🎨', title:'CSS',             kw:'CSS, فێربوونی CSS، دیزاینی وێب، Flexbox, Grid',            desc:'فێربوونی CSS بە کوردی: ڕەنگ، فۆنت، Box Model، Flexbox، Grid و ڕیسپۆنسیڤ لە سفرەوە، بە نموونەی کۆد و ئەرکی کرداری.' },
  javascript: { icon:'⚡', title:'JavaScript',      kw:'JavaScript, فێربوونی JavaScript، DOM، پرۆگرامسازی وێب',    desc:'فێربوونی JavaScript بە کوردی: گۆڕاو، فەنکشن، Array، Object، DOM، ڕووداو، fetch و پڕۆژەی کۆتایی، بە نموونەی کۆد.' },
  python:     { icon:'🐍', title:'Python',          kw:'Python, فێربوونی Python، پرۆگرامسازی، OOP',                desc:'فێربوونی Python بە کوردی لە سفرەوە: مەرج، گەڕانەوە، لیست، Dictionary، فەنکشن، فایل، OOP و پڕۆژەی کۆتایی.' },
  sql:        { icon:'🗄️', title:'SQL',             kw:'SQL, فێربوونی SQL، داتابەیس، JOIN',                        desc:'فێربوونی SQL و داتابەیس بە کوردی: SELECT، WHERE، UPDATE، GROUP BY، کلیل و JOIN بە نموونەی ڕاستەقینە.' },
  php:        { icon:'🐘', title:'PHP',             kw:'PHP, فێربوونی PHP، سیستەمی وێب، PDO',                      desc:'فێربوونی PHP بە کوردی: فۆڕم، Session، PDO، MySQL و ئاسایشی بنەڕەتی لە سەرەتاوە تا پڕۆژە.' },
  computer:   { icon:'🖥️', title:'کۆمپیوتەر',       kw:'کۆمپیوتەر، هاردوێر، سۆفتوێر، Windows, ئاسایشی سایبەری',    desc:'فێربوونی کۆمپیوتەر بە کوردی لە سفرەوە: CPU، RAM، SSD، سیستەمی کارپێکردن، فایل، ئینتەرنێت، ئاسایش و چارەسەری کێشە، بە ٣٠ وانە.' },
  ai:         { icon:'🧠', title:'زیرەکی دەستکرد',  kw:'زیرەکی دەستکرد، AI، فێربوونی ئامێر، LLM، Machine Learning', desc:'فێربوونی زیرەکی دەستکرد بە کوردی: فێربوونی ئامێر، تۆڕی دەمار، مۆدێلە زمانییەکان، Prompt، ئەخلاق و ڕێگای فێربوون.' },
  network:    { icon:'🌐', title:'تۆڕ و ئینتەرنێت', kw:'تۆڕ، ئینتەرنێت، IP، DNS، Wi-Fi، ئاسایشی تۆڕ',              desc:'فێربوونی تۆڕی کۆمپیوتەر بە کوردی: IP، DNS، Router، TCP/UDP، HTTP، Wi-Fi، فەرمانەکانی ping و traceroute و ئاسایشی تۆڕ.' }
};

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function inline(s){
  s = esc(s);
  const codes = [];
  s = s.replace(/`([^`]+)`/g,(m,c)=>{ codes.push(c); return '\u0000'+(codes.length-1)+'\u0000'; });
  s = s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  return s.replace(/\u0000(\d+)\u0000/g,(m,i)=>'<code>'+codes[+i]+'</code>');
}
function plain(s){ return s.replace(/[`*]/g,''); }

function parseCourse(text){
  const out = []; let cur = null, para = [], list = null, code = null;
  const flushPara = ()=>{ if(para.length){ cur.html += '<p>'+inline(para.join(' '))+'</p>'; para = []; } };
  const flushList = ()=>{ if(list){ cur.html += '<'+list.type+'>'+list.items.map(i=>'<li>'+inline(i)+'</li>').join('')+'</'+list.type+'>'; list = null; } };
  const flush = ()=>{ flushPara(); flushList(); };
  for(const raw of text.replace(/\r/g,'').split('\n')){
    if(code){
      if(raw.trim().startsWith('```')){
        cur.html += '<div class="code-box"><div class="code-head"><span>'+esc(code.lang||'code')+'</span></div><pre>'+esc(code.lines.join('\n'))+'</pre></div>';
        code = null;
      } else code.lines.push(raw);
      continue;
    }
    const line = raw.trim(); let m;
    if((m = line.match(/^# (.+)/))){ flush(); cur = { title:m[1], time:'', level:'سەرەتایی', practice:'', quizzes:[], html:'' }; out.push(cur); continue; }
    if(!cur) continue;
    if(line.startsWith('```')){ flush(); code = { lang:line.slice(3).trim(), lines:[] }; continue; }
    if((m = line.match(/^@(time|level|practice|quiz):\s*(.*)$/))){
      flush();
      if(m[1]==='quiz'){
        const parts = m[2].split('|').map(x=>x.trim()).filter(Boolean);
        if(parts.length>=3) cur.quizzes.push({ q:parts[0], opts:parts.slice(1).map(p=>({ text:p.replace(/^\*/,''), right:p.startsWith('*') })) });
      } else cur[m[1]] = m[2];
      continue;
    }
    if(line===''){ flush(); continue; }
    if((m = line.match(/^###\s+(.+)/))){ flush(); cur.html += '<h3>'+inline(m[1])+'</h3>'; continue; }
    if((m = line.match(/^>\s?(.*)/))){ flush(); cur.html += '<div class="tip">💡 '+inline(m[1])+'</div>'; continue; }
    if((m = line.match(/^[-*]\s+(.+)/))){ flushPara(); if(!list||list.type!=='ul'){ flushList(); list={type:'ul',items:[]}; } list.items.push(m[1]); continue; }
    if((m = line.match(/^\d+[.)]\s+(.+)/))){ flushPara(); if(!list||list.type!=='ol'){ flushList(); list={type:'ol',items:[]}; } list.items.push(m[1]); continue; }
    flushList(); para.push(line);
  }
  flush(); return out;
}

const NAV = `<a href="../index.html">ماڵەوە</a>
    <a href="../programming.html">پرۆگرامسازی</a>
    <a href="../course.html?c=computer">کۆمپیوتەر</a>
    <a href="../learn/ai.html">زیرەکی دەستکرد</a>
    <a href="../learn/network.html">تۆڕ</a>
    <a href="../quizzes.html">تاقیکردنەوەکان</a>
    <a href="../search.html">🔍 گەڕان</a>`;

function page(id, c, lessons){
  const url = `${SITE}/learn/${id}.html`;
  const title = `فێربوونی ${c.title} بە کوردی | ${lessons.length} وانە - زانستی تەکنەلۆژیا`;
  const ld = {
    '@context':'https://schema.org', '@type':'Course',
    name:`فێربوونی ${plain(c.title)} بە کوردی`, description:c.desc, inLanguage:'ckb', url,
    isAccessibleForFree:true,
    provider:{ '@type':'Organization', name:'زانستی تەکنەلۆژیا', sameAs:SITE+'/' },
    hasCourseInstance:{ '@type':'CourseInstance', courseMode:'online', courseWorkload:'PT'+Math.max(1,Math.round(lessons.length*0.4))+'H' }
  };
  const toc = lessons.map((l,i)=>`<li><a href="#lesson-${i+1}">${inline(l.title)}</a></li>`).join('\n      ');
  const arts = lessons.map((l,i)=>`
  <article class="panel" id="lesson-${i+1}"><div class="lesson-body">
    <div class="lesson-meta"><span class="meta">📘 وانەی ${i+1}</span>${l.time?`<span class="meta">⏱ ${inline(l.time)}</span>`:''}<span class="meta">⭐ ئاستی ${inline(l.level)}</span></div>
    <h2>${inline(l.title)}</h2>
    ${l.html}
    ${l.practice?`<div class="practice"><h3>🛠️ ئەرکی کرداری</h3><p>${inline(l.practice)}</p></div>`:''}
    ${l.quizzes.map(q=>`<details class="quiz-box"><summary>🧪 ${inline(q.q)}</summary><ul>${q.opts.map(o=>`<li>${inline(o.text)}${o.right?' ✅':''}</li>`).join('')}</ul></details>`).join('')}
  </div></article>`).join('\n');
  return `<!DOCTYPE html>
<html lang="ckb" dir="rtl" data-dark>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<script src="../theme.js"></script>
<link rel="manifest" href="../manifest.json">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="زانستی تەکنەلۆژیا">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<meta name="theme-color" content="#0e2a45">
<title>${esc(title)}</title>
<meta name="description" content="${esc(c.desc)}">
<meta name="keywords" content="${esc(c.kw)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(c.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="../icon-192.png">
<link rel="stylesheet" href="../course.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>.panel{margin:0 0 18px}.toc{padding:20px 26px;line-height:2.2}.toc ol{list-style:none;padding:0;color:var(--ztx2,hsl(calc(209 + var(--dh,0)),44.6%,83.7%))}.toc a{color:var(--act,hsl(calc(195 + var(--dh,0)),100.0%,78.0%))}.toc a:hover{color:#ffffff}.cta-row{margin:22px 0;display:flex;gap:10px;flex-wrap:wrap}.cta-row a{display:inline-block}details.quiz-box summary{cursor:pointer;font-weight:700;color:var(--act,hsl(calc(195 + var(--dh,0)),100.0%,91.4%))}details.quiz-box ul{padding-right:22px;margin-top:10px;color:hsl(calc(209 + var(--dh,0)),48.9%,90.8%)}.hero{grid-template-columns:1fr}</style>
<link rel="stylesheet" href="../tabbar.css">
<link rel="stylesheet" href="../header.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap"></noscript>
<meta name="color-scheme" content="dark">
<link rel="stylesheet" href="../aurora.css">
</head>
<body>
<script src="../header.js"></script>
<header class="topbar">
  <a class="brand" href="../index.html"><div class="brand-icon">⌘</div><div><h2>زانستی تەکنەلۆژیا</h2><p>فێربوون · دروستکردن · داهێنان</p></div></a>
  <button class="menu-btn" onclick="document.getElementById('nav').classList.toggle('show')" aria-label="مینیو">☰</button>
  <nav class="nav" id="nav">
    ${NAV}
  </nav>
</header>
<main class="container">
  <section class="hero">
    <div class="hero-content">
      <h1>فێربوونی <span>${inline(c.title)}</span> بە کوردی ${c.icon}</h1>
      <p>${esc(c.desc)}</p>
      <div class="hero-stats"><div class="hero-stat"><b>${lessons.length}</b>وانە</div><div class="hero-stat"><b>${lessons.reduce((n,l)=>n+l.quizzes.length,0)}</b>پرسیار</div><div class="hero-stat"><b>بەخۆڕایی</b>بۆ هەمووان</div></div>
      <div class="cta-row"><a class="action-btn" href="../course.html?c=${id}">🚀 دەستپێکردن بە شێوەی کارلێککار (پێشکەوتن و پرسیار)</a></div>
    </div>
  </section>
  <nav class="panel toc" aria-label="ناوەڕۆک"><h2 style="font-size:20px;margin-bottom:6px">ناوەڕۆکی کۆرس</h2>
    <ol>
      ${toc}
    </ol>
  </nav>
${arts}
  <div class="cta-row"><a class="action-btn" href="../course.html?c=${id}">پێشکەوتنی خۆت پاشەکەوت بکە ←</a><a class="action-btn secondary" href="../index.html">گەڕانەوە بۆ ماڵەوە</a></div>
</main>
<footer>زانستی تەکنەلۆژیا · فێربوون بێ سنوورە ❤️</footer>
<script src="../tabbar.js"></script>
</body>
</html>
`;
}

const built = [];
for(const [id,c] of Object.entries(COURSES)){
  const lessons = parseCourse(fs.readFileSync(path.join(ROOT,'courses',id+'.md'),'utf8'));
  fs.mkdirSync(path.join(ROOT,'learn'),{recursive:true});
  fs.writeFileSync(path.join(ROOT,'learn',id+'.html'), page(id,c,lessons));
  built.push(id); console.log('learn/'+id+'.html', lessons.length,'lessons');
}

const urls = ['/', '/programming.html', '/quizzes.html', '/playground.html', '/js-live.html', '/library.html', '/projects.html', '/videos.html', ...built.map(id=>`/learn/${id}.html`)];
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>`  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT,'sitemap.xml'), sm);
console.log('sitemap.xml', urls.length, 'urls');
