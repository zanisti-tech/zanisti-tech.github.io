# Course file format (courses/<id>.md)

Each lesson starts with a line `# title`. Everything until the next `# ` line belongs to that lesson.
Do NOT use `#` for anything else inside a lesson (use `###` for sub-headings).

Meta lines (one per line, anywhere inside the lesson, outside code blocks):

    @time: ٢٠ خولەک
    @level: سەرەتایی            (one of: سەرەتایی / ناوەندی / پێشکەوتوو)
    @practice: one paragraph describing a hands-on task for the learner
    @quiz: question? | *the correct answer | wrong answer | wrong answer | wrong answer
           (exactly one option starts with * ; 3 or 4 options total; a single line; repeat the line for more questions, 3 per lesson)

Body (Markdown subset):

    ### sub heading
    A paragraph. It can use **bold** and `inline code`.
    Consecutive non-blank lines are joined into one paragraph.

    - bullet item
    - bullet item

    1. numbered item
    2. numbered item

    > A tip / important note (one line each)

    ```css
    /* code goes here, written as normal code - NO HTML escaping needed */
    h1 { color: red; }
    ```

Rules: write in Kurdish Sorani (Arabic script); keep technical terms, keywords and code in English.
Do not use raw HTML. Do not put tables. Use Western digits inside code, Kurdish digits are fine in prose/time.
