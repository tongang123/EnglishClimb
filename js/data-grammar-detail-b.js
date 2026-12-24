/* Grammar — deep detail for g09–g16: form tables, extra explanations, common mistakes, extra examples & exercises */
(function () {
  "use strict";
  var add = {
    g09: {
      table: [
        { form: "be — positive", rule: "I / he / she / it + was · you / we / they + were", example: "I was tired. They were at home. It was cold." },
        { form: "be — negative", rule: "wasn’t / weren’t", example: "She wasn’t at school. We weren’t late." },
        { form: "be — question", rule: "Was / Were + subject …?", example: "Was she at work? Were you tired?" },
        { form: "Regular verbs", rule: "base verb + -ed", example: "work → worked · live → lived · study → studied · stop → stopped · play → played" },
        { form: "Irregular verbs", rule: "second column (learn by heart)", example: "go → went · see → saw · buy → bought · have → had · eat → ate · do → did" },
        { form: "Negative", rule: "didn’t + base verb", example: "I didn’t go. She didn’t like it. They didn’t come." },
        { form: "Question", rule: "Did + subject + base verb …?", example: "Did you see Tom? Did she call you? Where did they go?" },
        { form: "Short answers", rule: "Yes, I did. / No, I didn’t.", example: "“Did you finish?” — “Yes, I did.”" }
      ],
      detail: "<h3>When do we use the Past Simple?</h3><ul><li><strong>A finished action at a specific time in the past:</strong> <em>I went to Paris in 2022. She called me last night.</em></li><li><strong>A sequence of past events:</strong> <em>We arrived, checked in and went to our room.</em></li><li><strong>Past situations and states:</strong> <em>When I was a child, I lived in a small town.</em></li></ul><p><strong>Time expressions:</strong> yesterday, last night / week / year, two days ago, in 2019, when I was young, on Monday.</p><h3>Spelling of regular -ed</h3><ul><li>Most verbs: <em>work → worked, watch → watched</em></li><li>Ends in -e: add d → <em>live → lived, arrive → arrived</em></li><li>Consonant + y: y → ied → <em>study → studied, carry → carried</em> (vowel + y: <em>play → played</em>)</li><li>Short vowel + consonant: double it → <em>stop → stopped, travel → travelled</em> (BrE)</li></ul><h3>Three sounds of -ed</h3><ul><li>/t/ after voiceless sounds: <em>worked, watched, stopped</em></li><li>/d/ after voiced sounds: <em>played, lived, called</em></li><li>/ɪd/ after t / d: <em>wanted, needed, visited</em></li></ul><h3>Negatives and questions — use the base verb</h3><p>When we use <strong>did / didn’t</strong>, the main verb goes back to its base form:</p><ul><li><em>She went</em> → <em>She didn’t <strong>go</strong>.</em> → <em>Did she <strong>go</strong>?</em></li><li><em>I saw him.</em> → <em>I didn’t <strong>see</strong> him.</em> → <em>Did you <strong>see</strong> him?</em></li></ul><p>With the verb <strong>be</strong> (was / were), do NOT use did: <em>Was she tired?</em> (NOT “Did she was tired?”)</p><h3>Irregular verbs to learn first</h3><p><em>go → went · come → came · see → saw · have → had · do → did · make → made · take → took · get → got · eat → ate · drink → drank · buy → bought · think → thought · give → gave · write → wrote · read → read (/red/) · speak → spoke · leave → left · tell → told · find → found · feel → felt · say → said · know → knew · sleep → slept.</em></p>",
      mistakes: [
        { wrong: "Yesterday I go to the cinema.", right: "Yesterday I went to the cinema.", why: "‘Yesterday’ needs the Past Simple: go → went." },
        { wrong: "Did you went home early?", right: "Did you go home early?", why: "After did we use the base verb: Did you go…?" },
        { wrong: "She didn’t liked the food.", right: "She didn’t like the food.", why: "After didn’t use the base verb: didn’t like." },
        { wrong: "I buyed a new phone last week.", right: "I bought a new phone last week.", why: "Buy is irregular: buy → bought." }
      ],
      moreExamples: [
        { en: "We saw a great film last night.", note: "finished past action" },
        { en: "She didn’t come to the party.", note: "negative with didn’t + base verb" },
        { en: "Did you finish your homework?", note: "question with Did + base verb" }
      ],
      moreExercises: [
        { q: "Yesterday I ___ to the cinema with my friends.", hint: "Past form of ‘go’.", options: ["go", "went", "goed"], answer: 1, why: "go is irregular: go → went." },
        { q: "___ you see Tom last night?", hint: "Question in the Past Simple.", options: ["Did", "Do", "Was"], answer: 0, why: "Question with did + base verb: Did you see…?" },
        { q: "She ___ like the food at the restaurant.", hint: "Negative past with a main verb.", options: ["didn’t", "wasn’t", "doesn’t"], answer: 0, why: "Negative with a main verb: didn’t like." },
        { q: "We ___ at home yesterday evening.", hint: "Past form of ‘be’ with we.", options: ["was", "were", "are"], answer: 1, why: "With we, the past of be is were." },
        { q: "They ___ a new car last month.", hint: "Past form of ‘buy’.", options: ["buyed", "boughted", "bought"], answer: 2, why: "buy is irregular: buy → bought." }
      ]
    },
    g10: {
      table: [
        { form: "Short adjectives", rule: "+ -er / the + -est", example: "cheap → cheaper → the cheapest · tall → taller → the tallest" },
        { form: "Adjectives ending in -e", rule: "+ -r / the + -st", example: "nice → nicer → the nicest · large → larger → the largest" },
        { form: "CVC adjectives", rule: "double the final consonant + -er / -est", example: "big → bigger → the biggest · hot → hotter → the hottest" },
        { form: "Consonant + y", rule: "y → ier / iest", example: "easy → easier → the easiest · happy → happier → the happiest" },
        { form: "Long adjectives", rule: "more / the most + adjective", example: "more expensive · the most beautiful · more interesting" },
        { form: "Irregular", rule: "learn by heart", example: "good → better → the best · bad → worse → the worst · far → further → the furthest · little → less → the least" },
        { form: "Comparison", rule: "comparative + than · (not) as + adjective + as", example: "She is taller than me. It isn’t as expensive as I thought." },
        { form: "Superlative", rule: "the + superlative + in / of", example: "the best café in town · the tallest building in the world · one of the best films" }
      ],
      detail: "<h3>Comparing two things (comparative)</h3><p>Use the comparative + <strong>than</strong>: <em>My phone is newer <strong>than</strong> yours.</em> <em>This book is more interesting than the film.</em></p><p>You can make a comparison stronger or weaker with <strong>much, far, a lot, a bit, slightly, a little</strong>: <em>She is <strong>much</strong> taller than me. This jacket is <strong>a bit</strong> more expensive.</em></p><h3>‘as … as’ and ‘not as … as’</h3><ul><li><em>Tom is <strong>as tall as</strong> his father.</em> (= the same height)</li><li><em>This café isn’t <strong>as good as</strong> the one near the station.</em> (= it is worse)</li></ul><h3>Comparing three or more (superlative)</h3><p>Use <strong>the</strong> + superlative: <em>That was <strong>the best</strong> meal of my life.</em></p><ul><li>Use <strong>in</strong> with a place or group: <em>the fastest train <strong>in</strong> the world · the best student <strong>in</strong> the class</em></li><li>Use <strong>of</strong> with all / a period / a set: <em>the best day <strong>of</strong> my life · the biggest <strong>of</strong> the three</em></li><li>Structure <strong>one of the + superlative + plural noun</strong>: <em>It’s one of the most beautiful cities in Europe.</em> (NOT “one of the most beautiful city”)</li></ul><h3>Watch these common traps</h3><ul><li>Never use <strong>more</strong> with an -er adjective: NOT “more taller” → <em>taller</em></li><li>Never use <strong>most</strong> with -est: NOT “the most cheapest” → <em>the cheapest</em></li><li><strong>than</strong> (comparison) vs <strong>then</strong> (time): <em>She is older <strong>than</strong> me.</em></li><li>After ‘than’ we can use an object pronoun in informal English (<em>than me / than him</em>) or a subject + verb in formal English (<em>than I am</em>).</li></ul>",
      mistakes: [
        { wrong: "She is more taller than me.", right: "She is taller than me.", why: "Don’t use ‘more’ with -er comparatives." },
        { wrong: "This is the most cheap phone in the shop.", right: "This is the cheapest phone in the shop.", why: "Short adjectives take -est, not ‘the most’." },
        { wrong: "It is more hot today than yesterday.", right: "It is hotter today than yesterday.", why: "Hot is a CVC adjective: double the consonant → hotter." },
        { wrong: "He is the best student of the class.", right: "He is the best student in the class.", why: "With a group or place we use ‘in the class’." }
      ],
      moreExamples: [
        { en: "My new school is bigger than my old one.", note: "comparative + than" },
        { en: "This is the most interesting book I have ever read.", note: "superlative with long adjective" },
        { en: "It isn’t as cold today as it was yesterday.", note: "not as … as" }
      ],
      moreExercises: [
        { q: "My bag is ___ than yours.", hint: "heavy → ?", options: ["heavier", "more heavy", "heaviest"], answer: 0, why: "Consonant + y → ier: heavier." },
        { q: "This is ___ restaurant in the city.", hint: "good → superlative.", options: ["the best", "better", "the better"], answer: 0, why: "Good → the best." },
        { q: "The blue jacket is ___ expensive than the black one.", hint: "Long adjective.", options: ["more", "most", "the most"], answer: 0, why: "Comparative of a long adjective: more expensive than." },
        { q: "It is ___ film I have ever seen.", hint: "bad → superlative.", options: ["the worst", "worse", "worst"], answer: 0, why: "Bad → the worst." },
        { q: "This exercise is not ___ the last one.", hint: "not as + adjective + as.", options: ["as easy as", "as easier as", "more easy than"], answer: 0, why: "The structure is ‘not as + adjective + as’." }
      ]
    },
    g11: {
      table: [
        { form: "will", rule: "will + base verb — decisions at the moment, predictions, promises, offers", example: "I’ll answer the phone. I think it will rain. I’ll always help you." },
        { form: "going to", rule: "am / is / are + going to + base verb — plans & intentions, predictions from evidence", example: "I’m going to study medicine next year. Look at those clouds — it’s going to rain." },
        { form: "Present Continuous", rule: "am / is / are + -ing — arrangements with fixed time / place", example: "I’m meeting Sara at six. We’re flying to Rome on Friday." },
        { form: "Present Simple", rule: "timetables and schedules", example: "The train leaves at 7:45. The film starts at eight." },
        { form: "Negative", rule: "won’t + base verb · am / is / are not going to + base verb", example: "I won’t be late. She isn’t going to come." },
        { form: "Question", rule: "Will + subject + base verb? · Am / Is / Are + subject + going to + base verb?", example: "Will you come to the party? Are you going to travel?" },
        { form: "Shall", rule: "Shall I / we + base verb? — offers and suggestions", example: "Shall I open the window? Shall we go for a walk?" }
      ],
      detail: "<h3>will or going to?</h3><ul><li><strong>Decision made now, at the moment of speaking:</strong> <em>The phone is ringing. — I’ll answer it!</em> <em>“I forgot my umbrella.” — “Don’t worry, I’ll lend you mine.”</em></li><li><strong>Plan or intention decided before speaking:</strong> <em>I’m going to start a new course next month.</em> (I already decided)</li><li><strong>Prediction based on opinion / experience / belief:</strong> <em>I think the exam will be easy.</em> · <em>In 2050, cities will be bigger.</em> Usually with <em>I think, I hope, probably, perhaps, maybe</em>.</li><li><strong>Prediction from evidence we can see now:</strong> <em>Look! The glass is going to fall! It’s going to rain — the sky is black.</em></li></ul><h3>Arrangements: Present Continuous</h3><p>When you have a fixed time, place or ticket, the Present Continuous sounds natural: <em>I’m meeting my brother at the station at six.</em> · <em>We’re having dinner with friends tonight.</em> · <em>She’s flying to London tomorrow morning.</em> It is usually followed by a future time expression.</p><h3>Timetables: Present Simple</h3><p>Public transport, cinemas, classes and exams: <em>The bus leaves at 6:30. The concert starts at 8 p.m. Our new course begins on Monday.</em></p><h3>Future in time and condition clauses</h3><p>After <strong>when, as soon as, until, before, after, if</strong> we use the <strong>present</strong> (not will): <em>I’ll call you when I <strong>get</strong> home.</em> (NOT “when I will get home”). <em>If it <strong>rains</strong>, we’ll stay inside.</em></p><h3>Shall for offers and suggestions</h3><p><em>Shall I carry that bag for you?</em> (offer) · <em>Shall we go to the beach?</em> (suggestion) — common in British English.</p>",
      mistakes: [
        { wrong: "I will to go home now.", right: "I will go home now.", why: "After will we use the base verb without ‘to’." },
        { wrong: "She is going to studying English.", right: "She is going to study English.", why: "going to + base verb, not -ing." },
        { wrong: "Look at those black clouds! It will rain.", right: "Look at those black clouds! It’s going to rain.", why: "A prediction from evidence we see now uses going to." },
        { wrong: "I’ll call you when I will arrive.", right: "I’ll call you when I arrive.", why: "Use the present simple after ‘when’ for future events." }
      ],
      moreExamples: [
        { en: "I’m going to become a doctor when I grow up.", note: "plan / intention" },
        { en: "The phone is ringing — I’ll get it!", note: "decision at the moment" },
        { en: "We’re meeting our teacher at five tomorrow.", note: "fixed arrangement" }
      ],
      moreExercises: [
        { q: "Look at those clouds! It ___ rain.", hint: "Evidence now.", options: ["will", "is going to", "shall"], answer: 1, why: "Prediction from evidence: be going to." },
        { q: "I’m sorry I forgot your book. I ___ bring it tomorrow.", hint: "A promise.", options: ["will", "am going to", "am"], answer: 0, why: "Promises and offers use will: I’ll bring it." },
        { q: "What time ___ the film start?", hint: "Timetable.", options: ["does", "do", "is"], answer: 0, why: "Timetables use the Present Simple: What time does the film start?" },
        { q: "I’m really tired. I think I ___ go to bed early.", hint: "Decision at the moment.", options: ["will", "am going", "do"], answer: 0, why: "A decision made now: I’ll go to bed." },
        { q: "My parents ___ visit us next weekend — they have already booked the tickets.", hint: "Arrangement / plan.", options: ["are going to", "will", "do"], answer: 0, why: "A plan decided before speaking: are going to visit." }
      ]
    },
    g12: {
      table: [
        { form: "Positive", rule: "have / has + past participle", example: "I have finished. She has gone home. They have eaten." },
        { form: "Negative", rule: "haven’t / hasn’t + past participle", example: "I haven’t seen it. He hasn’t arrived yet." },
        { form: "Question", rule: "Have / Has + subject + past participle?", example: "Have you ever been to Japan? Has she called?" },
        { form: "Short answers", rule: "Yes, I have. / No, she hasn’t.", example: "“Have you finished?” — “Yes, I have.”" },
        { form: "Experiences", rule: "ever / never / before / so far", example: "Have you ever eaten sushi? I have never been to Africa." },
        { form: "Recent news", rule: "just / already / yet", example: "I have just finished. She has already left. Have you eaten yet?" },
        { form: "Unfinished time", rule: "for + period · since + starting point · How long…?", example: "I have lived here for five years / since 2019. How long have you known her?" }
      ],
      detail: "<h3>The big idea: past action + present connection</h3><p>The Present Perfect connects the past with <strong>now</strong>. We use it in three main situations:</p><ul><li><strong>Life experiences</strong> — when did it happen? we don’t say, because the time is not important: <em>I have visited Paris. She has never eaten sushi.</em> Questions: <em>Have you ever…?</em></li><li><strong>Recent results</strong> that matter now: <em>I’ve lost my keys!</em> (so I can’t get in) · <em>She has finished her homework.</em> (so she can play) Use <em>just</em> (a moment ago), <em>already</em> (sooner than expected), <em>yet</em> (in negatives and questions — at the end).</li><li><strong>Unfinished time</strong> — the period is still going on: <em>I’ve read three books this month.</em> (this month isn’t over) · <em>She has been ill since Monday.</em> (<em>for</em> + length of time; <em>since</em> + starting point)</li></ul><h3>Present Perfect or Past Simple?</h3><p>If you say <strong>when</strong> it happened, use the Past Simple. If the time is finished (yesterday, last week, in 2020), use the Past Simple.</p><ul><li><em>I <strong>saw</strong> him yesterday.</em> (NOT “I have seen him yesterday”)</li><li><em>I <strong>have seen</strong> him recently.</em> (time not finished / not specified)</li><li><em>She <strong>has</strong> never <strong>been</strong> to Italy, but she <strong>went</strong> to Spain last year.</em></li></ul><h3>been or gone?</h3><ul><li><strong>been to</strong> = went and came back: <em>I’ve been to Paris three times.</em></li><li><strong>gone to</strong> = went and is still there: <em>She’s gone to Paris</em> (she is in Paris now).</li></ul><h3>Formation tips</h3><p>Past participle = same as Past Simple for regular verbs (-ed) and for most irregular ones? No — many differ! <em>go → went → gone · see → saw → seen · do → did → done · eat → ate → eaten · write → wrote → written · take → took → taken · speak → spoke → spoken · break → broke → broken · choose → chose → chosen.</em> Some stay the same: <em>come → came → come · buy → bought → bought · make → made → made · have → had → had.</em></p>",
      mistakes: [
        { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "‘Yesterday’ is finished time → Past Simple." },
        { wrong: "She has went to work.", right: "She has gone to work.", why: "The past participle of go is gone, not went." },
        { wrong: "I am here since 2020.", right: "I have been here since 2020.", why: "Use the Present Perfect with ‘since’ for a state that started in the past and continues now." },
        { wrong: "He has bought the car for three years.", right: "He has had the car for three years.", why: "‘Buy’ is a one-time action; for a state continuing to now use ‘have’: has had." }
      ],
      moreExamples: [
        { en: "I have just finished my homework.", note: "recent result with just" },
        { en: "She has lived here since 2018.", note: "unfinished time with since" },
        { en: "Have you ever been to Australia?", note: "life experience question" }
      ],
      moreExercises: [
        { q: "I ___ never been to Japan.", hint: "Subject = I.", options: ["have", "has", "am"], answer: 0, why: "With I, use have + past participle." },
        { q: "She ___ just finished her homework.", hint: "Subject = she.", options: ["has", "have", "is"], answer: 0, why: "With she, use has + past participle." },
        { q: "We haven’t seen Tom ___ Monday.", hint: "Starting point.", options: ["for", "since", "from"], answer: 1, why: "Monday is a starting point → since Monday." },
        { q: "___ you ever eaten Thai food?", hint: "Experience question.", options: ["Did", "Have", "Are"], answer: 1, why: "Life experience with ever → Have you ever eaten…?" }
      ]
    },
    g13: {
      table: [
        { form: "Past Continuous — positive", rule: "was / were + verb-ing", example: "I was cooking. They were playing. It was raining." },
        { form: "Past Continuous — negative", rule: "wasn’t / weren’t + verb-ing", example: "She wasn’t listening. We weren’t sleeping." },
        { form: "Past Continuous — question", rule: "Was / Were + subject + verb-ing?", example: "What were you doing at eight? Was he working?" },
        { form: "Interrupted action", rule: "Past Continuous + when + Past Simple", example: "I was having a shower when the phone rang." },
        { form: "Two actions at the same time", rule: "Past Continuous + while + Past Continuous", example: "She was reading while I was cooking." },
        { form: "used to", rule: "used to + base verb — past habit or state, not true now", example: "I used to play football. She used to live in Paris." },
        { form: "used to — negative / question", rule: "didn’t use to · Did … use to …?", example: "He didn’t use to like coffee. Did you use to live here?" }
      ],
      detail: "<h3>Past Continuous: an action in progress in the past</h3><p>We use the Past Continuous to describe something that was happening <strong>around a time in the past</strong>, or as <strong>background</strong> to a shorter event:</p><ul><li><em>At nine o’clock last night, I <strong>was studying</strong>.</em> (in progress at that time)</li><li><em>I <strong>was walking</strong> home when it <strong>started</strong> to rain.</em> (long background action → short event)</li><li><em>While she <strong>was cooking</strong>, the children <strong>were playing</strong>.</em> (two parallel actions)</li><li><em>The sun <strong>was shining</strong> and the birds <strong>were singing</strong>.</em> (setting a scene in a story)</li></ul><h3>Past Continuous or Past Simple?</h3><ul><li>Past Simple = a completed action or a sequence of events: <em>I got up, had breakfast and left.</em></li><li>Past Continuous = an action in progress / not finished: <em>I was having breakfast when the postman knocked.</em></li></ul><p>Some verbs (state verbs) are not used in the continuous form: <em>know, like, love, want, need, believe, understand, be</em>. Say <em>I knew him</em>, not “I was knowing him”.</p><h3>used to: past habits and states</h3><p><strong>used to + base verb</strong> describes something that happened regularly in the past or was true in the past, <strong>but is not true now</strong>:</p><ul><li>Past habit: <em>I <strong>used to play</strong> tennis every Sunday.</em> (Now I don’t.)</li><li>Past state: <em>She <strong>used to have</strong> long hair.</em> · <em>We <strong>used to live</strong> in the countryside.</em></li><li>Negative: <em>He <strong>didn’t use to</strong> eat vegetables.</em> (No -d in ‘use’!)</li><li>Question: <em><strong>Did</strong> you <strong>use to</strong> have a pet?</em> (No -d in ‘use’!)</li></ul><h3>used to, would, be used to</h3><ul><li><strong>would</strong> can describe repeated past actions (not states): <em>Every summer we would visit our grandparents.</em> (NOT “We would have a dog” for state)</li><li><strong>be used to + -ing</strong> = be accustomed to something (present state, not past habit): <em>I am used to getting up early.</em></li></ul>",
      mistakes: [
        { wrong: "While I walked home, it started to rain.", right: "While I was walking home, it started to rain.", why: "‘While’ + background action in progress → Past Continuous." },
        { wrong: "I am used to play football every day when I was a child.", right: "I used to play football every day when I was a child.", why: "Past habit = used to + base verb (no ‘am’)." },
        { wrong: "Did you used to live in Rome?", right: "Did you use to live in Rome?", why: "After did we drop the -d: Did you use to…?" },
        { wrong: "She didn’t used to like coffee.", right: "She didn’t use to like coffee.", why: "After didn’t we use the base form ‘use to’." }
      ],
      moreExamples: [
        { en: "At 8 p.m. last night, we were watching a film.", note: "action in progress at a past time" },
        { en: "I used to be afraid of the dark when I was little.", note: "past state, not true now" },
        { en: "While she was working, I was cleaning the house.", note: "two parallel actions" }
      ],
      moreExercises: [
        { q: "While I ___ dinner, the phone rang.", hint: "Background action in progress.", options: ["was cooking", "cooked", "am cooking"], answer: 0, why: "While + action in progress → Past Continuous." },
        { q: "They ___ to live in Paris, but now they live in Rome.", hint: "Past state that is no longer true.", options: ["used", "use", "using"], answer: 0, why: "used to + base verb: They used to live…" },
        { q: "___ you use to play tennis when you were young?", hint: "Question about a past habit.", options: ["Did", "Do", "Were"], answer: 0, why: "Question: Did you use to…?" },
        { q: "At nine o’clock last night, I ___ TV.", hint: "Action in progress at a past moment.", options: ["watched", "was watching", "watch"], answer: 1, why: "At a specific past moment with an action in progress → was watching." }
      ]
    },
    g14: {
      table: [
        { form: "must", rule: "strong obligation from the speaker / written rules · positive only for obligation", example: "You must wear a seatbelt. Passengers must not smoke." },
        { form: "have to", rule: "obligation from outside (rules, law, other people) · all tenses", example: "I have to wear a uniform. She had to work late. I’ll have to go." },
        { form: "mustn’t", rule: "prohibition — it is not allowed", example: "You mustn’t park here." },
        { form: "don’t have to", rule: "not necessary — you can if you want", example: "You don’t have to come if you’re busy." },
        { form: "should / shouldn’t", rule: "advice or opinion", example: "You should see a doctor. You shouldn’t eat so much sugar." },
        { form: "ought to / had better", rule: "stronger advice; had better = warning of bad result", example: "You ought to apologise. You’d better hurry or you’ll be late." },
        { form: "may / might / could", rule: "possibility (might = less sure)", example: "It may rain later. She might be at home. It could be true." },
        { form: "can / be allowed to · may I?", rule: "permission", example: "Can I go out? May I ask a question? We aren’t allowed to park here." }
      ],
      detail: "<h3>Obligation: must or have to?</h3><ul><li><strong>must</strong> — the speaker feels strongly or reads it in writing: <em>You must call your mother. Applicants must send a CV.</em></li><li><strong>have to</strong> — the rule or situation comes from outside: <em>I have to wear a uniform at work. She has to take medicine.</em></li><li><strong>Past:</strong> only <em>had to</em> works for obligation: <em>Yesterday I had to work late.</em> (must has no past form for obligation)</li><li><strong>Future:</strong> <em>will have to</em> / <em>am going to have to</em>: <em>Next week I’ll have to study a lot.</em></li></ul><h3>mustn’t vs don’t have to</h3><p>This contrast is very important:</p><ul><li><strong>mustn’t</strong> = forbidden, not allowed: <em>You mustn’t smoke in the hospital.</em></li><li><strong>don’t have to</strong> = not necessary, optional: <em>You don’t have to bring food — we have plenty.</em></li></ul><h3>Advice</h3><p><strong>should / shouldn’t</strong> is the most common: <em>You should drink more water.</em> For stronger advice: <em>ought to</em> (more formal) or <em>had better</em> (with a warning): <em>You’d better take an umbrella — it’s going to rain.</em> Negative: <em>had better not</em>: <em>You’d better not be late.</em></p><h3>Possibility</h3><p><strong>may / might / could</strong> (present or future): <em>She might come later.</em> (<em>might</em> often = 50% or less; <em>may</em> slightly more formal). <strong>can</strong> for general possibility: <em>It can be very cold here in winter.</em></p><h3>Permission</h3><ul><li>Informal: <em>Can I…?</em> / <em>Can we…?</em></li><li>More formal: <em>May I…?</em> / <em>Could I…?</em></li><li>Rules: <em>be allowed to</em> / <em>be permitted to</em>: <em>Students are not allowed to use phones in class.</em></li></ul><h3>Modal verb rules</h3><p>Modal verbs are followed by the base verb without <em>to</em>; they never take -s in the third person; questions are made without do/does: <em>Should I go? May I come in? Must we leave now?</em></p>",
      mistakes: [
        { wrong: "You mustn’t to smoke here.", right: "You mustn’t smoke here.", why: "Modal verbs are followed by the base verb without ‘to’." },
        { wrong: "She musts study more.", right: "She should study more.", why: "Modals never take -s; also ‘must study’ is obligation, while advice is ‘should study’." },
        { wrong: "You don’t have to smoke here — it’s forbidden.", right: "You mustn’t smoke here — it’s forbidden.", why: "Prohibition = mustn’t; don’t have to = not necessary." },
        { wrong: "I must to go now.", right: "I must go now.", why: "No ‘to’ after must: must + base verb." }
      ],
      moreExamples: [
        { en: "You mustn’t use your phone in the exam.", note: "prohibition" },
        { en: "It’s a holiday, so we don’t have to get up early.", note: "not necessary" },
        { en: "You’d better see a doctor about that cough.", note: "strong advice with a warning" }
      ],
      moreExercises: [
        { q: "You ___ use your phone in the exam — it’s against the rules.", hint: "Prohibition.", options: ["mustn’t", "don’t have to", "shouldn’t"], answer: 0, why: "Against the rules → prohibition → mustn’t." },
        { q: "It’s Saturday, so I ___ get up early.", hint: "Not necessary.", options: ["don’t have to", "mustn’t", "can’t"], answer: 0, why: "Not necessary → don’t have to." },
        { q: "You look tired. You ___ take a break.", hint: "Advice.", options: ["should", "mustn’t", "can’t"], answer: 0, why: "Advice → should." },
        { q: "She ___ have to work on Sundays.", hint: "Negative with ‘she’.", options: ["don’t", "doesn’t", "isn’t"], answer: 1, why: "With she, use doesn’t have to." }
      ]
    },
    g15: {
      table: [
        { form: "Present Simple", rule: "am / is / are + past participle", example: "English is spoken all over the world. These cakes are made by hand." },
        { form: "Past Simple", rule: "was / were + past participle", example: "The house was built in 1990. The windows were broken." },
        { form: "Present Perfect", rule: "has / have been + past participle", example: "The letter has been sent. All the tickets have been sold." },
        { form: "Future", rule: "will be + past participle", example: "The results will be announced tomorrow." },
        { form: "Modals", rule: "can / must / should + be + past participle", example: "Cars must be parked here. This word can be spelled two ways." },
        { form: "Continuous", rule: "is / are / was / were being + past participle", example: "The road is being repaired at the moment." },
        { form: "Perfect continuous? / Perfect", rule: "has been + p.p. (not ‘been being’)", example: "The problem has been solved." },
        { form: "Infinitive / gerund", rule: "to be + p.p. · being + p.p.", example: "I want to be told the truth. I hate being interrupted." },
        { form: "Agent", rule: "by + person / thing (if important)", example: "The telephone was invented by Alexander Graham Bell." }
      ],
      detail: "<h3>What is the passive and why use it?</h3><p>In an active sentence, the <strong>doer</strong> is the subject: <em>Shakespeare wrote Hamlet.</em> In a passive sentence, the <strong>action/result</strong> is the subject: <em>Hamlet was written by Shakespeare.</em></p><p>We use the passive:</p><ul><li>When the doer is <strong>unknown</strong>: <em>My bike was stolen.</em> (I don’t know who did it)</li><li>When the doer is <strong>obvious or unimportant</strong>: <em>The rubbish is collected every Tuesday.</em></li><li>When we want to focus on the <strong>result or object</strong>: <em>The vaccine was developed in record time.</em></li><li>In <strong>formal, scientific and news writing</strong>: <em>Participants were asked to complete a survey.</em></li></ul><h3>How to change active → passive</h3><ol><li>The object of the active sentence becomes the subject: <em>the mail</em>.</li><li>Put the verb <em>be</em> in the same tense as the active verb, then add the past participle: <em>delivers → is delivered</em>.</li><li>Add <em>by + doer</em> only if it is important: <em>…by the postman</em>.</li></ol><p><strong>Example:</strong> <em>The postman delivers the mail every morning.</em> → <em>The mail is delivered (by the postman) every morning.</em></p><h3>Verbs with two objects</h3><p>With verbs like <em>give, send, offer, tell, teach, show, pay, lend</em>, two passives are possible:</p><ul><li><em>They gave me a prize.</em> → <em>I was given a prize.</em> (person as subject — most natural) / <em>A prize was given to me.</em></li></ul><h3>Prepositional verbs</h3><p>Keep the preposition at the end: <em>The children are looked after by their aunt.</em> · <em>This bed was slept in.</em> · <em>The plan was objected to.</em></p><h3>Verbs that are NEVER passive</h3><p>Intransitive verbs (no object) cannot be passive: <em>happen, occur, arrive, come, go, sleep, die, seem, appear, belong</em>. NOT “The accident was happened” → <em>The accident happened.</em></p><h3>Active or passive? Style tip</h3><p>The passive is not ‘more formal’ or ‘better’ by itself. Choose it when the focus truly belongs on the action/result. Too many passives make your writing vague: <em>It was decided that action would be taken</em> — better: <em>The council decided to act.</em></p>",
      mistakes: [
        { wrong: "The house was build in 1990.", right: "The house was built in 1990.", why: "The past participle of build is built." },
        { wrong: "English is speak in many countries.", right: "English is spoken in many countries.", why: "The past participle of speak is spoken." },
        { wrong: "The accident was happened last night.", right: "The accident happened last night.", why: "‘Happen’ is intransitive and cannot be used in the passive." },
        { wrong: "The letter must sent today.", right: "The letter must be sent today.", why: "Modal passive = modal + be + past participle." }
      ],
      moreExamples: [
        { en: "This bridge was built over a hundred years ago.", note: "past simple passive" },
        { en: "The road is being repaired this week.", note: "present continuous passive" },
        { en: "All the tickets have already been sold.", note: "present perfect passive" }
      ],
      moreExercises: [
        { q: "This bridge ___ in 1920.", hint: "Past simple passive.", options: ["was built", "built", "is built"], answer: 0, why: "Past simple passive: was + past participle." },
        { q: "The road ___ at the moment, so drive carefully.", hint: "Action happening now.", options: ["is repairing", "is being repaired", "repairs"], answer: 1, why: "Present continuous passive: is being repaired." },
        { q: "The letter must ___ today.", hint: "Modal passive.", options: ["be sent", "sent", "send"], answer: 0, why: "Modal passive = must + be + past participle." },
        { q: "The man ___ by the police last night.", hint: "Past simple passive.", options: ["was arrested", "arrested", "is arrested"], answer: 0, why: "Past simple passive: was arrested." }
      ]
    },
    g16: {
      table: [
        { form: "Positive", rule: "If + past simple, would + base verb", example: "If I had more time, I would learn the guitar." },
        { form: "Negative", rule: "If + didn’t + base verb, wouldn’t + base verb", example: "If I didn’t live so far away, I wouldn’t take the bus." },
        { form: "Question", rule: "What would + subject + do + if + past simple?", example: "What would you do if you won the lottery?" },
        { form: "be", rule: "If I / he / she / it were … (formal / standard)", example: "If I were you, I would apologise. If she were here, she would help." },
        { form: "Other modals in the result", rule: "could / might + base verb", example: "If you asked him, he might help you." },
        { form: "wish — present", rule: "I wish + past simple · I wish + could + base verb", example: "I wish I knew her name. I wish I could fly." },
        { form: "wish + would", rule: "I wish + subject + would + base verb — annoyance / wanting change", example: "I wish he would stop calling me. I wish it would stop raining." }
      ],
      detail: "<h3>What is the Second Conditional for?</h3><p>We use it for <strong>imaginary or unlikely situations</strong> in the present or future, and their imagined results:</p><ul><li><em>If I <strong>had</strong> a million dollars, I <strong>would buy</strong> a house on the beach.</em> (I don’t have a million dollars)</li><li><em>If we <strong>lived</strong> closer to school, we <strong>wouldn’t have to</strong> take the bus.</em> (we live far away)</li><li><em>If I <strong>were</strong> you, I <strong>would</strong> talk to her.</em> (advice)</li></ul><h3>Form reminders</h3><ul><li>Use the <strong>past simple</strong> in the if-clause, but it refers to the <strong>present / future</strong>, not the past.</li><li>Use <strong>would + base verb</strong> in the result clause — NOT “will”, NOT “would have”.</li><li>Never put <em>would</em> in the if-clause: NOT “If I would have more time…”.</li><li><strong>was / were</strong>: in formal English, use <em>were</em> for all persons: <em>If I <strong>were</strong> rich…</em> · <em>If he <strong>were</strong> here…</em> In informal speech, “If I was rich…” is common.</li><li>Comma if the if-clause comes first: <em>If it rained, we would stay home.</em> No comma if it comes second: <em>We would stay home if it rained.</em></li></ul><h3>Second Conditional vs First Conditional</h3><ul><li><strong>First</strong> = real possibility: <em>If it <strong>rains</strong> tomorrow, we <strong>will stay</strong> at home.</em> (Maybe it will rain.)</li><li><strong>Second</strong> = unreal / unlikely: <em>If it <strong>rained</strong> every day, we <strong>would</strong> feel miserable.</em> (It doesn’t rain every day.)</li></ul><h3>I wish …</h3><p>We use <strong>wish + past simple</strong> to express a wish about the present — something we would like to be different:</p><ul><li><em>I wish I <strong>knew</strong> her phone number.</em> (I don’t know it)</li><li><em>I wish I <strong>had</strong> more free time.</em> (I don’t have much)</li><li><em>I wish I <strong>could</strong> speak French.</em> (I can’t)</li><li><strong>If only</strong> = stronger wish: <em>If only I <strong>had</strong> more time!</em></li></ul><p>For annoyance or a wish for change, use <strong>wish + would</strong>: <em>I wish you <strong>would</strong> listen to me! · I wish it <strong>would</strong> stop raining.</em> (Not for our own actions: NOT “I wish I would…”)</p><h3>wish or hope?</h3><p><strong>hope</strong> + present / will = something possible: <em>I hope it doesn’t rain tomorrow.</em> <strong>wish</strong> + past = something unreal: <em>I wish it didn’t rain so much here.</em></p>",
      mistakes: [
        { wrong: "If I would have more time, I would help you.", right: "If I had more time, I would help you.", why: "The if-clause uses the past simple; never use ‘would’ in the if-clause." },
        { wrong: "If she would know, she would tell us.", right: "If she knew, she would tell us.", why: "Second Conditional: if + past simple." },
        { wrong: "I wish I can swim.", right: "I wish I could swim.", why: "For a present wish about ability use could." },
        { wrong: "I wish it stops raining.", right: "I wish it would stop raining.", why: "For a wish to change a situation in progress, use wish + would." }
      ],
      moreExamples: [
        { en: "If I had a car, I would drive to the beach every weekend.", note: "imaginary present" },
        { en: "What would you do if you saw a ghost?", note: "imaginary question" },
        { en: "I wish I could play the piano.", note: "present wish with could" }
      ],
      moreExercises: [
        { q: "If I ___ more time, I would learn another language.", hint: "If-clause in the Second Conditional.", options: ["had", "have", "would have"], answer: 0, why: "If + past simple: If I had more time…" },
        { q: "What ___ you do if you saw a snake?", hint: "Result clause.", options: ["will", "would", "did"], answer: 1, why: "Second Conditional result: would + base verb." },
        { q: "I wish I ___ play the piano.", hint: "Wish about ability.", options: ["can", "could", "would"], answer: 1, why: "Wish + could for present ability." },
        { q: "I wish it ___ raining — I want to go out.", hint: "Wish for a change / annoyance.", options: ["stops", "would stop", "stop"], answer: 1, why: "wish + would + base verb for a wish to change." }
      ]
    }
  };

  (window.GRAMMAR || []).forEach(function (g) {
    var d = add[g.id];
    if (!d) return;
    if (d.table) g.table = d.table;
    if (d.detail) g.detail = d.detail;
    if (d.mistakes) g.mistakes = d.mistakes;
    if (d.moreExamples) g.examples = (g.examples || []).concat(d.moreExamples);
    if (d.moreExercises) g.exercises = (g.exercises || []).concat(d.moreExercises);
  });
})();
