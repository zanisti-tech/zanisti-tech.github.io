# ١. JavaScript چییە؟

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: لە کۆمپیوتەرەکەتدا Chrome بکەرەوە، F12 بکە و بچۆ بۆ تابی Console. بنووسە `console.log("My name is ...")` و ناوی خۆتی تێدا بنووسە، پاشان Enter بکە. دوای ئەوە فایلێکی `index.html` دروست بکە، `<script>` ی تێدا دابنێ و پەیامێکی تر لە Console بنووسە.
@quiz: JavaScript بۆ چی بەکاردێت لە ماڵپەڕەکاندا؟ | *بۆ ئەوەی ماڵپەڕ چالاک بێت و وەڵامی بەکارهێنەر بداتەوە | تەنها بۆ ڕەنگکردنی ماڵپەڕ | تەنها بۆ دروستکردنی ناوەڕۆکی HTML | بۆ دابەزاندنی ئینتەرنێت
@quiz: کام فەرمان لە Console شتێک چاپ دەکات؟ | *`console.log()` | `print.screen()` | `echo()`
@quiz: فایلی دەرەکی JavaScript چۆن زیاد دەکەیت؟ | *`<script src="app.js"></script>` | `<js href="app.js">` | `<link src="app.js">`

### JavaScript چییە؟

JavaScript زمانێکی پڕۆگرامسازییە و لە ناو وێبگەڕدا کار دەکات. ئەگەر HTML ئێسک و پەیکەری ماڵپەڕەکە بێت و CSS جوانییەکەی، ئەوا JavaScript (کورتکراوەکەی JS) ئەو بەشەیە کە ماڵپەڕەکە **چالاک** دەکات. کاتێک کلیک لە دوگمەیەک دەکەیت و شتێک دەگۆڕێت، کاتێک فۆرمێک پشکنین دەکرێت پێش ناردن، یان کاتێک لیستێک بێ نوێکردنەوەی پەڕە زیاد دەبێت، ئەمانە هەموو کاری JavaScript ـن.

JavaScript تەنها بۆ ماڵپەڕ نییە. بە یارمەتی Node.js دەتوانیت لە سێرڤەریش بەکاری بهێنیت، بۆ دروستکردنی ئەپی مۆبایل و یاریش. بۆیە یەکێکە لە باشترین زمانەکان بۆ دەستپێکردن.

### لە کوێ جێبەجێی بکەین؟

ئاسانترین شێوە **Console**ـی وێبگەڕەکەتە. لە Chrome یان Edge دا F12 بکە، پاشان تابی Console هەڵبژێرە. هەر شتێک لێرە بنووسیت دەستبەجێ جێبەجێ دەبێت.

```javascript
console.log("Hello, world!");
console.log(2 + 3);
```

فەرمانی `console.log()` شتێک لە Console دا چاپ دەکات. ئەمە باشترین هاوڕێتە بۆ تاقیکردنەوە و دۆزینەوەی هەڵە.

### بەکارهێنانی لە ناو پەڕەی HTML

بۆ ئەوەی کۆدەکەت لە فایلێکدا بمێنێتەوە، دەتوانیت لە ناو HTML دا بە تاگی `<script>` بینووسیت.

```html
<!DOCTYPE html>
<html>
<body>
  <h1 id="title">Hello</h1>

  <script>
    console.log("The page is ready");
    document.getElementById("title").textContent = "Hello from JavaScript!";
  </script>
</body>
</html>
```

لێرەدا JavaScript ناوەڕۆکی `h1` دەگۆڕێت. تاگی `<script>` باشترە لە کۆتایی `<body>` دابنرێت، تاکو یەکەم جار تەواوی HTML بخوێنرێتەوە. دەتوانیت کۆدەکەش لە فایلێکی جیاوازدا بنووسیت و بەم شێوەیە پەیوەستی بکەیت: `<script src="app.js"></script>`.

> JavaScript و Java دوو زمانی تەواو جیاوازن! ناوەکانیان لەیەک دەچن، بەڵام پەیوەندییان بەیەکەوە نییە.

> هەر کاتێک هەڵەیەکت هەبوو، Console بکەرەوە. وێبگەڕ هەمیشە هەڵەکە و ژمارەی دێڕەکەی لەوێ پیشان دەدات.

# ٢. گۆڕاو و جۆرەکانی داتا

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: لە Console دا گۆڕاوێک بە `const` دروست بکە بۆ ناوەکەت و گۆڕاوێکی `let` بۆ تەمەنت. دوای ئەوە بە template literal ڕستەیەک چاپ بکە، وەک `My name is ... and I am ... years old`. پاشان `typeof` بۆ هەر یەکێکیان تاقی بکەرەوە.
@quiz: کامیان بۆ ئەو بەهایانە باشترە کە دوای دیاریکردن ناگۆڕدرێن؟ | *const | let | var | typeof
@quiz: `typeof 42` چی دەگەڕێنێتەوە؟ | *`"number"` | `"string"` | `"integer"`
@quiz: ئەنجامی `"5" + 3` چییە؟ | *`"53"` | `8` | هەڵە

### گۆڕاو چییە؟

گۆڕاو (variable) وەک سندوقێکی ناونراوە کە بەهایەکی تێدا دەپارێزیت. دوو شێوازی سەرەکی بۆ دروستکردنی هەیە.

- `let` بۆ ئەو بەهایانە کە دەتوانرێت دواتر بگۆڕدرێن.
- `const` بۆ ئەو بەهایانە کە دوای دانان ناگۆڕدرێن.

```javascript
const name = "Aza";
let score = 0;

score = score + 10;
console.log(name, score); // Aza 10

// name = "Bryar"; // هەڵە! const ناگۆڕدرێت
```

ڕێنمایی باش ئەوەیە هەمیشە بە `const` دەست پێ بکەیت و تەنها کاتێک `let` بەکاربهێنیت کە بزانیت بەهاکە دەگۆڕێت. ناوی گۆڕاو دەبێت بە پیت یان `_` یان `$` دەست پێ بکات، نابێت بۆشایی تێدا بێت، و پیتی گەورە و بچووک جیاوازن (`age` و `Age` دوو گۆڕاوی جیاوازن). بە شێوازی camelCase دەنووسرێت، وەک `userName`.

### جۆرەکانی داتا

بەهاکان جۆریان هەیە. گرنگترینەکان:

- `string`: دەق، لە ناو کۆتەیشن، وەک `"Hello"`.
- `number`: ژمارە، وەک `42` یان `3.14`.
- `boolean`: تەنها `true` یان `false`.
- `undefined`: گۆڕاو دروستکراوە بەڵام بەهای نەدراوەتێ.
- `null`: بەتاڵی بە مەبەست.

بۆ زانینی جۆری بەها `typeof` بەکاربهێنە.

```javascript
console.log(typeof "Hello"); // string
console.log(typeof 42);      // number
console.log(typeof true);    // boolean

let city;
console.log(city);           // undefined
```

### Template literal

بۆ تێکەڵکردنی دەق و گۆڕاو، بە جیاتی `+` باشترە backtick (`` ` ``) و `${}` بەکاربهێنیت.

```javascript
const user = "Aza";
const age = 16;
console.log(`My name is ${user} and I am ${age} years old.`);
```

> هەڵەیەکی باو: `"5" + 3` دەبێتە `"53"` (دەق)، نەک `8`. کاتێک دەق و ژمارە تێکەڵ دەکەیت وریا بە.

> ئەگەر دڵنیا نەبوویت گۆڕاوەکەت چ جۆرێکە، `console.log(typeof variable)` بنووسە.

# ٣. ئۆپەراتۆر و مەرجەکان

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: گۆڕاوێک بە ناوی `temperature` دروست بکە. بە `if / else if / else` وا بکە کە ئەگەر لە ٣٠ زیاتر بوو بنووسێت "Hot"، ئەگەر لە ١٥ زیاتر بوو "Nice"، ئەگەرنا "Cold". پاشان بەهاکە بگۆڕە و ئەنجامەکە ببینە.
@quiz: جیاوازی `===` و `==` چییە؟ | *`===` جۆری بەهاش بەراورد دەکات، بەڵام `==` ڕەنگە جۆر بگۆڕێت | هیچ جیاوازییەکیان نییە | `===` تەنها بۆ دەقەکانە | `==` لە `===` ئاسایشتر و باشترە
@quiz: ئەنجامی `10 % 3` چییە؟ | *`1` | `3` | `0`
@quiz: کامیان falsy ـە؟ | *`0` | `"0"` | `[]`

### ئۆپەراتۆرەکان

ئۆپەراتۆر هێمایەکە کە کارێک لەسەر بەهاکان ئەنجام دەدات.

- ژمارەیی: `+` `-` `*` `/` `%` (ماوەی دابەشکردن) `**` (توان).
- بەراوردکردن: `>` `<` `>=` `<=` `===` `!==`.
- لۆژیکی: `&&` (و)، `||` (یان)، `!` (نەخێر).

```javascript
console.log(10 % 3);   // 1
console.log(2 ** 3);   // 8
console.log(5 === 5);  // true
console.log(5 === "5"); // false
console.log(5 == "5");  // true  (باش نییە)
console.log(true && false); // false
console.log(true || false); // true
```

هەمیشە `===` و `!==` بەکاربهێنە، چونکە جۆری بەهاش بەراورد دەکەن و کەمتر هەڵەت بۆ دروست دەکەن.

### مەرجەکان

بە `if` دەتوانیت کۆدەکەت بڕیار بدات چ ڕێگەیەک بگرێتەبەر.

```javascript
const age = 17;

if (age >= 18) {
  console.log("You are an adult");
} else if (age >= 13) {
  console.log("You are a teenager");
} else {
  console.log("You are a child");
}
```

کۆدەکە لە سەرەوە بۆ خوارەوە دەخوێنرێتەوە و یەکەم مەرجی ڕاست جێبەجێ دەبێت، پاشان باقی تێپەڕ دەکرێن. لێرەدا ئەنجام `You are a teenager` دەبێت.

### ternary و switch

بۆ مەرجی کورت `ternary` هەیە: `مەرج ? ئەگەرڕاست : ئەگەرهەڵە`. بۆ چەندین بەهای دیاریکراویش `switch` باشە.

```javascript
const isLoggedIn = true;
console.log(isLoggedIn ? "Welcome back" : "Please log in");

const day = 6;
switch (day) {
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  default:
    console.log("Another day");
}
```

> لە `switch` دا `break` لەبیر مەکە. بەبێ ئەو، کۆدەکە دەچێتە سەر `case` ـی دوای خۆی.

> بەهاکانی `0`، `""`، `null`، `undefined` و `NaN` لە مەرجدا وەک `false` دەبینرێن (falsy).

# ٤. گەڕانەوە (Loops)

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: بە `for` ژمارەکانی ١ بۆ ١٠ چاپ بکە. پاشان بە loop کۆی ژمارەکانی ١ بۆ ١٠٠ بدۆزەرەوە (دەبێت ٥٠٥٠ بێت). لە کۆتاییدا بە `for...of` ناوی سێ هاوڕێت لە array یەک چاپ بکە.
@quiz: `break` لە loop دا چی دەکات؟ | *loop یەکسەر دەوەستێنێت | هەنگاوی ئێستا تێدەپەڕێنێت | loop لە سەرەتاوە دەست پێدەکاتەوە | هەڵە دەدات
@quiz: `for (let i = 0; i < 3; i++)` چەند جار دەسوڕێتەوە؟ | *سێ جار | دوو جار | چوار جار
@quiz: `continue` چی دەکات؟ | *ئەم هەنگاوە تێدەپەڕێنێت | loop دەوەستێنێت | loop لە سەرەتاوە دەست پێدەکاتەوە

### بۆچی loop؟

ئەگەر بتەوێت ١٠٠ جار شتێک چاپ بکەیت، نابێت ١٠٠ دێڕ بنووسیت. Loop کۆدێک چەندین جار دووبارە دەکاتەوە.

### for

`for` سێ بەشی هەیە: دەستپێک، مەرجی بەردەوامبوون، و هەنگاو.

```javascript
for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}
```

یەکەم جار `i` دەبێتە `1`. تا `i <= 5` ڕاست بێت، ناوەوەی کەوانەکان جێبەجێ دەبێت، و دوای هەر جارێک `i++` بەهاکە یەک زیاد دەکات.

### while

`while` تا ئەو کاتەی مەرجەکە ڕاستە بەردەوام دەبێت. دەبێت دڵنیا بیت کە مەرجەکە لە ئەنجامدا هەڵە دەبێت، ئەگەرنا loop ـەکە بێکۆتایی دەبێت!

```javascript
let count = 3;
while (count > 0) {
  console.log("Countdown:", count);
  count--;
}
console.log("Go!");
```

### for...of

بۆ گەڕان بەسەر ناوەڕۆکی array دا، `for...of` ئاسانترین ڕێگەیە.

```javascript
const fruits = ["apple", "banana", "orange"];
for (const fruit of fruits) {
  console.log(fruit);
}
```

### break و continue

- `break` loop ـەکە یەکسەر دەوەستێنێت.
- `continue` ئەو هەنگاوەی ئێستا تێدەپەڕێنێت و دەچێتە سەر هەنگاوی دواتر.

```javascript
for (let i = 1; i <= 10; i++) {
  if (i === 3) continue; // 3 تێپەڕ دەکرێت
  if (i === 6) break;    // لێرە دەوەستێت
  console.log(i);        // 1 2 4 5
}
```

وەک نموونەیەکی بەکارهێنانی ڕاستەقینە، کۆکردنەوەی ژمارەکان:

```javascript
let total = 0;
for (let i = 1; i <= 100; i++) {
  total += i;
}
console.log(total); // 5050
```

> ئەگەر loop ـەکەت بێکۆتایی بوو و وێبگەڕەکە هەڵواسرا، تابەکە دابخە و کۆدەکەت بپشکنە: ئایا گۆڕاوی مەرجەکە دەگۆڕێت؟

> بۆ loop ی ئاسایی `let i` بەکاربهێنە نەک `const`، چونکە `i` هەر جارێک دەگۆڕێت.

# ٥. فەنکشن و Arrow Function

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: فەنکشنێک بنووسە بە ناوی `square` کە ژمارەیەک وەربگرێت و دووجای بگەڕێنێتەوە. پاشان بە arrow function فەنکشنێکی `greet(name)` بنووسە کە `Hello, name!` بگەڕێنێتەوە، و ئەنجامی هەردووکیان چاپ بکە.
@quiz: `return` لە فەنکشن دا چی دەکات؟ | *بەهایەک دەگەڕێنێتەوە و فەنکشنەکە کۆتایی پێدەهێنێت | بەهایەک لە Console چاپ دەکات | فەنکشنەکە دەسڕێتەوە | گۆڕاوێکی نوێ دروست دەکات
@quiz: `const double = n => n * 2;` ئەنجامی `double(5)` چییە؟ | *`10` | `25` | `undefined`
@quiz: فەنکشنێک بێ `return` چی دەگەڕێنێتەوە؟ | *`undefined` | `0` | `false`

### فەنکشن چییە؟

فەنکشن (function) پارچە کۆدێکە کە ناوێکی هەیە و دەتوانیت هەر کاتێک ویستت بانگی بکەیت. بەمەش یەک کۆد چەندین جار بەکاردێت و پڕۆگرامەکەت ڕێکخراوتر دەبێت.

```javascript
function add(a, b) {
  return a + b;
}

const result = add(2, 3);
console.log(result); // 5
```

`a` و `b` پێیان دەگوترێت **پارامیتەر** (parameter)، و ئەو بەهایانەی لە کاتی بانگکردندا دەیاننێریت (`2` و `3`) پێیان دەگوترێت **ئارگومێنت**. `return` بەهایەک دەگەڕێنێتەوە و فەنکشنەکە کۆتایی پێدێت. ئەگەر `return` نەبێت، فەنکشنەکە `undefined` دەگەڕێنێتەوە.

### بەهای بنەڕەتی

دەتوانیت بۆ پارامیتەرەکان بەهای بنەڕەتی دابنێیت، بۆ ئەو کاتانەی ئارگومێنت نانێردرێت.

```javascript
function greet(name = "friend") {
  return `Hello, ${name}!`;
}

console.log(greet("Aza")); // Hello, Aza!
console.log(greet());      // Hello, friend!
```

### Arrow function

شێوازێکی کورتتر بۆ نووسینی فەنکشن هەیە کە بە `=>` دەناسرێتەوە.

```javascript
const multiply = (a, b) => a * b;
const double = n => n * 2;
const sayHi = () => console.log("Hi!");

console.log(multiply(4, 5)); // 20
console.log(double(7));      // 14
sayHi();                     // Hi!
```

کاتێک تەنها یەک دێڕ هەیە، `return` و کەوانە گەورەکان پێویست نین و ئەنجامەکە خۆکارانە دەگەڕێتەوە. ئەگەر چەند دێڕێکت هەبوو، کەوانەی `{}` و `return` بەکاربهێنە:

```javascript
const grade = score => {
  if (score >= 50) {
    return "Pass";
  }
  return "Fail";
};
console.log(grade(70)); // Pass
```

### Scope

ئەو گۆڕاوانەی لە ناو فەنکشندا دروستدەکرێن تەنها لە هەمان فەنکشندا دەبینرێن. ئەمە پێی دەگوترێت **scope**.

> هەر فەنکشنێک با یەک کاری هەبێت. فەنکشنی بچووک و بە ناوی ڕوون (`calculateTotal`، `isEven`) خوێندنەوەی کۆدەکە ئاسان دەکات.

> فەنکشنەکە بانگ بکە! تەنها نووسینی `greet` بەبێ `()` فەنکشنەکە جێبەجێ ناکات.

# ٦. Array

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: array ێک لە ژمارەکانی `[3, 8, 12, 5, 20]` دروست بکە. بە `map` هەموویان دووجا بکە، بە `filter` ئەوانە بدۆزەرەوە کە لە ١٠ گەورەترن، و بە `push` ژمارەیەکی نوێ زیاد بکە. دواتر `length` ی array ـەکە چاپ بکە.
@quiz: `filter` چی دەگەڕێنێتەوە؟ | *array ێکی نوێ کە تەنها ئەو بەهایانەی تێدایە کە مەرجەکەیان تێدا ڕاستە | ئەو یەکەم بەهایەی مەرجەکەی هەیە | ژمارەی بەهاکان | array ـی بەرایی دەگۆڕێت و هیچ ناگەڕێنێتەوە
@quiz: یەکەم index ی array چەندە؟ | *`0` | `1` | `-1`
@quiz: `push` چی دەکات؟ | *بەهایەک لە کۆتایی زیاد دەکات | کۆتا بەها لادەبات | array ڕیز دەکات

### Array چییە؟

Array لیستێکی ڕیزکراوە لە بەهاکان، لە ناو `[]`. هەر بەهایەک **index**ـێکی هەیە کە لە `0` دەست پێدەکات، نەک `1`.

```javascript
const colors = ["red", "green", "blue"];

console.log(colors[0]);     // red
console.log(colors[2]);     // blue
console.log(colors.length); // 3

colors[1] = "yellow";
console.log(colors);        // ["red", "yellow", "blue"]
```

دەتوانین بەهای `const` array ـێک بگۆڕین (ناوەڕۆکەکەی)، بەڵام ناتوانین array ی تر بە هەمان ناو دابنێین.

### زیادکردن و لابردن

- `push(x)` لە کۆتاییەوە زیاد دەکات.
- `pop()` کۆتا بەها لادەبات.
- `unshift(x)` لە سەرەتاوە زیاد دەکات.
- `shift()` یەکەم بەها لادەبات.
- `includes(x)` دەزانێت ئایا بەهاکە هەیە.

```javascript
const nums = [1, 2, 3];
nums.push(4);
nums.shift();
console.log(nums);            // [2, 3, 4]
console.log(nums.includes(3)); // true
```

### forEach، map و filter

ئەمانە سێ ئامرازی زۆر بەسوودن، و هەر سێکیان فەنکشنێک وەردەگرن.

- `forEach` بۆ هەر بەهایەک کارێک دەکات.
- `map` array ێکی نوێ دروست دەکات کە هەر بەهایەکی گۆڕدراوە.
- `filter` array ێکی نوێ دروست دەکات کە تەنها بەهای دیاریکراوی تێدایە.

```javascript
const prices = [10, 25, 40, 5];

prices.forEach(p => console.log("Price:", p));

const withTax = prices.map(p => p * 1.1);
console.log(withTax);

const expensive = prices.filter(p => p > 20);
console.log(expensive); // [25, 40]
```

لێرەدا `map` و `filter` array ی بەرایی (`prices`) ناگۆڕن و یەکێکی نوێ دەگەڕێننەوە. ئەمە شتێکی زۆر گرنگە بۆ بیرکردنەوە لە کۆدەکەت.

> index ی کۆتا بەها هەمیشە `array.length - 1` ـە، چونکە لە `0` دەست پێدەکەین.

> هەوڵ بدە `for` ی کۆن بە `map` و `filter` بگۆڕیت. کۆدەکەت کورتتر و خوێندنەوەی ئاسانتر دەبێت.

# ٧. Object

@time: ٢٥ خولەک
@level: ناوەندی
@practice: object ێک بۆ خۆت دروست بکە بە ناو، تەمەن و شار، و فەنکشنێکی `introduce` ی تێدا زیاد بکە کە ڕستەیەکی خۆناساندن چاپ بکات. دوای ئەوە array ێک لە سێ object ـی قوتابی دروست بکە و ئەو قوتابیانە بدۆزەرەوە کە نمرەیان لە ٥٠ زیاترە.
@quiz: چۆن بەهای `name` لە object ـی `user` دەخوێنیتەوە؟ | *`user.name` | `user[name]` بەبێ کۆتەیشن | `user->name` | `name.user`
@quiz: object لە چی پێکدێت؟ | *key و value | تەنها ژمارە | تەنها index
@quiz: لە method دا `this` ئاماژە بۆ چی دەکات؟ | *ئەو object ـەی method ـەکەی تێدایە | وێبگەڕ | گۆڕاوی دەرەوە

### Object چییە؟

Array بۆ لیستە، بەڵام کاتێک بتەوێت زانیاری یەک شت (وەک بەکارهێنەرێک) کۆبکەیتەوە، **object** باشترە. Object کۆمەڵێک **key: value**ـە لە ناو `{}`.

```javascript
const user = {
  name: "Aza",
  age: 16,
  isStudent: true
};

console.log(user.name);      // Aza
console.log(user["age"]);    // 16

user.age = 17;               // گۆڕین
user.city = "Hawler";        // زیادکردن
delete user.isStudent;       // سڕینەوە
console.log(user);
```

بۆ خوێندنەوە دوو شێواز هەیە: خاڵ (`user.name`) و کەوانەی چوارگۆشە (`user["name"]`). شێوازی دووەم کاتێک بەکاردێت کە ناوی key لە ناو گۆڕاوێکدایە.

### میتۆد

کاتێک بەهای key ـێک فەنکشنێک بێت، پێی دەگوترێت **method**.

```javascript
const student = {
  name: "Dilan",
  score: 85,
  introduce() {
    return `I am ${this.name} and my score is ${this.score}`;
  }
};

console.log(student.introduce());
```

وشەی `this` ئاماژەیە بۆ ئەو object ـەی کە method ـەکەی تێدایە. ئاگاداربە: لە arrow function دا `this` بەم شێوەیە کار ناکات، بۆیە بۆ method ی object ئاسایی `introduce() {}` بەکاربهێنە.

### Object لە ناو array

لە ڕاستیدا زۆربەی داتای ڕاستەقینە لیستێکە لە object.

```javascript
const students = [
  { name: "Aza", score: 90 },
  { name: "Bryar", score: 45 },
  { name: "Cheman", score: 70 }
];

const passed = students.filter(s => s.score >= 50);
console.log(passed.map(s => s.name)); // ["Aza", "Cheman"]
```

### Destructuring و کەلوپەلی تر

دەتوانیت چەندین بەها لە یەک جاردا دەربهێنیت.

```javascript
const { name, age } = { name: "Aza", age: 16 };
console.log(name, age);

console.log(Object.keys({ a: 1, b: 2 }));   // ["a", "b"]
console.log(Object.values({ a: 1, b: 2 })); // [1, 2]
```

> لە object دا key ەکان لە ڕاستیدا دەقن، بەڵام کاتێک ناوەکە ئاسایی بێت پێویست ناکات کۆتەیشنی بۆ دابنێیت.

> ئەگەر key ـێک لە object دا نەبێت، `undefined` دەگەڕێتەوە و هەڵە نادات. هەمیشە بپشکنە.

# ٨. DOM و هەڵبژاردنی توخمەکان

@time: ٣٠ خولەک
@level: ناوەندی
@practice: فایلی HTML ێک دروست بکە کە `h1`، پەرەگراف و `ul` ی تێدایە. بە JavaScript دەقی `h1` بگۆڕە، ڕەنگی پەرەگرافەکە بگۆڕە، و سێ `li` ی نوێ بە `createElement` بخەرە ناو لیستەکە.
@quiz: کام فەنکشن یەکەم توخمی دەگەڕێتەوە کە لەگەڵ CSS selector دەگونجێت؟ | *document.querySelector | document.querySelectorAll | document.getElementsByTag | document.find
@quiz: ئەگەر `querySelector` هیچ نەدۆزێتەوە چی دەگەڕێنێتەوە؟ | *`null` | `0` | `""`
@quiz: بۆ دانانی دەقی بەکارهێنەر کامیان ئاسایشترە؟ | *`textContent` | `innerHTML` | `document.write`

### DOM چییە؟

کاتێک وێبگەڕ پەڕەی HTML دەکاتەوە، ئەوە دەکات بە **دار**ێکی ئۆبجێکت پێی دەگوترێت **DOM** (Document Object Model). هەر تاگێک (`h1`، `p`، `div`) دەبێتە گرێیەک. JavaScript دەتوانێت ئەم دارە بخوێنێتەوە و بیگۆڕێت، و وێبگەڕ دەستبەجێ پەڕەکە نوێ دەکاتەوە.

### هەڵبژاردنی توخم

باشترین ڕێگا `querySelector` ـە، کە هەمان selector ی CSS بەکاردەهێنێت.

- `document.querySelector("...")` یەکەم توخمی گونجاو دەگەڕێنێتەوە.
- `document.querySelectorAll("...")` هەموو توخمە گونجاوەکان دەگەڕێنێتەوە.
- `document.getElementById("id")` توخم بەپێی id دەدۆزێتەوە.

### گۆڕینی توخمەکان

```html
<!DOCTYPE html>
<html>
<body>
  <h1 id="title">Old title</h1>
  <p class="note">First note</p>
  <p class="note">Second note</p>
  <ul id="list"></ul>

  <script>
    const title = document.querySelector("#title");
    title.textContent = "New title";
    title.style.color = "tomato";

    const notes = document.querySelectorAll(".note");
    notes.forEach(note => note.classList.add("highlight"));

    const list = document.querySelector("#list");
    ["HTML", "CSS", "JS"].forEach(name => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  </script>
</body>
</html>
```

لەم نموونەیەدا:

- `textContent` دەقی توخمەکە دەگۆڕێت.
- `style` ڕاستەوخۆ CSS ی ئینلاین دادەنێت.
- `classList.add()` ، `remove()` و `toggle()` کلاسەکانی CSS بەڕێوە دەبەن. ئەمە باشترین ڕێگایە بۆ گۆڕینی ڕووکار.
- `createElement` توخمێکی نوێ دروست دەکات، و `appendChild` دەیخاتە ناو پەڕەکە.

ئەمەی کۆتایی زۆر گرنگە: توخمێک تا نەخرێتە ناو پەڕە نابینرێت.

> `textContent` لە `innerHTML` ئاسایشترە. ئەگەر بەکارهێنەرێک شتێکی وەک `<img src=x onerror="alert(1)">` ی نووسی، `innerHTML` کۆدەکەی جێبەجێ دەکات.

> ئەگەر `querySelector` توخمەکەی نەدۆزییەوە `null` دەگەڕێنێتەوە. ئەگەر لە کاتی کار لەگەڵ `null` هەڵە بینیت، سەیر بکە selector ەکەت ڕاستە و `<script>` ەکەت لە کۆتایی `body` دایە.

# ٩. ڕووداو (Events)

@time: ٢٥ خولەک
@level: ناوەندی
@practice: دوگمەیەک دروست بکە کە ژمارەی کلیکەکانی لە پەڕەکەدا پیشان بدات. پاشان `input` ێک زیاد بکە کە هەر کاتێک شتێک تێیدا دەنووسیت، ژمارەی پیتەکان لە ژێرەوە نوێ بکاتەوە.
@quiz: کام فەنکشن بۆ گوێگرتن لە ڕووداو بەکاردێت؟ | *addEventListener | listenEvent | onEvent.add | catchClick
@quiz: `event.target` چییە؟ | *ئەو توخمەی ڕووداوەکەی لێ ڕوویداوە | ناوی ڕووداوەکە | کاتی ڕووداوەکە
@quiz: کام ڕووداو لەگەڵ هەر گۆڕانی نووسینی input ڕوودەدات؟ | *`input` | `submit` | `load`

### ڕووداو چییە؟

هەر شتێک کە لە پەڕەدا ڕوو دەدات ڕووداوە (event): کلیک، نووسین، جوڵاندنی ماوس، ناردنی فۆرم... ئێمە فەنکشنێک دەنووسین و پێی دەڵێین "کاتێک ئەم ڕووداوە ڕوویدا، ئەمە جێبەجێ بکە". ئەو فەنکشنە ناوی **event handler**ـە.

### addEventListener

```html
<button id="btn">Click me</button>
<p id="output">Clicks: 0</p>

<script>
  const button = document.querySelector("#btn");
  const output = document.querySelector("#output");
  let clicks = 0;

  button.addEventListener("click", () => {
    clicks++;
    output.textContent = "Clicks: " + clicks;
  });
</script>
```

یەکەم پارامیتەر ناوی ڕووداوەکەیە (`"click"`)، و دووەمیان ئەو فەنکشنەیە کە لە کاتی ڕووداوەکەدا جێبەجێ دەبێت. هەموو جارێک کە بەکارهێنەر کلیک بکات، `clicks` یەک زیاد دەبێت و دەقەکە نوێ دەبێتەوە.

### ئۆبجێکتی event

فەنکشنی handler ئۆبجێکتێک وەردەگرێت کە زانیاری ڕووداوەکەی تێدایە. `event.target` ئەو توخمەیە کە ڕووداوەکەی لێ ڕوویداوە.

```javascript
const input = document.querySelector("#name");

input.addEventListener("input", (event) => {
  console.log("You typed:", event.target.value);
});

document.addEventListener("keydown", (event) => {
  console.log("Key pressed:", event.key);
});
```

ڕووداوی `input` هەر جارێک کە نووسین دەگۆڕێت ڕوو دەدات. `keydown` کاتێک کلیلێکی کیبۆرد دادەگیرێت.

### ڕووداوە باوەکان

- `click`: کلیککردن.
- `input`: گۆڕانی بەهای input.
- `change`: گۆڕانی کۆتایی (وەک checkbox یان select).
- `submit`: ناردنی فۆرم.
- `keydown`: داگرتنی کلیل.
- `mouseover`: ماوس بەسەر توخمەکەدا.

### Event delegation

ئەگەر دەتەوێت لە چەندین توخم (وەک هەموو `li` ی لیستێک) گوێ بگریت، باشترە تەنها لە دایک گوێ بگریت. ڕووداوەکان بەرەو سەرەوە بڵاودەبنەوە.

```javascript
document.querySelector("#list").addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("done");
  }
});
```

بەمەش توخمە نوێیەکان کە دواتر زیاد دەکرێن، خۆکارانە کار دەکەن.

> `addEventListener` چەندین handler ی جیاواز لەسەر یەک توخم قبوڵ دەکات. بۆیە لە `onclick` باشترە.

> ئەگەر handler ی کلیکەکەت کار نەکرد، بپشکنە ئایا ناوی توخمەکە ڕاستە و `null` نییە.

# ١٠. فۆرم و وەرگرتنی داتا

@time: ٣٠ خولەک
@level: ناوەندی
@practice: فۆرمێکی ناوتۆمارکردن بنووسە بە `name` و `age`. کاتێک ناردرا، ئەگەر ناوەکە بەتاڵ بوو یان تەمەن لە ١٠ کەمتر بوو، پەیامی هەڵە لە پەڕەکەدا پیشان بدە. ئەگەرنا پەیامی بەخێرهاتن پیشان بدە و input ەکان بەتاڵ بکەرەوە.
@quiz: بۆ چی `event.preventDefault()` لە submit دا بەکاردێت؟ | *بۆ ئەوەی وێبگەڕ پەڕەکە دووبارە بار نەکات و فۆرمەکە نەنێرێت | بۆ سڕینەوەی فۆرمەکە | بۆ ناردنی فۆرمەکە بۆ سێرڤەر | بۆ دانانی بەهای بنەڕەتی
@quiz: بەهای `input.value` چ جۆرێکە؟ | *هەمیشە string | هەمیشە number | boolean
@quiz: `trim()` چی دەکات؟ | *بۆشایی سەرەتا و کۆتایی لادەبات | دەق دەکاتە ژمارە | دەق دەسڕێتەوە

### ناردنی فۆرم

بە شێوەی بنەڕەتی، کاتێک فۆرمێک دەنێردرێت، وێبگەڕ پەڕەکە نوێ دەکاتەوە. ئێمە بە JavaScript ڕێگا دەگرین و خۆمان داتاکە بەڕێوە دەبەین. بۆ ئەوە گوێ لە ڕووداوی `submit` دەگرین و `event.preventDefault()` بانگ دەکەین.

### خوێندنەوەی بەهای input

بەهای هەر input ێک لە `value` دایە، و هەمیشە **دەق** (string) ـە، تەنانەت ئەگەر `type="number"` یش بێت. بۆ ژمارە `Number()` بەکاربهێنە.

```html
<form id="signup">
  <input id="name" type="text" placeholder="Name">
  <input id="age" type="number" placeholder="Age">
  <button type="submit">Send</button>
</form>
<p id="message"></p>

<script>
  const form = document.querySelector("#signup");
  const message = document.querySelector("#message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const age = Number(document.querySelector("#age").value);

    if (name === "") {
      message.textContent = "Please enter your name.";
      return;
    }
    if (age < 10) {
      message.textContent = "You must be at least 10 years old.";
      return;
    }

    message.textContent = `Welcome, ${name}! You are ${age} years old.`;
    form.reset();
  });
</script>
```

لەم کۆدەدا:

- `trim()` بۆشاییەکانی سەرەتا و کۆتای دەق لادەبات، بۆ ئەوەی کەسێک تەنها بۆشایی نەنووسێت.
- `Number()` دەق دەگۆڕێت بۆ ژمارە.
- `return` ئەگەر هەڵە هەبێت فەنکشنەکە دەوەستێنێت.
- `form.reset()` هەموو خانەکان بەتاڵ دەکاتەوە.

### Checkbox و select

بۆ checkbox بەهای `checked` (true یان false) بخوێنەوە، و بۆ `select` هەر `value` ـەکەی.

```javascript
const agree = document.querySelector("#agree");
console.log(agree.checked);

const country = document.querySelector("#country");
console.log(country.value);
```

### پشکنینی ناوخۆیی

HTML خۆی تایبەتمەندی هەیە وەک `required`، `minlength` و `min`. بەکارهێنانیان باشە، بەڵام هەمیشە لە JavaScript و لە سێرڤەریش پشکنین بکە، چونکە بەکارهێنەر دەتوانێت پشکنینی وێبگەڕ تێپەڕێنێت.

> پێش بەکارهێنانی بەهای input، هەمیشە `trim()` بکە و بپشکنە بەتاڵ نەبێت.

> لە کۆدی نموونەکەدا ئەگەر ژمارەیەک نەنووسیت و `Number("")` بکەیت، ئەنجامەکە `0` ـە. لەبەر ئەوە پێشتر پشکنینی بەتاڵی بکە.

# ١١. localStorage و JSON

@time: ٢٥ خولەک
@level: ناوەندی
@practice: input ێک و دوگمەیەک دروست بکە کە ناوی بەکارهێنەر لە localStorage پاشەکەوت بکات. کاتێک پەڕەکە دەکرێتەوە، ئەگەر ناو هەبوو "Welcome back, ..." پیشان بدە. پاشان object ێکی ڕێکخستن (وەک theme) بە JSON پاشەکەوت بکە و بیخوێنەوە.
@quiz: بۆچی پێش پاشەکەوتکردنی array لە localStorage دا `JSON.stringify` بەکاردێنین؟ | *چونکە localStorage تەنها دەق پاشەکەوت دەکات | چونکە array خێراتر دەبێت | چونکە JSON داتا دەسڕێتەوە | چونکە ناتوانین بێ ئەوە array دروست بکەین
@quiz: `JSON.parse` چی دەکات؟ | *دەق دەکاتەوە بە object | object دەکات بە دەق | localStorage دەسڕێتەوە
@quiz: `getItem` بۆ key ێک کە نییە چی دەگەڕێنێتەوە؟ | *`null` | `0` | هەڵە

### localStorage چییە؟

ئەگەر لە پەڕەکەدا گۆڕاوێکت هەبێت و پەڕەکە نوێ بکەیتەوە، هەموو داتاکە ون دەبێت. **localStorage** شوێنێکە لە ناو وێبگەڕدا کە داتا لەوێ دەمێنێتەوە، تەنانەت دوای داخستنی وێبگەڕیش. ئەو داتایە تەنها بۆ هەمان ماڵپەڕە و بە شێوەی جووتی key و value ـە.

```javascript
localStorage.setItem("username", "Aza");

const saved = localStorage.getItem("username");
console.log(saved); // Aza

console.log(localStorage.getItem("missing")); // null

localStorage.removeItem("username");
```

- `setItem(key, value)` پاشەکەوت دەکات.
- `getItem(key)` دەیخوێنێتەوە، یان `null` ئەگەر نەبێت.
- `removeItem(key)` دەیسڕێتەوە.
- `clear()` هەمووی دەسڕێتەوە.

### کێشەی دەق

localStorage **تەنها دەق** (string) پاشەکەوت دەکات. ئەگەر array یان object بنێریت، دەبێتە `"[object Object]"` یان شتێکی بێسوود. ڕێگەچارەکە **JSON**ـە، کە شێوازێکی نووسینی داتایە لە ناو دەقدا.

- `JSON.stringify(value)` object یان array دەگۆڕێت بۆ دەق.
- `JSON.parse(text)` دەقەکە دەگەڕێنێتەوە بۆ object یان array.

```javascript
const settings = { theme: "dark", fontSize: 16 };

const text = JSON.stringify(settings);
console.log(text); // {"theme":"dark","fontSize":16}

localStorage.setItem("settings", text);

const loaded = JSON.parse(localStorage.getItem("settings"));
console.log(loaded.theme); // dark
```

### نموونەیەکی بەکارهێنانی ڕاستەقینە

بۆ پاشەکەوتکردنی لیستێک، پێویستت بە دوو فەنکشنی ساکارە. لە لێدانی یەکەمدا `getItem` ـەکە `null` دەگەڕێنێتەوە، بۆیە دەبێت بەهای بنەڕەتی دابنێین.

```javascript
function loadList() {
  const saved = localStorage.getItem("items");
  return saved ? JSON.parse(saved) : [];
}

function saveList(list) {
  localStorage.setItem("items", JSON.stringify(list));
}

const items = loadList();
items.push("Buy milk");
saveList(items);
console.log(loadList());
```

> localStorage شوێنی نهێنی نییە. هەرگیز وشەی نهێنی یان زانیاری هەستیار لەوێ پاشەکەوت مەکە، چونکە هەر کەسێک دەتوانێت لە developer tools ببینێت.

> بۆ بینینی داتاکانت، F12 بکە، بچۆ بۆ تابی Application، پاشان Local Storage.

# ١٢. fetch و کۆدی ناهاوکات

@time: ٣٠ خولەک
@level: پێشکەوتوو
@practice: بە `fetch` داتای `https://jsonplaceholder.typicode.com/users/1` وەربگرە و ناو و ئیمەیڵی بەکارهێنەرەکە لە پەڕەکەدا پیشان بدە. بیر لە حاڵەتی هەڵەش بکەرەوە: `try / catch` زیاد بکە و پەیامی "Something went wrong" پیشان بدە ئەگەر داواکارییەکە سەرکەوتوو نەبوو.
@quiz: `await` لە ناو async function دا چی دەکات؟ | *چاوەڕێ دەکات تا Promise تەواو دەبێت و ئەنجامەکەی دەدات | Promise دەسڕێتەوە | فەنکشنەکە بۆ هەمیشە دەوەستێنێت | هەڵەکان خۆکارانە چاک دەکات
@quiz: `response.json()` چی دەگەڕێنێتەوە؟ | *Promise | string ڕاستەوخۆ | number
@quiz: هەڵەی `await` بە چی دەگرین؟ | *`try / catch` | `if / else` | `for`

### کۆدی ناهاوکات (asynchronous)

هەندێک کار کاتی دەوێت، وەک هێنانی داتا لە ئینتەرنێت. ئەگەر JavaScript چاوەڕێی بکردایە، پەڕەکە هەڵدەواسرا. بۆیە ئەم کارانە بە شێوەی **ناهاوکات** دەکرێن: داواکارییەکە دەنێردرێت و کۆدەکەی تر بەردەوام دەبێت، و کاتێک ئەنجامەکە گەیشت، کارەکەی دواتر جێبەجێ دەکرێت.

### Promise

**Promise** بەڵێنێکە بۆ بەهایەک کە دواتر دێت. سێ دۆخی هەیە: چاوەڕوان (pending)، سەرکەوتوو (fulfilled)، یان شکستخواردوو (rejected). بە `.then()` ئەنجامی سەرکەوتوو وەردەگریت و بە `.catch()` هەڵەکان.

```javascript
fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then(response => response.json())
  .then(data => console.log(data.title))
  .catch(error => console.log("Error:", error));
```

`fetch` داواکارییەک بۆ ناونیشانێک دەنێرێت و Promise ێک دەگەڕێنێتەوە. `response.json()` یش خۆی Promise ە کە جەستەی وەڵامەکە دەگۆڕێت بۆ object.

### async / await

`async/await` شێوازێکی خۆشترە بۆ نووسینی هەمان شت، وەک ئەوەی کۆدەکە ئاسایی بێت.

```javascript
async function loadTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    const todo = await response.json();
    console.log(todo.title);
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

loadTodo();
```

- `async` لە پێش فەنکشن وای لێدەکات هەمیشە Promise بگەڕێنێتەوە.
- `await` تەنها لە ناو فەنکشنی `async` دا بەکاردێت و چاوەڕێ دەکات تا Promise تەواو دەبێت.
- `try / catch` هەڵەکان دەگرێت، وەک نەبوونی ئینتەرنێت.
- `response.ok` دەڵێت ئایا کۆدی وەڵامەکە سەرکەوتوو بووە (200 تا 299). `fetch` بۆ کۆدی 404 هەڵە ناگرێت، بۆیە خۆمان دەیپشکنین.

### نموونەی پیشاندانی داتا

```javascript
async function showUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const user = await response.json();
  document.body.append(`${user.name} - ${user.email}`);
}
showUser();
```

> هەمیشە `try / catch` یان `.catch()` بەکاربهێنە، چونکە ئینتەرنێت هەموو کات نییە و داواکاری دەشکێت.

> ئەگەر لە Console هەڵەی `await is only valid in async function` ت بینی، وشەی `async` ت لەبیر کردووە.

# ١٣. پڕۆژەی کۆتایی: ئەپی لیستی ئەرک (To-Do)

@time: ٤٠ خولەک
@level: پێشکەوتوو
@practice: ئەپەکە لە فایلێکی `index.html` دا بنووسە و بیکەرەوە. دوای ئەوە ئەم پێشکەوتنانە زیاد بکە: دوگمەیەک بۆ سڕینەوەی هەموو ئەرکە تەواوبووەکان، و پەنجەرەیەکی ڕەنگ بۆ گۆڕینی ڕووکار. ئەگەر بتەوێت، دەتوانیت دوو فلتەریش زیاد بکەیت: "All" و "Active".
@quiz: لە ئەپی To-Do دا بۆچی دوای هەر گۆڕانکارییەک `saveTodos()` بانگ دەکەین؟ | *بۆ ئەوەی دوای نوێکردنەوەی پەڕە ئەرکەکان نەسڕێنەوە | بۆ ئەوەی پەڕەکە خێراتر بێت | بۆ ئەوەی CSS کار بکات | بۆ ئەوەی فۆرمەکە بنێردرێت
@quiz: `render()` لە ئەپەکەدا چی دەکات؟ | *لیستەکە لەسەر پەڕە دەکێشێتەوە | داتا دەسڕێتەوە | سێرڤەر دروست دەکات
@quiz: کام میتۆد بۆ سڕینەوەی ئەرکێک بەکارهاتووە؟ | *`filter` | `push` | `map`

### ئەو شتانەی کە فێربووین

ئێستا هەموو بنەماکانت فێربوون، و کاتی ئەوەیە هەمووی بخەینە ناو یەک پڕۆژە. ئەپێکی تەواو دروست دەکەین کە دەتوانێت ئەرک زیاد بکات، وەک تەواوبوو نیشانەی بکات، بیسڕێتەوە، و لە localStorage دا بیپارێزێت بۆ ئەوەی دوای نوێکردنەوەی پەڕەش بمێنێتەوە.

### پلان

ئەپەکە سێ بەشی سەرەکی هەیە:

1. **داتا**: array ێک لە object ـی ئەرک. هەر ئەرکێک `id`، `text` و `done` ـی هەیە.
2. **render()**: فەنکشنێک کە لیستی ئەرکەکان لە سەرەتاوە لەسەر پەڕە دەکێشێتەوە.
3. **ڕووداوەکان**: ناردنی فۆرم بۆ زیادکردن، checkbox بۆ تەواوکردن، و دوگمە بۆ سڕینەوە.

هەر گۆڕانکارییەک لە array ـەکەدا دەکرێت، پاشان `saveTodos()` و دواتر `render()` بانگ دەکرێن. ئەم شێوازە ئاسان و پارێزراوە، چونکە array ـەکە هەمیشە تاکە سەرچاوەی ڕاستییە.

### کۆدی تەواو

ئەم کۆدە لە یەک فایلدا بنووسە و بیکەرەوە:

```html
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>To-Do List</title>
  <style>
    body {
      font-family: sans-serif;
      background: #f2f4f8;
      margin: 0;
      padding: 20px;
    }
    main {
      max-width: 480px;
      margin: 0 auto;
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
    form {
      display: flex;
      gap: 8px;
    }
    #todo-input {
      flex: 1;
      padding: 10px;
      font-size: 16px;
    }
    button {
      cursor: pointer;
      padding: 10px 14px;
      font-size: 14px;
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 0;
      border-bottom: 1px solid #eee;
    }
    li span {
      flex: 1;
    }
    li.done span {
      text-decoration: line-through;
      color: #999;
    }
  </style>
</head>
<body>
  <main>
    <h1>My Tasks</h1>

    <form id="todo-form">
      <input id="todo-input" type="text" placeholder="New task..." autocomplete="off">
      <button type="submit">Add</button>
    </form>

    <p id="counter"></p>
    <ul id="todo-list"></ul>
  </main>

  <script>
    const STORAGE_KEY = "todos";

    const form = document.querySelector("#todo-form");
    const input = document.querySelector("#todo-input");
    const list = document.querySelector("#todo-list");
    const counter = document.querySelector("#counter");

    function loadTodos() {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    }

    function saveTodos() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }

    let todos = loadTodos();

    function render() {
      list.innerHTML = "";

      todos.forEach(todo => {
        const li = document.createElement("li");
        if (todo.done) {
          li.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.done;
        checkbox.addEventListener("change", () => {
          todo.done = checkbox.checked;
          saveTodos();
          render();
        });

        const text = document.createElement("span");
        text.textContent = todo.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          todos = todos.filter(item => item.id !== todo.id);
          saveTodos();
          render();
        });

        li.append(checkbox, text, deleteButton);
        list.appendChild(li);
      });

      const remaining = todos.filter(todo => !todo.done).length;
      counter.textContent = `${remaining} task(s) left`;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const text = input.value.trim();
      if (text === "") {
        return;
      }

      todos.push({ id: Date.now(), text: text, done: false });
      saveTodos();
      render();

      input.value = "";
      input.focus();
    });

    render();
  </script>
</body>
</html>
```

### چۆن کار دەکات؟

- `loadTodos()` لە کاتی کردنەوەی پەڕەدا داتا لە localStorage دەخوێنێتەوە، و ئەگەر هیچ نەبوو array ی بەتاڵ دەگەڕێنێتەوە.
- `render()` ناوەڕۆکی `ul` دەسڕێتەوە و بۆ هەر ئەرکێک `li` یەکی نوێ دروست دەکات. بۆ دەق `textContent` بەکاردێنین بۆ ئەوەی کۆدی HTML ی بەکارهێنەر جێبەجێ نەبێت.
- `Date.now()` ژمارەیەکی بێهاوتا وەک `id` دەدات.
- بۆ سڕینەوە `filter` بەکاردێنین: هەموو ئەرکەکان دەهێڵینەوە جگە لە ئەرکی هەڵبژێردراو.
- `checkbox.checked` دەبێتە بەهای `todo.done`، و کلاسی `done` هێڵ بەسەر دەقەکەدا دەهێنێت.

> دەتوانیت پڕۆژەکە زۆر گەشە پێ بدەیت: دەستکاریکردنی ئەرک، بەروار، فلتەر، یان دەنگی ئاگادارکردنەوە. هەر پێشکەوتنێک مەشق بۆ ئەوەی فێربووی.

> پیرۆزە، تۆ ئێستا ئەپێکی ڕاستەقینەت بە JavaScript نووسی. بۆ هەنگاوی دواتر، React یان Node.js فێربە.
