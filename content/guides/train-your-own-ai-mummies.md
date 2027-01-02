---
title: "How 1,000 AI mummies learned to escape a pyramid"
cover: "/games-mummy.jpg"
keyword: MUMMY
summary: "Race 39 trained mummies, then build your own game. See how the training worked, which generations escaped and the prompts behind the video."
publishedAt: "2026-12-31"
updatedAt: "2027-01-02"
readingMinutes: 9
tags: ["ai-agents", "game", "neuroevolution", "ai-video", "muse", "prompts", "arabic"]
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

## Play the game

**[Quick sprint](https://akram-ai-games.vercel.app/mummy/?mode=short)** to the checkered line on the bridge or **[race the full pyramid](https://akram-ai-games.vercel.app/mummy/)** to the exit. Each course keeps its own best time for each generation.

It is free and runs in the browser, on a phone or a computer. Nothing to install and no account. It is also on [my games page](https://ahmedakram.com/games).

You are the one in the blue and gold headdress. 39 AI mummies run against you, and nobody controls them.

**How to play**

| | Run | Jump |
|---|---|---|
| Phone | Left thumb | Right thumb |
| Keyboard | Arrow keys or WASD | Space |

If a trap gets you, you come back at the last safe point, but the clock keeps running. The mummies don't come back: one mistake and they are out.

Two tips from the game's own rules: on the spikes, when one side is up the other side is down. And you can't duck under the axes, so wait until they swing away.

**What the three levels mean**

The level is how long your rivals trained before they met you. I ran 200 races on each level with the player standing still, and counted who got out:

| Level | Your rivals | Out of 39, how many escape |
|---|---|---|
| GEN 4 | Learned to jump, not much more | None in 200 races |
| GEN 12 | The generation of the first escape | Two in all 200 races |
| GEN 508 | Trained for 508 generations | About 19, the first after about 33 seconds |

So on GEN 4 and GEN 12 the pyramid is your real enemy. On GEN 508 the mummies are.

**A small challenge**

1. Get out on GEN 4. Take your time and learn the traps.
2. Get out on GEN 12 with three deaths or fewer.
3. Come first on GEN 508. The fastest mummy needs about 30 to 33 seconds, so you have to be quicker.

At the end press "Copy my result" and paste it in the comments. It shows your time, your place and your deaths.

**Is it the same as the video?** The same course, the same traps and the same kind of brain, yes. Two things are different. In the video 1,000 mummies run together, and here you meet 39 saved brains, all from the generation you choose: 4, 12 or 508. And they don't learn while you play: the training already happened. In the filmed run of generation 508, 105 of 1,000 got out, so your 39 rivals do much better than the whole crowd did.


**The short version:** can an AI get better on its own? In a small game, yes. I wrote the game and the goal. Nobody wrote the solution.

## What happened

These numbers come from my own training log.

| Generation | What happened |
|---|---|
| 1 | 944 of 1,000 fell off the first edge |
| 4 | They learned to jump, and landed in the spikes |
| 11 | Eleven generations, 11,000 filmed tries, nobody out |
| 12 | One got out: number 955 |
| 508 | 105 got out in the filmed run |

Each brain is scored over three runs, and the video shows one of them. After generation 220 I trained with smaller changes. The number that escape goes up and down between generations; 508 is the one in the video, not the best one (150).

## How it works

1. Every mummy has a tiny brain: 409 numbers. At the start they are random.
2. All 1,000 run. Each gets a score for how far it went.
3. The best ones are copied, with small random changes. The rest are gone.
4. Do it again.

That is the whole trick. It is called neuroevolution. It does not think like a person. It keeps what worked.

## Build your own

Paste this into Claude Code, or any coding agent:

```text
Build a small browser game where 1,000 tiny AI characters learn to finish an obstacle course by themselves. One HTML file, three.js for the picture, no other libraries.

The course: a straight path with a gap to jump, spikes that come up on a timer, one rotating arm that knocks characters over, and an exit door.

The brain: every character has its own small neural network with one hidden layer. Inputs: distance and timing of the next obstacles, its own speed, whether it is on the ground. Outputs: steer, speed, jump. All starting weights are random.

The learning, with no libraries and no pretrained model:
1. Run all 1,000 characters at once until everyone is out, lost, or 45 seconds pass.
2. Score each one by how far it got. Reaching the exit scores more, and faster is better.
3. Keep the best 20 unchanged. Fill the other 980 places with copies of good ones, sometimes mixing two parents, always with small random changes to the weights.
4. Repeat.

Show: generation number, how many are alive, how many escaped. Add a "skip 10 generations" button that trains without drawing. Use a fixed random seed so a run can be repeated. Write every generation to a log: escaped, best time, and what stopped the others. Then run it, show me the log, and tell me honestly if they are not learning.
```

Then change one thing at a time: a new obstacle, a different score, 100 characters in place of 1,000.

## The four AI clips in the video

Every running, falling and escaping mummy is the real game, drawn in the browser. It used no video credits. Only four short jokes between the game shots are AI video, made with Muse Video 2.0 through Higgsfield:

| Clip | Seconds | Credits | About |
|---|---|---|---|
| The film set (the mummy drinks tea) | 8 | 8 | $0.26 |
| The mummy wedding, vertical | 8 | 8 | $0.26 |
| The mummy wedding, wide (English video only) | 8 | 8 | $0.26 |
| The man with the paper | 10 | 10 | $0.32 |
| **Total** | **34** | **34** | **$1.09** |

On my account in December 2026 Muse Video 2.0 cost 1 credit a second. The dollars use about $0.032 a credit. Your plan can differ and prices change. The Short uses only a second or two of each clip.

Here are the prompts as I sent them. "Image 1" means a picture of the scene attached to the prompt, and "audio 1" a recording of the spoken line. I changed one thing only: where a prompt described the person in the shot from a reference picture, that line now says **[reference picture of the person]**. Put your own picture there.

**The film set** (Muse Video 2.0, 8 s, 16:9, 8 credits, about $0.26)

```text
Photorealistic wide film, one continuous slow shot, no cuts. Image 1 is the exact set, cast, framing and light. [reference picture of the person] is the man in the grey t-shirt: keep him as in image 1.

Behind the scenes on a film stage. Nobody speaks. The camera pulls back very slowly. The man in the director's chair looks from one actor to the next, then to the lens, and shrugs with a smile. The mummy tries to drink tea and it runs down his bandages. The laundry man asleep on the floating ironing board snores, and a puff of steam lifts the board a little. The ancient Egyptian clerk takes a selfie with his phone, then checks it over his glasses, unhappy.

Sound: quiet studio room tone, a tea glass, a soft snore, one steam puff, one phone camera click. No music, no speech. Natural skin, light film grain. No text, no logos.
```

**The mummy wedding, vertical** (Muse Video 2.0, 8 s, 9:16, 8 credits, about $0.26)

```text
Photorealistic vertical film, one continuous handheld shot, no cuts. Image 1 is the scene, the cast and the light. [reference picture of the person] is the main man: keep his exact face, big curly black hair, short beard and plain grey v-neck t-shirt in every frame, no microphone.

A real Egyptian street wedding at night in a narrow Cairo alley: warm bulb strings, red and blue patterned tent fabric, plastic chairs, guests clapping calmly as if all of this is normal. Loud festive electronic folk wedding music with hand drums and clapping, instrumental only.

0-3 s: the camera moves back in front of the main man as he dances shoulder to shoulder with the groom, an ancient linen-wrapped mummy in a black bow tie, both moving to the drum beat with real weight in their steps. A little dust falls from the mummy's bandages.
3-5 s: a cheerful laundry man with a grey moustache, white undershirt and checked tablecloth cape flies low over their heads on a wooden ironing board that blows steam. The camera tilts up to follow him past the Sphinx in headphones nodding behind the DJ desk, then swings down again. The steam washes across the lens and clears.
5-8 s: the camera pushes in to a close-up of the main man. He stops dancing, looks the mummy up and down, leans to the camera and says in Egyptian Arabic, with the voice and words of audio 1, lips in sync: "ثانية واحدة... هو العريس من طرف مين؟!" Behind him the mummy slowly turns its head to look at him.

Only the main man speaks. Natural skin, real motion blur, light film grain. No text, no subtitles, no logos.
```

**The mummy wedding, wide** (Muse Video 2.0, 8 s, 16:9, 8 credits, about $0.26)

```text
Photorealistic wide film, one continuous handheld shot, no cuts. Image 1 is the exact scene, cast and light. [reference picture of the person] is the main man: big curly black hair, short neat beard, plain grey v-neck t-shirt, no microphone.

A real Egyptian street wedding at night. Loud festive electronic folk wedding music with hand drums and clapping, instrumental only.

0-2.5 s: the main man and the mummy groom dance hard to the beat, shoulder to shoulder; the camera moves back in front of them. Dust falls from the bandages.
2.5-4.5 s: the moustached laundry man on his steaming ironing board swoops low over the guests from right to left, his cape flapping; everyone keeps clapping calmly. Steam drifts across the lens and clears.
4.5-8 s: the camera settles on the main man from the waist up, two metres away, with the mummy beside him. He stops dancing, looks the mummy up and down, turns to the lens and says in English, with exactly the words, voice and timing of audio 1, lips in tight sync: "Wait a second... whose side is the groom on?!" The mummy slowly turns its head to him.

Only the main man speaks. Warm flattering light. Natural skin, real motion blur, light film grain. No text, no subtitles, no logos.
```

**The man with the paper** (Muse Video 2.0, 10 s, 9:16, 10 credits, about $0.32)

```text
Photorealistic vertical film, one continuous shot, no cuts. Image 1 is the exact place, light, framing and look of the main man. [reference picture of the person]. Keep him exactly as in image 1 in every frame: big curly black hair, short neat beard, plain grey v-neck t-shirt, no microphone.

An old Egyptian government office with pale green walls. He stands in the queue, framed from the waist up. The camera stays about two metres away on a 50mm lens and only drifts gently; it never goes close to his face. Soft warm window light from the front left, flattering. Behind him, out of focus, a linen-wrapped mummy with a queue ticket and men in red tarboosh hats wait, bored.

He shares a secret with the lens, relaxed and playful with a half smile, and speaks in English using exactly the words, voice and timing of audio 1, starting at once, lips in tight sync: "Got a form you don't understand? Take a photo, and tell the AI: explain this like I'm ten, and tell me exactly what to do. Just cover your ID number first!"

0-1.5 s: he lifts his sheet of paper. 1.8-3.5 s: he takes a photo of it with a phone. 3.9-7.2 s: he explains with a small hand gesture; the mummy slowly leans in to listen. 7.4-9.1 s: he covers the corner of the paper with his thumb and raises one eyebrow, smiling. 9.1-10 s: he stops talking and glances to the right, puzzled.

Only he speaks. Sound: quiet fan hum and office room tone. No music. Natural skin, light film grain. The paper shows only blurred lines. No readable text, no subtitles, no logos.
```

More clips like these, with every prompt and price: [AI ads and tiny films](/guides/ai-ads-every-prompt).

## Honest limits

- They learned this course only. Move the obstacles and they must learn again.
- The score is everything. If you reward the wrong thing, they will get very good at the wrong thing.
- This is not how ChatGPT or Claude are trained.

<div lang="ar" dir="rtl">

<h2 id="arabic">العربي</h2>

### العب اللعبة

جرّب **[السباق السريع](https://akram-ai-games.vercel.app/mummy/?mode=short)** لحد خط النهاية على الكوبري، أو **[السباق الكامل](https://akram-ai-games.vercel.app/mummy/)** لحد مخرج الهرم. كل مسار بيحفظ أحسن وقت ليك لكل جيل.

ببلاش، وبتشتغل من المتصفح على الموبايل أو الكمبيوتر. مفيش حاجة تنزّلها ولا حساب تعمله. وموجودة كمان في [صفحة الألعاب بتاعتي](https://ahmedakram.com/games). الكلام اللي جوّه اللعبة بالإنجليزي، بس بسيط.

إنت اللي لابس غطا الراس الأزرق والدهبي. وقصادك 39 موميا AI، ومحدش بيحرّكهم.

**تلعب إزاي**

| | تجري | تنطّ |
|---|---|---|
| الموبايل | صباعك الشمال | صباعك اليمين |
| الكمبيوتر | الأسهم أو WASD | Space |

لو وقعت في فخ، بترجع من آخر حتة أمان وصلتلها، بس الوقت ماشي. الموميات مالهمش فرصة تانية: غلطة واحدة ويطلعوا برّه.

نصيحتين من قواعد اللعبة نفسها: في الشوك، لما ناحية تطلع التانية بتبقى نازلة. والبلطة ما ينفعش توطّي تحتها، فاستنّى لحد ما تبعد.

**التلات مستويات معناهم إيه**

المستوى هو المنافسين اتدرّبوا قد إيه قبل ما يقابلوك. شغّلت 200 سباق على كل مستوى واللاعب واقف مكانه، وعدّيت مين طلع:

| المستوى | المنافسين | كام واحد بيطلع من الـ 39 |
|---|---|---|
| GEN 4 | اتعلّموا ينطّوا، ومش أكتر من كده بكتير | ولا واحد في 200 سباق |
| GEN 12 | الجيل اللي طلع منه أول واحد | اتنين بس في الـ 200 سباق كلهم |
| GEN 508 | اتدرّبوا 508 جيل | حوالي 19، وأولهم بعد حوالي 33 ثانية |

يعني في GEN 4 و GEN 12 خصمك الحقيقي هو الهرم. في GEN 508 خصمك الموميات.

**تحدّي صغير**

1. اطلع من الهرم على GEN 4. براحتك، واتعلّم الفخاخ.
2. اطلع على GEN 12 بتلات موتات أو أقل.
3. اطلع الأول على GEN 508. أسرع موميا محتاجة من 30 لـ 33 ثانية تقريباً، فلازم تبقى أسرع منها.

في الآخر دوس «Copy my result» والزقها في الكومنتات. بيبان فيها وقتك وترتيبك ووقعت كام مرة.

**هي نفس اللي في الفيديو؟** نفس المسار ونفس الفخاخ ونفس نوع المخ، أيوه. الفرق في حاجتين. في الفيديو ألف موميا بيجروا مع بعض، وهنا بتقابل 39 مخّ محفوظين، كلهم من الجيل اللي تختاره: 4 أو 12 أو 508. ومش بيتعلّموا وإنت بتلعب: التدريب خلص قبل كده. في الجولة المتصوّرة من الجيل 508 طلع 105 من 1000، يعني الـ 39 اللي قصادك أشطر بكتير من الزحمة كلها.

**الخلاصة:** هل الـ AI ممكن يطوّر من نفسه؟ في لعبة صغيرة، أيوه. أنا كتبت اللعبة والهدف، ومحدش كتب الحل.

### اللي حصل

| الجيل | حصل إيه |
|---|---|
| 1 | 944 من 1000 وقعوا من أول حافة |
| 4 | اتعلّموا ينطّوا، ونزلوا على الشوك |
| 11 | 11 جيل، 11 ألف محاولة متصوّرة، ومحدش خرج |
| 12 | واحد بس خرج: رقم 955 |
| 508 | 105 خرجوا في الجولة اللي في الفيديو |

الأرقام دي من سجل التدريب عندي. كل واحد بيتقيّم على تلات جولات، والفيديو بيعرض واحدة منهم. وعدد اللي بيخرجوا بيطلع وينزل من جيل لجيل.

### بتشتغل إزاي

1. كل مومياء ليها مخ صغيّر: 409 رقم، عشوائيين في الأول.
2. الألف بيجروا، وكل واحد بياخد درجة على قد ما وصل.
3. الأحسن بيتنسخ مع تغييرات صغيرة، والباقي بيمشي.
4. نعيد من الأول.

مش بيفكر زي البني آدم. بيحتفظ باللي نجح.

### اعمل واحدة زيها

انسخ الـ prompt اللي فوق وحطه في Claude Code أو أي coding agent. وبعد كده غيّر حاجة واحدة كل مرة: عقبة جديدة، أو درجة مختلفة.

### الأربع لقطات الـ AI اللي في الفيديو

كل موميا بتجري أو بتقع أو بتهرب دي اللعبة نفسها، ومن غير أي credits فيديو. اللي معمول بفيديو AI أربع لقطات قصيرة بس، بـ Muse Video 2.0 من جوّه Higgsfield:

| اللقطة | الثواني | Credits | حوالي |
|---|---|---|---|
| موقع التصوير (الموميا بتشرب شاي) | 8 | 8 | $0.26 |
| فرح الموميا بالطول | 8 | 8 | $0.26 |
| فرح الموميا بالعرض (في الفيديو الإنجليزي بس) | 8 | 8 | $0.26 |
| الراجل اللي ماسك الورقة | 10 | 10 | $0.32 |
| **الإجمالي** | **34** | **34** | **$1.09** |

الـ prompts بتاعتهم فوق في الجزء الإنجليزي. غيّرت حاجة واحدة بس: السطر اللي بيوصف الشخص من صورة بقى مكتوب **[reference picture of the person]**. حط صورتك إنت مكانه. دي أرقام حسابي في ديسمبر 2026، والأسعار بتتغير.

### بصراحة

- اتعلّموا المسار ده بس. لو غيّرته، لازم يتعلّموا تاني.
- الدرجة هي كل حاجة. لو كافئت حاجة غلط، هيبقوا شاطرين قوي في الغلط.
- ChatGPT وClaude مش بيتدرّبوا بالطريقة دي.

</div>
