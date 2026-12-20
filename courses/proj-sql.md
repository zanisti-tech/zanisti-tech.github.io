# ١. ئامادەکردنی ژینگە

@time: ١٥ خولەک
@level: سەرەتایی
@practice: فایلی `library.db` بە `sqlite3 library.db` دروست بکە، `PRAGMA foreign_keys = ON;` جێبەجێ بکە و دواتر `.quit` بنووسە. ئەگەر sqlite3 نییە، بە Python ئەمە بکە: `python -c "import sqlite3; sqlite3.connect('library.db')"`.
@quiz: SQLite بۆچی بۆ ئەم پڕۆژەیە گونجاوە؟ | *داتابەیسەکە تەنها یەک فایلە و پێویستی بە سێرڤەر نییە | چونکە تەنها لە ئینتەرنێت کار دەکات | چونکە SQL بەکارناهێنێت | چونکە دەبێت پارە بدەیت

### ئامانجی پڕۆژەکە

لەم پڕۆژەیەدا داتابەیسی کتێبخانەی قوتابخانەیەک دروست دەکەین. سێ خشتەمان دەبێت: `books` بۆ کتێبەکان، `members` بۆ ئەندامان (قوتابیان) و `loans` بۆ ئەو کتێبانەی بە قەرز دراون. لە ڕێگەی ئەمەوە فێری دروستکردنی خشتە، کلیلەکان، INSERT، SELECT، JOIN، GROUP BY، UPDATE، DELETE و index دەبیت.

### SQLite چییە؟

SQLite داتابەیسێکە کە هەموو داتاکانی لەناو یەک فایل هەڵدەگرێت. پێویستی بە دامەزراندنی سێرڤەر نییە، بۆیە بۆ فێربوون زۆر گونجاوە. هەموو فەرمانەکانی ئەم پڕۆژەیە لە SQLite دا کار دەکەن.

### کردنەوەی داتابەیس

لە ترمینال ئەم فەرمانانە بنووسە:

```bash
sqlite3 library.db
```

ئێستا لەناو شێلی SQLite دایت. یەکەم شت ئەوەیە کە پشتیوانی کلیلی بیانی (foreign key) چالاک بکەین، چونکە SQLite بە شێوەی گریمانەیی ئەوە ناکات و لە هەر جارێکی کردنەوەی داتابەیس دەبێت دووبارە بنووسرێت.

```sql
-- library.sql
PRAGMA foreign_keys = ON;
```

بۆ دەرچوون `.quit` بنووسە. فەرمانەکانی SQL کۆتاییان `;` ـە، بەڵام فەرمانەکانی SQLite خۆی (وەک `.tables` و `.quit`) پێویستیان بە `;` نییە.

> باشترین کار ئەوەیە هەموو فەرمانەکان لەناو فایلی `library.sql` بنووسیت و بە `.read library.sql` جێبەجێیان بکەیت، تا هەر کاتێک بتوانیت دووبارە دروستیان بکەیتەوە.

# ٢. دروستکردنی خشتەکان و کلیلەکان

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: `.tables` و `.schema loans` بنووسە بۆ ئەوەی خشتەکان ببینیت. پاشان هەوڵ بدە بۆ خشتەی `books` ڕیزێک بە `copies = -1` زیاد بکەیت و ببینە `CHECK` چی دەکات (دوای هەنگاوی دواتر).
@quiz: `FOREIGN KEY` بۆچی بەکاردێت؟ | *تا پەیوەندی نێوان دوو خشتە بپارێزرێت | تا خشتەکە خێراتر بێت | تا ناوی ستوونەکان بگۆڕدرێت | تا خشتەکە بسڕدرێتەوە

### خشتەی books

هەر خشتەیەک بە `CREATE TABLE` دروست دەبێت. `id` وەک **کلیلی سەرەکی** (PRIMARY KEY) دانراوە، ئەو ژمارەیەی کە هەر ڕیزێک بە تایبەتی دیاری دەکات، و `AUTOINCREMENT` خۆکارانە ژمارەکە زیاد دەکات. `NOT NULL` واتە ستوونەکە نابێت بەتاڵ بێت، `DEFAULT` بەهایەکی گریمانەیی دادەنێت، و `CHECK` مەرجێک دەسەپێنێت.

```sql
CREATE TABLE books (  -- library.sql
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'General',
    year INTEGER CHECK (year > 0),
    copies INTEGER NOT NULL DEFAULT 1 CHECK (copies >= 0)
);
```

### خشتەی members

لە `members` دا ستوونی `email` بە `UNIQUE` دانراوە، واتە دوو ئەندام ناتوانن هەمان ئیمەیڵیان هەبێت. بەڵام چونکە ئیمەیڵ پێویست نییە (NULL ڕێگەپێدراوە)، چەند ئەندامێک دەتوانن بێ ئیمەیڵ بن.

```sql
CREATE TABLE members (  -- library.sql
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    grade TEXT NOT NULL,
    email TEXT UNIQUE
);
```

### خشتەی loans و کلیلی بیانی

خشتەی `loans` پەیوەندی نێوان کتێب و ئەندام دروست دەکات. `book_id` و `member_id` **کلیلی بیانی** (FOREIGN KEY) ن و دەبێت بە ڕیزێکی ڕاستەقینە لە خشتەکانی تر ئاماژە بکەن. `return_date` ڕێگە بە `NULL` دەدات، چونکە ئەگەر کتێبەکە هێشتا نەگەڕابێتەوە بەتاڵە.

```sql
CREATE TABLE loans (  -- library.sql
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER NOT NULL,
    member_id INTEGER NOT NULL,
    loan_date TEXT NOT NULL DEFAULT (date('now')),
    due_date TEXT NOT NULL,
    return_date TEXT,
    FOREIGN KEY (book_id) REFERENCES books(id),
    FOREIGN KEY (member_id) REFERENCES members(id)
);
```

> SQLite بۆ بەروار جۆری تایبەتی نییە. بەرواری بە `TEXT` و بە شێوازی `YYYY-MM-DD` هەڵدەگرین، و فەنکشنی `date()` کاری لەگەڵ دەکات.

# ٣. زیادکردنی داتا بە INSERT

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: کتێبێکی نوێ و ئەندامێکی نوێ بە INSERT زیاد بکە، پاشان قەرزێک بۆیان تۆمار بکە. دەتوانیت `SELECT * FROM books;` بنووسیت بۆ دڵنیابوون.
@quiz: لە INSERT دا بۆچی `id` نانووسین؟ | *چونکە AUTOINCREMENT خۆکارانە ژمارەی نوێ دەدات | چونکە id بەکارناهێنرێت | چونکە SQL ڕێگە نادات | چونکە id هەمیشە ٠ دەبێت

### INSERT INTO

بۆ زیادکردنی ڕیز، ناوی خشتە و ستوونەکان دەنووسین و پاشان بەهاکان لە `VALUES` دا. ستوونی `id` نانووسین چونکە SQLite خۆی ژمارەی نوێی بۆ دادەنێت. دەتوانین چەند ڕیزێک بە یەک فەرمان زیاد بکەین بە جیاکردنەوەیان بە فاریزە.

```sql
INSERT INTO books (title, author, category, year, copies) VALUES  -- library.sql
('Mem u Zin', 'Ahmad Khani', 'Literature', 1695, 3),
('Python for Kids', 'Jason Briggs', 'Computers', 2012, 2),
('A Brief History of Time', 'Stephen Hawking', 'Science', 1988, 1),
('The Little Prince', 'Antoine de Saint-Exupery', 'Literature', 1943, 4),
('Learn SQL', 'Alan Beaulieu', 'Computers', 2020, 2);
```

### ئەندام و قەرزەکان

ئەندامێک بێ ئیمەیڵ بە `NULL` زیاد دەکرێت. بۆ `loans` دەبێت `book_id` و `member_id` ئەو `id`ـیانە بن کە لە خشتەکانی تر هەن. ئەگەر `id`ـیەکی نەبوو بنووسیت، کلیلی بیانی بەهۆی `PRAGMA foreign_keys = ON` ڕێگە نادات.

```sql
INSERT INTO members (full_name, grade, email) VALUES  -- library.sql
('Ara Hawre', '10A', 'ara@school.test'),
('Sara Karim', '10B', 'sara@school.test'),
('Dilan Omar', '11A', NULL);

INSERT INTO loans (book_id, member_id, loan_date, due_date, return_date) VALUES
(1, 1, '2026-11-01', '2026-11-15', '2026-11-10'),
(2, 1, '2026-11-20', '2026-12-04', NULL),
(2, 2, '2026-11-22', '2026-12-06', NULL),
(3, 3, '2026-11-25', '2026-12-09', '2026-12-01'),
(4, 2, '2026-12-01', '2026-12-15', NULL),
(1, 3, '2026-12-02', '2026-12-16', NULL);
```

ئێستا ٥ کتێب، ٣ ئەندام و ٦ قەرزمان هەیە.

### پشکنینی ئەنجام

دوای زیادکردن، `SELECT * FROM books;` بنووسە بۆ ئەوەی ببینیت ڕیزەکان هەبن. بۆ خوێنراوەتر بوون دەتوانیت لە شێلی SQLite فەرمانەکانی `.headers on` و `.mode column` بنووسیت. ئەگەر هەڵەیەکت کرد و داتای دووبارەت زیاد کرد، فایلی `library.db` بسڕەوە و دووبارە `library.sql` جێبەجێ بکە.

### کێشەی باو

ئەگەر هەمان ئیمەیڵ دووجار بنووسیت، ستوونی `UNIQUE` ڕێگە نادات و هەڵەیەک دەبینیت. ئەمە هەڵەی دروستە و پیشان دەدات پێکهاتەی خشتەکان کار دەکات.

> نووسینی ناوی ستوونەکان لە `INSERT` دا هەمیشە باشترە، چونکە ئەگەر ڕیزبەندی ستوونەکان بگۆڕێت کۆدەکە تێک نادات.

# ٤. گەڕان بە SELECT

@time: ٢٥ خولەک
@level: سەرەتایی
@practice: دوو query بنووسە: یەکەم هەموو کتێبە ئەدەبییەکان (`Literature`) بە ڕیزبەندی ساڵ، دووەم کتێبەکانی کە ناوەکەیان وشەی `Little` ی تێدایە.
@quiz: کام فەرمان ڕیزکردنی نزمبۆوە (گەورە بۆ بچووک) دەکات؟ | *ORDER BY year DESC | ORDER BY year ASC | GROUP BY year | SORT year DOWN

### SELECT ی سەرەتایی

`SELECT` ستوونەکان دەخوێنێتەوە و `FROM` ناوی خشتەکە دیاری دەکات. `WHERE` ڕیزەکان فلتەر دەکات و `ORDER BY` ڕیزیان دەکات. بۆ نموونە کتێبەکانی بەشی کۆمپیوتەر بەپێی ناو:

```sql
SELECT title, author FROM books WHERE category = 'Computers' ORDER BY title;  -- queries.sql
```

### مەرجە ئاڵۆزەکان

بە `AND` و `OR` چەند مەرجێک دەبەستینەوە. `LIMIT` ژمارەی ئەنجامەکان کەم دەکاتەوە. لێرەدا کتێبەکانی دوای ١٩٠٠ کە لانی کەم دوو دانەیان هەیە، لە نوێترینەوە:

```sql
SELECT * FROM books WHERE year > 1900 AND copies >= 2 ORDER BY year DESC LIMIT 3;  -- queries.sql
```

### گەڕان بە دەق

`LIKE` بۆ گەڕان بە بەشێک لە دەق بەکاردێت. نیشانەی `%` واتە هەر ژمارەیەک پیت. `IS NULL` بۆ پشکنینی بەهای بەتاڵە و نابێت `= NULL` بنووسیت.

```sql
SELECT title FROM books WHERE title LIKE '%Python%';  -- queries.sql
SELECT full_name FROM members WHERE email IS NULL;
```

ئەنجامی دووەم `Dilan Omar` ـە چونکە ئیمەیڵی نییە. لە SQLite دا `LIKE` بۆ پیتە ئینگلیزییەکان گەورە و بچووکی جیاناکاتەوە.

> `SELECT *` بۆ تاقیکردنەوەی خێرا باشە، بەڵام لە بەرنامەی ڕاستەقینەدا تەنها ئەو ستوونانە بنووسە کە پێویستن.

# ٥. بەستنەوەی خشتەکان بە JOIN

@time: ٢٥ خولەک
@level: ناوەندی
@practice: query ێک بنووسە کە ناوی ئەو ئەندامانە و کتێبەکانیان نیشان بدات کە قەرزەکەیان گەڕاوەتەوە (`return_date IS NOT NULL`).
@quiz: `LEFT JOIN` چی دەکات؟ | *هەموو ڕیزەکانی خشتەی چەپ دەهێنێت، تەنانەت ئەگەر جووتیان نەبێت | تەنها ڕیزە هاوبەشەکان دەهێنێت | خشتەکان دەسڕێتەوە | ستوونەکان ڕیز دەکات

### بۆچی JOIN؟

لە `loans` تەنها ژمارەی `book_id` و `member_id` هەیە، کە بۆ مرۆڤ ماناکەی نییە. بۆ ئەوەی ناوی کتێب و ئەندام ببینین، خشتەکان بەیەکەوە دەبەستینەوە. `JOIN ... ON` دیاری دەکات کام ستوون لە خشتەی یەکەم یەکسانە بە کام ستوون لە خشتەی دووەم.

### قەرزە چالاکەکان

ئەم query ـە ئەو قەرزانە پیشان دەدات کە هێشتا نەگەڕاونەتەوە. لە خشتەکانی `loans`، `books` و `members` یەکجار بەیەکەوە دەبەسترێن، و پاشان بەپێی بەرواری گەڕانەوە ڕیز دەکرێن.

```sql
SELECT loans.id, books.title, members.full_name, loans.loan_date, loans.due_date  -- queries.sql
FROM loans
JOIN books ON loans.book_id = books.id
JOIN members ON loans.member_id = members.id
WHERE loans.return_date IS NULL
ORDER BY loans.due_date;
```

### LEFT JOIN

`JOIN` ی ئاسایی تەنها ڕیزە هاوبەشەکان دەهێنێت. بەڵام `LEFT JOIN` هەموو ڕیزەکانی خشتەی چەپ دەهێنێت، و ئەگەر جووتیان نەبوو بەهای `NULL` دەدات. بۆ ئەوەی کتێبەکانی بدۆزینەوە کە هەرگیز قەرز نەدراون:

```sql
SELECT books.title  -- queries.sql
FROM books
LEFT JOIN loans ON loans.book_id = books.id
WHERE loans.id IS NULL;
```

لە داتاکانی ئێمە کتێبی `Learn SQL` هیچ قەرزی نییە، بۆیە ئەنجامەکە ئەوە دەبێت.

> ناوی خشتە لەگەڵ ستوون بنووسە (`books.title`) بۆ ئەوەی ڕوون بێت ستوونەکە لە کام خشتەیە، بەتایبەتی کاتێک ناوەکان وەک `id` دووبارە دەبنەوە.

# ٦. ڕاپۆرت بە GROUP BY

@time: ٢٥ خولەک
@level: ناوەندی
@practice: ڕاپۆرتێک دروست بکە کە بۆ هەر پۆلێک (`members.grade`) ژمارەی قەرزەکان نیشان بدات.
@quiz: جیاوازی `WHERE` و `HAVING` چییە؟ | *WHERE پێش گروپکردن ڕیزەکان فلتەر دەکات و HAVING دوای گروپکردن گروپەکان | هیچ جیاوازییەک نییە | HAVING تەنها بۆ ژمارەکانە | WHERE تەنها بۆ دەقەکانە

### فەنکشنە کۆکەرەوەکان

فەنکشنەکانی `COUNT`، `SUM`، `AVG`، `MIN` و `MAX` چەندین ڕیز دەکەنە یەک بەها. `GROUP BY` ڕیزەکان بەپێی ستوونێک دابەش دەکات و فەنکشنەکە بۆ هەر گروپێک بە جیا جێبەجێ دەکات.

### کتێبە باوەکان

ئەمە ڕیزبەندی کتێبەکانە بەپێی ژمارەی جارەکانی قەرزدان. `LEFT JOIN` بەکاردێنین بۆ ئەوەی کتێبی بێ قەرزیش (بە ژمارەی ٠) دەربکەون.

```sql
SELECT books.title, COUNT(loans.id) AS times_borrowed  -- queries.sql
FROM books
LEFT JOIN loans ON loans.book_id = books.id
GROUP BY books.id
ORDER BY times_borrowed DESC, books.title;
```

### ئەندامانی خاوەن قەرز

`HAVING` مەرج لەسەر ئەنجامی گروپەکان دەسەپێنێت. ئەمە ئەو ئەندامانە پیشان دەدات کە لانی کەم یەک کتێبی گەڕاوەنەتەوەیان هەیە، لەگەڵ ژمارەکەی:

```sql
SELECT members.full_name, COUNT(*) AS active_loans  -- queries.sql
FROM loans
JOIN members ON members.id = loans.member_id
WHERE loans.return_date IS NULL
GROUP BY members.id
HAVING COUNT(*) >= 1;
```

### ڕاپۆرتی پۆلەکان

بۆ هەر پۆلێکی کتێب ژمارەی ناونیشان و کۆی دانەکان:

```sql
SELECT category, COUNT(*) AS titles, SUM(copies) AS total_copies  -- queries.sql
FROM books
GROUP BY category;
```

### ڕێکارەکە

هەمیشە فکر بکەرەوە: ڕیزەکان چۆن دەبەستمەوە (JOIN)، کام ڕیزەکان دەمەوێت (WHERE)، بەپێی چی گروپیان دەکەم (GROUP BY)، چ مەرجێک لەسەر گروپەکان (HAVING)، و چۆن ڕیزیان دەکەم (ORDER BY). ڕیزبەندی نووسینیان لە SQL هەمیشە بەم شێوەیە دەبێت.

### تاقیکردنەوەی ئەنجام

ئەنجامی ڕاپۆرتی کتێبە باوەکان دەبێت `Mem u Zin` و `Python for Kids` هەر یەکەیان دوو جار پیشان بدات. ئەگەر ئەنجامەکەت جیاوازە، بزانە `INSERT`ـەکانی هەنگاوی ٣ دروست جێبەجێ بوون.

> `AS` ناوێکی تایبەت دەدات بە ستوونی ئەنجام. ئەمە ڕاپۆرتەکە خوێنراوەتر دەکات.

# ٧. نوێکردنەوە، سڕینەوە، index و تاقیکردنەوە

@time: ٣٠ خولەک
@level: ناوەندی
@practice: قەرزی ژمارە ٣ بە `UPDATE` وەک گەڕاوە تۆمار بکە، دواتر قەرزەکە بسڕەوە و هەوڵبدە کتێبێک بسڕیتەوە کە قەرزی هەیە. هەڵەی کلیلی بیانی چی دەڵێت؟
@quiz: ئەگەر UPDATE بێ WHERE بنووسیت چی دەبێت؟ | *هەموو ڕیزەکانی خشتەکە دەگۆڕدرێن | هیچ ڕیزێک ناگۆڕدرێت | تەنها ڕیزی یەکەم دەگۆڕدرێت | هەڵە دەدات

### UPDATE

بۆ گۆڕینی داتا `UPDATE ... SET ... WHERE` بەکاردێت. هەمیشە `WHERE` بنووسە، ئەگەرنا هەموو ڕیزەکان دەگۆڕدرێن. لێرەدا کتێبێک وەک گەڕاوە تۆمار دەکەین و دوو دانە بۆ کتێبێک زیاد دەکەین.

```sql
UPDATE loans SET return_date = date('2026-12-05') WHERE id = 2;  -- library.sql
UPDATE books SET copies = copies + 2 WHERE id = 3;
```

### DELETE

`DELETE FROM` ڕیز دەسڕێتەوە. لێرەدا قەرزە کۆنە گەڕاوەکان دەسڕینەوە. پێش سڕینەوە باشترە هەمان `WHERE` لەگەڵ `SELECT` تاقی بکەیتەوە بۆ ئەوەی ببینیت کام ڕیزەکان دەسڕێنەوە.

```sql
DELETE FROM loans WHERE return_date IS NOT NULL AND return_date < '2026-11-15';  -- library.sql
```

### INDEX

index وەک ناوەڕۆکی کتێبێکە و گەڕان خێراتر دەکات لەسەر ستوونە باوەکان، بەتایبەتی ئەوانەی لە `JOIN` و `WHERE` بەکاردێن. بە `EXPLAIN QUERY PLAN` دەتوانیت ببینیت SQLite index بەکاردەهێنێت.

```sql
CREATE INDEX idx_loans_book ON loans(book_id);  -- library.sql
CREATE INDEX idx_loans_member ON loans(member_id);
CREATE INDEX idx_books_category ON books(category);
EXPLAIN QUERY PLAN SELECT * FROM loans WHERE book_id = 2;
```

### تاقیکردنەوەی کلیلی بیانی

ئێستا هەوڵ دەدەین کتێبێک بسڕینەوە کە هێشتا قەرزی هەیە. دەبێت SQLite هەڵەی `FOREIGN KEY constraint failed` بدات، ئەمەش پیشانی دەدات داتاکەمان دەپارێزرێت.

```sql
DELETE FROM books WHERE id = 2;  -- library.sql
```

هەنگاوە دواتر: خشتەی `authors`ی جیا، ستوونی ژمارەی ئیسبات، یان ڕاپۆرتی دواکەوتوو بە `date('now')`، و پەیوەستکردنی بە Python بە `sqlite3`.

> دوای هەر گۆڕانکارییەک پشتگیری (backup) لە `library.db` بگرە، بە سادەیی فایلەکە کۆپی بکە.
