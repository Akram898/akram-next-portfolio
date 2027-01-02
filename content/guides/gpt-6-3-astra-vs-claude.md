---
title: "GPT-6.3 Astra vs Claude Opus 5.5 vs Fable 5.2: my four tests, prompts and prices (English + العربي)"
cover: "/guides/astra-test-nile-astra.jpg"
keyword: VERSUS
summary: "I gave OpenAI's GPT-6.3 Astra and two Claude models the same four jobs: a 3D scene, a restaurant website, a shop's books and a delivery plan. The exact prompts, every result, the minutes and the cost. English and Arabic."
publishedAt: "2026-12-16"
updatedAt: "2026-12-18"
readingMinutes: 7
tags: ["gpt-6-3", "astra", "claude", "opus-5-5", "fable-5-2", "arabic"]
tone: "orange"
video:
  platform: youtube
  url: "https://www.youtube.com/watch?v=I8tq_CrE1R4"
status: live
---

<div class="lang-switch">
<a href="#english">English</a>
<a href="#arabic" lang="ar">العربي</a>
</div>

<h2 id="english">English</h2>

This is the page from my video's description: the exact prompts, what each model made, how long it took and what it cost.

**Try the refund puzzle first.** Open `tasks/books/refunds_chat.txt` in the [test files](/guides/astra-vs-claude-test.zip). Should order 1022 get a refund? Read both messages from Karim before you decide. Then [watch the test at 5:24](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=324s).

[Nile challenge](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=176s) · [Koshary website](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=235s) · [Delivery routes](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=360s) · [Final costs](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=416s)

**The short version:** on everything I could count, the three models tied. The difference was time and money. All four jobs together took **Astra 38 minutes and about $6**, **Opus 5.5 38 minutes and about $8.70**, and **Fable 5.2 68 minutes and about $23.50**, and Fable's first job was cut off before it finished.

| Job | Astra | Opus 5.5 | Fable 5.2 |
|---|---|---|---|
| Nile in 3D | 13 min, $1.82 | 22 min, $5.42 | 38 min, $13.01* |
| Website | 13 min, $1.92 | 12 min, $2.69 | 25 min, $9.05 |
| Shop books | 86 s, $0.25 | 41 s, $0.25 | 70 s, $0.78 |
| Deliveries | 10 min, $1.98 | 3 min, $0.30 | 4 min, $0.64 |
| **Total** | **38 min, $5.97** | **38 min, $8.66** | **68 min, $23.49** |

\* Cut off by my plan's limit before it finished. The 3D scene and the website are one run each; the books and the deliveries are the average of three runs.

The dollars are the tokens of each run at the public developer price. I ran the tests on monthly plans, so this is not a bill I paid.

[**Download everything (zip, 0.5 MB)**](/guides/astra-vs-claude-test.zip): prompts, data files, answer keys, what the models made, and the time and cost of every run.

### How I tested

- The same prompt for all three, word for word. One shot, no internet, no help from me.
- The same effort setting: high. Astra ran in Codex, and the Claude models in Claude Code.
- **I used Claude Opus 5.5 to build this test and edit the video**, and it is one of the models compared. That's why I only score things you can count, and leave taste to you.

### Job 1: the Nile at sunset, in 3D, from code

Not video: each one is a web page drawing the scene live. In the video they are A, B and C.

**A: Claude Fable 5.2** (cut off by my plan's limit after 38 minutes, so it isn't the finished version)

<video src="/guides/astra-test-nile-fable.mp4" poster="/guides/astra-test-nile-fable.jpg" muted loop playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

**B: GPT-6.3 Astra**

<video src="/guides/astra-test-nile-astra.mp4" poster="/guides/astra-test-nile-astra.jpg" muted loop playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

**C: Claude Opus 5.5**

<video src="/guides/astra-test-nile-opus.mp4" poster="/guides/astra-test-nile-opus.jpg" muted loop playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

```text
Build a 3D scene of the Nile at sunset as a single page: index.html in this folder, using the three.min.js file that is already here (load it with a normal script tag, no other libraries, no external files).

What I want to see: a wooden felucca with a white sail moving on the water, the three Giza pyramids in the distance, palm trees on the bank, a low warm sun with its reflection on moving water, and a sky that looks like sunset. Make it as beautiful and believable as you can.

It must start by itself with a slow cinematic camera move (no clicks, no menus, no text on screen), loop for at least 30 seconds, fill the window, and run smoothly at 1920x1080. Dragging with the mouse should orbit the camera.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

The zip has the three pages, so you can open them and move the camera yourself.

Two more 3D demos to explore on their creators’ pages are [@wherecall1’s transforming VX-07 on X](https://x.com/wherecall1/status/2131629974528598231) and [Reedo AI Log’s house walkthrough on YouTube](https://www.youtube.com/watch?v=PUy4mdrztSg&t=182s). The creators describe their own Astra runs. My timing and cost comparisons cover only my four tests.

### Job 2: a website for a koshary restaurant

English and Arabic, with an order calculator and a discount code. The trap: free delivery depends on the total *before* the discount. I tested eight orders on each site and all three got eight out of eight.

**GPT-6.3 Astra**

![Astra's Koshary Corner website in English and Arabic](/guides/astra-test-site-astra.jpg)

**Claude Opus 5.5**

![Opus 5.5's Koshary Corner website in English and Arabic](/guides/astra-test-site-opus.jpg)

**Claude Fable 5.2**

![Fable 5.2's Koshary Corner website in English and Arabic](/guides/astra-test-site-fable.jpg)

**Check before you publish:** Fable invented a street address and a phone number and put them on the page. I left its site out of the download for that reason.

```text
Build a website for a small koshary restaurant in Cairo called "Koshary Corner": a single file, index.html, in this folder. No external files, no libraries, no photos (draw whatever you need with CSS or SVG).

It needs:
1. A hero that makes people hungry, a menu, opening hours, and a section about the place.
2. An order builder: size small 45 EGP, medium 60 EGP, large 80 EGP; extras: crispy onions 10, chickpeas 8, extra sauce 5, lentils 7. Quantity from 1 to 20. Delivery is 25 EGP, free when the food total is 300 EGP or more. Show the total live.
3. Code KOSHARY10 takes 10% off the food only (not the delivery). The free delivery rule looks at the food total before the discount.
4. A button that switches the whole page between English and Egyptian Arabic, with a correct right-to-left layout.
5. It must look right on a phone (390 px wide) and on a desktop (1440 px wide).

Make it look like a real designer made it for this place, not a template.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

### Job 3: the books of a small shop

A messy export of more than 400 rows from three branches: different date styles, dollars and euros, Arabic digits, orders exported twice, and refunds that only exist in a group chat. There are twelve numbers to find. Three runs each, 108 answers in total, zero mistakes. The shop and its data are made up.

```text
I run a small shop with three branches and I need my November 2026 numbers. Everything is in this folder: sales_export.csv, refunds_chat.txt, rates.csv and RULES.md. Read RULES.md first, it explains how the numbers must be counted and exactly what to put in report.json.

Write report.json in this folder. Python is available.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

### Job 4: ninety deliveries, fourteen riders

Every customer wants the food inside a time window. If each rider just goes to the nearest next order, the plan is 411 km. A professional open-source route solver (PyVRP) got it down to 262.9 km. Eight of the nine plans from the models matched that, and one Opus plan was about 74 meters longer than the PyVRP result (73 meters longer than the other model runs).

```text
I deliver food boxes and I need tomorrow's plan. orders.json in this folder has the kitchen, the riders and 90 orders with their addresses (x, y in km), number of boxes and the time window each customer asked for. RULES.md explains the rules and the format of plan.json. check.py tells you if a plan is valid and how many km it uses.

Write plan.json in this folder with a valid plan that uses as few total km as you can. Python (standard library and numpy) is available. Spend at most 10 minutes of computing time in total, then stop with the best plan you have.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

### The published numbers

| | GPT-6.3 Astra | Opus 5.5 | Fable 5.2 |
|---|---|---|---|
| Developer price, per million tokens in / out | $8 / $40 | $4 / $20 | $8 / $40 |
| Terminal-Bench 4.1, from OpenAI's page: score, cost per task | 67.3%, $4.40 | 65.8%, $14.30 | 65.8%, $49.98 |
| Artificial Analysis Intelligence Index (independent) | 64 | 59 | 65 |
| Artificial Analysis: cost per task | $6.13 | $10.04 | $26.54 |

Sources, read on 15 December 2026: [OpenAI's Astra announcement](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI's model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Artificial Analysis](https://artificialanalysis.ai/).

### What I'm going to use

- **Big creative jobs** (a 3D scene, a full website): I'll start with Astra. It cost the least there.
- **Everyday work** (files, numbers, small tools): Opus. It was the fastest and cost cents.
- **Fable**: for the hard job where the other two fail. In my test, that job never came.

### What this test can't tell you

It's four jobs, one or three runs each, so your work can give a different answer. The times include waiting on each company's servers, and the three models ran at the same time. Codex and Claude Code send different built-in instructions, which also changes the cost. On the delivery job Astra kept searching for the full ten minutes it was allowed, which is why it took longer and cost more there.

One mistake of mine: the delivery folder also held a hidden log from my own tools, with the code of my reference solver (not its answer). Astra's logs show it never opened the file. I didn't keep full logs for the Claude models, so I ran the programs they wrote again in clean folders, and for every run that had matched the solver, they reached the same distance again.

<div dir="rtl" lang="ar">

<h2 id="arabic">العربي</h2>

**جرّب لغز المرتجعات الأول.** افتح ملف `tasks/books/refunds_chat.txt` من [ملفات التجربة](/guides/astra-vs-claude-test.zip). هترجّع فلوس أوردر 1022؟ اقرأ رسائل كريم قبل ما تقرر، وبعدها [شوف التجربة من الدقيقة 5:24](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=324s).

[تحدي النيل](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=176s) · [موقع الكشري](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=235s) · [خطوط التوصيل](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=360s) · [التكلفة النهائية](https://www.youtube.com/watch?v=I8tq_CrE1R4&t=416s)

ولو عايز تشوف أمثلة تانية على الـ 3D، شوف [العربية اللي بتتحوّل لروبوت على X](https://x.com/wherecall1/status/2131629974528598231) و[جولة في بيت على يوتيوب](https://www.youtube.com/watch?v=PUy4mdrztSg&t=182s). دي تجارب أصحابها ومش محسوبة ضمن المقارنة بتاعتي.

دي الصفحة اللي في الديسكريبشن بتاع الفيديو: البرومبتات بالظبط، وكل موديل عمل إيه، وخد وقت قد إيه، وكلّف كام.

**باختصار:** في كل حاجة عرفت أعدّها، التلاتة اتعادلوا. الفرق كان في الوقت والفلوس. الأربع شغلانات مع بعض: **Astra خد 38 دقيقة وحوالي 6 دولار**، و**Opus 5.5 خد 38 دقيقة وحوالي 8.70 دولار**، و**Fable 5.2 خد 68 دقيقة وحوالي 23.50 دولار**، وكمان أول شغلانة بتاعته اتقطعت قبل ما تخلص.

| الشغلانة | Astra | Opus 5.5 | Fable 5.2 |
|---|---|---|---|
| النيل 3D | 13 د، 1.82$ | 22 د، 5.42$ | 38 د، 13.01$* |
| موقع مطعم | 13 د، 1.92$ | 12 د، 2.69$ | 25 د، 9.05$ |
| حسابات محل | 86 ث، 0.25$ | 41 ث، 0.25$ | 70 ث، 0.78$ |
| خطة توصيل | 10 د، 1.98$ | 3 د، 0.30$ | 4 د، 0.64$ |
| **المجموع** | **38 د، 5.97$** | **38 د، 8.66$** | **68 د، 23.49$** |

\* اتقطع قبل ما يخلص عشان الباقة بتاعتي خلصت. (د = دقيقة، ث = ثانية.) المشهد والموقع مرة واحدة لكل موديل، والحسابات والتوصيل متوسط 3 مرات.

الدولارات دي هي التوكنز بتاعة كل مرة بسعر المطورين المعلن. أنا شغّلت التجارب على اشتراكات شهرية، يعني دي مش فاتورة دفعتها.

[**حمّل كل حاجة (zip، نص ميجا)**](/guides/astra-vs-claude-test.zip): البرومبتات، وملفات البيانات، والإجابات الصح، واللي الموديلات عملته، ووقت وتكلفة كل مرة.

### جرّبت إزاي؟

- نفس البرومبت للتلاتة بالحرف، محاولة واحدة، من غير إنترنت ومن غير مساعدة مني.
- نفس مستوى المجهود: high. شغّلت Astra على Codex، وموديلات Claude على Claude Code.
- **أنا استخدمت Claude Opus 5.5 عشان أعمل التجربة دي وأمنتج الفيديو**، وهو واحد من الموديلات اللي بقارنها. عشان كده بحسب بس الحاجات اللي تتعد، والذوق سايبه ليك.

### الأربع شغلانات

البرومبتات بالإنجليزي في الجزء اللي فوق، ومعاها الفيديوهات والصور.

1. **النيل وقت الغروب 3D بالكود:** في الفيديو A هو Fable، وB هو Astra، وC هو Opus. مفيش نقط هنا، ده ذوق. والنسخة بتاعة Fable مش الأخيرة لأن الباقة خلصت بعد 38 دقيقة.
2. **موقع لمطعم كشري:** عربي وإنجليزي، وحاسبة أوردر، وكود خصم. جرّبت 8 أوردرات على كل موقع والتلاتة جابوا 8 من 8. **خد بالك:** Fable ألّف عنوان ورقم تليفون من عنده وحطهم في الصفحة، فراجع أي موقع قبل ما تنشره.
3. **حسابات محل صغير:** أكتر من 400 سطر من 3 فروع، وتواريخ بأشكال مختلفة، ودولار ويورو، والمرتجعات في جروب شات. 12 رقم مطلوبين، وكل موديل جرّب 3 مرات: 108 إجابة ومفيش ولا غلطة. بيانات المحل من تأليفي.
4. **90 أوردر و14 طيار توصيل:** لو كل واحد راح لأقرب أوردر وخلاص، الخطة بتبقى 411 كيلو. برنامج متخصص (PyVRP) وصلها لـ 262.9 كيلو. 8 خطط من الـ 9 جابوا نفس الرقم، وخطة واحدة من Opus كانت أطول بحوالي 74 متر من أفضل نتيجة للبرنامج و73 متر من باقي المحاولات.

### أنا هستخدم إيه؟

- **الشغل الإبداعي الكبير** (مشهد 3D أو موقع كامل): هبتدي بـ Astra، كان الأرخص فيهم.
- **شغل كل يوم** (ملفات وأرقام وأدوات صغيرة): Opus، كان الأسرع وكلّفني سنتات.
- **Fable:** للشغلانة الصعبة اللي الاتنين التانيين يقعوا فيها. وفي تجربتي الشغلانة دي ماجتش.

### حدود التجربة

دول 4 شغلانات بس، وكل واحدة اتجرّبت مرة أو 3 مرات، فشغلك إنت ممكن يطلّع نتيجة تانية. والوقت فيه انتظار السيرفرات بتاعة كل شركة، والتلات موديلات كانوا شغالين في نفس الوقت. وفي خطة التوصيل، Astra فضل يدوّر الـ 10 دقايق كلها اللي مسموح له بيها، عشان كده خد وقت أطول وكلّف أكتر هناك.

وفيه غلطة مني: فولدر التوصيل كان فيه ملف مخفي من الأدوات بتاعتي، وفيه كود البرنامج اللي بقارن بيه (مش الإجابة). سجلات Astra بتقول إنه مافتحوش. وسجلات Claude الكاملة ماكنتش محفوظة، فشغّلت البرامج اللي موديلات Claude كتبتها تاني في فولدرات نضيفة، وكل خطة كانت زي خطة البرنامج طلعت بنفس النتيجة.

*الأسعار والأرقام المنشورة اتراجعت يوم 15 ديسمبر 2026، والمصادر في الجزء الإنجليزي فوق. الأسعار بتتغير، فبص عليها قبل ما تدفع.*

</div>
