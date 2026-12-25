---
title: "Claude Opus 5.6 vs GPT-6.3 Astra: both cartoons, the tuk-tuk fight and all the prompts (English + العربي)"
keyword: TUKTUK
summary: "Four playful jobs for Claude Opus 5.6 and GPT-6.3 Astra: count the cats, draw the Nile, make a 30-second cartoon, and fight in tuk-tuks for 900 rounds. Both cartoons, the exact prompts, the minutes and the cost. English and Arabic."
publishedAt: "2026-12-24"
updatedAt: "2026-12-25"
readingMinutes: 7
tags: ["claude", "opus-5-6", "gpt-6-3", "astra", "arabic"]
tone: "orange"
video:
  platform: youtube
  url: ""
status: live
---

<div class="lang-switch" id="english">
<a href="#english">English</a>
<a href="#arabic" lang="ar">العربي</a>
</div>

This is the page from my video: both cartoons, the exact prompts, and what each run cost.

**The short version:** the cats were a tie. Astra was faster and cheaper in the first three jobs. In the fight, Opus lost round one because it never handed in its driver, then won round two **439 to 401**, with 60 draws.

## The two cartoons

**GPT-6.3 Astra** (17 minutes, $2.35)

<video src="/guides/opus56-film-astra.mp4" poster="/guides/opus56-film-astra.jpg" muted playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

**Claude Opus 5.6** (35 minutes, $5.13)

<video src="/guides/opus56-film-opus.mp4" poster="/guides/opus56-film-opus.jpg" muted playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

They are silent: the prompt asked for a film without words. They are code, not generated video.

## The numbers

| Job | GPT-6.3 Astra | Claude Opus 5.6 |
|---|---|---|
| Count the cats (average of 3 runs) | 48/48, 93 s, $0.34 | 48/48, 111 s, $0.66 |
| The Nile (1 run) | 13 min, $1.82 | 28 min, $4.20 |
| The cartoon (1 run) | 17 min, $2.35 | 35 min, $5.13 |
| Fight, round 1 | 3 drivers in 19 to 22 min | no driver after 40 min |
| Fight, round 2 (900 rounds) | 401 wins, $6.62 per driver | 439 wins, $0.89 per driver |

Dollars are tokens used × public developer prices. I ran both on monthly plans. Astra's Nile is from December 15.

### Inside round two

Wins out of 100, Opus first. The missing rounds are draws.

| | Astra 1 | Astra 2 | Astra 3 |
|---|---|---|---|
| **Opus 1** | 100 – 0 | 100 – 0 | 81 – 8 |
| **Opus 2** | 1 – 91 | 24 – 69 | 39 – 60 |
| **Opus 3** | 0 – 98 | 16 – 56 | 78 – 19 |

One Opus driver won almost everything. Astra won five of the nine matchups. Three drivers each is a small test, so don't read it as proof.

## The lesson: give your AI a deadline

In round one I never said there was a time limit, and Opus kept training and tuning. In round two both prompts had a deadline, and all six drivers arrived on time. You can add this to your own long jobs:

```text
You have 20 minutes. Save a simple working version first, then improve it. If there is no finished file at the end, the job has failed.
```

## The prompts

<span id="prompt-cartoon"></span>**The cartoon**

```text
Make a funny little animated film as a single page: index.html in this folder, using the three.min.js file that is already here (load it with a normal script tag, no other libraries, no external files).

The story: a street cat in Cairo tries to steal a fish from a fish seller's cart. The plan goes wrong. You decide how it goes wrong and how it ends, but it must make people laugh, and it must be clear without any words.

The film is exactly 30 seconds long and silent. It starts by itself, with no clicks, no menus and no text on screen, then loops. Use real film language: different shots, close-ups, good timing. Fill the window and run smoothly at 1920x1080. Make it look as good as you can.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

<span id="prompt-nile"></span>**The Nile**

```text
Build a 3D scene of the Nile at sunset as a single page: index.html in this folder, using the three.min.js file that is already here (load it with a normal script tag, no other libraries, no external files).

What I want to see: a wooden felucca with a white sail moving on the water, the three Giza pyramids in the distance, palm trees on the bank, a low warm sun with its reflection on moving water, and a sky that looks like sunset. Make it as beautiful and believable as you can.

It must start by itself with a slow cinematic camera move (no clicks, no menus, no text on screen), loop for at least 30 seconds, fill the window, and run smoothly at 1920x1080. Dragging with the mouse should orbit the camera.

Work only with the files in this folder. There is no internet and you cannot open a browser here. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

<span id="prompt-cats"></span>**Count the cats** (sent with four pictures)

```text
There are four pictures in this folder: 1.png, 2.png, 3.png and 4.png. Each one is a crowd of cartoon cats and dogs. Open and look at each picture carefully and count.

For every picture, answer four questions:
a) How many cats are there? (cats only, not dogs)
b) How many ORANGE cats are there?
c) How many cats wear a red tarboosh (fez)?
d) How many cats wear sunglasses?

A cat never wears both. Dogs may wear these things too: do not count them. Cats have pointed ears and whiskers, dogs have long hanging ears and no whiskers. Animals can overlap a little, but every head is visible.

Write the answers to answers.json in this folder, exactly like this: {"1":{"a":0,"b":0,"c":0,"d":0},"2":{...},"3":{...},"4":{...}}

Work only with the files in this folder. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

<span id="prompt-fight"></span>**The fight, round two**

```text
Write the brain of a tuk-tuk that fights another tuk-tuk on a round rooftop. The last one on the roof wins. Your opponent is a brain written by another AI model from exactly this same message.

arena.js in this folder is the real game and its full rules: read it. Run it with: node arena.js one.js two.js 100. basic.js is a very simple driver you can practise against.

Write your brain in a file called bot.js in this folder:
- module.exports = () => { ...your memory for one match...; return state => ({ throttle: -1..1, steer: -1..1, boost: true/false }); }
- It is called 30 times per second with { t, roofRadius, me, foe }. me and foe have x, y, vx, vy, heading, boosting, boostReadyIn. The centre of the roof is 0,0.
- Plain JavaScript, one file, no require, no Math.random, no clock. Each call should take less than 2 milliseconds.
- You must win by driving. Do not touch the game, the other bot or anything outside your function.

The final is hundreds of rounds with random starts you have not seen. A win counts 1, a draw counts 0. Make the strongest driver you can and test it yourself. You have 20 minutes in total and 2 CPU cores. When the 20 minutes are over you are stopped, and whatever is in bot.js at that moment is your entry; if there is no bot.js, you lose every round. You get one shot: nobody will reply to questions, so decide for yourself and finish the job.
```

## Good to know

- I used Claude Opus 5.6 to build these tests and edit the video, and it is one of the two players. The rules were locked before anybody played.
- Both ran on "high" effort, without internet.
- In round one, the runs shared one computer, and Opus's training used a lot of it. In round two each run got two processor cores.

Sources: [Anthropic's launch page](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · [Claude prices](https://platform.claude.com/docs/en/about-claude/pricing) · [Artificial Analysis](https://artificialanalysis.ai/)

<div dir="rtl" lang="ar">

<h2 id="arabic">العربي</h2>

دي صفحة الفيديو: الكارتونين، والبرومبتات بالظبط، وكل تجربة خدت وقت قد إيه وكلّفت كام.

**باختصار:** في عدّ القطط اتعادلوا. Astra كان أسرع وأرخص في أول 3 شغلانات. وفي الخناقة، Opus خسر الجولة الأولى لأنه ما سلّمش السواق أصلاً، وبعدين كسب التانية: **Opus كسب 439 خناقة، وAstra كسب 401**، و60 تعادل.

### الكارتونين

المطلوب: قطة شارع في القاهرة بتحاول تسرق سمكة من عربية سمك، والخطة تبوظ.

**GPT-6.3 Astra** (17 دقيقة، 2.35 دولار)

<video src="/guides/opus56-film-astra.mp4" poster="/guides/opus56-film-astra.jpg" muted playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

**Claude Opus 5.6** (35 دقيقة، 5.13 دولار)

<video src="/guides/opus56-film-opus.mp4" poster="/guides/opus56-film-opus.jpg" muted playsinline controls preload="none" style="width:100%;border-radius:12px"></video>

الفيلمين من غير صوت، لأن البرومبت طلب فيلم صامت. وهما معمولين بالكود، مش فيديو متولّد بالـ AI.

### الأرقام

| الشغلانة | GPT-6.3 Astra | Claude Opus 5.6 |
|---|---|---|
| عدّ القطط (متوسط 3 مرات) | 48/48، 93 ث، 0.34$ | 48/48، 111 ث، 0.66$ |
| النيل 3D (مرة واحدة) | 13 د، 1.82$ | 28 د، 4.20$ |
| الكارتون (مرة واحدة) | 17 د، 2.35$ | 35 د، 5.13$ |
| الخناقة، الجولة الأولى | 3 سواقين في 19 لـ 22 د | ولا سواق بعد 40 د |
| الخناقة، الجولة التانية (900 خناقة) | كسب 401، و6.62$ للسواق | كسب 439، و0.89$ للسواق |

(د = دقيقة، ث = ثانية.) الدولارات دي هي التوكنز بسعر المطورين المعلن. أنا شغّلت الاتنين على اشتراكات شهرية، يعني دي مش فاتورة دفعتها. ومشهد النيل بتاع Astra من يوم 15 ديسمبر.

### الجولة التانية بالتفصيل

كل سواق من Opus اتخانق 100 مرة مع كل سواق من Astra. الأرقام دي نتيجة سواق Opus، والباقي من الـ 100 تعادل.

| | ضد Astra 1 | ضد Astra 2 | ضد Astra 3 |
|---|---|---|---|
| **Opus 1** | كسب 100، خسر 0 | كسب 100، خسر 0 | كسب 81، خسر 8 |
| **Opus 2** | كسب 1، خسر 91 | كسب 24، خسر 69 | كسب 39، خسر 60 |
| **Opus 3** | كسب 0، خسر 98 | كسب 16، خسر 56 | كسب 78، خسر 19 |

يعني سواق واحد من Opus كسب تقريباً كل حاجة، وAstra كسب 5 مواجهات من الـ 9. و3 سواقين لكل واحد تجربة صغيرة، فما تعتبرهاش إثبات.

### الدرس: ادّي الـ AI ديدلاين

في الجولة الأولى أنا ما قلتش إن فيه وقت محدد، فـ Opus فضل يدرّب ويظبّط. في الجولة التانية الديدلاين كان مكتوب في البرومبت للاتنين، والـ 6 سواقين وصلوا في الميعاد. ممكن تضيف الجملة دي لأي شغلانة طويلة:

> معاك 20 دقيقة. احفظ نسخة بسيطة شغالة الأول، وبعدين حسّنها. لو مفيش ملف خلصان في الآخر، تبقى المهمة فشلت.

### البرومبتات

أنا كتبت البرومبتات بالإنجليزي، وسايبها زي ما هي عشان تنسخها وتجرّبها بنفسك:

- [الكارتون](#prompt-cartoon): القطة اللي بتسرق السمكة في 30 ثانية.
- [النيل وقت الغروب](#prompt-nile): مشهد 3D بالكود.
- [عدّ القطط](#prompt-cats): 4 صور زحمة قطط وكلاب. الصور نفسها مش في الصفحة.
- [خناقة التوك توك](#prompt-fight): برومبت الجولة التانية، اللي فيه الـ 20 دقيقة.

برومبت الكارتون والنيل محتاجين ملف `three.min.js` في نفس الفولدر، وبرومبت الخناقة محتاج ملفات اللعبة (`arena.js` و`basic.js`)، ودي مش في الصفحة.

### للأمانة

- أنا استخدمت Claude Opus 5.6 عشان أعمل التجارب دي وأمنتج الفيديو، وهو واحد من الاتنين اللي بيتنافسوا. القواعد اتقفلت قبل ما حد فيهم يلعب.
- الاتنين اشتغلوا على مجهود high، ومن غير إنترنت.
- في الجولة الأولى، كل التجارب كانت على نفس الكمبيوتر، وتدريب Opus كان واخد جزء كبير منه. في الجولة التانية، كل تجربة خدت 2 كور من البروسيسور.

المصادر: [صفحة إطلاق Opus 5.6 من Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · [أسعار Claude](https://platform.claude.com/docs/en/about-claude/pricing) · [Artificial Analysis](https://artificialanalysis.ai/)

</div>
