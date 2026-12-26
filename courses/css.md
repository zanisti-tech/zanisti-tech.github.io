# ١. CSS چییە؟

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: فایلێکی `index.html` و فایلێکی `style.css` دروست بکە. لە HTML دا `h1` و دوو `p` بنووسە، فایلی CSS ببەستەرەوە بە `link`، ئینجا ڕەنگی `h1` بگۆڕە و ڕەنگی نووسینی `p` یش دیاری بکە.
@quiz: کامیان باشترین شێوازە بۆ زۆربەی پڕۆژەکان بۆ زیادکردنی CSS؟ | *فایلێکی جیاوازی `.css` و بەستنەوەی بە `link` | نووسینی هەموو شتێک لەناو `style` ی هەر ئێلێمێنتێک | نووسینی CSS لەناو فایلی JavaScript بە ناچاری | ناتوانرێت CSS زیاد بکرێت
@quiz: CSS کورتکراوەی چییە؟ | *Cascading Style Sheets | Computer Style System | Creative Style Script
@quiz: لە `color: red;` دا `color` چییە؟ | *property | selector | value

### CSS چییە؟

CSS کورتکراوەی **Cascading Style Sheets** ە. ئەگەر HTML ئێسک و پێکهاتەی لاپەڕەی وێب بێت، CSS جل و بەرگ و ڕازاندنەوەکەیەتی. بە CSS ڕەنگ، قەبارەی نووسین، بۆشایی، شوێنی ئێلێمێنتەکان و زۆر شتی تر دیاری دەکەیت. بەبێ CSS هەموو لاپەڕەکان سادە و سپی و ڕووت دەبن.

### ڕستەسازی بنەڕەتی

هەر یاسایەکی CSS سێ بەشی هەیە: **selector** کە دیاری دەکات کام ئێلێمێنت، **property** کە دیاری دەکات چی بگۆڕێت، و **value** کە دیاری دەکات بۆ چی بگۆڕێت. هەموو declaration یەک بە `;` کۆتایی دێت.

```css
h1 {
  color: blue;
  font-size: 32px;
}
```

لێرەدا `h1` ی selector ە، `color` و `font-size` ی property ن، و `blue` و `32px` ی value ن.

### سێ شێوازی زیادکردنی CSS

شێوازی یەکەم **inline** ە، واتە ڕاستەوخۆ لەناو تاگی HTML بە attribute ی `style`. ئەمە خێرایە بەڵام ئاڵۆز و ڕێکنەخراو دەبێت، بۆیە بۆ تاقیکردنەوەی کورت باشە نەک بۆ پڕۆژەی جددی.

شێوازی دووەم **internal** ە، واتە نووسینی CSS لەناو تاگی `style` لەناو `head`. ئەمە بۆ لاپەڕەیەکی تاک گونجاوە.

شێوازی سێیەم **external** ە و باشترینە. CSS لە فایلێکی جیاوازدا دەنووسیت و بە `link` دەیبەستیتەوە. بەم شێوەیە یەک فایل بۆ چەندین لاپەڕە بەکار دێت و کۆدەکەت ڕێکخراو دەمێنێتەوە.

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>سڵاو</h1>
  <p style="color: green;">ئەمە inline ە</p>
</body>
</html>
```

### وشەی Cascading

وشەی Cascading واتە "شەپۆلی" یاساکان. ئەگەر چەند یاسایەک هەمان ئێلێمێنت بگرنەوە، وێبگەڕ بڕیار دەدات کامیان براوەیە. بەگشتی یاسای دواتر لە فایلەکەدا یاسای پێشوو دەبەزێنێت، بەڵام تایبەتمەندی selector یش گرنگە، کە لە وانەی داهاتوو باسی دەکەین.

> هەمیشە فایلی external بەکار بهێنە، چونکە گۆڕینی دیزاینی هەموو سایتەکە تەنها لە یەک شوێن دەبێت.

> لە کۆتایی هەر declaration دا `;` بنووسە. ئەگەر لەبیرت بچێت، هەڵەی کتوپڕ دروست دەبێت.

# ٢. Selector ەکان

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: لاپەڕەیەکی HTML دروست بکە کە سێ `p` و یەک `div` ی تێدا بێت. یەکێک لە `p` ەکان class ی `note` ی هەبێت و یەکێکیان id ی `main-text`. بە سێ شێوازی جیاواز (تاگ، class و id) ڕەنگی جیاواز بدە بە هەرسێکیان.
@quiz: کام selector ئەو ئێلێمێنتە هەڵدەبژێرێت کە class ی `box` ی هەیە؟ | *`.box` | `#box` | `box` | `*box`
@quiz: کام selector بە `id` هەڵدەبژێرێت؟ | *`#menu` | `.menu` | `menu`
@quiz: `div p` چی هەڵدەبژێرێت؟ | *هەموو `p` ەکانی ناو `div` | `div` و `p` بە جیا | تەنها `div`

### Selector چییە؟

Selector ڕێگایە بۆ ئەوەی بە CSS بڵێیت "ئەم ستایلە بۆ کام ئێلێمێنتە". کاتێک selector ی باش هەڵدەبژێریت، دەتوانیت هەموو لاپەڕەکە یان تەنها یەک ئێلێمێنت ڕێک بخەیت.

### Selector ی تاگ و class و id

**Selector ی تاگ** ناوی تاگەکە بەکار دێنێت و هەموو ئێلێمێنتی ئەو جۆرە دەگرێتەوە، وەک `p`.

**Selector ی class** بە خاڵ دەست پێ دەکات، وەک `.card`. هەر چەند ئێلێمێنت دەتوانن یەک class یان هەبێت، و یەک ئێلێمێنتیش دەتوانێت چەند class ی هەبێت.

**Selector ی id** بە هێمای `#` دەست پێ دەکات، وەک `#header`. id دەبێت لە هەر لاپەڕەیەکدا بێ هاوتا بێت، واتە تەنها یەک ئێلێمێنت ئەو id یەی هەبێت.

```css
p {
  color: gray;
}

.note {
  color: orange;
}

#main-text {
  color: red;
}
```

```html
<p>ئاسایی</p>
<p class="note">تێبینی</p>
<p id="main-text">دەقی سەرەکی</p>
```

### Selector ە تایبەتەکان

بۆ ئەوەی هەموو ئێلێمێنتەکان بگریتەوە `*` بەکار دێت. بۆ گرتنی چەند selector بە یەکەوە، بە کۆما جیایان بکەرەوە: `h1, h2, h3`.

### Selector ی تێکەڵ و پەیوەندی

دەتوانیت selector ەکان تێکەڵ بکەیت. `p.note` واتە تەنها `p` ەکان کە class ی `note` یان هەیە. بۆ ئێلێمێنتی ناوەوە، بۆشایی دەنووسین: `div p` هەموو `p` ەکانی ناو `div` دەگرێتەوە، تەنانەت ئەگەر قوڵیش بن. بۆ منداڵی ڕاستەوخۆ `>` بەکار دێت: `div > p`.

```css
div p {
  color: blue;
}

div > p {
  font-weight: bold;
}

h1, h2 {
  color: purple;
}
```

### تایبەتمەندی (Specificity)

ئەگەر دوو یاسا ناکۆک بن، یاسای تایبەتتر براوەیە. بەگشتی id بەهێزترە لە class، و class بەهێزترە لە selector ی تاگ. ئەمە بەکورتی بیرت بێت.

> لە زۆربەی کاتەکاندا class بەکار بهێنە نەک id، چونکە دووبارە بەکارهێنانی ئاسانترە.

> ناوی class بە ئینگلیزی و بە ڕوونی بنووسە، وەک `.main-button`، نەک `.a1`.

# ٣. ڕەنگ و یەکە و فۆنت

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: لاپەڕەیەک دروست بکە کە `h1` و `p` ی تێدا بێت. ڕەنگی پشتەوەی `body` بە `hex` دیاری بکە، ڕەنگی نووسین بە `rgb`، قەبارەی `p` بە `rem`، و `font-family` یەک دیاری بکە کە `sans-serif` ی وەک بدیل تێدابێت.

@quiz: لە `font-size` دا کام یەکە بەپێی قەبارەی فۆنتی ئێلێمێنتی دایک دەگۆڕێت؟ | *`em` | `px` | `cm` | `pt` ی چەسپاو
@quiz: `rem` بەپێی چی دەژمێردرێت؟ | *قەبارەی فۆنتی `html` | پانی شاشە | قەبارەی وێنە
@quiz: کامیان ڕەنگی سوورە بە hex؟ | *`#ff0000` | `#0000ff` | `#00ff00`

### ڕێگاکانی نووسینی ڕەنگ

لە CSS دا ڕەنگ بە چەند شێوە دەنووسرێت. یەکەم **ناوی ڕەنگ**، وەک `red` و `tomato` و `navy`. دووەم **hex**، وەک `#ff0000` کە بە `#` دەست پێ دەکات. سێیەم `rgb()` کە سێ ژمارە دەخاتە ناو کە ڕەنگی سوور و سەوز و شین نیشان دەدەن، هەریەکە لە ٠ تا ٢٥٥. چوارەم `rgba()` کە بەشی چوارەمی هەیە بۆ ڕوونی (alpha) لە ٠ تا ١.

```css
h1 {
  color: #3366cc;
}

p {
  color: rgb(60, 60, 60);
  background-color: rgba(255, 220, 0, 0.3);
}
```

### یەکەکانی قەبارە

**px** یەکەی چەسپاوە و پیکسەڵ ە. **%** ڕێژەیە بەپێی ئێلێمێنتی دایک. **em** بەپێی قەبارەی فۆنتی خودی ئێلێمێنتەکەیە (بەڵام لە `font-size` دا بەپێی فۆنتی دایک). **rem** بەپێی قەبارەی فۆنتی ڕیشەیە (`html`) و پێشبینیکراوترە. **vw** و **vh** بەپێی پانی و بەرزی شاشەکەن، کە `1vw` یەک لەسەد ی پانی شاشەکەیە.

```css
html {
  font-size: 16px;
}

p {
  font-size: 1.25rem;
  width: 50%;
}

.hero {
  height: 100vh;
}
```

لێرەدا `1.25rem` دەکاتە `20px` چونکە قەبارەی ڕیشە `16px` ە.

### فۆنت و نووسین

`font-family` فۆنت دیاری دەکات. باشە چەند فۆنتێک بنووسیت، چونکە ئەگەر یەکەم نەبوو، وێبگەڕ دووەم هەڵدەبژێرێت. کۆتاییەکەی بە جۆرێکی گشتی وەک `sans-serif` تەواو بکە. جگە لەوە `font-weight` ئەستووری، `font-style` لار بوون، `text-align` ڕیزکردن، و `line-height` بۆشایی نێوان دێڕەکان دیاری دەکات.

```css
body {
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.6;
  text-align: center;
}
```

> `rem` بۆ قەبارەی نووسین باشترە، چونکە ئەگەر بەکارهێنەر قەبارەی فۆنتی وێبگەڕەکەی بگۆڕێت، سایتەکەش بەگوێرەی ئەوە دەگۆڕێت.

> `line-height` ی نزیکەی `1.5` خوێندنەوە زۆر ئاسانتر دەکات.

# ٤. Box Model

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: `div` ێک دروست بکە بە `width: 200px`، `padding: 20px`، `border: 5px solid black` و `margin: 30px`. دوو جار بیکە: یەکجار بە `box-sizing: content-box` و جارێکی تر بە `border-box`، و بەراورد بکە کە پانی کۆتایی چۆن دەگۆڕێت.
@quiz: لە `box-sizing: border-box` دا، `width` ی ئێلێمێنت چی لەخۆ دەگرێت؟ | *content و padding و border | تەنها content | تەنها margin | هەموو شتێک لەگەڵ margin
@quiz: کام بەش بۆشایی دەرەوەی سندوقەکەیە؟ | *`margin` | `padding` | `border`
@quiz: بۆ ناوەڕاستکردنی بلۆکێک بە ئاسۆیی چی دەنووسیت؟ | *`margin: 0 auto` | `padding: center` | `align: middle`

### هەموو ئێلێمێنتێک سندوقێکە

لە CSS دا هەر ئێلێمێنتێک وەک سندوقێک مامەڵەی لەگەڵ دەکرێت. ئەم سندوقە چوار چینی هەیە کە لە ناوەوە بۆ دەرەوە ئەمانەن: **content** واتە ناوەڕۆک، **padding** بۆشایی ناوەوە، **border** لێوار، و **margin** بۆشایی دەرەوە.

### Padding و border و margin

`padding` بۆشایی نێوان ناوەڕۆک و لێوارە و ڕەنگی پشتەوە دەیگرێتەوە. `border` هێڵی دەورەی ئێلێمێنتە و سێ بەشی هەیە: ئەستووری، جۆر و ڕەنگ. `margin` بۆشایی نێوان ئەم ئێلێمێنتە و ئێلێمێنتەکانی تر، و شەفاف ە.

بۆ دیاریکردنی چوار لا بە یەک جار، چەند value بەکار دێت. یەک value بۆ هەموو لایەک، دوو value بۆ سەرەوە-خوارەوە و چەپ-ڕاست، و چوار value بەپێی ئاراستەی کاتژمێر: سەرەوە، ڕاست، خوارەوە، چەپ.

```css
.card {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px 20px;
}

.box {
  padding: 10px 20px 30px 40px;
}
```

### کێشەی پانی و box-sizing

بە شێوەی پێشوەخت (`content-box`) ئەو `width` ەی دەینووسیت تەنها بۆ content ە. بۆیە لە نموونەی سەرەوە پانی ڕاستەقینە دەبێتە ٢٠٠ + ٤٠ (padding) + ١٠ (border) = ٢٥٠ پیکسەڵ. ئەمە زۆر جار سەرلێشێواوی دروست دەکات.

چارەسەر `box-sizing: border-box` ە، کە `width` دەکات بە کۆی content و padding و border. بەم شێوەیە ئێلێمێنتەکە دەمێنێتەوە لە ٢٠٠ پیکسەڵ. زۆربەی گەشەپێدەران ئەمە بۆ هەموو لاپەڕەکە دەکەن:

```css
* {
  box-sizing: border-box;
}
```

### ناوەڕاستکردن بە margin

بۆ ناوەڕاستکردنی بلۆکێک بە ئاسۆیی، `width` ێکی دیاریکراو و `margin: 0 auto` بەکار دێنین:

```css
.container {
  width: 600px;
  margin: 0 auto;
}
```

> لە Developer Tools ی وێبگەڕ (کلیکی ڕاست و Inspect) دەتوانیت box model ی هەر ئێلێمێنتێک بە ڕەنگ ببینیت.

> `margin` ی سەرەوە و خوارەوە ڕەنگە تێکەڵ ببن (margin collapse)، بۆیە ئەگەر بۆشاییەکە لەوە زیاتر یان کەمتر بوو کە چاوەڕێت دەکرد، ئەمە لەبیر بێت.

# ٥. Display و Position

@time: ٢٥ خولەک
@level: ناوەندی
@practice: سێ `div` ی بچووک دروست بکە. جارێک بە `display: block`، جارێک `inline-block`، و جارێک `none` بیانگۆڕە. ئینجا کارتێک دروست بکە کە `position: relative` ە و تێیدا badge ێک بە `position: absolute` لە گۆشەی سەرەوەی ڕاستی بنێ.
@quiz: کام `position` شوێنی ئاسایی ئێلێمێنت لە لاپەڕەکەدا دەهێڵێتەوە، بەڵام بە `top` و `left` دەتوانرێت بەرامبەر شوێنی خۆی بجووڵێنرێت؟ | *`relative` | `static` | `absolute` ی بێ دایکی relative | `fixed`
@quiz: `display: none` چی دەکات؟ | *ئێلێمێنتەکە بە تەواوی لادەبات | ڕەنگی دەگۆڕێت | گەورەی دەکات
@quiz: کام `position` لەگەڵ scroll لە شوێنی خۆی لەسەر شاشە دەمێنێتەوە؟ | *`fixed` | `static` | `relative`

### Display

`display` دیاری دەکات ئێلێمێنت چۆن لە لاپەڕەکەدا دەرکەوێت. سێ بەهای سەرەکی هەیە:

- `block`: هەموو پانی بەردەست دەگرێت و لە دێڕێکی نوێ دەست پێ دەکات، وەک `div` و `p` و `h1`.
- `inline`: تەنها بەقەد ناوەڕۆکەکەی جێ دەگرێت و لەگەڵ ئێلێمێنتی تر لە هەمان دێڕ دەمێنێتەوە، وەک `span` و `a`. `width` و `height` کاریان تێ ناکات.
- `inline-block`: وەک inline لە هەمان دێڕ دەمێنێتەوە، بەڵام `width` و `height` قبوڵ دەکات.

بەهای `none` ئێلێمێنتەکە بە تەواوی لە لاپەڕەکە لادەبات.

```css
span.tag {
  display: inline-block;
  width: 80px;
  height: 30px;
}

.hidden {
  display: none;
}
```

### Position

`position` شێوازی دانانی ئێلێمێنت دیاری دەکات، و بە `top`، `right`، `bottom` و `left` پێکەوە کار دەکات.

- `static`: بەهای پێشوەختە، و `top` و `left` کاریان تێ ناکات.
- `relative`: بەرامبەر شوێنی ئاسایی خۆی دەجووڵێت، و شوێنە بەتاڵەکەی دەمێنێتەوە.
- `absolute`: لە ڕەوتی ئاسایی دەردەچێت و بەرامبەر نزیکترین باوکی ئەو ئێلێمێنتە دادەنرێت کە `position` ی `static` نەبێت.
- `fixed`: بەرامبەر شاشە دادەنرێت و لەگەڵ scroll دا نابزوێت.
- `sticky`: تا ڕادەیەک وەک relative و پاشان وەک fixed ڕەفتار دەکات.

نموونەیەکی باو badge ێکە لەسەر کارتێک:

```css
.card {
  position: relative;
  width: 200px;
  height: 120px;
  background: #eee;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: crimson;
  color: white;
  padding: 2px 8px;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
}
```

### z-index

کاتێک ئێلێمێنتەکان لەسەر یەک دەکەون، `z-index` دیاری دەکات کامیان لە سەرەوە بێت. ژمارەی گەورەتر لە سەرەوەیە. ئەمە لەسەر ئێلێمێنتی positioned و هەروەها لەسەر flex item و grid item کار دەکات.

> `position: absolute` ی بێ `position: relative` ی باوک، ئێلێمێنتەکە بەرامبەر هەموو لاپەڕەکە دادەنێت، کە زۆر جار ئەوە نییە کە دەتەوێت.

> `display: none` ئێلێمێنت لادەبات، بەڵام `visibility: hidden` شاردنەوەی دەکات و شوێنەکەی دەمێنێتەوە.

# ٦. Flexbox

@time: ٣٠ خولەک
@level: ناوەندی
@practice: ناڤباڕێک دروست بکە کە `ul` یەکی هەیە بە پێنج `li`. بە `display: flex` ی بکە بە ڕیزێکی ئاسۆیی، بە `gap` بۆشایی بخەرە نێوانیان، و بە `justify-content: space-between` پەرش یان بکەرەوە. ئینجا `align-items: center` تاقی بکەرەوە.
@quiz: لە flex container ێک دا کە `flex-direction: row` ە، `justify-content` کام تەوەر ڕێک دەخات؟ | *تەوەری سەرەکی، واتە ئاسۆیی | تەوەری ستوونی | تەنها ڕەنگی پشتەوە | قەبارەی فۆنت
@quiz: `flex-direction: column` چی دەکات؟ | *ئێلێمێنتەکان بە ستوونی ڕیز دەکات | ئێلێمێنتەکان دەشارێتەوە | دوو ستوون دروست دەکات
@quiz: کام property لەسەر cross axis ڕێک دەخات؟ | *`align-items` | `justify-content` | `flex-wrap`

### Flexbox چییە؟

Flexbox سیستەمێکی دیزاینە بۆ ڕیزکردنی ئێلێمێنتەکان لە یەک ئاراستەدا، یان ڕیز یان ستوون. بۆ ناڤباڕ و کارت و ناوەڕاستکردن زۆر گونجاوە. بۆ بەکارهێنانی، `display: flex` دەدەیت بە **ئێلێمێنتی دایک** (container) و منداڵەکانی دەبنە **flex item**.

```css
.container {
  display: flex;
  gap: 16px;
}
```

### ئاراستە و تەوەرەکان

`flex-direction` ئاراستەی تەوەری سەرەکی دیاری دەکات: `row` (پێشوەختە، ئاسۆیی) یان `column` (ستوونی). تەوەری دووەم هەمیشە بە پێچەوانەی یەکەمە و پێی دەگوترێت **cross axis**.

### ڕێکخستنی ئێلێمێنتەکان

`justify-content` ئێلێمێنتەکان لەسەر تەوەری سەرەکی ڕێک دەخات. بەهاکانی بریتین لە `flex-start`، `center`، `flex-end`، `space-between` و `space-around`.

`align-items` لەسەر cross axis ڕێکیان دەخات: `stretch` (پێشوەختە)، `center`، `flex-start`، `flex-end`.

بۆ ناوەڕاستکردنی تەواوی شتێک، ئەم دووانە پێکەوە بەکار دێن:

```css
.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}
```

### flex-wrap و بەهای flex

بەپێی بنەڕەت هەموو item ەکان لە یەک دێڕدا دەمێننەوە. `flex-wrap: wrap` ڕێگە دەدات بچنە دێڕی نوێ کاتێک شوێن نەما.

لەسەر خودی item ەکان، `flex: 1` وا دەکات item ەکە شوێنی بەتاڵی ماوە پڕ بکاتەوە. ئەگەر دوو item هەردووکیان `flex: 1` یان هەبێت، پانییان یەکسان دەبێت.

```css
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.row .item {
  flex: 1;
  min-width: 150px;
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

> `gap` زۆر باشترە لە margin بۆ بۆشایی نێوان flex item ەکان، چونکە تەنها لە نێوانیان دەبێت نەک لەسەر لێوارەکان.

> `justify-content` و `align-items` لەسەر دایک دەنووسرێن، نەک لەسەر منداڵەکان. ئەمە هەڵەیەکی زۆر باوە.

# ٧. CSS Grid

@time: ٣٠ خولەک
@level: ناوەندی
@practice: گریدێک دروست بکە بە سێ ستوون و شەش کارتی ڕەنگاوڕەنگ بە `grid-template-columns: repeat(3, 1fr)` و `gap`. ئینجا یەک کارت بکە بە دوو ستوون پان بە `grid-column: span 2`.
@quiz: `grid-template-columns: 1fr 2fr` چی دەکات؟ | *دوو ستوون دروست دەکات کە دووەمیان دوو هێندەی یەکەمیانە | دوو ڕیز دروست دەکات | یەک ستوونی `2px` دروست دەکات | ئێلێمێنتەکان لەسەر یەک دادەنێت
@quiz: `repeat(3, 1fr)` واتە چی؟ | *سێ ستوونی یەکسان | یەک ستوونی ٣ پیکسەڵی | سێ ڕەنگ
@quiz: کام دێڕ خانەیەک دوو ستوون پان دەکات؟ | *`grid-column: span 2` | `column-width: 2` | `grid-gap: 2`

### Grid چییە؟

Flexbox بۆ یەک ئاراستە باشە، بەڵام **Grid** بۆ هەردوو ئاراستە لە یەک کاتدا، واتە ڕیز و ستوون پێکەوە. بۆ دیزاینی لاپەڕەی تەواو و گەلەری وێنە و کارتەکان زۆر باشە. وەک Flexbox، `display: grid` دەدرێتە دایک.

### ستوون و ڕیز

بە `grid-template-columns` ستوونەکان دیاری دەکەیت و بە `grid-template-rows` ڕیزەکان. یەکەی تایبەتی **fr** بەشێکە لە شوێنی بەتاڵ. واتە `1fr 2fr` شوێنەکە دەکات بە سێ بەش، یەک بۆ یەکەم و دوو بۆ دووەم.

`repeat()` ئەرکی دووبارەکردنەوە ئاسان دەکات. `repeat(3, 1fr)` واتە سێ ستوونی یەکسان.

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

```html
<div class="grid">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

ئەم کۆدە شەش خانە لە دوو ڕیزدا دروست دەکات، هەر ڕیزەی سێ خانە.

### درێژکردنەوەی خانەکان

بۆ ئەوەی خانەیەک چەند ستوونێک بگرێت، `grid-column: span 2` بەکار دێت. بە هەمان شێوە `grid-row: span 2` بۆ ڕیز.

```css
.wide {
  grid-column: span 2;
}
```

### Grid ی خۆکار

بۆ ئەوەی ژمارەی ستوونەکان خۆکارانە بەپێی پانی شاشە بگۆڕێت، بێ media query، ئەم شێوازە بەکار دێت:

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}
```

هەر ستوونێک لانیکەم `200px` ە، و ئەگەر شوێن هەبێت دەگاتە `1fr`. کاتێک شاشەکە بچووک دەبێتەوە ستوونەکان کەم دەبنەوە.

### Grid یان Flexbox؟

یاسایەکی سادە: ئەگەر تەنها لە یەک ئاراستەدا (دێڕێک یان ستوونێک) ڕیز دەکەیت، Flexbox بەکار بهێنە. ئەگەر دیزاینێکی دوو ئاراستەیی دەتەوێت، Grid. لە ڕاستیدا زۆر جار هەردووکیان پێکەوە بەکار دێن.

> `gap` لە Grid یشدا دەکارێت و بۆشایی نێوان ڕیز و ستوونەکان بە ئاسانی دیاری دەکات.

> `repeat(auto-fit, minmax(...))` یەکێکە لە باشترین ئامرازەکان بۆ دروستکردنی گریدی ڕێسپۆنسیڤ.

# ٨. Responsive Design و Media Query

@time: ٢٥ خولەک
@level: ناوەندی
@practice: لاپەڕەیەک دروست بکە کە سێ کارتی تێدا بێت لە flex container ێکدا. لە شاشەی گەورە بە ڕیز بن، و بە `@media (max-width: 600px)` لە شاشەی بچووک ببنە ستوونێک (`flex-direction: column`). ئینجا پانی وێبگەڕەکە بچووک بکەرەوە و تاقی بکەرەوە.
@quiz: بۆ ئەوەی لاپەڕە لە مۆبایل دروست پیشان بدرێت، چ تاگێک لە `head` دەنووسرێت؟ | *`<meta name="viewport" content="width=device-width, initial-scale=1">` | `<meta charset="UTF-8">` | `<title>Mobile</title>` | `<link rel="mobile">`
@quiz: `@media (max-width: 600px)` کەی کار دەکات؟ | *کاتێک پانی شاشە ٦٠٠px یان کەمترە | کاتێک پانی لە ٦٠٠px زیاترە | هەمیشە
@quiz: Mobile-first واتە چی؟ | *سەرەتا بۆ مۆبایل دیزاین بکەیت | تەنها بۆ مۆبایل سایت دروست بکەیت | مۆبایل پشتگوێ بخەیت

### Responsive Design چییە؟

زۆربەی بەکارهێنەران لە مۆبایلەوە سایتەکان دەبینن. **Responsive Design** واتە ئەوەی لاپەڕەکەت لەسەر هەموو قەبارەیەکی شاشە جوان دەربکەوێت، لە مۆبایل و تابلێت و کۆمپیوتەر. پێویست ناکات سێ سایتی جیا دروست بکەیت، بەڵکو یەک سایت کە خۆی دەگونجێنێت.

### تاگی viewport

یەکەم هەنگاو ئەم تاگەیە لە `head` دا. بەبێ ئەمە، مۆبایلەکان لاپەڕەکە وەک شاشەیەکی گەورە پیشان دەدەن و بچووکی دەکەنەوە.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Media Query

`@media` یاسایەک بەکار دەهێنێت تەنها کاتێک مەرجێک ڕاست بێت، بۆ نموونە پانی شاشە. دوو ڕێگای سەرەکی هەیە: `max-width` (کاتێک شاشە بچووکتر یان یەکسانە بەو پانییە) و `min-width` (کاتێک گەورەتر یان یەکسانە).

```css
.cards {
  display: flex;
  gap: 16px;
}

@media (max-width: 600px) {
  .cards {
    flex-direction: column;
  }
}
```

لێرەدا لەسەر شاشەی گەورە کارتەکان لە ڕیزێکدان، و لە شاشەی ٦٠٠ پیکسەڵ یان کەمتر دەبنە ستوونێک.

### Mobile-first

ڕێگایەکی باش ئەوەیە سەرەتا بۆ مۆبایل بنووسیت، ئینجا بە `min-width` بۆ شاشە گەورەکان شتەکان زیاد بکەیت. چونکە مۆبایل سادەترە و کۆدەکەت کورتتر دەبێت.

```css
.cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (min-width: 768px) {
  .cards {
    flex-direction: row;
  }
}
```

### شتی تر بۆ ڕێسپۆنسیڤ

وێنەکان بە `max-width: 100%` و `height: auto` لە شوێنی خۆیان دەمێننەوە و لە دایکەکەیان تێناپەڕن. یەکەی ڕێژەیی (`%`، `rem`، `vw`) باشترە لە `px` ی چەسپاو. Flexbox و Grid یش خۆیان زۆر یارمەتیدەرن.

```css
img {
  max-width: 100%;
  height: auto;
}
```

> هەمیشە سایتەکەت لەسەر مۆبایلی ڕاستەقینە تاقی بکەرەوە، یان لە Developer Tools دا دوگمەی device toolbar بەکار بهێنە.

> breakpoint ی باو `600px` و `768px` و `1024px` ن، بەڵام ئەگەر دیزاینەکەت پێویستی کرد ژمارەی تر بەکار بهێنە.

# ٩. Transition و Animation

@time: ٢٥ خولەک
@level: ناوەندی
@practice: دوگمەیەک دروست بکە کە کاتێک ماوس دەیباتە سەری (`:hover`) ڕەنگی پشتەوەی بە نەرمی بگۆڕێت بە `transition`. ئینجا بە `@keyframes` بازنەیەک دروست بکە کە بۆ هەمیشە بە `animation` دەسوڕێتەوە.
@quiz: کام property بۆ ئەوە بەکار دێت کە گۆڕانکارییەکی CSS بە نەرمی لە ماوەیەکدا ڕووبدات؟ | *`transition` | `display` | `position` | `float`
@quiz: لە animation دا `infinite` چی دەکات؟ | *بۆ هەمیشە دووبارەی دەکاتەوە | یەک جار جێبەجێی دەکات | دەیوەستێنێت
@quiz: کام فەنکشنی `transform` گەورەی دەکات؟ | *`scale()` | `rotate()` | `translate()`

### Transition

بەپێی بنەڕەت کاتێک بەهای property ێک دەگۆڕێت، گۆڕانکارییەکە یەکسەر ڕوو دەدات. `transition` وا دەکات بە نەرمی لە ماوەیەکدا ڕووبدات. سێ بەشی سەرەکی هەیە: ناوی property، ماوە، و جۆری خێرایی (وەک `ease`).

```css
.btn {
  background: royalblue;
  color: white;
  padding: 10px 20px;
  border: none;
  transition: background 0.3s ease;
}

.btn:hover {
  background: navy;
}
```

دەتوانیت چەند property بە کۆما جیا بکەیتەوە، یان `all` بنووسیت بۆ هەموویان، بەڵام باشترە ناوەکان بە ڕوونی بنووسیت.

### Transform

`transform` ئێلێمێنت دەگۆڕێت بێ ئەوەی کاریگەری لەسەر شوێنی ئێلێمێنتەکانی تر هەبێت. فەنکشنە باوەکانی `translate()` بۆ جووڵاندن، `scale()` بۆ گەورەکردن، `rotate()` بۆ سووڕاندن. لەگەڵ `transition` زۆر جوانن.

```css
.card {
  transition: transform 0.3s;
}

.card:hover {
  transform: translateY(-8px) scale(1.05);
}
```

### Animation و keyframes

کاتێک بێ هیچ هەڵدانێک (وەک hover) جووڵە دەتەوێت، یان جووڵەیەکی فرە هەنگاوی، `@keyframes` بەکار دێنیت. یەکەم ناوی animation ێک دیاری دەکەیت و هەنگاوەکانی بە `from` و `to` یان ڕێژەی سەدی. ئینجا بە `animation` بەکاری دەهێنیت.

```css
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.loader {
  width: 40px;
  height: 40px;
  border: 5px solid lightgray;
  border-top-color: royalblue;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
```

لێرەدا `spin` ناوی animation ە، `1s` ماوەیە، `linear` خێرایی یەکسانە، و `infinite` واتە بۆ هەمیشە دووبارە دەبێتەوە.

> `transform` و `opacity` لە ڕووی خێرایی یەوە باشترین property ن بۆ animation، چونکە وێبگەڕ بە ئاسانی بەڕێوەیان دەبات.

> animation ی زۆر و خێرا ڕەنگە بەکارهێنەر بێزار بکات، بۆیە بە ئاگاداری و بە کەمی بەکاری بهێنە.

# ١٠. CSS Variables

@time: ٢٠ خولەک
@level: ناوەندی
@practice: لە `:root` دا سێ variable دروست بکە بۆ `--main-color`، `--bg-color` و `--radius`. ئینجا لە سێ شوێنی جیاوازدا بەکاریان بهێنە بە `var()`. دواتر تەنها بەهای `--main-color` بگۆڕە و سەیر بکە چۆن هەموو لاپەڕەکە دەگۆڕێت.
@quiz: چۆن بەهای variable ێکی CSS بەکار دەهێنرێت؟ | *بە `var(--name)` | بە `$name` | بە `@name` | بە `{name}`
@quiz: ناوی variable ی CSS بە چی دەست پێدەکات؟ | *`--` | `$$` | `@`
@quiz: variable ەکانی `:root` لە کوێ بەردەستن؟ | *لە هەموو پەڕەکە | تەنها لە `h1` | تەنها لە `footer`

### Variable چییە؟

ئەگەر لە پڕۆژەیەکدا یەک ڕەنگ دە جار بنووسیت و دواتر بتەوێت بیگۆڕیت، دەبێت هەموو دە شوێنەکە بگۆڕیت. **CSS Variables** (کە پێیان دەگوترێت Custom Properties یش) ئەم کێشەیە چارەسەر دەکەن: بەهایەک یەک جار دەنووسیت و لە هەموو شوێنێک بەکاری دێنیت.

### دروستکردن و بەکارهێنان

ناوی variable دەبێت بە دوو هێڵی `--` دەست پێ بکات. باوترین شوێن بۆ دیاریکردنیان `:root` ە، کە هەمان ئێلێمێنتی `html` ە، واتە variable ەکان لە هەموو لاپەڕەکەدا بەردەستن. بۆ بەکارهێنانیان فەنکشنی `var()` بەکار دێت.

```css
:root {
  --main-color: #e63946;
  --bg-color: #f1faee;
  --radius: 8px;
}

body {
  background: var(--bg-color);
}

.btn {
  background: var(--main-color);
  border-radius: var(--radius);
  color: white;
}

.card {
  border: 2px solid var(--main-color);
  border-radius: var(--radius);
}
```

ئێستا ئەگەر `--main-color` بگۆڕیت، دوگمە و کارت هەردووکیان پێکەوە دەگۆڕێن.

### بەهای یەدەگ

`var()` دەتوانێت دووەم بەهایەک وەربگرێت کە ئەگەر variable ەکە نەبوو بەکار دێت: `var(--size, 16px)`.

### Variable لە ناو ئێلێمێنت

variable ەکان دەتوانرێت لە ناو هەر selector ێکیش دیاری بکرێن و تەنها بۆ ئەو ئێلێمێنتە و منداڵەکانی کار دەکەن. ئەمە بۆ دروستکردنی "تێم" ی جیاواز باشە:

```css
.dark {
  --bg-color: #1d1d1d;
  --text-color: #ffffff;
}

.dark p {
  color: var(--text-color);
  background: var(--bg-color);
}
```

### بەراورد لەگەڵ Sass

variable ەکانی Sass دوای کۆمپایل نامێنن، بەڵام variable ی CSS لە وێبگەڕدا زیندوون و دەتوانرێت بە JavaScript یش بگۆڕدرێن. ئەمە بەهێزترە بۆ تێمی تاریک و ڕووناک.

> ناوی variable بە ڕوونی بنووسە، وەک `--primary-color`، نەک `--c1`، بۆ ئەوەی دواتر بزانیت چین.

> variable ەکان case-sensitive ن، واتە `--Main` و `--main` دوو شتی جیاوازن.

# ١١. Pseudo-class و Pseudo-element

@time: ٢٥ خولەک
@level: پێشکەوتوو
@practice: لیستێک دروست بکە و بە `li:nth-child(even)` ڕەنگی پشتەوەی ڕیزە جووتەکان بگۆڕە. ئینجا لە دوای هەر `a` ی ناو لیستەکە بە `::after` تیرێک (`→`) زیاد بکە، و بە `:hover` ڕەنگی بگۆڕە.
@quiz: چ جیاوازییەک هەیە لە نێوان `:hover` و `::before`؟ | *`:hover` حاڵەتێکی ئێلێمێنتە (pseudo-class)، `::before` بەشێکی دەستکرد دروست دەکات (pseudo-element) | هەردووکیان یەک شتن | `::before` تەنها بۆ مۆبایلە | `:hover` ئێلێمێنتی نوێ دروست دەکات
@quiz: کام یەکێکیان pseudo-element ـە؟ | *`::after` | `:hover` | `:focus`
@quiz: `li:nth-child(even)` چی هەڵدەبژێرێت؟ | *ڕیزە جووتەکان | ڕیزە تاکەکان | تەنها یەکەم ڕیز

### Pseudo-class

Pseudo-class بە یەک دوو خاڵ (`:`) دەست پێ دەکات و **حاڵەت**ێکی تایبەتی ئێلێمێنت دەگرێتەوە، بێ ئەوەی class ێکی زیاد بکەیت. باوەکانیان:

- `:hover`: کاتێک ماوس لەسەر ئێلێمێنتەکەیە.
- `:focus`: کاتێک ئێلێمێنت فۆکەسی هەیە، وەک `input` ی کلیککراو.
- `:active`: کاتێک کلیک دەکرێت.
- `:first-child` و `:last-child`: یەکەم و کۆتا منداڵ.
- `:nth-child(n)`: منداڵی ژمارە n، یان `even` و `odd` بۆ جووت و تاک.

```css
a:hover {
  color: crimson;
}

input:focus {
  outline: 2px solid royalblue;
}

li:nth-child(even) {
  background: #f0f0f0;
}

li:first-child {
  font-weight: bold;
}
```

### Pseudo-element

Pseudo-element بە **دوو** دوو خاڵ (`::`) دەست پێ دەکات و بەشێکی ئێلێمێنت دەگرێتەوە یان بەشێکی نوێ دروست دەکات. گرنگترینەکانیان:

- `::before` و `::after`: ناوەڕۆک لە پێش یان دوای ئێلێمێنت زیاد دەکەن.
- `::first-letter`: یەکەم پیت.
- `::first-line`: یەکەم دێڕ.
- `::selection`: ئەو بەشەی بەکارهێنەر دیاری دەکات.

`::before` و `::after` دەبێت `content` یان هەبێت، تەنانەت ئەگەر بەتاڵیش بێت (`content: ""`)، ئەگینا نیشان نادرێن.

```css
.link::after {
  content: " →";
  color: gray;
}

.title::before {
  content: "";
  display: block;
  width: 40px;
  height: 4px;
  background: orange;
  margin-bottom: 8px;
}

p::first-letter {
  font-size: 2em;
  font-weight: bold;
}

::selection {
  background: gold;
}
```

نموونەی دووەم هێڵێکی ڕازاوە دروست دەکات لەسەر `.title` بێ ئەوەی هیچ تاگێکی زیادەی HTML بنووسیت.

> یادگاری: pseudo-class یەک `:` ی هەیە (حاڵەت)، pseudo-element دوو `::` ی هەیە (بەش).

> `::before` و `::after` لە HTML دا ئێلێمێنتی ڕاستەقینە نین، بۆیە ناتوانرێت دەقەکەیان دیاری بکرێت و سکرین ڕیدەرەکانیش بە یەک شێوە مامەڵەیان لەگەڵ ناکەن، کەواتە ناوەڕۆکی گرنگ لەوێ مەنووسە.

# ١٢. پڕۆژەی کۆتایی: Landing Page

@time: ٤٠ خولەک
@level: پێشکەوتوو
@practice: کۆدی تەواوی خوارەوە لە دوو فایلی `index.html` و `style.css` دا بنووسە و بیکەرەوە. ئینجا ناوی بەرهەم و ڕەنگی `--main-color` بگۆڕە، کارتێکی چوارەم زیاد بکە، و تاقی بکەرەوە لە شاشەی مۆبایلدا چۆن دەردەکەوێت.
@quiz: لە کۆدی ئەم پڕۆژەیەدا، چی وا دەکات کارتەکان لە مۆبایلدا ببنە ستوونێک؟ | *`grid-template-columns` ی یەک ستوونی پێشوەختە و `@media` بۆ شاشەی گەورە | `position: fixed` | `display: none` | `z-index`
@quiz: بۆ ڕیزکردنی ناڤباڕ بە ئاسۆیی کامیان گونجاوە؟ | *`display: flex` | `display: none` | `position: static`
@quiz: گۆڕینی `--main-color` چی دەکات؟ | *ڕەنگی هەموو ئەو شوێنانە دەگۆڕێت کە بەکاریان هێناوە | تەنها یەک دوگمە دەگۆڕێت | هیچ ناگۆڕێت

### پلانەکە

لەم وانە کۆتاییەدا هەموو شتێک کە فێربووی کۆ دەکەینەوە و landing page ێکی بچووک دروست دەکەین. پێکدێت لە: ناڤباڕ، بەشی سەرەکی (hero) بە دوگمەیەک، سێ کارتی تایبەتمەندی، و footer. لەم پڕۆژەیەدا ئەمانە بەکار دێن: variable ی CSS، Flexbox بۆ ناڤباڕ و hero، Grid بۆ کارتەکان، media query بۆ ڕێسپۆنسیڤ، و transition و `:hover` بۆ دوگمە و کارت.

### فایلی HTML

لە فایلی `index.html` دا بنووسە:

```html
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Landing Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="navbar">
    <div class="logo">MyApp</div>
    <nav>
      <a href="#features">تایبەتمەندییەکان</a>
      <a href="#contact">پەیوەندی</a>
    </nav>
  </header>

  <section class="hero">
    <h1>بەرهەمەکەت لێرە دەست پێ دەکات</h1>
    <p>ئامرازێکی ساکار بۆ ڕێکخستنی کارەکانت.</p>
    <a class="btn" href="#features">دەست پێ بکە</a>
  </section>

  <section class="features" id="features">
    <div class="card">
      <h3>خێرا</h3>
      <p>بە خێرایی کار دەکات.</p>
    </div>
    <div class="card">
      <h3>ساکار</h3>
      <p>فێربوونی زۆر ئاسانە.</p>
    </div>
    <div class="card">
      <h3>خۆڕایی</h3>
      <p>بێ بەرامبەر بەکار دێت.</p>
    </div>
  </section>

  <footer class="footer" id="contact">
    <p>هەموو مافەکان پارێزراون</p>
  </footer>
</body>
</html>
```

### فایلی CSS

لە فایلی `style.css` دا بنووسە:

```css
:root {
  --main-color: #4361ee;
  --dark-color: #1b1b2f;
  --light-color: #f5f7ff;
  --radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.6;
  color: var(--dark-color);
  background: var(--light-color);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: white;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--main-color);
}

.navbar nav a {
  margin-inline-start: 16px;
  color: var(--dark-color);
  text-decoration: none;
}

.navbar nav a:hover {
  color: var(--main-color);
}

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
  padding: 80px 20px;
  background: var(--main-color);
  color: white;
}

.hero h1 {
  font-size: 2rem;
}

.btn {
  display: inline-block;
  padding: 12px 28px;
  background: white;
  color: var(--main-color);
  border-radius: var(--radius);
  text-decoration: none;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.btn:hover {
  transform: scale(1.08);
}

.features {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding: 40px 24px;
}

.card {
  background: white;
  padding: 24px;
  border-radius: var(--radius);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
}

.card h3 {
  color: var(--main-color);
  margin-bottom: 8px;
}

.footer {
  padding: 24px;
  text-align: center;
  background: var(--dark-color);
  color: white;
}

@media (min-width: 768px) {
  .hero h1 {
    font-size: 3rem;
  }

  .features {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### چۆن کار دەکات؟

ناڤباڕ بە `display: flex` و `justify-content: space-between` لۆگۆ لە لایەک و لینکەکان لە لایەکی تر دادەنێت. بەشی hero بە flex و `flex-direction: column` هەموو شتێک لە ناوەڕاست دادەنێت. کارتەکان لە مۆبایلدا بە `grid-template-columns: 1fr` یەک ستوونن، و لە شاشەی ٧٦٨ پیکسەڵ و گەورەتر بە media query دەبنە سێ ستوون. هەموو ڕەنگ و گۆشەکان لە variable ەکانەوە دێن، بۆیە گۆڕینی دیزاینەکە زۆر ئاسانە. ئەمە شێوازی mobile-first ە.

> تەبریک! ئێستا دەتوانیت لاپەڕەیەکی تەواو بە CSS دروست بکەیت. بۆ پێشکەوتن، پڕۆژەی خۆت دروست بکە و بەردەوام بە لە فێربوون.

> `margin-inline-start` لە شوێنی `margin-left` بەکار هاتووە چونکە لاپەڕەکە `dir="rtl"` ە، و بەم شێوەیە بۆشایی هەمیشە لە لای دروست دەکەوێت.
