/* ئەرکی کۆد کە خۆکار دەپشکنرێت. هەر وانەیەک: [ئەرک, کۆدی سەرەتا, [[مەرج, پشکنین]...], HTML ی نموونە بۆ CSS]
   پشکنین — HTML: selector یان [selector, کەمترین ژمارە] ؛ CSS: function(g,css) ؛ JS: دەربڕینێک کە دەبێت true بێت */
(function(){
var has=function(s){return function(d){var e=d.querySelector(s);return !!(e&&e.textContent.trim())}};
var P='<h1>ناونیشان</h1><p>دەقی یەکەم</p><p class="note">تێبینی</p><div id="box">سندوق</div>';
var CARDS='<div class="wrap"><div class="card">١</div><div class="card">٢</div><div class="card">٣</div></div>';
var css=function(re){return function(g,c){return re.test(c.replace(/\/\*[\s\S]*?\*\//g,''))}};
window.ZTEX={
html:[
 ['ناونیشانێکی سەرەکی و پاراگرافێک بنووسە.','',[['`h1` بە نووسینەوە',has('h1')],['`p` بە نووسینەوە',has('p')]]],
 ['پەڕەیەک بنووسە کە ناونیشان و لینکێکی تێدا بێت.','',[['`h1`',has('h1')],['لینک بە `href`','a[href]']]],
 ['پەڕەی `index.html` ی خۆت بنووسە: `title`، `h1` و `p`.','',[['`title` بە نووسینەوە',has('title')],['`h1`',has('h1')],['`p`',has('p')]]],
 ['پێکهاتەی تەواوی HTML5 بنووسە، بە زمانی کوردی و ئاراستەی ڕاست بۆ چەپ.','',[['`<!DOCTYPE html>`',function(d){return !!d.doctype}],['`lang="ku"`','html[lang^="ku"]'],['`dir="rtl"`','html[dir="rtl"]'],['`meta charset`','meta[charset]'],['`title`',has('title')],['`h1`',has('h1')]]],
 ['لینکێک دروست بکە کە `href` و `title` ی هەبێت.','',[['`a` بە `href`','a[href]'],['`title` لەسەر لینکەکە','a[title]'],['نووسین لەناو لینک',has('a')]]],
 ['یەک `h1`، دوو `h2` و یەک `h3` بنووسە.','',[['تەنها یەک `h1`',function(d){return d.querySelectorAll('h1').length===1}],['دوو `h2`',['h2',2]],['یەک `h3`','h3']]],
 ['پاراگرافێک بنووسە بە `strong`، `em` و `mark`.','',[['`strong` لەناو `p`','p strong'],['`em`','p em'],['`mark`','p mark']]],
 ['سێ دێڕ بە `br` جیا بکەرەوە و پاشان `hr` دابنێ.','',[['دوو `br` یان زیاتر',['br',2]],['`hr`','hr']]],
 ['لینکێک بۆ `about.html` و لینکێکی دەرەکی کە لە تابی نوێ بکرێتەوە.','',[['لینک بۆ `about.html`','a[href="about.html"]'],['لینکی `https://`','a[href^="https://"]'],['`target="_blank"`','a[target="_blank"]']]],
 ['وێنەیەک دابنێ بە `alt` و `width="300"`.','',[['`img` بە `src`','img[src]'],['`alt` ی بەتاڵ نەبێت','img[alt]:not([alt=""])'],['`width="300"`','img[width="300"]']]],
 ['لیستێکی `ul` بە سێ دانە و لیستێکی `ol` بە دوو دانە.','',[['سێ `li` لە `ul`',['ul > li',3]],['دوو `li` لە `ol`',['ol > li',2]]]],
 ['خشتەیەک بە دوو ستوون: ناونیشانی ستوونەکان و دوو ڕیزی داتا.','',[['`table`','table'],['دوو `th`',['th',2]],['سێ `tr`',['tr',3]],['چوار `td`',['td',4]]]],
 ['فۆڕمێک بە خانەی ناو، `label` ی پەیوەست و دوگمەی ناردن.','',[['`form`','form'],['`input` بە `id`','form input[id]'],['`label` بە `for` ی هەمان `id`',function(d){return [].some.call(d.querySelectorAll('label[for]'),function(l){return !!d.getElementById(l.getAttribute('for'))})}],['دوگمە','form button, form input[type="submit"]']]],
 ['خانەی ئیمەیڵ، بەروار، و دوو `radio` کە تەنها یەکیان هەڵبژێردرێت.','',[['`type="email"`','input[type="email"]'],['`type="date"`','input[type="date"]'],['دوو `radio` بە یەک `name`',function(d){var r=d.querySelectorAll('input[type="radio"]');return r.length>1&&!!r[0].name&&r[0].name===r[1].name}]]],
 ['`select` بە سێ شار، `textarea` و دوگمە.','',[['سێ `option`',['select option',3]],['`textarea`','textarea'],['`button`','button']]],
 ['خانەی پێویستی ئیمەیڵ و تەمەن لە ١٨ تا ٩٩.','',[['ئیمەیڵ بە `required`','input[type="email"][required]'],['ژمارە بە `min="18"` و `max="99"`','input[type="number"][min="18"][max="99"]']]],
 ['پەڕەیەک بە `header`، `nav`، `main`، دوو `section` و `footer`.','',[['`header`','header'],['`nav`','nav'],['`main`','main'],['دوو `section` لە `main`',['main section',2]],['`footer`','footer']]],
 ['`audio` و `video` بە دوگمەی کۆنترۆڵەوە.','',[['`audio` بە `controls`','audio[controls]'],['`video` بە `controls`','video[controls]']]],
 ['`iframe` ێک بە `src`، `title` و `width`.','',[['`src`','iframe[src]'],['`title`','iframe[title]'],['`width`','iframe[width]']]],
 ['`head` ێکی تەواو: `charset`، `viewport`، `title` و `description`.','',[['`charset`','meta[charset]'],['`viewport`','meta[name="viewport"]'],['`title`',has('title')],['`description`','meta[name="description"][content]']]],
 ['وێنەیەکی ڕازاندنەوە بە `alt` ی بەتاڵ، و خانەیەک بە `label`.','',[['`alt=""`','img[alt=""]'],['`label` بە `for`','label[for]'],['`input` بە `id`','input[id]']]],
 ['پەڕەیەکی مۆبایل: `viewport` و وێنەیەک کە لە شاشە تێنەپەڕێت.','',[['`viewport`','meta[name="viewport"]'],['`img`','img'],['`max-width: 100%`',function(d,c){return /max-width\s*:\s*100%/.test(c)}]]],
 ['فایلی CSS و JavaScript ببەستەوە.','',[['`link rel="stylesheet"`','link[rel="stylesheet"][href]'],['`script` بە `src`','script[src]'],['`defer`','script[defer]']]],
 ['پڕۆژەی کۆتایی: پەڕەیەکی ناساندن بنووسە.','',[['`viewport`','meta[name="viewport"]'],['`header` و `h1`','header h1'],['`main`','main'],['وێنە بە `alt`','img[alt]'],['فۆڕم بە `label`','form label'],['`footer`','footer']]]
],
css:[
 ['ڕەنگی `h1` بکە بە سوور و پاراگرافەکان بە شین.','h1 {\n\n}\n',[['`h1` سوورە',function(g){return g('h1','color')==='rgb(255, 0, 0)'}],['`p` شینە',function(g){return g('p','color')==='rgb(0, 0, 255)'}]],P],
 ['`.note` بکە بە سەوز (`green`) و `#box` پشتەوەی زەرد (`yellow`).','',[['`.note` سەوزە',function(g){return g('.note','color')==='rgb(0, 128, 0)'}],['`#box` زەردە',function(g){return g('#box','backgroundColor')==='rgb(255, 255, 0)'}],['پاراگرافی یەکەم سەوز نییە',function(g){return g('p','color')!=='rgb(0, 128, 0)'}]],P],
 ['قەبارەی `p` بکە `20px` و `h1` لە ناوەڕاست.','',[['`p` = 20px',function(g){return g('p','fontSize')==='20px'}],['`h1` لە ناوەڕاستە',function(g){return g('h1','textAlign')==='center'}]],P],
 ['بۆ `#box`: `width: 200px`، `padding: 20px` و `box-sizing: border-box`.','#box {\n\n}\n',[['پانی 200px',function(g){return g('#box','width')==='200px'}],['`padding` 20px',function(g){return g('#box','paddingTop')==='20px'}],['`border-box`',function(g){return g('#box','boxSizing')==='border-box'}]],P],
 ['`.note` بشارەوە و `#box` بە `position: relative`.','',[['`.note` شاردراوەیە',function(g){return g('.note','display')==='none'}],['`#box` ی `relative`',function(g){return g('#box','position')==='relative'}]],P],
 ['`.wrap` بکە بە flex، کارتەکان بە `gap: 10px` و لە ناوەڕاست.','.wrap {\n\n}\n',[['`display: flex`',function(g){return g('.wrap','display')==='flex'}],['`gap` 10px',function(g){return g('.wrap','columnGap')==='10px'}],['`justify-content: center`',function(g){return g('.wrap','justifyContent')==='center'}]],CARDS],
 ['`.wrap` بکە بە grid بە سێ ستوونی یەکسان.','.wrap {\n\n}\n',[['`display: grid`',function(g){return g('.wrap','display')==='grid'}],['سێ ستوونی یەکسان',function(g){var c=g('.wrap','gridTemplateColumns').split(' ');return c.length===3&&Math.abs(parseFloat(c[0])-parseFloat(c[2]))<2}]],CARDS],
 ['بە `@media (max-width: 600px)` ی `.wrap` بکە بە ستوون.','.wrap { display: flex; }\n',[['`@media` بۆ 600px',css(/@media[^{]*max-width\s*:\s*600px/)],['`flex-direction: column` لەناو media',css(/@media[\s\S]*flex-direction\s*:\s*column/)]],CARDS],
 ['بە `transition` و `:hover` ڕەنگی پشتەوەی `.card` بگۆڕە.','.card {\n\n}\n',[['`transition` لەسەر `.card`',function(g){return parseFloat(g('.card','transitionDuration'))>0}],['`.card:hover` بە `background`',css(/\.card\s*:hover\s*\{[^}]*background/)]],CARDS],
 ['variable ێکی `--main-color` لە `:root` دروست بکە و بۆ `h1` بەکاری بهێنە.',':root {\n\n}\n',[['`--main-color` لە `:root`',css(/:root\s*\{[^}]*--main-color\s*:/)],['`var(--main-color)`',css(/var\(\s*--main-color/)]],P],
 ['ڕیزی جووتی `li` ڕەنگ بکە و دوای هەر `li` نیشانەیەک زیاد بکە.','',[['دووەم `li` پشتەوەی هەیە',function(g){return g('li:nth-child(2)','backgroundColor')!=='rgba(0, 0, 0, 0)'}],['یەکەم `li` بێ پشتەوەیە',function(g){return g('li:nth-child(1)','backgroundColor')==='rgba(0, 0, 0, 0)'}],['`::after` بە `content`',css(/::?after\s*\{[^}]*content\s*:/)]],'<ul><li>یەک</li><li>دوو</li><li>سێ</li></ul>'],
 ['پڕۆژە: `nav` بە flex، `.wrap` بە grid، و `@media`.','',[['`nav` flex ـە',function(g){return g('nav','display')==='flex'}],['`.wrap` grid ـە',function(g){return g('.wrap','display')==='grid'}],['`@media`',css(/@media/)]],'<nav><b>لۆگۆ</b><a>لینک</a></nav>'+CARDS]
],
javascript:[
 ['بە `console.log` وشەی `Hello` چاپ بکە.','',[['`Hello` چاپ کرا','logs.indexOf("Hello")>-1']]],
 ['`const name = "Aza"` و `let age = 16` دروست بکە.','',[['`name` = "Aza"','name==="Aza"'],['`age` = 16','age===16']]],
 ['فەنکشنی `check(t)`: لە ٣٠ زیاتر `"Hot"`، لە ١٥ زیاتر `"Nice"`، ئەگینا `"Cold"`.','function check(t) {\n\n}',[['`check(35)` → Hot','check(35)==="Hot"'],['`check(20)` → Nice','check(20)==="Nice"'],['`check(5)` → Cold','check(5)==="Cold"']]],
 ['بە loop کۆی ١ تا ١٠٠ لە `total` دا هەڵبگرە.','let total = 0;\n',[['`total` = 5050','total===5050'],['loop بەکارهاتووە','/for\\s*\\(|while\\s*\\(/.test(src)']]],
 ['فەنکشنی `square(n)` و arrow function ی `greet(name)` کە `Hello, name!` دەگەڕێنێتەوە.','',[['`square(4)` = 16','square(4)===16'],['`greet("Aza")`','greet("Aza")==="Hello, Aza!"']]],
 ['لە `nums` دا: `doubled` = هەموو دووقات، `big` = ئەوانەی لە ١٠ گەورەترن.','const nums = [3, 8, 12, 5, 20];\n',[['`doubled`','doubled.join()==="6,16,24,10,40"'],['`big`','big.join()==="12,20"']]],
 ['object ی `user` بە `name`، `age` و method ی `introduce()` کە ناو بگەڕێنێتەوە.','const user = {\n\n};',[['`name` و `age`','typeof user.name==="string"&&typeof user.age==="number"'],['`introduce()` ناوی تێدایە','user.introduce().indexOf(user.name)>-1']]],
 ['فەنکشنی `makeList(arr)`: لە `["a","b"]` دەقی `<li>a</li><li>b</li>` دروست بکە.','function makeList(arr) {\n\n}',[['دوو دانە','makeList(["a","b"])==="<li>a</li><li>b</li>"'],['لیستی بەتاڵ','makeList([])===""']]],
 ['فەنکشنی `counter()` بنووسە کە فەنکشنێک بگەڕێنێتەوە؛ هەر بانگکردنێک یەک زیاد دەکات (وەک کلیک).','function counter() {\n\n}',[['١، ٢، ٣','(()=>{const c=counter();return c()===1&&c()===2&&c()===3})()'],['هەر ژمێرەرێک جیایە','(()=>{const a=counter(),b=counter();a();return b()===1})()']]],
 ['فەنکشنی `validate(name, age)`: ناوی بەتاڵ → `"name"`، تەمەن لە ١٠ کەمتر → `"age"`، ئەگینا `"ok"`.','function validate(name, age) {\n\n}',[['ناوی بەتاڵ (تەنها بۆشایی)','validate("  ",20)==="name"'],['تەمەنی کەم','validate("Aza","7")==="age"'],['دروست','validate("Aza","15")==="ok"']]],
 ['`save(list)` دەقی JSON بگەڕێنێتەوە، و `load(text)` لیستەکە بگەڕێنێتەوە؛ بۆ `null` لیستی بەتاڵ.','function save(list) {\n\n}\nfunction load(text) {\n\n}',[['`save`','save([1,2])==="[1,2]"'],['`load`','load("[3]")[0]===3'],['`load(null)`','load(null).length===0']]],
 ['فەنکشنی `async getName(promise)`: چاوەڕێ بکە و `name` بگەڕێنەوە؛ لە هەڵەدا `"error"`.','async function getName(promise) {\n\n}',[['ناو','(await getName(Promise.resolve({name:"Aza"})))==="Aza"'],['هەڵە','(await getName(Promise.reject(1)))==="error"']]],
 ['`addTodo(todos, text)` array ێکی **نوێ** بگەڕێنێتەوە بە ئەرکی `{text, done:false}`؛ دەقی بەتاڵ زیاد مەکە.','function addTodo(todos, text) {\n\n}',[['ئەرک زیاد دەبێت','(()=>{const r=addTodo([],"a");return r.length===1&&r[0].text==="a"&&r[0].done===false})()'],['array ی کۆن ناگۆڕێت','(()=>{const o=[];addTodo(o,"a");return o.length===0})()'],['دەقی بەتاڵ','addTodo([],"  ").length===0']]]
],
python:[["بە `print` ڕستەی `Hello, World!` چاپ بکە.", "", [["ڕستەکە چاپ کرا", "\"Hello, World!\" in out"]]], ["`name = \"Aza\"` و `age = 16` دروست بکە و هەردووکیان چاپ بکە.", "", [["`name`", "name == \"Aza\""], ["`age`", "age == 16"], ["چاپ کران", "\"Aza\" in out and \"16\" in out"]]], ["`a = \"7\"` دەقە. بیکە بە ژمارە و دووقاتەکەی لە `total` دا هەڵبگرە.", "a = \"7\"\n", [["`total` = 14", "total == 14"]]], ["فەنکشنی `grade(n)`: ٩٠ و زیاتر `\"A\"`، ٥٠ و زیاتر `\"pass\"`، ئەگینا `\"fail\"`.", "def grade(n):\n    pass\n", [["`grade(95)`", "grade(95) == \"A\""], ["`grade(50)`", "grade(50) == \"pass\""], ["`grade(20)`", "grade(20) == \"fail\""]]], ["بە loop کۆی ١ تا ١٠٠ لە `total`، و ژمارە جووتەکانی ١ تا ١٠ لە `evens`.", "total = 0\nevens = []\n", [["`total` = 5050", "total == 5050"], ["`evens`", "evens == [2,4,6,8,10]"]]], ["لە `nums` دا: `ordered` = ڕیزکراو، `biggest` = گەورەترین.", "nums = [5, 2, 9, 1]\n", [["`ordered`", "ordered == [1,2,5,9]"], ["`biggest`", "biggest == 9"], ["`nums` نەگۆڕاوە", "nums == [5,2,9,1]"]]], ["فەنکشنی `count(words)` کە dictionary ی ژمارەی هەر وشەیەک بگەڕێنێتەوە.", "def count(words):\n    pass\n", [["دوو وشە", "count([\"a\",\"b\",\"a\"]) == {\"a\":2,\"b\":1}"], ["لیستی بەتاڵ", "count([]) == {}"]]], ["فەنکشنی `power(base, exp=2)`.", "def power(base, exp=2):\n    pass\n", [["`power(5)`", "power(5) == 25"], ["`power(2, 3)`", "power(2,3) == 8"]]], ["فەنکشنی `clean(s)`: بۆشایی سەرەتا و کۆتایی لابە و هەر وشەیەک بە پیتی گەورە دەست پێ بکات.", "def clean(s):\n    pass\n", [["پاککردنەوە", "clean(\"  aza ali \") == \"Aza Ali\""]]], ["فەنکشنی `divide(a, b)`: دابەشکردن؛ ئەگەر `b` سفر بوو `None` (بە `try/except`).", "def divide(a, b):\n    pass\n", [["`divide(6, 2)`", "divide(6,2) == 3"], ["دابەش بەسەر سفر", "divide(1,0) is None"]]], ["`math` بهێنە و فەنکشنی `area(r)`: ڕووبەری بازنە، بە دوو خانەی دەیی.", "def area(r):\n    pass\n", [["`area(1)`", "area(1) == 3.14"], ["`area(3)`", "area(3) == 28.27"], ["`math` هێنراوە", "\"math\" in globals()"]]], ["class ی `Dog` بە `name` و method ی `bark()` کە `\"<name> says Woof!\"` بگەڕێنێتەوە.", "class Dog:\n    pass\n", [["`bark()`", "Dog(\"Rex\").bark() == \"Rex says Woof!\""]]], ["فەنکشنی یارییەکە `check(guess, secret)`: `\"low\"`، `\"high\"` یان `\"win\"`.", "def check(guess, secret):\n    pass\n", [["بچووکتر", "check(3,7) == \"low\""], ["گەورەتر", "check(9,7) == \"high\""], ["بردنەوە", "check(7,7) == \"win\""]]]],
sql:[["هەموو ستوون و ڕیزەکانی خشتەی `students` بخوێنەرەوە.", "", [["هەر ٤ ڕیزەکە", {"out": [[1, "Aza", 14, "Erbil"], [2, "Lana", 17, "Duhok"], [3, "Sara", 16, "Erbil"], [4, "Omed", 19, "Kirkuk"]]}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["خشتەی `books` دروست بکە بە `id`، `title` و `price`.", "CREATE TABLE books(\n\n);", [["خشتەکە هەیە", {"q": "SELECT COUNT(*) FROM sqlite_master WHERE name='books'"}], ["سێ ستوونەکە", {"q": "SELECT COUNT(*)=3 FROM pragma_table_info('books') WHERE name IN('id','title','price')"}]], ""], ["خوێندکارێک بە ناوی `Dana` و تەمەنی `15` زیاد بکە.", "", [["Dana زیاد کرا", {"q": "SELECT COUNT(*) FROM students WHERE name='Dana' AND age=15"}], ["ئەوانی تر ماون", {"q": "SELECT COUNT(*)=5 FROM students"}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["تەنها ناوی ئەوانە بهێنە کە تەمەنیان لە ١٥ زیاترە و خەڵکی `Erbil` ن.", "", [["تەنها Sara", {"out": [["Sara"]]}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["ناوی دوو گەورەترین خوێندکار بهێنە (گەورەترین یەکەم).", "", [["Omed پاشان Lana", {"out": [["Omed"], ["Lana"]]}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["تەمەنی `Aza` بکە بە ١٥ و `Omed` بسڕەوە.", "", [["تەمەنی Aza", {"q": "SELECT age=15 FROM students WHERE name='Aza'"}], ["Omed نەماوە", {"q": "SELECT COUNT(*)=0 FROM students WHERE name='Omed'"}], ["سێ ڕیز ماون", {"q": "SELECT COUNT(*)=3 FROM students"}], ["ئەوانی تر نەگۆڕاون", {"q": "SELECT SUM(age)=48 FROM students"}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["ژمارەی خوێندکارانی هەر شارێک، بە ڕیزی ناوی شار (`city`، ژمارە).", "", [["ئەنجامەکە", {"out": [["Duhok", 1], ["Erbil", 2], ["Kirkuk", 1]]}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["خشتەی `marks` دروست بکە کە `student_id` ی `FOREIGN KEY` بێت بۆ `students`.", "CREATE TABLE marks(\n  id INTEGER PRIMARY KEY,\n\n);", [["`student_id` هەیە", {"q": "SELECT COUNT(*) FROM pragma_table_info('marks') WHERE name='student_id'"}], ["بەستراوە بە `students`", {"q": "SELECT COUNT(*) FROM pragma_foreign_key_list('marks') WHERE \"table\"='students'"}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');"], ["بە `JOIN` ناو و نمرەی هەر خوێندکارێک بهێنە، بەپێی نمرە لە زۆرەوە.", "", [["ناو و نمرە", {"out": [["Lana", 95], ["Aza", 80]]}]], "CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);\nINSERT INTO students VALUES(1,'Aza',14,'Erbil'),(2,'Lana',17,'Duhok'),(3,'Sara',16,'Erbil'),(4,'Omed',19,'Kirkuk');\nCREATE TABLE marks(student_id INTEGER, mark INTEGER);\nINSERT INTO marks VALUES(1,80),(2,95);"], ["کتێبخانە: خشتەی `authors(id,name)` و `books(id,title,author_id)` دروست بکە، یەک نووسەر و دوو کتێبی زیاد بکە.", "", [["نووسەر", {"q": "SELECT COUNT(*)>=1 FROM authors"}], ["دوو کتێبی بەستراو", {"q": "SELECT COUNT(*)>=2 FROM books b JOIN authors a ON a.id=b.author_id"}]], ""]]
};

var WORKER='onmessage=async function(e){var logs=[],src=e.data.code;console.log=function(){logs.push([].slice.call(arguments).join(" "))};var F=Object.getPrototypeOf(async function(){}).constructor;try{var body=src+"\\n;return ["+e.data.tests.map(function(t){return "await (async()=>{try{return !!("+t+")}catch(_){return false}})()"}).join(",")+"];";var r=await new F("logs","src",body)(logs,src);postMessage({r:r,logs:logs})}catch(x){postMessage({err:String(x),logs:logs})}}';
function runJS(code,tests){ return new Promise(function(ok){
  var url=URL.createObjectURL(new Blob([WORKER],{type:'text/javascript'})), w=new Worker(url), t=setTimeout(function(){done({err:'کۆدەکە نەوەستا (loop ی بێکۆتایی؟)'})},2500);
  function done(v){clearTimeout(t);w.terminate();URL.revokeObjectURL(url);ok(v)}
  w.onmessage=function(e){done(e.data)}; w.onerror=function(e){e.preventDefault();done({err:e.message})}; w.postMessage({code:code,tests:tests});
})}
function runCSS(code,html,checks){ return new Promise(function(ok){
  var f=document.createElement('iframe'); f.setAttribute('sandbox','allow-same-origin'); f.style.cssText='position:fixed;left:-9999px;top:0;width:900px;height:600px';
  f.onload=function(){ var d=f.contentDocument, g=function(s,p){var e=d.querySelector(s);return e?f.contentWindow.getComputedStyle(e)[p]:''};
    var r=checks.map(function(c){try{return !!c[1](g,code)}catch(e){return false}}); f.remove(); ok({r:r}) };
  f.srcdoc='<meta charset="utf-8"><style>'+code.replace(/<\/style/gi,'')+'</style>'+html; document.body.appendChild(f);
})}
function runHTML(code,checks){ var d=new DOMParser().parseFromString(code,'text/html');
  return Promise.resolve({r:checks.map(function(c){var t=c[1];try{return typeof t==='function'?!!t(d,code):Array.isArray(t)?d.querySelectorAll(t[0]).length>=t[1]:!!d.querySelector(t)}catch(e){return false}})}) }

window.ZTEXrun=function(course,i,code){ var x=window.ZTEX[course][i];
  if(course==='javascript') return runJS(code,x[2].map(function(c){return c[1]}));
  if(course==='css') return runCSS(code,x[3],x[2]);
  if(course==='python') return window.ZTRun.python(code,x[2].map(function(c){return c[1]}));
  if(course==='sql') return window.ZTRun.sql(code,x[2].map(function(c){return c[1]}),[x[3]]);
  return runHTML(code,x[2]);
};
/* چوارچێوەی ئەرک لە ناو وانە */
window.ZTEXmount=function(course,i,el,fmt){
  var x=(window.ZTEX[course]||[])[i]; if(!x||!el)return;
  var key='zt-ex:'+course+':'+i, saved=null; try{saved=localStorage.getItem(key)}catch(e){}
  var box=document.createElement('div'); box.className='ex-box';
  box.innerHTML='<h3>✅ ئەرک بە پشکنینی خۆکار</h3><p>'+fmt(x[0])+'</p>'
    +(course==='css'?'<details><summary>HTML ی پەڕەکە</summary><pre dir="ltr"></pre></details>':'')
    +(course==='sql'&&x[3]?'<details><summary>داتای خشتەکان</summary><pre dir="ltr"></pre></details>':'')
    +'<textarea dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" rows="8" placeholder="کۆدەکەت لێرە بنووسە..."></textarea>'
    +'<button class="action-btn">پشکنین ✔</button><ul class="ex-res"></ul><div class="quiz-score"></div>';
  var ta=box.querySelector('textarea'), res=box.querySelector('.ex-res'), sum=box.querySelector('.quiz-score');
  ta.value=saved!==null?saved:x[1]; if(course==='css') box.querySelector('pre').textContent=x[3].replace(/></g,'>\n<');
  if(course==='sql'&&x[3]) box.querySelector('pre').textContent=x[3];
  var runs=course==='python'||course==='sql';
  ta.addEventListener('input',function(){try{localStorage.setItem(key,ta.value)}catch(e){}});
  var out=document.createElement('div'); out.className='run-out'; res.before(out);
  var btn=box.querySelector('button.action-btn');
  btn.onclick=function(){
    btn.disabled=true; if(runs) sum.textContent='⏳ کۆدەکە کار دەکات... (یەکەم جار کەمێک دەخایەنێت)';
    window.ZTEXrun(course,i,ta.value).then(function(o){
      res.innerHTML=x[2].map(function(c,k){var ok=o.r&&o.r[k];return '<li class="'+(ok?'ok':'no')+'">'+(ok?'✅ ':'❌ ')+fmt(c[0])+'</li>'}).join('');
      var all=o.r&&o.r.every(Boolean);
      btn.disabled=false; if(runs) out.innerHTML=window.ZTRun.show(o);
      if(all&&window.ZTX) window.ZTX.point('ex:'+course+':'+i);
      sum.textContent=o.err?(runs?'':'⚠️ '+o.err):(all?'🎉 ئافەرین! هەموو مەرجەکان تەواون.':'هێشتان ماوە؛ مەرجە سوورەکان چاک بکە.');
    });
  };
  el.appendChild(box);
};
})();
