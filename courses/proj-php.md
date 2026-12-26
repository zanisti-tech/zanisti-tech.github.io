# ١. ئامادەکردنی ژینگە

@time: ١٥ خولەک
@level: سەرەتایی
@practice: PHP دابمەزرێنە، فۆڵدەری `guestbook` دروست بکە و فایلی `index.php` تێیدا دروست بکە. سێرڤەر بە `php -S localhost:8000` بکەرەوە و لە وێبگەڕدا `http://localhost:8000` بکەرەوە.
@quiz: فەرمانی `php -S localhost:8000` چی دەکات؟ | *سێرڤەرێکی ناوخۆیی بۆ تاقیکردنەوە دەکاتەوە | PHP لەسەر ئینتەرنێت بڵاو دەکاتەوە | فایلەکان دەسڕێتەوە | داتابەیس دروست دەکات

### ئامانجی پڕۆژەکە

لەم پڕۆژەیەدا فۆڕمی پەیوەندی و گێستبووکێکی تەواو دروست دەکەین. سەردانکەر ناو، ئیمەیڵ و پەیامێک دەنێرێت، PHP داتاکان دەپشکنێت، لەناو فایلی JSON هەڵیدەگرێت و لە خوارەوە لیستی هەموو پەیامەکان نیشان دەدات. هەروەها بنەماکانی ئاسایش فێر دەبین: escaping و CSRF token.

### دامەزراندن

PHP لە `php.net` دابەزێنە. لە Linux و Mac دەتوانیت بە package manager دایبمەزرێنیت. دوای دامەزراندن لە ترمینال دڵنیا ببەوە:

```bash
php --version
mkdir guestbook
cd guestbook
```

### سێرڤەری ناوخۆیی

PHP سێرڤەرێکی بچووکی ناوەکی هەیە کە بۆ فێربوون تەواوە و پێویستی بە Apache یان XAMPP نییە. فایلێکی `index.php` دروست بکە:

```php
<?php  // index.php
echo "Guestbook is ready";
```

پاشان لەهەمان فۆڵدەر سێرڤەر بکەرەوە:

```bash
php -S localhost:8000
```

ئێستا لە وێبگەڕ `http://localhost:8000` بکەرەوە. دەبێت نووسینی `Guestbook is ready` ببینیت. هەر گۆڕانکارییەک لە فایلەکە بکەیت، تەنها پەڕەکە ڕیفرێش بکە، پێویستت بە دووبارە کردنەوەی سێرڤەر نییە. بۆ وەستاندن `Ctrl+C` بکە.

### ڕێکخستنی فایلەکان

لە کۆتاییدا دوو فایلمان دەبێت: `index.php` کە هەموو کۆدەکەی تێدایە، و `messages.json` کە خۆکارانە دروست دەبێت و پەیامەکان هەڵدەگرێت. هەنگاو بە هەنگاو کۆدی `index.php` گەورەتر دەبێت.

> ئەگەر پۆرتی ٨٠٠٠ بەکارهاتبوو، پۆرتێکی تر بنووسە، وەک `php -S localhost:8080`.

# ٢. دروستکردنی فۆڕمەکە

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: فۆڕمەکە دروست بکە و لە وێبگەڕ تاقی بکەرەوە. ئیمەیڵێکی هەڵە (بێ `@`) بنووسە و ببینە وێبگەڕ خۆی ڕێگە نادات بنێردرێت. پاشان دوگمەی ناردن بکە.
@quiz: `method="post"` لە فۆڕمدا چی دەکات؟ | *داتاکان لە لەشی داواکارییەکەدا دەنێرێت نەک لە URL | داتاکان لە URL دا پیشان دەدات | داتاکان دەسڕێتەوە | فۆڕمەکە دەشارێتەوە

### بنەمای فۆڕم

فۆڕمی HTML بەکارهێنەر دەتوانێت داتا بنووسێت و بینێرێت. دوو تایبەتمەندی گرنگن: `method="post"` بۆ ناردنی داتا بە شێوەی نەبینراو (نەک لەناو URL)، و `action` کە دیاری دەکات داتاکان بۆ کام فایل دەچن. هەر خانەیەک `name`ـێکی هەیە، ئەو ناوە دەبێتە کلیلی `$_POST`.

### ڕووکاری پەڕە

لەم هەنگاوەدا فایلەکە بە HTML ـی ئاسایی دەنووسین. `required` وێبگەڕ ناچار دەکات خانەکە پڕ بکرێتەوە و `type="email"` فۆڕماتی ئیمەیڵ دەپشکنێت. بەڵام ئەم پشکنینانە تەنها بۆ ئاسانکارییە و دەتوانرێت لەلایەن بەکارهێنەرەوە بپەڕێندرێن، بۆیە PHP دووبارە دەبێت بپشکنێت.

```php
<!DOCTYPE html>
<html lang="ku" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>Guestbook</title>
</head>
<body>
    <h1>Guestbook</h1>
    <form method="post" action="index.php">
        <p><label>Name: <input type="text" name="name" required></label></p>
        <p><label>Email: <input type="email" name="email" required></label></p>
        <p><label>Message:<br><textarea name="message" rows="4" cols="40" required></textarea></label></p>
        <button type="submit">Send</button>
    </form>
</body>
</html>
```

ئەم کۆدە لە `index.php` دا بنووسە (جێگەی کۆدی پێشوو بگرەوە). دەتوانیت فۆڕمەکە ببینیت، بەڵام هێشتا ناردنەکەی هیچ ناکات.

> هەمیشە `<label>` بەکاربهێنە. ئەمە فۆڕمەکە بۆ بەکارهێنەرانی کاتی خوێندنەوەی شاشە (screen reader) ئاسان دەکات.

# ٣. وەرگرتنی $_POST و پشکنینی داتا

@time: ٢٥ خولەک
@level: ناوەندی
@practice: فۆڕمەکە بە خانەی بەتاڵ، ئیمەیڵی هەڵە و پەیامی زۆر کورت تاقی بکەرەوە (بە لابردنی `required` لە developer tools) و ببینە هەڵەکان چۆن دەردەکەون.
@quiz: بۆچی `trim()` بەکاردێنین؟ | *بۆ لابردنی بۆشاییەکانی سەرەتا و کۆتایی | بۆ سڕینەوەی هەموو نووسینەکە | بۆ گۆڕینی پیتەکان بۆ گەورە | بۆ هەڵگرتنی فایل

### $_POST چییە؟

`$_POST` ئارەیەکی تایبەتی PHP یە کە داتای فۆڕمی POST تێیدا هەڵدەگیرێت. کلیلەکانی ناوی `name` ی خانەکانن. ئەمە دەزانین کە فۆڕمەکە نێردراوە ئەگەر `$_SERVER['REQUEST_METHOD']` بێتە `'POST'`. عەلامەتی `??` بەهایەکی گریمانەیی دەدات ئەگەر کلیلەکە نەبێت.

### پشکنین (validation)

هەرگیز متمانە بە داتای بەکارهێنەر مەکە. دەبێت هەر خانەیەک بپشکنین: ناو بەتاڵ نەبێت و درێژ نەبێت، ئیمەیڵ بە `filter_var` بپشکێندرێت، و پەیام درێژیەکی گونجاوی هەبێت. هەڵەکان لەناو ئارەیێک کۆ دەکەینەوە و دواتر نیشانیان دەدەین. `mb_strlen` بۆ پیتە کوردییەکان باشترە لە `strlen`، چونکە پیتەکان بە چەند بایتێک هەڵدەگیرێن.

```php
<?php  // index.php
$errors = [];
$name = '';
$email = '';
$text = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $text = trim($_POST['message'] ?? '');

    if ($name === '' || mb_strlen($name) > 50) {
        $errors[] = 'Name is required (max 50 characters).';
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Email is not valid.';
    }
    if (mb_strlen($text) < 5 || mb_strlen($text) > 500) {
        $errors[] = 'Message must be 5 to 500 characters.';
    }
}
?>
```

ئەم بەشە لە سەرەوەی `index.php` دابنێ، لە پێش `<!DOCTYPE html>`.

> هەمیشە پشکنین لەسەر سێرڤەر بکە. پشکنینی وێبگەڕ (`required`) تەنها ئاسانکارییە و دەکرێت بپەڕێندرێت.

# ٤. پاراستن بە htmlspecialchars و پیشاندانی هەڵەکان

@time: ٢٥ خولەک
@level: ناوەندی
@practice: لە خانەی ناو `"><script>alert(1)</script>` بنووسە. کۆدەکە بەبێ `e()` تاقی بکەرەوە و پاشان لەگەڵ `e()`، جیاوازییەکە دەبینیت: یەکەم دەبێتە ئاگاداری JS، دووەم تەنها وەک دەق پیشان دەدرێت.
@quiz: `htmlspecialchars` چ هێرشێک ڕێگری لێدەکات؟ | *XSS، واتە جێبەجێکردنی کۆدی HTML یان JavaScript لەلایەن بەکارهێنەرێکی خراپەوە | SQL Injection | هێرشی تێپەڕبوونی وشەی نهێنی | لەناوچوونی سێرڤەر

### XSS چییە؟

ئەگەر بەکارهێنەرێک لە پەیامەکەیدا `<script>...</script>` بنووسێت و ئێمە ڕاستەوخۆ نیشانی بدەین، وێبگەڕی هەموو سەردانکەرانی دواتر ئەو کۆدە جێبەجێ دەکات. ئەمە **XSS** (Cross-Site Scripting) ـە و یەکێکە لە هێرشە باوەکان. چارەسەرەکە ئەوەیە هەموو داتای بەکارهێنەر پێش پیشاندان **escape** بکەین.

### فەنکشنی e()

`htmlspecialchars` نیشانەکانی `<`، `>`، `&` و کۆتەیشنەکان دەگۆڕێت بۆ `&lt;` و هاوشێوەکانی، بەمەش وێبگەڕ وەک دەق نیشانیان دەدات نەک کۆد. فەنکشنێکی کورت دروست دەکەین بە ناوی `e()` تا هەر جارێک نەنووسینەوە. `<?= ... ?>` کورتکراوەی `<?php echo ... ?>` ـە.

```php
<?php  // index.php
function e(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}
?>
<?php foreach ($errors as $error): ?>
    <p style="color: #b00020"><?= e($error) ?></p>
<?php endforeach; ?>

<form method="post" action="index.php">
    <p><label>Name: <input type="text" name="name" value="<?= e($name) ?>" required></label></p>
    <p><label>Email: <input type="email" name="email" value="<?= e($email) ?>" required></label></p>
    <p><label>Message:<br><textarea name="message" rows="4" cols="40" required><?= e($text) ?></textarea></label></p>
    <button type="submit">Send</button>
</form>
```

بە ئەم شێوەیە ئەگەر هەڵەیەک هەبوو، داتاکانی بەکارهێنەر لەناو فۆڕمەکە دەمێننەوە و دووبارە نانووسرێنەوە.

> یاسا: هەموو شتێک کە لە بەکارهێنەرەوە یان فایلەوە دێت، پێش نووسینی لەناو HTML بە `e()` تێپەڕێنە.

# ٥. هەڵگرتن لەناو فایلی JSON

@time: ٣٠ خولەک
@level: ناوەندی
@practice: دوو پەیام بنێرە و فایلی `messages.json` بکەرەوە. دەبێت هەردوو پەیامەکە لەناو ئارەیەکدا ببینیت. پاشان فایلەکە بسڕەوە و پەیامێکی نوێ بنێرە بۆ ئەوەی دڵنیا بیت خۆکار دروست دەبێتەوە.
@quiz: `LOCK_EX` لە `file_put_contents` چی دەکات؟ | *فایلەکە قفڵ دەکات تا دوو نووسەر پێکەوە نەیگۆڕن | فایلەکە دەسڕێتەوە | فایلەکە دەشارێتەوە | فایلەکە دەخوێنێتەوە

### بۆچی JSON؟

بۆ پڕۆژەی بچووک پێویستمان بە داتابەیس نییە. JSON فۆرماتێکی ساکارە و PHP دوو فەنکشنی ئامادەی هەیە: `json_encode` بۆ گۆڕینی ئارەی PHP بۆ دەق، و `json_decode` بۆ گەڕانەوەی. هەموو پەیامەکان لەناو یەک ئارەدا هەڵدەگیرێن.

### فەنکشنەکانی خوێندنەوە و نووسین

`load_messages` فایلەکە دەخوێنێتەوە و ئەگەر نەبوو ئارەی بەتاڵ دەگەڕێنێتەوە. `save_message` پەیامە نوێکە زیاد دەکات و هەموو ئارەکە دووبارە دەنووسێتەوە. `LOCK_EX` ڕێگری دەکات لەوەی دوو کەس هاوکات فایلەکە بنووسن. `JSON_UNESCAPED_UNICODE` پیتە کوردییەکان وەک خۆیان هەڵدەگرێت.

```php
<?php  // index.php
const DATA_FILE = __DIR__ . '/messages.json';

function load_messages(): array
{
    if (!file_exists(DATA_FILE)) {
        return [];
    }
    $data = json_decode(file_get_contents(DATA_FILE), true);
    return is_array($data) ? $data : [];
}

function save_message(array $message): bool
{
    $messages = load_messages();
    $messages[] = $message;
    $json = json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    return file_put_contents(DATA_FILE, $json, LOCK_EX) !== false;
}
```

### بانگکردنی save_message

لەناو بلۆکی `POST` و دوای پشکنینەکان، بە `if (!$errors)`، پەیامەکە هەڵدەگرین و بەکارهێنەر دەگەڕێنینەوە بۆ هەمان پەڕە بە `header('Location: ...')`. ئەمە پێی دەڵێن **Post/Redirect/Get** و ڕێگری دەکات لەوەی ڕیفرێشکردن پەیامەکە دووبارە بنێرێتەوە.

```php
<?php  // index.php
if (!$errors) {
    $saved = save_message([
        'name' => $name,
        'email' => $email,
        'message' => $text,
        'date' => date('Y-m-d H:i'),
    ]);
    if ($saved) {
        header('Location: index.php?sent=1');
        exit;
    }
    $errors[] = 'Could not save the message.';
}
```

> هەمیشە دوای `header('Location: ...')` بنووسە `exit;`، ئەگەرنا کۆدەکە دەمێنێتەوە و درێژە دەکێشێت.

# ٦. لیستی پەیامەکان و CSRF token

@time: ٣٠ خولەک
@level: پێشکەوتوو
@practice: پەیامێک بنێرە و دڵنیابە لە سەرەوەی لیستەکەدا دەردەکەوێت. پاشان لە developer tools دا نرخی `csrf_token` ی خانە شاراوەکە بگۆڕە و دووبارە بینێرە، دەبێت `Invalid CSRF token` ببینیت.
@quiz: CSRF token بۆچی بەکاردێت؟ | *بۆ ئەوەی بزانین فۆڕمەکە لە پەڕەی خۆمانەوە نێردراوە | بۆ شاردنەوەی وشەی نهێنی | بۆ خێراکردنی پەڕە | بۆ ڕیزکردنی پەیامەکان

### نیشاندانی پەیامەکان

پەیامەکان بە `array_reverse` وەردەگێڕین تا نوێترین لە سەرەوە بێت و بە `foreach` پیشانیان دەدەین. هەر بەهایەک بە `e()` تێدەپەڕێنین، و `nl2br` دێڕی نوێ دەکاتە `<br>`. ڕیزبەندی گرنگە: هەمیشە یەکەم `e()` و پاشان `nl2br`.

```php
<?php  // index.php
$messages = array_reverse(load_messages());
?>
<h2>Messages (<?= count($messages) ?>)</h2>
<?php foreach ($messages as $m): ?>
    <div class="msg">
        <strong><?= e($m['name']) ?></strong>
        <small><?= e($m['date']) ?></small>
        <p><?= nl2br(e($m['message'])) ?></p>
    </div>
<?php endforeach; ?>
```

### CSRF token

**CSRF** ئەو هێرشەیە کە ماڵپەڕێکی تر بەکارهێنەرێک فریو دەدات بۆ ناردنی فۆڕمێک بۆ ماڵپەڕی ئێمە. چارەسەرەکەی ئەوەیە کە لە session دا ژمارەیەکی هەڕەمەکی (token) دروست دەکەین، لەناو فۆڕمەکە بە خانەی شاراوە دەینێرین، و لە POST دا دەیپشکنین. ماڵپەڕی تر token ی ئێمە نازانێت. لە سەرەتای فایلەکە `session_start()` ی دەنووسین:

```php
<?php  // index.php
session_start();

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!hash_equals($_SESSION['csrf_token'], $token)) {
        http_response_code(403);
        exit('Invalid CSRF token.');
    }
}
```

ئەم پشکنینە دەبێت لە سەرەتای بەشی `POST` بێت، پێش `trim`ەکان. لەناو فۆڕمەکە ئەم خانە شاراوەیە زیاد بکە:

```php
<input type="hidden" name="csrf_token" value="<?= e($_SESSION['csrf_token']) ?>">
```

> `hash_equals` بەراوردی دەق دەکات بەشێوەیەکی سەلامەت لە کاتدا، بۆیە باشترە لە `===` بۆ token.

# ٧. تاقیکردنەوە، باشترکردن و هەنگاوەکانی دواتر

@time: ٣٥ خولەک
@level: پێشکەوتوو
@practice: فایلی کۆتایی `index.php` بنووسە و سێرڤەر بکەرەوە. چەند پەیامێک بنێرە، دواتر هەوڵ بدە XSS ی `<b>hello</b>` بنێریت و ببینە وەک دەق پیشان دەدرێت. پاشان سنووردارکردنی ژمارەی پەیامەکان بۆ ٥٠ دانە زیاد بکە.
@quiz: کام شێوە دەتوانێت داتای بەکارهێنەر بەشێوەی سەلامەت لەناو HTML پیشان بدات؟ | *`<?= e($name) ?>` | `<?= $name ?>` | `<?php echo $_POST['name']; ?>` | `<?= trim($name) ?>`

### کۆدی تەواوی index.php

ئەمە وەشانی کۆتایی هەموو شتەکانە. تێبینی ئەوەی بکە کە خانەیەکی شاراوە بەناوی `website` ـی تێدایە. ئەمە **honeypot** ـە: مرۆڤ نایبینێت و پڕی ناکاتەوە، بەڵام بۆتە سپامییەکان پڕی دەکەنەوە، بۆیە ئەگەر پڕ کرابووەوە پەیامەکە ڕەت دەکەینەوە.

```php
<?php
session_start();

const DATA_FILE = __DIR__ . '/messages.json';

function e(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

function load_messages(): array
{
    if (!file_exists(DATA_FILE)) {
        return [];
    }
    $data = json_decode(file_get_contents(DATA_FILE), true);
    return is_array($data) ? $data : [];
}

function save_message(array $message): bool
{
    $messages = load_messages();
    $messages[] = $message;
    $json = json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    return file_put_contents(DATA_FILE, $json, LOCK_EX) !== false;
}

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

$errors = [];
$success = false;
$name = '';
$email = '';
$text = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!hash_equals($_SESSION['csrf_token'], $token)) {
        http_response_code(403);
        exit('Invalid CSRF token.');
    }

    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $text = trim($_POST['message'] ?? '');

    if ($name === '' || mb_strlen($name) > 50) {
        $errors[] = 'Name is required (max 50 characters).';
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Email is not valid.';
    }
    if (mb_strlen($text) < 5 || mb_strlen($text) > 500) {
        $errors[] = 'Message must be 5 to 500 characters.';
    }
    if (!empty($_POST['website'])) {
        exit('Spam detected.');
    }

    if (!$errors) {
        $saved = save_message([
            'name' => $name,
            'email' => $email,
            'message' => $text,
            'date' => date('Y-m-d H:i'),
        ]);
        if ($saved) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
            header('Location: index.php?sent=1');
            exit;
        }
        $errors[] = 'Could not save the message.';
    }
}

if (isset($_GET['sent'])) {
    $success = true;
}
$messages = array_reverse(load_messages());
?>
<!DOCTYPE html>
<html lang="ku" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>Guestbook</title>
    <style>
        body { font-family: sans-serif; max-width: 600px; margin: 2rem auto; }
        .error { color: #b00020; }
        .success { color: #0a7d2c; }
        .msg { border: 1px solid #ccc; padding: 0.5rem; margin: 0.5rem 0; }
        .hp { display: none; }
    </style>
</head>
<body>
    <h1>Guestbook</h1>

    <?php if ($success): ?>
        <p class="success">Thank you! Your message was saved.</p>
    <?php endif; ?>

    <?php foreach ($errors as $error): ?>
        <p class="error"><?= e($error) ?></p>
    <?php endforeach; ?>

    <form method="post" action="index.php">
        <input type="hidden" name="csrf_token" value="<?= e($_SESSION['csrf_token']) ?>">
        <div class="hp"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
        <p><label>Name: <input type="text" name="name" value="<?= e($name) ?>" required></label></p>
        <p><label>Email: <input type="email" name="email" value="<?= e($email) ?>" required></label></p>
        <p><label>Message:<br><textarea name="message" rows="4" cols="40" required><?= e($text) ?></textarea></label></p>
        <button type="submit">Send</button>
    </form>

    <h2>Messages (<?= count($messages) ?>)</h2>
    <?php foreach ($messages as $m): ?>
        <div class="msg">
            <strong><?= e($m['name']) ?></strong>
            <small><?= e($m['date']) ?></small>
            <p><?= nl2br(e($m['message'])) ?></p>
        </div>
    <?php endforeach; ?>
</body>
</html>
```

### تاقیکردنەوە

لیستی ئەم پشکنینانە بکە:

- فۆڕمێکی بەتاڵ: دەبێت هەڵەکان ببینیت
- ئیمەیڵی هەڵە و پەیامی کورت: هەڵەی گونجاو
- `<script>alert(1)</script>` لە ناو و پەیام: دەبێت وەک دەق پیشان بدرێت
- ڕیفرێشکردنی پەڕە دوای ناردن: نابێت پەیام دووبارە ببێتەوە
- پشکنینی `messages.json` دوای ناردن: دەبێت داتاکان تێدا بێت

### باشترکردن و هەنگاوەکانی دواتر

- سنووردارکردنی ژمارەی ناردن بۆ هەر session یان IP (rate limiting)
- زیادکردنی پەڕەی ئەدمین بۆ سڕینەوەی پەیامەکان، بە وشەی نهێنی و `password_hash`
- گۆڕینی JSON بۆ داتابەیسی SQLite بە `PDO` و prepared statements
- دابەشکردنی کۆد بۆ چەند فایلێک: `functions.php`، `form.php` و `list.php`
- نیشاندانی لاپەڕەکان (pagination) ئەگەر پەیامەکان زۆر بوون

> ئەم پڕۆژەیە بنەمای ئاسایشی وێبی تێدایە: هەموو داتایەک پێش بەکارهێنان بپشکنە و پێش پیشاندان escape بکە.
