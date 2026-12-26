# ١. ئامادەکردنی فایلەکان و پێکهاتەی HTML
@time: ٢٥ خولەک
@level: سەرەتایی
@practice: لە `index.html` ناوی بەرهەمەکە بگۆڕە بۆ بەرهەمێکی خەیاڵیی خۆت (بۆ نموونە ئەپێکی خوێندن). دڵنیابەرەوە کە `style.css` بە دروستی بەستراوەتەوە بە گۆڕینی ڕەنگی `body` بۆ سوور و دوای ئەوە گەڕاندنەوەی.
@quiz: چۆن فایلی CSS دەبەستینەوە بە HTML؟ | *بە `<link rel="stylesheet" href="style.css">` لە ناو head | بە `<css src="style.css">` لە ناو body | بە `<style href="style.css">` | بە `<script src="style.css">`

### ئامانجی پڕۆژەکە

لەم پڕۆژەیەدا پەڕەی فرۆشتنێکی responsive دروست دەکەین بۆ بەرهەمێکی نموونەیی بە ناوی «ئەپی فێربوون». پەڕەکە hero، تایبەتمەندییەکان، نرخەکان و فووتەری هەیە و تێمەکەی تاریکە لەگەڵ ڕەنگی زێڕین. ئامرازەکانمان Flexbox و Grid و media queries و `transition` ـن.

### دروستکردنی فایلەکان

فۆڵدەرێک بە ناوی `landing` دروست بکە و دوو فایلی تێدا دابنێ: `index.html` و `style.css`. سەرەتا HTML ی تەواوی پەڕەکە دەنووسین، چونکە دەبێت پێش دیزاین پێکهاتەکە ڕێک بێت. لە هەنگاوەکانی داهاتوودا تەنها `style.css` پڕ دەکەینەوە.

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ئەپی فێربوون</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#">فێربوون</a>
    <nav><a href="#features">تایبەتمەندی</a><a href="#pricing">نرخ</a></nav>
  </header>

  <section class="hero">
    <h1>فێربە، هەر ئێستا و هەر کوێ</h1>
    <p>ئەپێک بۆ فێربوونی پڕۆگرامکردن بە زمانی کوردی.</p>
    <a class="btn" href="#pricing">دەستپێبکە</a>
  </section>

  <section id="features" class="features">
    <h2>بۆچی ئێمە؟</h2>
    <div class="grid">
      <div class="card"><h3>خێرا</h3><p>وانەی کورت و ڕوون.</p></div>
      <div class="card"><h3>کرداری</h3><p>پڕۆژە و ئەرکی ڕاستەقینە.</p></div>
      <div class="card"><h3>بێ بەرامبەر</h3><p>وانەی سەرەتایی بێ بەرامبەرن.</p></div>
    </div>
  </section>

  <section id="pricing" class="pricing">
    <h2>نرخەکان</h2>
    <div class="plans">
      <div class="plan"><h3>بنەڕەتی</h3><p class="price">$0</p><a class="btn" href="#">هەڵبژێرە</a></div>
      <div class="plan featured"><h3>پڕۆ</h3><p class="price">$9</p><a class="btn" href="#">هەڵبژێرە</a></div>
      <div class="plan"><h3>تیم</h3><p class="price">$29</p><a class="btn" href="#">هەڵبژێرە</a></div>
    </div>
  </section>

  <footer class="footer"><p>&copy; 2026 ئەپی فێربوون</p></footer>
</body>
</html>
```

### ڕوونکردنەوەی HTML

پێکهاتەکە پێنج بەشە: `header` بۆ مێنۆ، بەشی `hero` بۆ پەیامی سەرەکی، `features` بۆ تایبەتمەندییەکان، `pricing` بۆ نرخەکان و `footer`. هەر بەشێک کلاسی تایبەتی خۆی هەیە و CSS لەڕێگەی ئەو کلاسانەوە دیزاینەکە دەگەیەنێتە سەریان. لە ئێستادا پەڕەکە بێ ڕێکخستنە، بەڵام هەموو بەشەکان لە شوێنی خۆیان دانراون.

### CSS ی بنەڕەتی

لە `style.css` دا سەرەتا گۆڕاوە (variables) ی ڕەنگەکان و ڕێکخستنی گشتی دەنووسین. `box-sizing: border-box` وا دەکات `padding` نەچێتە سەر پانی توخمەکە.

```css
/* style.css */
:root {
  --bg: #0d0d0d;
  --card: #1a1a1a;
  --gold: #d4af37;
  --text: #f2f2f2;
  --muted: #a0a0a0;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: Tahoma, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.8;
}

a { text-decoration: none; }
h1, h2, h3 { color: var(--gold); }
```

> ڕەنگەکان لە یەک شوێن (`:root`) دابنێ؛ دواتر گۆڕینی تێمەکە تەنها چەند چرکەیە.

# ٢. ڕێکخستنی navbar و hero
@time: ٢٥ خولەک
@level: سەرەتایی
@practice: ڕەنگی دوگمەکە بگۆڕە بۆ شین و ئینجا دووبارە بیگەڕێنەوە سەر `var(--gold)`. تێبینی بکە کە لەبەر `var()` تەنها یەک شوێن دەگۆڕێت.
@quiz: بۆ ناونیشانی navbar لە ڕێکخستنی ئاسۆیی دانانی دوو بەش لە دوو لای پەڕەکە کام تایبەتمەندی گونجاوترە؟ | *`display: flex` لەگەڵ `justify-content: space-between` | `float: left` | `position: static` | `display: inline-table`

### navbar بە Flexbox

Flexbox بۆ ڕیزکردنی توخمەکان لە یەک ڕێدا باشترین ئامرازە. بە `display: flex` ـێک لەسەر `.navbar` ڕەمزەکە و لینکەکان لە یەک هێڵدا دەبن. `justify-content: space-between` لۆگۆ لە لایەک و لینکەکان لە لایەکی تر دادەنێت و `align-items: center` ئەوان لە ناوەڕاستی ستوونەوە ڕێک دەکات.

### sticky navbar

بە `position: sticky` و `top: 0` مێنۆکە لە سەرەوە دەمێنێتەوە کاتێک پەڕەکە دەگوێزیتەوە. `z-index` وا دەکات لەسەر ناوەڕۆکی تر بێت. ڕەنگی پشتەوەی نیمچە-شەفاف دەکرێت بە `rgba` ی ڕەش.

### hero

بەشی hero یەکەمین شتە کە بەکارهێنەر دەیبینێت، بۆیە گەورە و ڕوون دەبێت. بە `min-height: 90vh` نزیکەی هەموو شاشەکە دەگرێت و بە Flexbox ـی ستوونی ناوەڕۆکەکە لە ناوەڕاستدا دادەنرێت. `font-size` ـی ناونیشانەکە بە `clamp()` دیاری دەکرێت تا خۆکار لەگەڵ شاشە بگونجێت.

```css
/* style.css */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(13, 13, 13, 0.9);
  border-bottom: 1px solid #2a2a2a;
}
.logo { color: var(--gold); font-size: 1.5rem; font-weight: bold; }
.navbar nav a { color: var(--text); margin-inline-start: 1.5rem; }

.hero {
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
  background: radial-gradient(circle at top, #2a2208, var(--bg) 60%);
}
.hero h1 { font-size: clamp(2rem, 6vw, 4rem); }
.hero p { color: var(--muted); margin: 1rem 0 2rem; font-size: 1.2rem; }

.btn {
  display: inline-block;
  background: var(--gold);
  color: #111;
  padding: 0.8rem 2rem;
  border-radius: 999px;
  font-weight: bold;
}
```

> `margin-inline-start` لە ڕاست-بە-چەپ و چەپ-بە-ڕاست خۆکار ئاراستە دەگۆڕێت، بۆیە لە پەڕەی کوردی باشترە لە `margin-left`.

# ٣. تایبەتمەندییەکان بە CSS Grid
@time: ٢٥ خولەک
@level: ناوەندی
@practice: کارتی چوارەم بۆ تایبەتمەندییەکان زیاد بکە لە `index.html` و سەیر بکە grid ـەکە چۆن خۆکار ڕیزی نوێ دروست دەکات. ئینجا `gap` بگۆڕە بۆ `3rem`.
@quiz: `repeat(auto-fit, minmax(220px, 1fr))` چی دەکات؟ | *ستوونی بە قەبارەی کەمەوە ٢٢٠px دروست دەکات و بە بڕی بوارەکە بە خۆکار ژمارەیان دەگونجێنێت | هەمیشە تەنها سێ ستوون دروست دەکات | کارتەکان دەشارێتەوە | دیزاینەکە ناکات بە responsive

### بۆچی Grid؟

Flexbox بۆ یەک ڕێ یان یەک ستوون باشە، بەڵام Grid بۆ ڕێکخستنی دوو ئاراستە لە یەک کاتدا. بۆ کارتی تایبەتمەندییەکان ویستمان چەند کارتێک لە ڕیزێکدا بن و کاتێک شاشە بچووک بوو بچنە ڕیزی نوێ. Grid بەبێ هیچ media query ـێک ئەمە دەکات.

### auto-fit و minmax

دەستەواژەی `repeat(auto-fit, minmax(220px, 1fr))` دەڵێت: هەر ستوونێک دەبێت لانیکەم ٢٢٠px بێت، و ئەگەر شوێن مایەوە ستوونەکان بە یەکسانی پان دەبنەوە. ئەگەر شاشەکە تەنگ بوو، ستوونەکان دەچنە ڕیزی داهاتوو. `gap` بۆشایی نێوان کارتەکان دیاری دەکات.

### ڕووکەشی کارت

کارتەکان پشتەوەیان تۆخ و سنوورێکی هێڵی نەرم و لێواری خڕیان هەیە. بۆ ئەوەی دەقەکە بە باشی بخوێنرێتەوە `padding` ی گەورە دەدەین. هەروەها هەموو بەشەکان `padding` ی ستوونییان هەیە و ناونیشانەکان لە ناوەڕاست دەبن.

```css
/* style.css */
.features, .pricing {
  padding: 4rem 2rem;
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
}
.features h2, .pricing h2 { margin-bottom: 2rem; font-size: 2rem; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card {
  background: var(--card);
  border: 1px solid #2a2a2a;
  border-radius: 16px;
  padding: 2rem 1.5rem;
}
.card p { color: var(--muted); margin-top: 0.5rem; }
```

> هەمیشە `gap` بەکاربهێنە لە جێگەی `margin` بۆ بۆشایی نێوان توخمەکانی Grid و Flex.

# ٤. کارتەکانی نرخ
@time: ٢٥ خولەک
@level: ناوەندی
@practice: لە `.plan` ی `featured` نیشانەیەکی بچووک بە ناوی «باشترین» زیاد بکە بە `::before`. ئەمە هیچ گۆڕانکارییەک لە HTML ـدا ناوێت.
@quiz: لە کارتی نرخەکان بۆچی `flex-wrap: wrap` گرنگە؟ | *بۆ ئەوەی کارتەکان لە شاشەی بچووکدا بچنە ڕیزی نوێ | بۆ ئەوەی کارتەکان بسڕدرێنەوە | بۆ گۆڕینی ڕەنگ | بۆ دووبارەکردنەوەی دەق

### سێ کارت لە تەنیشت یەک

بۆ نرخەکان ئەم جارە Flexbox بەکاردەهێنین بۆ ئەوەی هەردوو ئامراز بەراورد بکەیت. `.plans` ـی `display: flex` دەبێت و `gap` ـی هەیە. `justify-content: center` کارتەکان لە ناوەڕاستدا دادەنێت و `flex-wrap: wrap` ڕێگە دەدات کاتێک شوێن نەما بچنە ڕیزی نوێ.

### پێکهاتەی کارتێک

هەر `.plan` ـێک `flex: 1 1 260px` ی هەیە؛ واتە دەتوانێت گەورە و بچووک ببێت، بەڵام بنەڕەتی پانییەکەی ٢٦٠px ـە. کارتی `featured` سنوورێکی زێڕینی ئەستوور و کەمێک گەورەتر دەبێت (`transform: scale`) تا بەرچاوتر بێت.

### نرخ

ژمارەی نرخ بە `font-size` ی گەورە و ڕەنگی زێڕین دەنووسرێت. هەروەها دوگمەی هەر کارتێک بە `margin-top: 1rem` لە نرخەکە دوور دەخرێتەوە.

```css
/* style.css */
.plans {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
}

.plan {
  flex: 1 1 260px;
  max-width: 340px;
  background: var(--card);
  border: 1px solid #2a2a2a;
  border-radius: 16px;
  padding: 2rem;
}

.plan.featured {
  border: 2px solid var(--gold);
  transform: scale(1.05);
}

.price {
  font-size: 3rem;
  font-weight: bold;
  color: var(--gold);
  margin: 1rem 0;
}
.plan .btn { margin-top: 1rem; }
```

> Flexbox بۆ ڕیزی تاک باشە و Grid بۆ تۆڕی دوو ئاراستەیی؛ هەردووکیان پێکەوە باشترین ئەنجام دەدەن.

# ٥. hover و ئەنیمەیشن
@time: ٢٥ خولەک
@level: ناوەندی
@practice: ئەنیمەیشنێکی `@keyframes` بۆ ناونیشانی hero زیاد بکە کە بە شێوەی لەخوارەوە دەرکەوێت (`opacity` لە ٠ بۆ ١ و `translateY` لە ٢٠px بۆ ٠). ماوەکەی دوو چرکە بێت.
@quiz: `transition: transform 0.3s` چی دەکات؟ | *گۆڕانی `transform` بە نەرمی لە ماوەی ٠.٣ چرکەدا ئەنجام دەدات | هەمیشە ئەنیمەیشن دووبارە دەکاتەوە | ڕەنگی پەڕەکە دەگۆڕێت | کارتەکە دەسڕێتەوە

### transition

بە `transition` گۆڕانکاری CSS ـەکان بە نەرمی ڕوو دەدەن، نەک لەناکاو. لە `.card` ـدا `transition` بۆ `transform` و `border-color` و `box-shadow` دادەنێین. کاتێک ماوس دەگاتە سەر کارتەکە (`:hover`) کارتەکە کەمێک بەرز دەبێتەوە و سێبەرێکی زێڕین دەردەکەوێت.

### hover بۆ دوگمە

دوگمەکەش هەمان شت دەکات: بە hover دا ڕەنگەکەی ڕۆشنتر دەبێت و کەمێک گەورە دەبێت. بەڵام `scale(1.05)` ـی کارتی `featured` ی هەنگاوی پێشوو لەگەڵ hover ـدا دەبێت بە هەڵگرتنی هەمان `transform`، بۆیە بۆ ئەو کارتە `scale(1.08)` دادەنێین.

### @keyframes

بۆ ئەنیمەیشنێکی ئاڵۆزتر `@keyframes` بەکاردێت. لێرەدا ناونیشانی hero بە `fadeUp` دەرەکەوێت. `animation` ـی سادە بەم شێوەیە دەنووسرێت: ناوی ئەنیمەیشن، ماوە و جۆری خێرایی. ئەمەش هیچ JavaScript ـێکی ناوێت.

```css
/* style.css */
.card, .plan, .btn {
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  border-color: var(--gold);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25);
}

.plan:hover { box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25); }
.plan.featured:hover { transform: scale(1.08); }
.plan:not(.featured):hover { transform: translateY(-8px); }

.btn:hover {
  background: #f0cd55;
  transform: scale(1.05);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.hero h1, .hero p, .hero .btn {
  animation: fadeUp 1s ease backwards;
}
.hero p { animation-delay: 0.2s; }
.hero .btn { animation-delay: 0.4s; }
```

> تەنها `transform` و `opacity` ئەنیمەیت بکە؛ ئەوان خێراترین و نەرمترین ئەنیمەیشنن لە وێبگەڕدا.

# ٦. responsive بە media queries
@time: ٢٥ خولەک
@level: ناوەندی
@practice: بە Developer Tools ی وێبگەڕ (F12) و دوگمەی Device Toolbar پەڕەکە لەسەر iPhone و iPad تاقی بکەرەوە. breakpoint ێکی سێیەم بۆ `1200px` زیاد بکە و `max-width` ی بەشەکان گەورەتر بکە.
@quiz: `@media (max-width: 600px)` کەی کار دەکات؟ | *کاتێک پانی شاشە ٦٠٠px یان کەمتر بێت | کاتێک پانی شاشە لە ٦٠٠px زیاتر بێت | تەنها لەسەر چاپکردن | تەنها لەسەر کۆمپیوتەری ماڵەوە

### گونجاندن لەگەڵ مۆبایل

کەسانی زۆر پەڕەکە لەسەر مۆبایل دەکەنەوە. ئێمە پەڕەکەمان بە شێوەیەک نووسیوە کە بەشی زۆری کار بە `auto-fit` و `flex-wrap` دەکات، بەڵام هێشتا هەندێک شت دەبێت چاک بکرێن: navbar و ناونیشانەکان و `transform: scale` ی کارتی featured.

### media query

`@media (max-width: 768px)` تەنها کاتێک کار دەکات پانی شاشە ٧٦٨px یان کەمتر بێت. لەناو ئەو کۆدەدا ئەو دیزاینانە دەگۆڕین کە بۆ شاشەی بچووک دەگونجێن. لێرەدا navbar ـەکە دەبێت بە ستوونی و بۆشاییەکان کەمتر دەکرێن و کارتی featured دەگەڕێتەوە بۆ قەبارەی ئاسایی، چونکە `scale` لە شاشەی بچووکدا لە شاشەکە دەردەچێت.

### شاشەی زۆر بچووک

بۆ ژێر `480px` ـیش دوگمەکان بە پانیی تەواو دەکەین تا بە ئاسانی بە پەنجە بکرێنەوە. هەمیشە پەڕەکە بە Device Toolbar تاقی بکەرەوە.

```css
/* style.css */
@media (max-width: 768px) {
  .navbar { flex-direction: column; gap: 0.5rem; }
  .navbar nav a { margin: 0 0.75rem; }

  .hero { min-height: 70vh; }

  .features, .pricing { padding: 3rem 1rem; }

  .plan.featured,
  .plan.featured:hover { transform: none; }
}

@media (max-width: 480px) {
  .btn { display: block; width: 100%; text-align: center; }
  .plan { max-width: 100%; }
  .price { font-size: 2.4rem; }
}
```

> هەمیشە لە `<head>` دا `meta viewport` ی هەبێت، ئەگینا media query لەسەر مۆبایل کار ناکات.

# ٧. تاقیکردنەوە، باشترکردن و بڵاوکردن
@time: ٣٠ خولەک
@level: ناوەندی
@practice: پەڕەکە لەسەر GitHub Pages بڵاو بکەرەوە و بە Lighthouse (لە DevTools) پشکنینی Performance و Accessibility بکە. هەوڵ بدە نمرەی هەردووکیان لە ٩٠ زیاتر بێت.
@quiz: بۆچی `prefers-reduced-motion` گرنگە؟ | *بۆ ئەوانەی ئەنیمەیشن بۆیان ناڕەحەتە و دەیانەوێت کەمتر بێت | بۆ خێراکردنی ئینتەرنێت | بۆ گۆڕینی زمانی پەڕەکە | بۆ چاپکردنی پەڕەکە

### پشکنینی کۆتایی

پێش بڵاوکردن ئەمانە بپشکنە:

- پەڕەکە لە پانییەکانی ٣٢٠ و ٧٦٨ و ١٢٠٠ پیکسڵ دروست دەردەکەوێت.
- هەموو دوگمە و لینکەکان hover و focus ـیان هەیە.
- ڕەنگی دەق و پشتەوە جیاوازیی تەواویان هەیە؛ زێڕ لەسەر ڕەش باشە.
- ئەنیمەیشنەکان کەسانی هەستیار ناڕەحەت ناکەن.

### باشترکردنی ئاسانکاری

بۆ ئەو کەسانەی ئەنیمەیشن ناڕەحەتیان دەکات، media query ی `prefers-reduced-motion` ئەنیمەیشن دەکوژێنێتەوە. هەروەها `:focus-visible` بۆ ئەو کەسانەیە کە بە کیبۆرد کار دەکەن و دەبێت دەوری توخمی چالاک دیار بێت. هەردووکیان لە کۆتایی `style.css` دا زیاد بکە.

```css
/* style.css */
html { scroll-behavior: smooth; }

a:focus-visible, .btn:focus-visible {
  outline: 3px solid var(--gold);
  outline-offset: 3px;
}

.footer {
  text-align: center;
  padding: 2rem;
  color: var(--muted);
  border-top: 1px solid #2a2a2a;
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

### بڵاوکردن

1. لە GitHub دا repository ێک بە ناوی `landing` دروست بکە.
2. `index.html` و `style.css` بارکە (Upload files) و Commit بکە.
3. لە Settings، پاشان Pages، لقی `main` هەڵبژێرە.
4. دوای چەند خولەکێک لینکی `https://username.github.io/landing/` کار دەکات.

### دوای پڕۆژە

ئێستا پەڕەیەکی تەواوی responsive ـت هەیە کە دەتوانیت بیکەیت بە قاڵب بۆ هەر بەرهەمێک. هەنگاوی داهاتوو ئەوەیە JavaScript زیاد بکەیت، بۆ نموونە مێنۆی مۆبایل یان گۆڕینی تێم.

> لە هەموو کاتێک دا پێش بڵاوکردن بە چاوی بەکارهێنەر پەڕەکە ببینە، نەک بە چاوی دروستکەر.
