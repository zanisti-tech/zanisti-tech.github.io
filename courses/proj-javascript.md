# ١. ئامادەکردنی فایلەکان و HTML
@time: ٢٥ خولەک
@level: سەرەتایی
@practice: فۆڵدەری `todo-app` دروست بکە و سێ فایلەکە (`index.html` و `style.css` و `app.js`) تێیدا دابنێ. لە `app.js` دا `console.log('کار دەکات')` بنووسە و لە Console ی وێبگەڕدا (F12) دڵنیابەرەوە دەبینرێت.
@quiz: بۆچی `<script src="app.js" defer>` بەکاردێت؟ | *بۆ ئەوەی سکریپتەکە دوای دروستبوونی HTML کار بکات | بۆ ئەوەی سکریپتەکە هەرگیز کار نەکات | بۆ گۆڕینی CSS | بۆ سڕینەوەی HTML

### ئامانجی پڕۆژەکە

لەم پڕۆژەیەدا ئەپێکی ئەرکەکان (To-Do) دروست دەکەین. بەکارهێنەر دەتوانێت ئەرک زیاد بکات، وەک تەواوکراو نیشانەی بکات، بیسڕێتەوە و بە all و active و done فلتەری بکات. ئەرکەکان لە `localStorage` هەڵدەگیرێن، بۆیە دوای داخستنی وێبگەڕیش دەمێننەوە. هەر شتێک بە JavaScript ـی ڕەسەن دەکەین، بێ هیچ کتێبخانەیەک.

### پێکهاتەی HTML

یەکەم کار دروستکردنی `index.html` ـە. فۆڕمێکمان هەیە بۆ نووسینی ئەرک، سێ دوگمە بۆ فلتەر، لیستێکی بەتاڵ (`ul`) کە JavaScript پڕی دەکاتەوە و ژمارەی ئەرکە ماوەکان. هەر توخمێک `id` یان `data-filter` ی هەیە تا JavaScript بتوانێت بیدۆزێتەوە.

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ئەپی ئەرکەکان</title>
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>
<body>
  <main class="app">
    <h1>ئەرکەکانم</h1>

    <form id="task-form">
      <input id="task-input" type="text" placeholder="ئەرکێکی نوێ بنووسە..." autocomplete="off">
      <button type="submit">زیادکردن</button>
    </form>

    <div class="filters">
      <button class="active" data-filter="all">هەموو</button>
      <button data-filter="active">ماوە</button>
      <button data-filter="done">تەواوبوو</button>
    </div>

    <ul id="task-list"></ul>

    <div class="footer-bar">
      <span id="counter"></span>
      <button id="clear-done">سڕینەوەی تەواوبووەکان</button>
    </div>
  </main>
</body>
</html>
```

> `defer` وا دەکات سکریپتەکە دوای خوێندنەوەی HTML کار بکات، بۆیە `querySelector` توخمەکان دەدۆزێتەوە.

# ٢. دیزاینی ئەپەکە بە CSS
@time: ٢٠ خولەک
@level: سەرەتایی
@practice: ڕەنگی سەرەکی ئەپەکە لە شین بگۆڕە بۆ ڕەنگێکی دڵخواز لە `:root` دا. ئینجا ڕێکخستنێک بۆ `li:hover` زیاد بکە کە پشتەوەی ئەرکەکە کەمێک ڕۆشن بکات.
@quiz: کلاسی `.done` لە CSS بۆ چی بەکاردێت لەم ئەپەدا؟ | *بۆ هێڵ بەسەر دەقی ئەرکی تەواوبوودا هێنان و کاڵکردنەوەی | بۆ سڕینەوەی ئەرکەکە | بۆ گۆڕینی ناوی فایلەکە | بۆ ناردنی فۆڕمەکە

### دیزاینی سادە

پێش نووسینی JavaScript ڕووکەشی ئەپەکە ئامادە دەکەین، بۆ ئەوەی هەر لە سەرەتاوە ئەنجامی کارەکەت بە جوانی ببینیت. پەڕەکە ناوەڕاستە و کارتێکی سپی لەسەر پشتەوەی کاڵ دادەنرێت. گۆڕاوەکانی ڕەنگ لە `:root` دادەنرێن تا گۆڕینیان ئاسان بێت.

### کلاسەکان

سێ کلاس گرنگن. `.active` دوگمەی فلتەری ئێستا دیاری دەکات. `.done` بۆ ئەو `li` ـیانەیە کە ئەرکەکەیان تەواوبووە و هێڵ بەسەر دەقەکەیدا دەهێنێت. `.delete` دوگمەی سڕینەوەی هەر ئەرکێکە. JavaScript لە هەنگاوەکانی داهاتوودا ئەم کلاسانە زیاد و کەم دەکات.

```css
/* style.css */
:root {
  --primary: #3b82f6;
  --bg: #f1f5f9;
  --text: #1e293b;
  --danger: #ef4444;
}

* { box-sizing: border-box; }

body {
  font-family: Tahoma, sans-serif;
  background: var(--bg);
  color: var(--text);
  margin: 0;
  padding: 1rem;
}

.app {
  max-width: 520px;
  margin: 2rem auto;
  background: #fff;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

h1 { text-align: center; margin-top: 0; }

#task-form { display: flex; gap: 0.5rem; }
#task-input {
  flex: 1;
  padding: 0.7rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 1rem;
}

button {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1rem;
  background: var(--primary);
  color: #fff;
  font-size: 0.95rem;
}

.filters { display: flex; gap: 0.5rem; margin: 1rem 0; }
.filters button { flex: 1; background: #e2e8f0; color: var(--text); }
.filters button.active { background: var(--primary); color: #fff; }

#task-list { list-style: none; padding: 0; margin: 0; }
#task-list li {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid #e2e8f0;
}
#task-list li span { flex: 1; }
#task-list li.done span { text-decoration: line-through; opacity: 0.5; }
.delete { background: var(--danger); padding: 0.3rem 0.6rem; }

.footer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  font-size: 0.9rem;
}
.footer-bar button { background: transparent; color: var(--danger); }
```

> ئێستا ئەپەکە هیچ کاری ناکات، بەڵام ڕووکەشەکەی دروستە. ئەمە ئاساییە.

# ٣. دۆزینەوەی توخمەکان و render
@time: ٣٠ خولەک
@level: ناوەندی
@practice: لە Console دا `tasks.push({ id: 1, text: 'تاقیکردنەوە', done: false })` بنووسە و دواتر `render()` بانگ بکە. سەیر بکە ئەرکەکە لە لیستەکەدا دەرکەوێت. ئینجا `done` بکە بە `true`.
@quiz: لە `render()` بۆچی `textContent` باشترە لە `innerHTML` بۆ دەقی بەکارهێنەر؟ | *چونکە کۆدی HTML ی خراپ جێبەجێ ناکات و پارێزراوترە | چونکە خێراترە لە هەموو شتێک | چونکە ڕەنگی دەق دەگۆڕێت | چونکە فایلی نوێ دروست دەکات

### دۆزینەوەی توخمەکان

لە `app.js` دا سەرەتا بە `document.querySelector` توخمەکانی پەڕەکە دەگرین و لە گۆڕاوەدا هەڵیاندەگرین. `querySelectorAll` بۆ سێ دوگمەی فلتەر بەکاردێت، چونکە چەندین توخم دەگەڕێنێتەوە. دوو گۆڕاوی گشتی هەیە: `tasks` کە ئەرایەی ئەرکەکانە و `currentFilter` کە فلتەری ئێستایە.

### داتا و ڕووکەش جیا بن

بیرۆکەی سەرەکی ئەمەیە: **داتا** لە `tasks` دایە و `render()` ـی ڕووکەش لە داتاکە دروست دەکات. هەر جارێک داتا دەگۆڕین، `commit()` بانگ دەکەین و ئەو `render()` دەکاتەوە. هەر ئەرکێک ئۆبجێکتێکە: `id` و `text` و `done`.

### فەنکشنی render

`render()` سەرەتا لیستەکە بەتاڵ دەکات، ئینجا ئەرکە پێویستەکان بە فلتەری ئێستا هەڵدەبژێرێت. بۆ هەر ئەرکێک `li` و checkbox و `span` و دوگمە دروست دەکات بە `document.createElement`. لە کۆتاییدا ژمارەی ئەرکە تەواونەبووەکان لە `counter` دا دەنووسێت.

```js
// app.js
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const counter = document.querySelector('#counter');
const clearBtn = document.querySelector('#clear-done');
const filterButtons = document.querySelectorAll('[data-filter]');

let tasks = [];
let currentFilter = 'all';

// هەر گۆڕانکارییەک لێرەوە تێدەپەڕێت
function commit() {
  render();
}

function render() {
  list.innerHTML = '';

  const visible = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.done;
    if (currentFilter === 'done') return task.done;
    return true;
  });

  visible.forEach((task) => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    if (task.done) li.classList.add('done');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'toggle';
    check.checked = task.done;

    const text = document.createElement('span');
    text.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = '✕';
    del.setAttribute('aria-label', 'سڕینەوە');

    li.append(check, text, del);
    list.append(li);
  });

  const left = tasks.filter((task) => !task.done).length;
  counter.textContent = left + ' ئەرک ماوە';
}

render();
```

> `render()` ی کۆتایی فایلەکە بەو کاتە لادەبرێت کە لە هەنگاوی ٦ دا `load()` دەخەینە جێگەی.

# ٤. زیادکردنی ئەرکی نوێ
@time: ٢٥ خولەک
@level: ناوەندی
@practice: ڕێگری بکە لە زیادکردنی ئەرکی دووبارە: پێش `addTask` بپشکنە ئایا ئەرکێک بەهەمان دەق هەیە (بە `tasks.some`). ئەگەر هەبوو `alert` پیشان بدە.
@quiz: `e.preventDefault()` لە submit ی فۆڕم چی دەکات؟ | *ڕێگری دەکات لە دووبارە بارکردنەوەی پەڕەکە | فۆڕمەکە دەسڕێتەوە | ئەرکەکە دەسڕێتەوە | ڕەنگ دەگۆڕێت

### گوێگرتن لە submit

بۆ ئەوەی ئەرکی نوێ زیاد بکەین، گوێ لە ڕووداوی `submit` ی فۆڕمەکە دەگرین. بە شێوەی ئاسایی فۆڕم پەڕەکە دووبارە بار دەکات و ئەو کارە هەموو داتاکانی ناو JavaScript دەسڕێتەوە، بۆیە `e.preventDefault()` یەکەم کاری هەر گوێگرێکی فۆڕمە.

### پاککردنەوەی دەق

کەسێک دەکرێت تەنها بۆشایی بنووسێت. `input.value.trim()` بۆشاییەکانی سەرەتا و کۆتایی دەسڕێتەوە و ئەگەر دەقەکە بەتاڵ بوو، `return` دەکەین تا هیچ ئەرکێکی بەتاڵ زیاد نەکرێت. دوای زیادکردن input بەتاڵ دەکەینەوە و focus دەگەڕێنینەوە بۆی تا بەکارهێنەر خێرا ئەرکی دواتر بنووسێت.

### id ی ئەرک

بۆ هەر ئەرکێک `id` ێکی تایبەت پێویستە تا بتوانین بیدۆزینەوە. `Date.now()` ژمارەیەکی جیاواز دەدات (میلی چرکەکانی ئێستا)، بۆیە بۆ ئەم پڕۆژەیە بەسە. ئەم کۆدە لە کۆتایی `app.js` ـەوە دابنێ، پێش `render();` ی کۆتایی.

```js
// app.js
function addTask(text) {
  tasks.push({ id: Date.now(), text: text, done: false });
  commit();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});
```

> هەمیشە داتای بەکارهێنەر بپشکنە و پاک بکەرەوە پێش ئەوەی هەڵیبگریت.

# ٥. تەواوکردن و سڕینەوە
@time: ٢٥ خولەک
@level: ناوەندی
@practice: دوگمەیەکی `edit` زیاد بکە کە بە `prompt` دەقی ئەرکەکە بگۆڕێت. دەق لە ئۆبجێکتی ئەرکەکەدا نوێ بکەرەوە و `commit()` بانگ بکە.
@quiz: event delegation چییە؟ | *گوێگرتن لە توخمی دایک و دۆزینەوەی ئەو توخمەی کلیکی لێکراوە بە `e.target` | دروستکردنی گوێگر بۆ هەر `li` بە جیا | سڕینەوەی هەموو ڕووداوەکان | گۆڕینی CSS

### بۆچی delegation؟

ئەرکەکان بە JavaScript دروست دەکرێن و هەر جارێک `render()` دەکرێت هەموو `li` ـەکان نوێ دەبنەوە. ئەگەر بۆ هەر دوگمەیەک گوێگرێکی جیا دابنێین، کارەکە ئاڵۆز و کەم-کارا دەبێت. باشتر ئەوەیە **تەنها یەک** گوێگر لەسەر `ul` دابنێین، چونکە کلیکی ناو ئەرکەکان بەرەو سەرەوە (bubble) دەچن بۆ `ul`.

### دۆزینەوەی ئەرک

لە ناو گوێگرەکەدا `e.target` ئەو توخمەیە کە ڕاستەوخۆ کلیکی لێکراوە. بە `closest('li')` نزیکترین `li` ی دایکی دەدۆزینەوە و `data-id` ی دەخوێنینەوە. بە `classList.contains` دەزانین دوگمەی سڕینەوەیە یان checkbox.

### گۆڕینی داتا

بۆ تەواوکردن `done` هەڵدەگەڕێنینەوە (`!t.done`). بۆ سڕینەوە `filter` بەکاردێنین بۆ دروستکردنی ئەرایەیەکی نوێ بێ ئەرکە سڕدراوەکە. لە هەردووکیاندا `commit()` ڕووکەش نوێ دەکاتەوە. ئەم کۆدە پێش `render();` ی کۆتایی دابنێ.

```js
// app.js
list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.classList.contains('delete')) {
    tasks = tasks.filter((t) => t.id !== id);
  } else if (e.target.classList.contains('toggle')) {
    const task = tasks.find((t) => t.id === id);
    if (task) task.done = !task.done;
  } else {
    return;
  }

  commit();
});
```

> `Number(li.dataset.id)` پێویستە، چونکە هەموو `data-*` یەکان وەک دەق دەخوێنرێنەوە.

# ٦. فلتەر و localStorage
@time: ٣٠ خولەک
@level: پێشکەوتوو
@practice: ئەرکێک زیاد بکە، پەڕەکە دووبارە بار بکەرەوە و دڵنیابەرەوە ئەرکەکە ماوە. پاشان لە DevTools لە Application و Local Storage داتاکە ببینە و بە دەست بیگۆڕە.
@quiz: `localStorage` ی وێبگەڕ تەنها چ جۆرە داتایەک هەڵدەگرێت؟ | *دەق (string)، بۆیە ئەرایە بە `JSON.stringify` دەگۆڕین | تەنها ژمارە | تەنها وێنە | ئۆبجێکتی JavaScript بە شێوەی ڕاستەوخۆ

### فلتەرەکان

دوگمەکانی فلتەر `data-filter` ـیان هەیە. کاتێک کلیکی لێدەکرێت `currentFilter` ی دەگۆڕین، کلاسی `active` تەنها بۆ دوگمەی ئێستا دادەنێین (`classList.toggle` لەگەڵ مەرجێک) و `render()` دەکەینەوە. هەروەها دوگمەی «سڕینەوەی تەواوبووەکان» ئەرکە تەواوبووەکان لە ئەرایەکە لادەبات.

### هەڵگرتن لە localStorage

`localStorage` فایلێکی بچووکە لە وێبگەڕدا و دوای داخستنیش دەمێنێتەوە. تەنها دەق هەڵدەگرێت، بۆیە `JSON.stringify` ئەرایەکە دەکات بە دەق و `JSON.parse` دەیگەڕێنێتەوە. `load()` ـی `try/catch` ی هەیە، چونکە ئەگەر داتاکە تێکچووبێت پەڕەکە نەوەستێت.

### commit ی نوێ

فەنکشنی `commit()` ی هەنگاوی ٣ بسڕەوە و ئەمەی خوارەوەی لەجێ دابنێ؛ ئێستا پێش `render()` داتاکە هەڵدەگرێت. هەروەها `render();` ی کۆتایی فایلەکە بسڕەوە و لە جێگەی `load(); render();` دابنێ.

```js
// app.js  (جێگەی commit ی کۆن)
const STORAGE_KEY = 'todo-tasks';

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : [];
  } catch (err) {
    tasks = [];
  }
}

function commit() {
  save();
  render();
}
```

```js
// app.js  (پێش load(); render(); دایبنێ)
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
});

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter((t) => !t.done);
  commit();
});

load();
render();
```

> `localStorage` بۆ هەر وێبسایتێک جیایە و وێبسایتی تر نایبینێت.

# ٧. تاقیکردنەوە، باشترکردن و بڵاوکردن
@time: ٣٥ خولەک
@level: پێشکەوتوو
@practice: ئەپەکە لەسەر GitHub Pages بڵاو بکەرەوە و لەسەر مۆبایلەکەت بیکەرەوە. ئەرکێک زیاد بکە و دڵنیابەرەوە لە هەمان مۆبایل دوای داخستن و کردنەوە ماوە. ئینجا ئایدیای نوێ (وەک ڕێکەوتی کۆتایی) بنووسە.
@quiz: کاتێک ئەرایەی `tasks` لە localStorage تێکچووبێت چی باشترە؟ | *بە `try/catch` و پشکنینی `Array.isArray` دەگەڕێینەوە بۆ ئەرایەیەکی بەتاڵ | پەڕەکە دەوەستێنین | هەموو وێبسایتەکە دەسڕینەوە | هیچ نەکەین

### لیستی تاقیکردنەوە

ئەپەکە بە ئەم ڕێزە تاقی بکەرەوە:

- ئەرکێکی بەتاڵ زیاد ناکرێت.
- ئەرکێکی نوێ لە لیستەکەدا دەردەکەوێت و ژمارەی «ماوە» زیاد دەبێت.
- Checkbox ئەرکەکە دەکات بە تەواوبوو و هێڵ بەسەریدا دێت.
- دوگمەی ✕ ئەرکەکە دەسڕێتەوە.
- فلتەرەکان دروست کار دەکەن و دوای F5 ئەرکەکان دەمێننەوە.

هەڵەکان لە Console ی وێبگەڕدا (F12) دەبینرێن.

### باشترکردنی load

داتای `localStorage` دەکرێت بە دەست یان بە هەڵە بگۆڕدرێت. بۆیە لە `load()` ـدا دڵنیا دەبین ئەوەی هەڵگیراوە ئەرایەیە. ئەم وەشانە جێگەی `load()` ی هەنگاوی ٦ دەگرێتەوە.

```js
// app.js  (جێگەی load ی هەنگاوی ٦)
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    tasks = Array.isArray(data) ? data : [];
  } catch (err) {
    tasks = [];
  }
}
```

### بڵاوکردن لەسەر GitHub Pages

1. repository ێکی نوێ بە ناوی `todo-app` دروست بکە.
2. هەر سێ فایلەکە (`index.html` و `style.css` و `app.js`) بارکە و Commit بکە.
3. لە Settings و Pages لقی `main` هەڵبژێرە.
4. دوای چەند خولەکێک لینکی `https://username.github.io/todo-app/` ئامادەیە.

### هەنگاوی داهاتوو

ئێستا ئەپێکی تەواوت هەیە. بیرۆکەی باشترکردن: دەستکاریکردنی ئەرک، ڕێکەوتی کۆتایی، ڕیزکردنی ئەرکەکان بە drag and drop و پشتگیری dark mode.

> `localStorage` تەنها لە وێبگەڕی هەمان کەسدا دەمێنێتەوە؛ بۆ هاوبەشکردن لەگەڵ ئامێرەکانی تر سێرڤەر پێویستە.
