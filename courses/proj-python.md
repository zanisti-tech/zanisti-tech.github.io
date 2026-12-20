# ١. ئامادەکردنی ژینگە

@time: ١٥ خولەک
@level: سەرەتایی
@practice: فۆڵدەری `grade-manager` دروست بکە، فایلی `grades.py` تێیدا بکەرەوە و بنووسە `print("Welcome")`. بە `python grades.py` جێبەجێی بکە و دڵنیابە ئەنجامەکە دەبینیت.
@quiz: لەم پڕۆژەیەدا داتای قوتابیان لە چ شێوەیەکدا هەڵدەگیرێت؟ | *لە فایلی JSON | لە فایلی ویدیۆ | لە ئینتەرنێت بەبێ فایل | لە ڕەسمێک

### ئامانجی پڕۆژەکە

لەم پڕۆژەیەدا بەرنامەیەکی تەواو دروست دەکەین بەناوی **بەڕێوەبەری نمرەی قوتابیان**. بەکارهێنەر دەتوانێت قوتابی زیاد بکات، نمرە بۆ هەر قوتابییەک تۆمار بکات، تێکڕا (average) ببینێت، باشترین قوتابی بدۆزێتەوە و هەموو داتاکان لە فایلێکی JSON هەڵبگرێت. هەر هەنگاوێک بەشێکی بچووک زیاد دەکات، لە کۆتاییدا بەرنامەیەکی کارا دەبێت.

### پێداویستییەکان

تەنها Python 3 پێویستە. لە ترمینال بنووسە:

```bash
python --version
mkdir grade-manager
cd grade-manager
```

ئەگەر `python` کاری نەکرد، `python3` بەکاربهێنە. دەتوانیت هەر دەستکاریکەرێکی کۆد بەکاربهێنیت، وەک VS Code یان Notepad++.

### یەکەم فایل

فایلێک بەناوی `grades.py` دروست بکە. سەرەتا تەنها دوو مۆدیولی ستانداردی Python هاوردە دەکەین کە دواتر پێویستمان پێیانە: `json` بۆ خوێندنەوە و نووسینی JSON، و `os` بۆ پشکنینی بوونی فایل. هەروەها ناوی فایلی داتاکان لەناو گۆڕاوێکی نەگۆڕ دادەنێین.

```python
import json  # grades.py
import os

FILE_NAME = "students.json"

print("Grade Manager is ready")
```

بە `python grades.py` جێبەجێی بکە. ئەگەر نووسینی `Grade Manager is ready` دەرکەوت، ژینگەکەت ئامادەیە. دواتر ئەو `print`ـە دەسڕینەوە.

### بۆچی ئەم پڕۆژەیە؟

فێربوونی Python بە خوێندنەوەی تیۆری تەنها ناچێتە سەر. کاتێک پڕۆژەیەکی تەواو دروست دەکەیت، فێر دەبیت چۆن فەنکشن، dictionary، list، فایل و هەڵەگرتن بەیەکەوە کار دەکەن. هەروەها هەست دەکەیت بەرهەمێکی ڕاستەقینەت دروست کردووە کە دەتوانیت نیشانی هاوڕێکانت بدەیت.

### ڕێکخستنی کار

باشترە هەموو پڕۆژەکە لە یەک فۆڵدەردا بێت. فایلی `grades.py` کۆدەکەمانی تێدایە و دواتر `students.json` بە شێوەی خۆکار لەهەمان شوێن دروست دەبێت. هەر هەنگاوێک بخوێنەوە، کۆدەکە بنووسە و جێبەجێی بکە پێش ئەوەی بچیتە هەنگاوی دواتر.

> ناوی گۆڕاوی نەگۆڕ بە پیتی گەورە دەنووسرێت (`FILE_NAME`)، تا کاتی خوێندنەوە بزانیت ئەمە نابێت بگۆڕدرێت.

# ٢. پیشاندانی داتا و زیادکردنی قوتابی

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: فەنکشنی `add_student` تاقی بکەرەوە: بە `python -i grades.py` بەرنامەکە بکەرەوە، `s = {}` بنووسە، سێ ناو بە `add_student(s, "Name")` زیاد بکە و `print(s)` بکە. هەروەها ناوی دووبارە و ناوی بەتاڵ تاقی بکەرەوە.
@quiz: بۆچی `students` وەک dictionary بەکاردەهێنین؟ | *چونکە هەر ناوێک بە نمرەکانیەوە دەبەستێتەوە و دووبارە نابێتەوە | چونکە خێراترە لە هەموو شتێک | چونکە ناتوانین list بەکاربهێنین | چونکە تەنها ژمارە هەڵدەگرێت

### ڕێکخستنی داتا

داتاکانمان لەناو dictionary دەبن. **کلیل**ی هەر بڕگەیەک ناوی قوتابییەکەیە و **بەها**کەی list ـێکە لە نمرەکانی. بۆ نموونە `{"Ara": [90, 80], "Sara": [95]}`. ئەم شێوەیە ئاسانە، چونکە دۆزینەوەی قوتابی بە ناو یەکسەرە و ناوی دووبارەش ڕێگە پێنەدراوە.

### فەنکشنی add_student

باشترین ڕێگا ئەوەیە هەر کارێک لە فەنکشنێکی جیاوازدا بنووسین. ئەم فەنکشنە dictionary و ناوێک وەردەگرێت. سەرەتا بۆشاییەکانی دەوروبەری ناوەکە لادەبات بە `strip()`، پاشان دەپشکنێت ناوەکە بەتاڵ نەبێت و پێشتر نەبووبێت. ئەگەر هەموو شتێک دروست بوو، لیستێکی بەتاڵ بۆ نمرەکان دروست دەکات.

```python
def add_student(students, name):  # grades.py
    name = name.strip()
    if not name:
        print("Name cannot be empty.")
        return False
    if name in students:
        print("This student already exists.")
        return False
    students[name] = []
    print("Student added:", name)
    return True
```

فەنکشنەکە `True` یان `False` دەگەڕێنێتەوە، تا دواتر لە مینیوەکەدا بزانین کارەکە سەرکەوتوو بووە یان نا. ئەم کۆدە لە دوای `FILE_NAME` دابنێ.

> فەنکشنەکان داتا وەک پارامیتەر وەردەگرن و گۆڕاوی گشتی (global) بەکارناهێنن. ئەمە تاقیکردنەوە و چاککردنی کۆدەکە ئاسان دەکات.

# ٣. زیادکردنی نمرە و حیسابکردنی تێکڕا

@time: ٢٠ خولەک
@level: سەرەتایی
@practice: لە `python -i grades.py` دا قوتابییەک زیاد بکە، سێ نمرەی جیاواز بۆی تۆمار بکە و `average(s["Ara"])` بنووسە. نمرەی `150` و `-5` تاقی بکەرەوە بۆ ئەوەی ببینیت ڕەت دەکرێنەوە.
@quiz: بۆچی لە `average` دەپشکنین list بەتاڵ بێت؟ | *بۆ ئەوەی دابەشکردن بەسەر سفر ڕووننەدات | چونکە list بەتاڵ خێراترە | چونکە sum() کار ناکات | بۆ ئەوەی نمرەکان ڕیز بکەین

### add_grade

ئەم فەنکشنە سێ شت وەردەگرێت: dictionaryـی قوتابییەکان، ناوی قوتابی و نمرەکە. پێش ئەوەی نمرەکە زیاد بکات، دوو پشکنین دەکات: قوتابییەکە دەبێت هەبێت، و نمرەکە دەبێت لە نێوان ٠ بۆ ١٠٠ بێت. ئەگەر یەکێک لەم مەرجانە ڕاست نەبوو، پەیامێک پیشان دەدات و `False` دەگەڕێنێتەوە.

```python
def add_grade(students, name, grade):  # grades.py
    if name not in students:
        print("Student not found.")
        return False
    if grade < 0 or grade > 100:
        print("Grade must be between 0 and 100.")
        return False
    students[name].append(grade)
    return True
```

### حیسابکردنی تێکڕا

تێکڕا (average) یەکسانە بە کۆی نمرەکان دابەشکراو بەسەر ژمارەیان. Python دوو فەنکشنی ئامادەی هەیە بۆ ئەم کارە: `sum()` و `len()`. بەڵام ئەگەر قوتابییەک هێشتا نمرەی نەبێت، `len()` دەکاتە سفر و دابەشکردن بەسەر سفر هەڵە دروست دەکات (`ZeroDivisionError`). بۆیە سەرەتا دەپشکنین.

```python
def average(grades):  # grades.py
    if not grades:
        return 0
    return sum(grades) / len(grades)
```

### بەکارهێنانی لە دۆخی تەعامولی

دەتوانیت فەنکشنەکان بەبێ مینیو تاقی بکەیتەوە. لە ترمینال بنووسە `python -i grades.py` و پاشان `s = {}`، `add_student(s, "Ara")`، `add_grade(s, "Ara", 90)` و `average(s["Ara"])`. بەم شێوەیە هەر فەنکشنێک بە جیا دەتوانیت ببینیت و دڵنیا بیت لە دروستی کارەکەی، پێش ئەوەی بیبەستیتەوە بە مینیوەکەوە.

### بۆچی ڕاستەکردنەوەی نمرە؟

پشکنینی ڕێژەی نمرە (٠ تا ١٠٠) پارێزگاری لە داتاکە دەکات. بەبێ ئەوە کەسێک دەتوانێت نمرەی `-50` یان `1000` بنووسێت و تێکڕاکە تێک بدات. هەمیشە داتای بەکارهێنەر بپشکنە پێش هەڵگرتنی.

> `if not grades:` واتە «ئەگەر list بەتاڵە». لە Python هەموو list ـێکی بەتاڵ وەک `False` هەژمار دەکرێت.

# ٤. باشترین قوتابی و ڕاپۆرت

@time: ٢٥ خولەک
@level: ناوەندی
@practice: سێ قوتابی بە نمرەی جیاواز زیاد بکە و `show_report(s)` جێبەجێ بکە. پاشان فەنکشنەکە بگۆڕە تا نمرەی کەمترین قوتابیش پیشان بدات (`worst_student`).
@quiz: `students.items()` چی دەگەڕێنێتەوە؟ | *جووتی (کلیل، بەها)ی هەموو بڕگەکانی dictionary | تەنها کلیلەکان | تەنها بەهاکان | ژمارەی بڕگەکان

### دۆزینەوەی باشترین قوتابی

بۆ ئەم کارە بە هەموو بڕگەکانی dictionary دا دەگەڕێین بە `for name, grades in students.items()`. تێکڕای هەر قوتابییەک بە `average` حیساب دەکەین و بەراوردی دەکەین لەگەڵ باشترین تێکڕای ئێستا. قوتابییەک کە هیچ نمرەیەکی نییە لە بەراوردکردنەکە دەرەوە دەهێڵین، بۆیە `grades and` لە مەرجەکەدا هەیە.

```python
def best_student(students):  # grades.py
    best_name = None
    best_avg = -1
    for name, grades in students.items():
        avg = average(grades)
        if grades and avg > best_avg:
            best_name = name
            best_avg = avg
    return best_name, best_avg
```

فەنکشنەکە دوو بەها دەگەڕێنێتەوە: ناوەکە و تێکڕاکەی. ئەگەر هیچ قوتابییەک نمرەی نەبوو، ناوەکە `None` دەمێنێتەوە.

### ڕاپۆرتی تەواو

ئێستا فەنکشنێک دەنووسین کە هەموو قوتابییەکان لەناو خشتەیەکی ساکاردا چاپ دەکات. `ljust(15)` ناوەکە بە بۆشایی پڕ دەکات تا ستوونەکان ڕێک بن، و `round(x, 2)` تێکڕاکە بۆ دوو ژمارەی دوای فاریزە دەبڕێت.

```python
def show_report(students):  # grades.py
    if not students:
        print("No students yet.")
        return
    print("Name".ljust(15), "Grades".ljust(20), "Average")
    for name, grades in students.items():
        print(name.ljust(15), str(grades).ljust(20), round(average(grades), 2))
    best_name, best_avg = best_student(students)
    if best_name:
        print("Best student:", best_name, "with", round(best_avg, 2))
```

### ڕوونکردنەوەی لووپەکە

لە `best_student` دا `best_avg` بە `-1` دەست پێدەکات، چونکە هەر تێکڕایەک (تەنانەت سفر) لە `-1` گەورەترە. بۆیە یەکەم قوتابی کە نمرەی هەبێت دەبێتە باشترین، و پاشان هەر قوتابییەک تێکڕای زیاتری هەبێت جێگەی دەگرێتەوە. ئەمە شێوازێکی باوە بۆ دۆزینەوەی گەورەترین بەها.

### تاقیکردنەوە

لە `python -i grades.py` دا چەند قوتابییەک دروست بکە و `best_student(s)` بانگ بکە. ئەنجامەکە جووتێکە وەک `("Ara", 85.0)`. هەروەها دۆخێک تاقی بکەرەوە کە هیچ قوتابییەک نمرەی نییە، بۆ ئەوەی ببینیت `(None, -1)` دەگەڕێتەوە.

> دەتوانیت `max(students, key=...)` یش بەکاربهێنیت، بەڵام لووپی ئاسایی باشترە بۆ فێربوون چونکە هەموو هەنگاوەکان دەبینیت.

# ٥. هەڵگرتن و بارکردنی JSON

@time: ٢٥ خولەک
@level: ناوەندی
@practice: لە `python -i grades.py` دا `s = {"Ara": [90, 80]}` دروست بکە و `save_data(s)` بکە. فایلی `students.json` بکەرەوە و ببینە. پاشان `load_data()` بنووسە و بزانە هەمان داتا دەگەڕێتەوە.
@quiz: `json.dump(data, f)` چی دەکات؟ | *داتا دەنووسێتە ناو فایل بە شێوازی JSON | فایل دەسڕێتەوە | داتا لە فایل دەخوێنێتەوە | فایلەکە دەکاتە PDF

### بۆچی فایل؟

ئەگەر داتاکان تەنها لە مێمۆری بن، لەگەڵ داخستنی بەرنامەکە ون دەبن. JSON فۆرماتێکی ساکارە کە dictionary و list لەناو فایلێکی نووسراودا هەڵدەگرێت و Python بە ئاسانی دەیخوێنێتەوە.

### save_data

فایلەکە بە `with open(...)` دەکەینەوە. ئەمە دڵنیامان دەکات فایلەکە بە دروستی دادەخرێت. `ensure_ascii=False` ڕێگە دەدات ناوە کوردییەکان وەک خۆیان هەڵبگیرێن، و `indent=2` فایلەکە خوێنراوە دەکات.

```python
def save_data(students):  # grades.py
    with open(FILE_NAME, "w", encoding="utf-8") as f:
        json.dump(students, f, ensure_ascii=False, indent=2)
```

### load_data

لە یەکەم جاری بەکارهێنانەوە فایلەکە هێشتا نییە، بۆیە `os.path.exists` بەکاردێنین و dictionaryـێکی بەتاڵ دەگەڕێنینەوە. ئەگەر فایلەکە هەبوو بەڵام تێکچووبوو، `try/except` هەڵەکە دەگرێت و بەرنامەکە ناڕووخێت.

```python
def load_data():  # grades.py
    if not os.path.exists(FILE_NAME):
        return {}
    try:
        with open(FILE_NAME, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        print("Could not read the file, starting empty.")
        return {}
```

### ڕێگا و دۆخی فایل

لە `open(FILE_NAME, "w")` دا پیتی `w` واتە نووسین (write) و فایلەکە لەسەر نوێ دەنووسرێتەوە. پیتی `r` بۆ خوێندنەوەیە. فایلەکە لەهەمان فۆڵدەری بەرنامەکەدا دروست دەبێت، بەو مەرجەی بەرنامەکە لەو فۆڵدەرەوە جێبەجێ بکەیت.

### هەڵەکان

دوو جۆر هەڵە ڕوودەدات: `JSONDecodeError` کاتێک ناوەڕۆکی فایلەکە JSONـی دروست نەبێت، و `OSError` کاتێک فایلەکە نەتوانرێت بخوێنرێتەوە (بۆ نموونە مۆڵەتی نەبێت). هەردووکیان لە یەک `except` دا دەگرین و بەرنامەکە بەردەوام دەبێت.

> هەمیشە `encoding="utf-8"` بنووسە. بەبێ ئەوە لە Windows ڕەنگە پیتە کوردییەکان تێکبچن.

# ٦. مینیو، لووپ و مامەڵەکردن لەگەڵ هەڵە

@time: ٢٥ خولەک
@level: ناوەندی
@practice: بەرنامەکە جێبەجێ بکە و مینیوەکە تاقی بکەرەوە: قوتابی زیاد بکە، نمرەیەک بنووسە، پاشان بە نووسینی `abc` وەک نمرە ببینە چۆن هەڵەکە دەگیرێت. لە کۆتاییدا بە هەڵبژاردنی ٥ هەڵیبگرە و دووبارە بەرنامەکە بکەرەوە.
@quiz: `while True` لەگەڵ `break` بۆچی لە مینیوەکەدا بەکاردێت؟ | *تا مینیوەکە دووبارە پیشان بدرێتەوە هەتا بەکارهێنەر دەربچێت | تا بەرنامەکە هەرگیز نەوەستێت | تا هەڵە دروست نەبێت | تا نمرەکان ڕیز بکرێن

### وەرگرتنی ژمارەی دروست

کاتێک بەکارهێنەر بە دەست ژمارە دەنووسێت، ڕەنگە پیت بنووسێت. `float("abc")` هەڵەی `ValueError` دروست دەکات و بەرنامەکە دەوەستێت. بۆیە لەناو لووپێک و `try/except` دا دووبارە دەپرسین هەتا ژمارەی دروست دەنووسرێت.

```python
def ask_number(message):  # grades.py
    while True:
        try:
            return float(input(message))
        except ValueError:
            print("Please type a number.")
```

### مینیو و لووپی سەرەکی

فەنکشنی `main` هەموو بەشەکان بەیەکەوە دەبەستێتەوە. سەرەتا داتا دەخوێنێتەوە، پاشان لە لووپێکی بێکۆتایی مینیوەکە پیشان دەدات و بەپێی هەڵبژاردنی بەکارهێنەر فەنکشنی گونجاو بانگ دەکات. هەڵبژاردنی ٥ داتا هەڵدەگرێت و بە `break` لە لووپەکە دەردەچێت.

```python
def show_menu():  # grades.py
    print()
    print("1. Add student")
    print("2. Add grade")
    print("3. Show report")
    print("4. Save and exit")


def main():
    students = load_data()
    while True:
        show_menu()
        choice = input("Choose: ").strip()
        if choice == "1":
            add_student(students, input("Name: "))
        elif choice == "2":
            name = input("Student name: ").strip()
            grade = ask_number("Grade: ")
            if add_grade(students, name, grade):
                print("Grade saved.")
        elif choice == "3":
            show_report(students)
        elif choice == "4":
            save_data(students)
            print("Saved. Goodbye!")
            break
        else:
            print("Invalid choice.")


if __name__ == "__main__":
    main()
```

### ڕێگەی خوێندنەوەی هەڵبژاردن

`input()` هەمیشە نووسین (string) دەگەڕێنێتەوە، تەنانەت ئەگەر `1` بنووسیت. بۆیە هەڵبژاردنەکان وەک `"1"` بەراورد دەکەین نەک ژمارە. `.strip()` بۆشاییە زیادەکان لادەبات.

### دابەشکردنی بەرپرسیارێتی

ئاگادار بە کە `main` خۆی هیچ لۆژیکێکی ئاڵۆز نییە. هەموو کارە ڕاستەقینەکان لە فەنکشنەکانی تردان، `main` تەنها بەکارهێنەر دەپرسێت و فەنکشنی گونجاو بانگ دەکات. ئەم دابەشکردنە کۆدەکە ئاسان دەکات بۆ خوێندنەوە و گۆڕین.

> `if __name__ == "__main__":` واتە ئەم بەشە تەنها کاتێک جێبەجێ دەبێت کە فایلەکە ڕاستەوخۆ بەڕێوە بچێت، نەک کاتێک هاوردە دەکرێت.

# ٧. تاقیکردنەوە، باشترکردن و هەنگاوەکانی دواتر

@time: ٣٠ خولەک
@level: ناوەندی
@practice: فایلە کۆتاییەکە جێبەجێ بکە و سێ قوتابی و چەند نمرەیەک تۆمار بکە، بەرنامەکە دابخە و دووبارە بیکەرەوە بۆ ئەوەی بزانیت داتاکان ماون. دواتر ڕێگایەک زیاد بکە بۆ گۆڕینی ناوی قوتابی یان ڕیزکردنی ڕاپۆرت بەپێی تێکڕا.
@quiz: چۆن دڵنیا دەبیتەوە داتاکان دوای داخستنی بەرنامەکە ماون؟ | *بەرنامەکە دووبارە دەکەیتەوە و ڕاپۆرت پیشان دەدەیت | تەنها کۆدەکە دەخوێنیتەوە | کۆمپیوتەرەکە ڕێستارت دەکەیت | نمرەکان دەنووسیتەوە

### کۆدی تەواو

لێرە وەشانی کۆتایی فایلی `grades.py` هەیە. فەنکشنی `delete_student`ـیشمان زیاد کردووە و مینیوەکە بووە بە پێنج هەڵبژاردن. ئەگەر لە هەنگاوەکانی پێشوودا شتێکت جیاواز نووسیبێت، ئەمە بەکاربهێنە وەک بەراورد.

```python
import json  # grades.py (final)
import os

FILE_NAME = "students.json"


def load_data():
    if not os.path.exists(FILE_NAME):
        return {}
    try:
        with open(FILE_NAME, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        print("Could not read the file, starting empty.")
        return {}


def save_data(students):
    with open(FILE_NAME, "w", encoding="utf-8") as f:
        json.dump(students, f, ensure_ascii=False, indent=2)


def add_student(students, name):
    name = name.strip()
    if not name:
        print("Name cannot be empty.")
        return False
    if name in students:
        print("This student already exists.")
        return False
    students[name] = []
    print("Student added:", name)
    return True


def add_grade(students, name, grade):
    if name not in students:
        print("Student not found.")
        return False
    if grade < 0 or grade > 100:
        print("Grade must be between 0 and 100.")
        return False
    students[name].append(grade)
    return True


def average(grades):
    if not grades:
        return 0
    return sum(grades) / len(grades)


def best_student(students):
    best_name = None
    best_avg = -1
    for name, grades in students.items():
        avg = average(grades)
        if grades and avg > best_avg:
            best_name = name
            best_avg = avg
    return best_name, best_avg


def show_report(students):
    if not students:
        print("No students yet.")
        return
    print("Name".ljust(15), "Grades".ljust(20), "Average")
    for name, grades in students.items():
        print(name.ljust(15), str(grades).ljust(20), round(average(grades), 2))
    best_name, best_avg = best_student(students)
    if best_name:
        print("Best student:", best_name, "with", round(best_avg, 2))


def delete_student(students, name):
    if name in students:
        del students[name]
        return True
    return False


def ask_number(message):
    while True:
        try:
            return float(input(message))
        except ValueError:
            print("Please type a number.")


def show_menu():
    print()
    print("1. Add student")
    print("2. Add grade")
    print("3. Show report")
    print("4. Delete student")
    print("5. Save and exit")


def main():
    students = load_data()
    while True:
        show_menu()
        choice = input("Choose: ").strip()
        if choice == "1":
            add_student(students, input("Name: "))
        elif choice == "2":
            name = input("Student name: ").strip()
            grade = ask_number("Grade: ")
            if add_grade(students, name, grade):
                print("Grade saved.")
        elif choice == "3":
            show_report(students)
        elif choice == "4":
            name = input("Name to delete: ").strip()
            if delete_student(students, name):
                print("Deleted.")
            else:
                print("Student not found.")
        elif choice == "5":
            save_data(students)
            print("Saved. Goodbye!")
            break
        else:
            print("Invalid choice.")


if __name__ == "__main__":
    main()
```

### تاقیکردنەوە

بەرنامەکە بە ڕێگە جیاوازەکاندا تاقی بکەرەوە: ناوی بەتاڵ، ناوی دووبارە، نمرەی `101`، پیت وەک نمرە، و قوتابی بێ نمرە لە ڕاپۆرتدا. هەروەها دوای دەرچوون `students.json` بکەرەوە و دڵنیابە داتاکە دروستە.

### باشترکردن

- ڕیزکردنی ڕاپۆرت بەپێی تێکڕا بە `sorted(..., key=...)`
- گۆڕینی ناوی قوتابی و سڕینەوەی یەک نمرە
- هەڵگرتنی خۆکار دوای هەر گۆڕانکارییەک
- گۆڕینی بەرنامەکە بۆ کلاسی `Student`، یان دروستکردنی ڕووکاری وێب بە Flask

> پڕۆژەی بچووک باشترین ڕێگایە بۆ فێربوون. هەر تایبەتمەندییەک کە خۆت بیری لێدەکەیتەوە زیادی بکە، چونکە لەو کاتەدا زۆرترین شت فێر دەبیت.
