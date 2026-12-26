# ١. PHP چییە؟

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: XAMPP دابمەزرێنە یان لە تێرمیناڵ `php -v` تاقی بکەوە. فایلێکی `hello.php` دروست بکە، `echo` بەکاربهێنە بۆ نووسینی ناوەکەت، پاشان بە `php -S localhost:8000` بیکەرەوە لە وێبگەڕ. دواتر بە `date('Y-m-d')` ڕێکەوتی ئەمڕۆش پیشان بدە.
@quiz: PHP لە کوێ جێبەجێ دەکرێت؟ | *لەسەر سێرڤەر، پێش ئەوەی وەڵام بگاتە وێبگەڕ | لەناو وێبگەڕی بەکارهێنەر | تەنها لەناو داتابەیس | لەناو کارتی شاشە
@quiz: بلۆکی کۆدی PHP بە چی دەست پێدەکات؟ | *`<?php` | `<php>` | `<script php>`
@quiz: بەکارهێنەر کۆدی PHP لە وێبگەڕ دەبینێت؟ | *نەخێر، تەنها ئەنجامەکەی | بەڵێ، هەمووی | تەنها لە مۆبایل

### PHP چییە؟

PHP زمانێکی پرۆگرامسازییە کە بە شێوەی سەرەکی بۆ دروستکردنی ماڵپەڕی داینامیک بەکاردێت. لە جیاتی ئەوەی کۆدەکە لە وێبگەڕی بەکارهێنەر کار بکات (وەک JavaScript)، PHP لەسەر **سێرڤەر** کار دەکات. سێرڤەر کۆدەکە جێبەجێ دەکات و تەنها ئەنجامەکەی (زۆرجار HTML) دەنێرێتە وێبگەڕ. بۆیە بەکارهێنەر هەرگیز کۆدی PHPـەکەت نابینێت.

### چۆن کار دەکات؟

کاتێک لە وێبگەڕ ناونیشانێک دەکەیتەوە، ئەم هەنگاوانە ڕوودەدەن:

1. وێبگەڕ داواکارییەک (request) دەنێرێت بۆ سێرڤەر.
2. سێرڤەر دەبینێت فایلەکە `.php`ـە و دەیدات بە PHP.
3. PHP کۆدەکە جێبەجێ دەکات و HTMLـی ئامادە دروست دەکات.
4. سێرڤەر ئەو HTMLـە وەک وەڵام (response) دەگەڕێنێتەوە.

### ئامادەکردنی ژینگە

بۆ ئەوەی PHP لەسەر کۆمپیوتەرەکەت تاقی بکەیتەوە دوو ڕێگات هەیە. یەکەم: **XAMPP** دابمەزرێنە کە Apache و PHP و MySQLـت پێکەوە دەداتێ. فایلەکانت لە فۆڵدەری `htdocs` دابنێ و بیانکەرەوە لە `http://localhost/`. دووەم: ئەگەر PHP خۆی دامەزرابێت، لە فۆڵدەری پرۆژەکەت ئەم فەرمانە جێبەجێ بکە کە سێرڤەرێکی بچووکی تایبەت بە گەشەپێدان دەکاتەوە:

```bash
php -S localhost:8000
```

### یەکەم فایل

کۆدی PHP هەمیشە لەناو تاگی `<?php` دەنووسرێت. دەتوانیت PHP لەگەڵ HTML تێکەڵ بکەیت:

```php
<?php
$name = "ئاسۆ";
?>
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>یەکەم پەیج</title>
</head>
<body>
    <h1>سڵاو، <?= htmlspecialchars($name) ?>!</h1>
    <p>کاتژمێر: <?= date('H:i') ?></p>
</body>
</html>
```

لێرەدا `<?= ... ?>` کورتکراوەی `<?php echo ... ?>`ـە. دەبینیت `htmlspecialchars` بەکارهێنراوە؛ ئەمە بۆ ئاسایشە و لە وانەی حەوتەمدا بە وردی باسی دەکەین.

> هەمیشە فایلەکانت بە `.php` پاشگر پاشەکەوت بکە و لە ڕێگەی سێرڤەرەوە بیانکەرەوە. ئەگەر فایلەکە بە دووانە-کلیک بکەیتەوە، کۆدەکە جێبەجێ ناکرێت و تەنها دەقەکە دەبینیت.

> لە فایلێکی PHPـی خاوێن (بێ HTML) پێویست ناکات تاگی `?>` ی کۆتایی بنووسیت؛ ئەمە ڕێگری دەکات لە هەڵەی بۆشایی نەویستراو.

# ٢. سینتاکس، echo، گۆڕاوەکان و جۆرەکانی داتا

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: فایلێک دروست بکە کە گۆڕاوەکانی ناو، تەمەن، بەرزی (float) و `isStudent` (bool) تێدا بێت. بە `echo` و تێکەڵکردنی دەق (interpolation) ڕستەیەکی تەواو چاپ بکە، پاشان `var_dump` بەکاربهێنە بۆ بینینی جۆری هەر گۆڕاوێک.
@quiz: کام دانە گۆڕاوێکی دروستی PHPـە؟ | *$user_name | user_name | #name | $1name
@quiz: کام نیشانە دوو دەق دەلکێنێت؟ | *`.` | `+` | `&`
@quiz: `echo 'سڵاو $name';` چی چاپ دەکات؟ | *`$name` وەک خۆی | بەهای `$name` | هیچ

### سینتاکسی بنەڕەتی

هەر فەرمانێکی PHP بە نیشانەی `;` کۆتایی دێت. ئەگەر لەبیرت بچێت، هەڵەی syntax دەبینیت. بۆ نووسینی تێبینی (comment) سێ شێوە هەیە: `//` و `#` بۆ یەک دێڕ، و `/* ... */` بۆ چەند دێڕ. فەرمانی `echo` بۆ چاپکردنی دەق و ئەنجام لەسەر لاپەڕە بەکاردێت.

### گۆڕاوەکان

گۆڕاو شوێنێکە لە بیرگە بۆ هەڵگرتنی بەها. لە PHP هەموو گۆڕاوێک بە نیشانەی `$` دەست پێدەکات. ناوەکە هەستیار بۆ پیتی گەورە و بچووکە، واتە `$age` و `$Age` دوو گۆڕاوی جیاوازن. ناوی گۆڕاو نابێت بە ژمارە دەست پێبکات.

### جۆرەکانی داتا

PHP خۆی جۆری داتا دیاری دەکات، بەڵام باشە بزانیت چ جۆرێکت هەیە:

- `string` بۆ دەق: `"سڵاو"`
- `int` بۆ ژمارەی تەواو: `25`
- `float` بۆ ژمارەی دەهەکی: `1.75`
- `bool` بۆ `true` یان `false`
- `array` بۆ لیستی بەها (وانەی پێنجەم)
- `null` واتە هیچ بەهایەک نییە

### یەک و دوو کۆتەیشن

ئەگەر دەقەکە لەناو `"..."` بێت، گۆڕاو دەگۆڕدرێت بە بەهاکەی خۆی. بەڵام لەناو `'...'` دەق وەک خۆی دەمێنێتەوە. بۆ لکاندنی دوو دەق نیشانەی `.` بەکاردێت.

```php
<?php
declare(strict_types=1);

$name = "ئاسۆ";
$age = 17;
$height = 1.75;
$isStudent = true;

echo "ناو: $name\n";
echo 'تەمەن: ' . $age . " ساڵ\n";
echo "بەرزی: {$height} مەتر\n";

var_dump($isStudent); // bool(true)
echo gettype($age);   // integer

const SITE_NAME = "Kurd Code";
echo "\n" . SITE_NAME;
```

لێرە `const` بەهایەکی نەگۆڕ دروست دەکات کە دواتر ناتوانیت بیگۆڕیت. `declare(strict_types=1)` وا دەکات PHP لە جۆری داتا ڕەقتر بێت و هەڵەی شاراوە کەمتر ڕووبدات.

> بۆ دیبەگکردن `var_dump($x)` باشترین هاوڕێتە، چونکە جۆر و بەهاکە پێکەوە پیشان دەدات.

> ناوی گۆڕاوەکان بە مانا بنووسە: `$userEmail` زۆر باشترە لە `$x`. کۆدەکەت دواتر خوێندنەوەی ئاسانتر دەبێت.

# ٣. ئۆپەراتەر و مەرجەکان

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: نمرەیەک وەربگرە (لەناو کۆدەکە دایبنێ) و بە `if / elseif / else` پۆلی بکە: ٩٠+ ئایە، ٧٠+ باشە، ٥٠+ ڕێگەپێدراو، ئەگینا شکست. پاشان هەمان کار بە `match` بکە و بەراوردی بکە. هەروەها `??` بەکاربهێنە بۆ بەهای بنەڕەتی.
@quiz: جیاوازی `==` و `===` چییە؟ | *`===` هەم بەها و هەم جۆر بەراورد دەکات | `===` تەنها بەها بەراورد دەکات | هیچ جیاوازییەک نییە | `==` هەمیشە ڕاستە
@quiz: `$x ?? "0"` کەی `"0"` دەدات؟ | *ئەگەر `$x` نەبێت یان `null` بێت | ئەگەر `$x` ژمارە بێت | هەمیشە
@quiz: `5 === "5"` لە PHP چییە؟ | *`false` | `true` | هەڵە

### ئۆپەراتەرەکان

ئۆپەراتەر نیشانەیەکە کارێک لەسەر بەهاکان ئەنجام دەدات. ئۆپەراتەرە ژمارەییەکان: `+` `-` `*` `/` و `%` (ماوەی دابەش) و `**` (توان). بۆ دانانی بەها `=` بەکاردێت، و شێوە کورتەکان وەک `+=` و `.=` هەن.

بۆ بەراوردکردن: `==` تەنها بەها دەپشکنێت، بەڵام `===` بەها **و** جۆر پێکەوە دەپشکنێت. بۆ نموونە `0 == "a"` لە وەشانە کۆنەکان ڕاست بوو و ئەمە هەڵەی زۆری دروست دەکرد. بۆیە ئامۆژگاری دەکرێت هەمیشە `===` و `!==` بەکاربهێنیت. ئۆپەراتەری لۆژیکی: `&&` (و)، `||` (یان)، `!` (نەخێر).

### if و else

مەرج یارمەتیت دەدات کۆدەکەت بڕیار بدات کامە بەش جێبەجێ بکات. `if` ئەگەر مەرجەکە ڕاست بێت جێبەجێ دەبێت، `elseif` مەرجێکی تر دەپشکنێت و `else` بۆ ئەو کاتەیە کە هیچیان ڕاست نەبوو.

### match و ??

لە PHP 8 دەستەواژەی `match` هاتووە کە شێوەیەکی پاکترە لە `switch`. بەهای `match` دەگەڕێتەوە و بە `===` بەراورد دەکات. ئۆپەراتەری `??` (null coalescing) بەهای بنەڕەتی دەدات ئەگەر گۆڕاوەکە نەبێت یان `null` بێت. ئەمە لە فۆرمەکان زۆر بەکاردێت.

```php
<?php
$score = 82;

if ($score >= 90) {
    $grade = "A";
} elseif ($score >= 70) {
    $grade = "B";
} else {
    $grade = "C";
}
echo "پلە: $grade\n";

$day = 6;
$type = match (true) {
    $day >= 6 => "پشووی کۆتایی هەفتە",
    default   => "ڕۆژی کار",
};
echo $type . "\n";

$user = ["name" => "ڕێبین"];
echo $user["city"] ?? "نەزانراو"; // نەزانراو
echo "\n";
echo $score > 50 ? "دەرچوو" : "کەوتوو";
```

> `match` ئەگەر هیچ حاڵەتێک نەگونجێت و `default` نەبێت، هەڵە (UnhandledMatchError) دەدات. هەمیشە `default` دابنێ.

> هەڵەی باو: نووسینی `if ($a = 5)` بە یەک `=`. ئەمە بەها دادەنێت نەک بەراورد بکات. دەبێت `===` بنووسیت.

# ٤. لووپەکان (Loops)

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: بە `for` تەختەی لێکدانی ژمارەی ٧ (١ تا ١٠) چاپ بکە. پاشان بە `while` ژمارە جووتەکانی نێوان ١ و ٢٠ کۆ بکەرەوە. لە کۆتاییدا بە `foreach` ئارەییەک لە ناوی سێ هاوڕێ چاپ بکە.
@quiz: کام لووپ باشترە بۆ پێدا چوونەوەی هەموو ئەندامەکانی ئارەییەک؟ | *foreach | if | match | const
@quiz: `do...while` لانی کەم چەند جار جێبەجێ دەبێت؟ | *یەک جار | سفر جار | دوو جار
@quiz: کام فەرمان لووپەکە دەوەستێنێت؟ | *`break` | `continue` | `skip`

### بۆچی لووپ؟

ئەگەر بتەوێت ١٠٠ جار شتێک چاپ بکەیت، ناکرێت ١٠٠ دێڕ `echo` بنووسیت. لووپ وا دەکات کۆدێک چەندین جار دووبارە ببێتەوە تا مەرجێک تەواو دەبێت.

### for

کاتێک دەزانیت چەند جار دووبارە دەبێتەوە، `for` باشترین هەڵبژاردەیە. سێ بەشی هەیە: دەستپێک، مەرج و گۆڕین. لەو نموونەیەی خوارەوە `$i` لە ١ دەست پێدەکات و هەتا ١٠ دەڕوات.

### while و do...while

`while` تا ئەو کاتەی مەرجەکە ڕاستە دووبارە دەبێتەوە و مەرجەکە **پێش** جێبەجێکردن دەپشکنێت. `do...while` مەرجەکە **دوای** یەکەم جار دەپشکنێت، بۆیە دڵنیایت یەک جار لانی کەم جێبەجێ دەبێت. هۆشیار بە لە لووپی بێکۆتایی: ئەگەر مەرجەکە هەرگیز false نەبێت، پرۆگرامەکە ناوەستێت.

### foreach

`foreach` تایبەتە بە ئارەیی و بە ئاسانی هەموو ئەندامەکان دەگرێتەوە. بۆ ئارەیی بە کلیل دەتوانیت `$key => $value` بەکاربهێنیت.

### break و continue

`break` لووپەکە بە تەواوی دەوەستێنێت، و `continue` تەنها ئەو دووبارەبوونەوەیە جێدەهێڵێت و دەچێتە داهاتوو.

```php
<?php
// for: تەختەی لێکدان
for ($i = 1; $i <= 5; $i++) {
    echo "7 x $i = " . (7 * $i) . "\n";
}

// while: کۆکردنەوە
$sum = 0;
$n = 1;
while ($n <= 10) {
    $sum += $n;
    $n++;
}
echo "کۆ: $sum\n";

// foreach لەگەڵ continue و break
$names = ["ئاسۆ", "ڕێبین", "", "شنۆ", "دلێر"];
foreach ($names as $index => $name) {
    if ($name === "") {
        continue; // ناوی بەتاڵ بپەڕێنە
    }
    if ($name === "دلێر") {
        break; // لێرە بوەستە
    }
    echo ($index + 1) . ". $name\n";
}
```

> لە `while` هەمیشە دڵنیابە شتێک لەناو لووپەکە دەگۆڕێت (وەک `$n++`)، ئەگینا لووپەکە بێکۆتایی دەبێت.

> لە زۆربەی کاتەکان `foreach` لە `for` پاکترە بۆ ئارەیی، چونکە پێویستت بە ژمارەکردنی index نییە.

# ٥. ئارەییەکان (Arrays)

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: ئارەییەکی ئەسۆسیەیتیڤ بۆ سێ قوتابی دروست بکە (ناو و نمرە). بە `foreach` هەموویان چاپ بکە، پاشان نمرەی مامناوەند بە `array_sum` و `count` بدۆزەرەوە و بە `array_filter` ئەوانە ببینە کە نمرەیان لە ٧٠ زیاترە.
@quiz: چۆن ئەندامێکی نوێ لە کۆتایی ئارەییەک زیاد دەکەیت؟ | *$arr[] = "نوێ"; | $arr.add("نوێ"); | add($arr, "نوێ"); | $arr->push = "نوێ";
@quiz: `count([1, 2, 3])` چییە؟ | *`3` | `6` | `2`
@quiz: ئارەیی associative کلیلەکانی چین؟ | *دەق | تەنها ژمارەی ڕیزبەند | هیچ کلیلێکی نییە

### ئارەیی چییە؟

ئارەیی (array) گۆڕاوێکە کە چەندین بەها پێکەوە هەڵدەگرێت. لە PHP دوو جۆری سەرەکی هەیە: **indexed** کە کلیلەکانی ژمارەن (٠، ١، ٢ ...)، و **associative** کە کلیلەکانی دەقن. دەتوانیت بە `[]` دروستی بکەیت.

### زیادکردن و گۆڕین

بۆ خوێندنەوەی ئەندام، کلیلەکەی دەنووسیت: `$fruits[0]`. بۆ زیادکردن لە کۆتایی `$fruits[] = "..."` بەکاردێت. بۆ سڕینەوە `unset($arr[1])` یان `array_pop` و `array_shift`. بۆ ئەوەی بزانیت کلیلێک هەیە یان نا `isset()` یان `array_key_exists()` بەکاربهێنە، و بۆ پشکنینی بەها `in_array()`.

### فەنکشنە ئامادەکراوەکان

PHP فەنکشنی زۆری بۆ ئارەیی هەیە:

- `count($arr)` ژمارەی ئەندامەکان
- `array_push` و `array_merge` بۆ زیادکردن و تێکەڵکردن
- `sort()` و `ksort()` بۆ ڕیزکردن
- `array_map` بۆ گۆڕینی هەموو ئەندامەکان
- `array_filter` بۆ هەڵبژاردنی ئەندامی گونجاو
- `array_sum` بۆ کۆکردنەوەی ژمارەکان

### ئارەیی فرە-ڕەهەند

ئارەییەک دەتوانێت ئارەیی تریشی تێدابێت. ئەمە بۆ هەڵگرتنی لیستی تۆمارەکان (وەک قوتابییەکان یان بەرهەمەکان) زۆر بەکاردێت و هاوشێوەی ئەو شتەیە کە لە داتابەیس وەرتدەگرێت.

```php
<?php
$fruits = ["سێو", "مۆز", "پرتەقاڵ"];
$fruits[] = "ترێ";
echo count($fruits) . " میوە\n"; // 4

$student = ["name" => "ئاسۆ", "score" => 88];
echo $student["name"] . ": " . $student["score"] . "\n";

$students = [
    ["name" => "ئاسۆ",  "score" => 88],
    ["name" => "ڕێبین", "score" => 65],
    ["name" => "شنۆ",   "score" => 92],
];

foreach ($students as $s) {
    echo "{$s['name']} => {$s['score']}\n";
}

$scores = array_column($students, "score");
echo "مامناوەند: " . array_sum($scores) / count($scores) . "\n";

$top = array_filter($students, fn($s) => $s["score"] >= 70);
echo "باشەکان: " . count($top) . "\n";

$doubled = array_map(fn($n) => $n * 2, [1, 2, 3]);
print_r($doubled);
```

> بۆ بینینی ناوەڕۆکی ئارەییەک `print_r($arr)` یان `var_dump($arr)` بەکاربهێنە. ئەگەر لە وێبگەڕ بێت، لەناو `<pre>` دایبنێ بۆ ئەوەی جوان بێت.

> پێش خوێندنەوەی کلیلێک کە لەوانەیە نەبێت، `??` بەکاربهێنە: `$arr["x"] ?? "default"`. ئەمە ڕێگری لە warning دەکات.

# ٦. فەنکشنەکان (Functions)

@time: ٢٥ خولەک
@level: ناوەندی
@practice: فەنکشنێکی `average(array $numbers): float` بنووسە. پاشان فەنکشنێکی `greet(string $name, string $greeting = "سڵاو")` دروست بکە و بە named arguments بانگی بکە. لە کۆتاییدا arrow function بنووسە بۆ دووقاتکردنی ژمارەکان.
@quiz: `: int` لە دوای فەنکشنێک (وەک `function add(int $a, int $b): int`) چ مانایەکی هەیە؟ | *جۆری ئەو بەهایەیە کە فەنکشنەکە دەیگەڕێنێتەوە | فەنکشنەکە دەبێت دوو ژمارە وەربگرێت | فەنکشنەکە هیچ ناگەڕێنێتەوە | ناوی فەنکشنەکەیە
@quiz: فەنکشن بە کام وشە دروست دەکرێت؟ | *`function` | `def` | `method`
@quiz: کام وشە بەها دەگەڕێنێتەوە؟ | *`return` | `echo` | `give`

### فەنکشن چییە؟

فەنکشن پارچەکۆدێکە ناوی لێنراوە و دەتوانیت چەندین جار بانگی بکەیت. بەمە کۆدەکەت کەمتر دووبارە دەبێتەوە و ڕێکتر دەبێت. بە وشەی `function` دروست دەکرێت، و بە ناو و کەوانەکان بانگ دەکرێت.

### پارامیتەر و گەڕاندنەوە

پارامیتەر ئەو بەهایانەن کە فەنکشنەکە وەریاندەگرێت. بە `return` بەهایەک دەگەڕێنێتەوە. لە PHP 8 دەتوانیت جۆری پارامیتەر و جۆری گەڕاوە دیاری بکەیت، کە کۆدەکە پارێزراوتر و ڕوونتر دەکات. ئەگەر بەهایەکی بنەڕەتی (default) بدەیت بە پارامیتەر، پێویست نییە هەموو جارێک بینێریت.

### Named arguments

لە PHP 8 دەتوانیت ناوی پارامیتەرەکە لە کاتی بانگکردن بنووسیت، بەو شێوەیە ڕیزبەندییان گرنگ نییە و کۆدەکە خوێنراوەتر دەبێت.

### Scope

گۆڕاوێک کە لەناو فەنکشن دروست دەکرێت تەنها لەناو هەمان فەنکشن بەردەستە. ئەمە پێی دەڵێن **local scope**. گۆڕاوی دەرەوە بە شێوەی خۆکار لەناو فەنکشن نابینرێت؛ باشترین ڕێگا ئەوەیە بە پارامیتەر بینێریت نەک بە `global`.

### Arrow function

بۆ فەنکشنی کورت `fn` بەکاردێت. ئەمە بە خۆکار گۆڕاوەکانی دەرەوە دەخوێنێتەوە و زۆر لەگەڵ `array_map` و `array_filter` بەکاردێت.

```php
<?php
declare(strict_types=1);

function add(int $a, int $b): int
{
    return $a + $b;
}

function greet(string $name, string $greeting = "سڵاو"): string
{
    return "{$greeting}، {$name}!";
}

function average(array $numbers): float
{
    if (count($numbers) === 0) {
        return 0.0;
    }
    return array_sum($numbers) / count($numbers);
}

echo add(2, 3) . "\n";                       // 5
echo greet("ئاسۆ") . "\n";
echo greet(greeting: "بەخێربێیت", name: "شنۆ") . "\n";
echo average([80, 90, 100]) . "\n";           // 90

$tax = 0.1;
$withTax = fn(float $price): float => $price * (1 + $tax);
echo $withTax(100.0);                         // 110
```

> هەر فەنکشنێک با تەنها یەک کار بکات و ناوەکەی کارەکەی ڕوون بکاتەوە، وەک `calculateTotal`. ئەمە تاقیکردنەوە و چاککردن ئاسان دەکات.

> بیرت بێت `return` فەنکشنەکە دەوەستێنێت؛ هەر کۆدێک دوای `return` جێبەجێ ناکرێت.

# ٧. فۆرمەکانی HTML: $_GET و $_POST

@time: ٣٠ خولەک
@level: ناوەندی
@practice: فۆرمێکی تۆمارکردن دروست بکە کە ناو و ئیمەیڵ بە POST دەنێرێت. لە PHP بەهاکان بخوێنەوە، بە `trim` و `filter_var(..., FILTER_VALIDATE_EMAIL)` بیانپشکنە و تەنها دوای پشکنین بە `htmlspecialchars` پیشانی بدە. هەڵەکان لە لیستێکدا پیشان بدە.
@quiz: بۆچی دەبێت دەرچووی بەکارهێنەر بە `htmlspecialchars` بپارێزین؟ | *بۆ ڕێگریکردن لە هێرشی XSS | بۆ خێراکردنی ماڵپەڕەکە | بۆ شاردنەوەی داتابەیس | بۆ گۆڕینی زمان
@quiz: داتای URL (`?q=php`) بە چی دەخوێنرێتەوە؟ | *`$_GET` | `$_POST` | `$_FILES`
@quiz: `filter_var($x, FILTER_VALIDATE_EMAIL)` چی دەکات؟ | *دەپشکنێت ئیمەیڵەکە دروستە | ئیمەیڵ دەنێرێت | ئیمەیڵ دەسڕێتەوە

### GET و POST

کاتێک بەکارهێنەر فۆرمێک پڕ دەکاتەوە، داتاکان بە دوو شێوە دەنێردرێن. **GET** داتا لە URL دادەنێت (وەک `?q=php`) و بۆ گەڕان و فلتەر باشە، چونکە دەتوانرێت پاشەکەوت بکرێت. **POST** داتا لەناو لەشی داواکارییەکە دەنێرێت و بۆ شتی هەستیار وەک وشەی نهێنی و تۆمارکردن بەکاردێت. لە PHP بە `$_GET` و `$_POST` دەیانخوێنیتەوە، کە هەردووکیان ئارەیین.

### هەرگیز متمانە بە بەکارهێنەر مەکە

هەموو شتێک کە لە فۆرمەوە دێت **ڕەنگە دەستکاری کرابێت**، تەنانەت ئەگەر لە HTML مەرجت دانابێت. پێویستە هەمیشە لە سێرڤەر بپشکنیت. هەروەها ئەگەر دەقێکی بەکارهێنەر وەک خۆی لە لاپەڕەدا پیشان بدەیت، بەکارهێنەرێکی خراپ دەتوانێت کۆدی JavaScript بخاتە ناو لاپەڕەکەت. ئەمە **XSS** (Cross-Site Scripting)ـە. چارەسەرەکەی ئەوەیە هەموو دەرچوویەک بە `htmlspecialchars()` بپارێزیت، کە نیشانەکانی وەک `<` و `>` دەگۆڕێت بۆ دەقی بێزیان.

### پشکنین (Validation)

`trim()` بۆشاییەکان لادەبات، `filter_var()` ئیمەیڵ و ژمارە دەپشکنێت، و `??` پارێزگاری دەکات ئەگەر کلیلەکە نەبێت.

```php
<?php
declare(strict_types=1);

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$errors = [];
$name = '';
$email = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name  = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');

    if ($name === '') {
        $errors[] = 'ناو پێویستە.';
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'ئیمەیڵەکە دروست نییە.';
    }
}
?>
<form method="post">
    <input type="text" name="name" value="<?= e($name) ?>">
    <input type="email" name="email" value="<?= e($email) ?>">
    <button type="submit">ناردن</button>
</form>

<?php foreach ($errors as $error): ?>
    <p style="color:red"><?= e($error) ?></p>
<?php endforeach; ?>

<?php if ($_SERVER['REQUEST_METHOD'] === 'POST' && !$errors): ?>
    <p>بەخێربێیت <?= e($name) ?>!</p>
<?php endif; ?>
```

لێرە فەنکشنی `e()` دروست کراوە بۆ ئەوەی هەر جارێک دووبارە نەنووسینەوە. تێبینی بکە: تەنانەت `value` ی ناو inputیش بە `e()` پارێزراوە.

> یاسا: هەموو شتێک کە لە بەکارهێنەرەوە هاتووە، پێش پیشاندان لە HTML بە `htmlspecialchars` بپارێزە. بێ ئیستسنا.

> لە فۆرمێکی گۆڕانکاری (وەک تۆمارکردن) هەمیشە `method="post"` بەکاربهێنە، نەک GET.

# ٨. Session و Cookie

@time: ٢٥ خولەک
@level: ناوەندی
@practice: ژمارەدەرێکی سەردان دروست بکە بە session کە هەر جارێک لاپەڕە نوێ بکەیتەوە یەک زیاد دەکات. دواتر cookie یەک دروست بکە بۆ هەڵگرتنی زمانی هەڵبژێردراو بە `httponly` و ماوەی ٣٠ ڕۆژ، و بە `??` بیخوێنەوە.
@quiz: کام لەمانە لەسەر سێرڤەر هەڵدەگیرێت؟ | *دراوەکانی session | دراوەکانی cookie | ناوەڕۆکی URL | ناوی وێبگەڕ
@quiz: `session_start()` کەی بانگ دەکرێت؟ | *پێش هەر دەرچوویەک | لە کۆتایی پەڕە | دوای `echo`
@quiz: `httponly` چی دەکات؟ | *JavaScript ناتوانێت cookie بخوێنێتەوە | cookie دەسڕێتەوە | پەڕە خێرا دەکات

### کێشەی HTTP

پرۆتۆکۆلی HTTP **بێ بیرەوەرییە**: هەر داواکارییەک بە تەواوی لە داواکارییەکەی پێشوو جیایە و سێرڤەر نازانێت تۆ کێیت. بۆ ئەوەی ماڵپەڕ بزانێت بەکارهێنەر چوەتە ژوورەوە، دوو میکانیزممان هەیە: cookie و session.

### Cookie

Cookie پارچەدەقێکی بچووکە کە لەناو وێبگەڕی بەکارهێنەر هەڵدەگیرێت و لەگەڵ هەر داواکارییەک دەنێردرێتەوە. بە `setcookie()` دروست دەکرێت و بە `$_COOKIE` دەخوێنرێتەوە. چونکە بەکارهێنەر دەتوانێت دەستکاری بکات، **هەرگیز** داتای هەستیار (وەک وشەی نهێنی) تێیدا هەڵمەگرە. بۆ ئاسایش ئەم تایبەتمەندییانە بەکاربهێنە: `httponly` (JavaScript نەتوانێت بیخوێنێتەوە)، `secure` (تەنها لە HTTPS) و `samesite`.

### Session

Session داتاکان لەسەر **سێرڤەر** هەڵدەگرێت و تەنها ناسنامەیەکی (session ID) دەنێرێتە بەکارهێنەر لە ڕێگەی cookie. بۆیە زۆر پارێزراوترە. دەبێت پێش هەر دەرچوویەک `session_start()` بانگ بکەیت. داتاکان لە `$_SESSION` هەڵدەگیرێن. بۆ چوونەدەرەوە (logout) `session_destroy()` بەکاردێت.

### دوای چوونەژوورەوە

کاتێک بەکارهێنەر بە سەرکەوتوویی چووە ژوورەوە، دەبێت `session_regenerate_id(true)` بانگ بکەیت. ئەمە session IDـی نوێ دروست دەکات و ڕێگری دەکات لە هێرشی session fixation.

```php
<?php
declare(strict_types=1);

session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

// ژمارەدەری سەردان
$_SESSION['visits'] = ($_SESSION['visits'] ?? 0) + 1;

// cookie ی زمان، ٣٠ ڕۆژ
$allowed = ['ckb', 'en', 'ar'];
$lang = $_GET['lang'] ?? null;
if (is_string($lang) && in_array($lang, $allowed, true)) {
    setcookie('lang', $lang, [
        'expires'  => time() + 60 * 60 * 24 * 30,
        'path'     => '/',
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

echo "سەردان: " . (int) $_SESSION['visits'] . "\n";
echo "زمان: " . htmlspecialchars($_COOKIE['lang'] ?? 'ckb', ENT_QUOTES, 'UTF-8');

// چوونەدەرەوە:
// $_SESSION = [];
// session_destroy();
```

> `setcookie()` و `session_start()` دەبێت پێش ئەوەی هیچ دەقێک چاپ بکەیت بانگ بکرێن، چونکە لە headerـی HTTP کار دەکەن. ئەگینا هەڵەی "headers already sent" دەبینیت.

> بۆ cookieـەکانی ڕێکخستن، هەمیشە بەهاکە بپشکنە (وەک لەسەرەوە لیستی ڕێگەپێدراو بەکارهاتووە)، چونکە cookie دەتوانرێت دەستکاری بکرێت.

# ٩. پەیوەندی بە MySQL بە PDO و SQL Injection

@time: ٣٠ خولەک
@level: ناوەندی
@practice: لە phpMyAdmin داتابەیسێک بە ناوی `school` و خشتەی `students` (id, name, score) دروست بکە. بە PDO پەیوەندی بکە، سێ قوتابی بە prepared statement زیاد بکە، دواتر بە `SELECT ... WHERE score >= :min` ئەوانە پیشان بدە کە نمرەیان لە ٧٠ زیاترە و ناوەکان بە `htmlspecialchars` چاپ بکە.
@quiz: باشترین ڕێگا بۆ ڕێگریکردن لە SQL Injection چییە؟ | *Prepared statements لەگەڵ پارامیتەری bind کراو | لابردنی هێمای ' لە بەکارهێنەر | شاردنەوەی ناوی خشتەکان | بەکارهێنانی POST لە جیاتی GET
@quiz: لە prepared statement دا بەها چۆن دەنێردرێت؟ | *جیا لە کۆدی SQL | بە لکاندن لەناو دەقی SQL | لە ناو URL
@quiz: `charset=utf8mb4` بۆ چییە؟ | *پشتگیری پیتی کوردی و ئیمۆجی | خێرایی پەیوەندی | شاردنەوەی وشەی نهێنی

### PDO چییە؟

PDO (PHP Data Objects) ڕێگایەکی ستانداردە بۆ پەیوەندیکردن بە داتابەیسەوە، لەوانە MySQL. بە PDO دەتوانیت پرسیارەکانی SQL بنێریت و ئەنجامەکان وەربگریت. دوو شت بکە: هەمیشە `charset=utf8mb4` دابنێ بۆ پشتگیری کوردی، و `ERRMODE_EXCEPTION` چالاک بکە بۆ ئەوەی هەڵەکان بە ڕوونی ببینیت.

### SQL Injection

ئەمە یەکێکە لە مەترسیدارترین کێشەکانی ئاسایش. وا دابنێ بەم شێوەیە دەنووسیت:

`"SELECT * FROM users WHERE name = '$name'"`

ئەگەر بەکارهێنەر لە فۆرم بنووسێت `' OR '1'='1`، پرسیارەکە دەگۆڕێت و هەموو بەکارهێنەرەکان دەگەڕێنێتەوە. خراپتر لەوە، دەتوانێت داتا بسڕێتەوە یان بخوێنێتەوە. هۆکارەکەی ئەوەیە داتای بەکارهێنەر تێکەڵ بە **کۆدی SQL** کراوە.

### چارەسەر: Prepared Statements

لە prepared statement پرسیارەکە و داتاکە **جیا** دەنێردرێن. پرسیارەکە بە شوێنگر (placeholder) دەنووسرێت، وەک `:name` یان `?`، و بەهاکە دواتر دەنێردرێت. داتابەیس بەهاکە هەمیشە وەک داتا مامەڵە دەکات، هەرگیز وەک کۆد. بۆیە injection مەحاڵە.

```php
<?php
declare(strict_types=1);

$dsn = 'mysql:host=localhost;dbname=school;charset=utf8mb4';
$pdo = new PDO($dsn, 'root', '', [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
]);

// زیادکردن
$stmt = $pdo->prepare('INSERT INTO students (name, score) VALUES (:name, :score)');
$stmt->execute([
    ':name'  => 'ئاسۆ',
    ':score' => 88,
]);

// خوێندنەوە
$min = (int) ($_GET['min'] ?? 0);
$stmt = $pdo->prepare('SELECT id, name, score FROM students WHERE score >= :min ORDER BY score DESC');
$stmt->execute([':min' => $min]);

foreach ($stmt->fetchAll() as $row) {
    echo htmlspecialchars($row['name'], ENT_QUOTES, 'UTF-8')
        . ': ' . (int) $row['score'] . "\n";
}
```

دەبینیت هیچ گۆڕاوێکی بەکارهێنەر ڕاستەوخۆ نەخراوەتە ناو ڕستەی SQL. هەروەها لە کاتی پیشاندانی ناو، `htmlspecialchars` بەکارهاتووە، چونکە داتای ناو داتابەیس لەوانەیە لە بەکارهێنەرێکەوە هاتبێت.

> یاسای زێڕین: هەرگیز `"... WHERE x = '$value'"` مەنووسە. هەمیشە `prepare()` و `execute()` بەکاربهێنە. ئەمە تەنانەت بۆ داتای GET و cookie و session یش دروستە.

> لە پرۆژەی ڕاستەقینە بەکارهێنەری `root` بەکارمەهێنە. بەکارهێنەرێکی تایبەت بە مۆڵەتی کەم دروست بکە، و زانیاری پەیوەندی لە فایلێکی جیا (دەرەوەی فۆڵدەری گشتی) هەڵبگرە.

# ١٠. پرۆژەی کۆتایی: سیستەمی تۆمارکردن و چوونەژوورەوە

@time: ٤٠ خولەک
@level: پێشکەوتوو
@practice: کۆدەکە لە فایلێکی `auth.php` دابنێ و داتابەیسەکە دروست بکە. تاقی بکەوە: تۆمارکردن، چوونەژوورەوە بە وشەی نهێنی هەڵە و دروست، و چوونەدەرەوە. پاشان تایبەتمەندییەک زیاد بکە: لاپەڕەیەکی `profile.php` کە تەنها بۆ بەکارهێنەری چووەژوورەوە دەکرێتەوە.
@quiz: بۆچی وشەی نهێنی بە `password_hash` هەڵدەگیرێت نەک وەک خۆی؟ | *ئەگەر داتابەیس دزرا، وشەی نهێنی ڕاستەقینە نابینرێت | بۆ ئەوەی داتابەیس خێراتر بێت | چونکە MySQL ناتوانێت دەق هەڵبگرێت | بۆ کورتکردنەوەی وشەی نهێنی
@quiz: کام فەنکشن وشەی نهێنی بەراورد دەکات لەگەڵ hash؟ | *`password_verify()` | `password_hash()` | `strcmp()`
@quiz: دوای چوونەژوورەوە کام فەنکشن بۆ ئاسایش گرنگە؟ | *`session_regenerate_id(true)` | `session_unset()` | `phpinfo()`

### چی دروست دەکەین؟

لە کۆتاییدا سیستەمێکی سادە دروست دەکەین کە بەکارهێنەر تۆمار بکات، بچێتە ژوورەوە و بچێتە دەرەوە. هەموو ئەو شتانە بەکاردێنین کە فێربووین: فۆرم، session، PDO و prepared statements.

### خشتەی داتابەیس

یەکەم لە phpMyAdmin ئەم SQLـە جێبەجێ بکە:

```sql
CREATE DATABASE app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE app;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### ئاسایش لەم پرۆژەیەدا

- وشەی نهێنی بە `password_hash()` هەڵدەگیرێت و بە `password_verify()` دەپشکنرێت. هەرگیز وەک دەقی ئاسایی هەڵیمەگرە.
- هەموو پرسیارەکان prepared statementـن.
- هەموو دەرچووەکان بە `htmlspecialchars` پارێزراون.
- دوای چوونەژوورەوە `session_regenerate_id(true)` بانگ دەکرێت.
- پەیامی هەڵە هەمان شتە بۆ ناوی هەڵە و وشەی نهێنی هەڵە، تا ئەوە ئاشکرا نەبێت کام بەکارهێنەر هەیە.
- چوونەدەرەوە بە POST ئەنجام دەدرێت بۆ کەمکردنەوەی مەترسی CSRF. لە پرۆژەی ڕاستەقینە دەبێت CSRF token یش زیاد بکەیت.

### کۆدی تەواو

```php
<?php
declare(strict_types=1);

session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
session_start();

function e(string $v): string
{
    return htmlspecialchars($v, ENT_QUOTES, 'UTF-8');
}

$pdo = new PDO('mysql:host=localhost;dbname=app;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
]);

$errors = [];
$message = '';
$action = $_POST['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim((string) ($_POST['username'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');

    if ($action === 'register') {
        if (mb_strlen($username) < 3 || mb_strlen($username) > 50) {
            $errors[] = 'ناوی بەکارهێنەر دەبێت ٣ تا ٥٠ پیت بێت.';
        }
        if (mb_strlen($password) < 8) {
            $errors[] = 'وشەی نهێنی دەبێت لانی کەم ٨ پیت بێت.';
        }
        if (!$errors) {
            $stmt = $pdo->prepare('SELECT id FROM users WHERE username = :u');
            $stmt->execute([':u' => $username]);
            if ($stmt->fetch()) {
                $errors[] = 'ئەم ناوە پێشتر بەکارهاتووە.';
            } else {
                $hash = password_hash($password, PASSWORD_DEFAULT);
                $stmt = $pdo->prepare('INSERT INTO users (username, password_hash) VALUES (:u, :p)');
                $stmt->execute([':u' => $username, ':p' => $hash]);
                $message = 'تۆمارکرا! ئێستا بچۆ ژوورەوە.';
            }
        }
    } elseif ($action === 'login') {
        $stmt = $pdo->prepare('SELECT id, username, password_hash FROM users WHERE username = :u');
        $stmt->execute([':u' => $username]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['user_id'] = (int) $user['id'];
            $_SESSION['username'] = $user['username'];
            header('Location: ' . $_SERVER['PHP_SELF']);
            exit;
        }
        $errors[] = 'ناوی بەکارهێنەر یان وشەی نهێنی هەڵەیە.';
    } elseif ($action === 'logout') {
        $_SESSION = [];
        session_destroy();
        header('Location: ' . $_SERVER['PHP_SELF']);
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="ckb" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>سیستەمی چوونەژوورەوە</title>
</head>
<body>
<?php foreach ($errors as $error): ?>
    <p style="color:red"><?= e($error) ?></p>
<?php endforeach; ?>
<?php if ($message !== ''): ?>
    <p style="color:green"><?= e($message) ?></p>
<?php endif; ?>

<?php if (isset($_SESSION['user_id'])): ?>
    <h1>بەخێربێیت، <?= e($_SESSION['username']) ?>!</h1>
    <form method="post">
        <input type="hidden" name="action" value="logout">
        <button type="submit">چوونەدەرەوە</button>
    </form>
<?php else: ?>
    <h2>تۆمارکردن</h2>
    <form method="post">
        <input type="hidden" name="action" value="register">
        <input type="text" name="username" required>
        <input type="password" name="password" required>
        <button type="submit">تۆمارکردن</button>
    </form>

    <h2>چوونەژوورەوە</h2>
    <form method="post">
        <input type="hidden" name="action" value="login">
        <input type="text" name="username" required>
        <input type="password" name="password" required>
        <button type="submit">چوونەژوورەوە</button>
    </form>
<?php endif; ?>
</body>
</html>
```

> `PASSWORD_DEFAULT` بە خۆکار باشترین ئەلگۆریتم هەڵدەبژێرێت و لە داهاتوو دەگۆڕدرێت، بۆیە ستوونی `password_hash` بە `VARCHAR(255)` دابنێ.

> ئەم پرۆژەیە بۆ فێربوونە. بۆ ماڵپەڕی ڕاستەقینە HTTPS، CSRF token و سنووردارکردنی هەوڵی چوونەژوورەوە (rate limiting) زیاد بکە.
