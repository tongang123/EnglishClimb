/* Grammar — CEFR A2 (topics g09–g11) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g09", title: "Past Simple", icon: "🕰️", level: "A2", tag: "Tenses", color: "#dff7ec",
    summary: "Talk about finished actions in the past: worked, went, was/were, did.",
    rules: "<p><strong>Regular verbs:</strong> add <em>-ed</em> — work → worked · live → lived · study → studied · stop → stopped.</p><p><strong>Irregular verbs</strong> (common ones): go → went · see → saw · eat → ate · have → had · do → did · make → made · take → took · come → came · get → got · give → gave · buy → bought · say → said · tell → told · know → knew · think → thought · write → wrote · speak → spoke · read → read · leave → left · feel → felt · meet → met · find → found · sleep → slept · drink → drank.</p><p><strong>be:</strong> I / he / she / it <strong>was</strong> · you / we / they <strong>were</strong> · negative wasn’t / weren’t · question <em>Was she…? Were they…?</em></p><p><strong>Negatives:</strong> didn’t + base verb — <em>I didn’t go. She didn’t like it.</em></p><p><strong>Questions:</strong> Did + person + base verb — <em>Did you see him? Where did they go?</em></p><p><strong>Time markers:</strong> yesterday, last night/week/year, two days ago, in 2020, when I was a child.</p>",
    examples: [
      { en: "I went to bed early last night.", note: "go → went" },
      { en: "She didn’t come to the party.", note: "didn’t + base verb" },
      { en: "Did you enjoy the trip?", note: "question with Did" },
      { en: "We were at home all day.", note: "be → were" }
    ],
    exercises: [
      { q: "I ___ to the cinema yesterday.", hint: "‘yesterday’ = past.", options: ["go", "went", "gone"], answer: 1, why: "go → went in the Past Simple." },
      { q: "She ___ TV last night.", hint: "Regular verb + -ed.", options: ["watch", "watched", "watches"], answer: 1, why: "Last night is finished time → watched." },
      { q: "___ you like the film?", hint: "Question in the past.", options: ["Did", "Do", "Were"], answer: 0, why: "Did + base verb: Did you like…?" },
      { q: "We ___ not at school yesterday.", hint: "be, with ‘we’.", options: ["was", "were", "did"], answer: 1, why: "With we/you/they, use were not (weren’t)." },
      { q: "They didn’t ___ the tickets.", hint: "After didn’t: base verb!", options: ["bought", "buy", "buying"], answer: 1, why: "After didn’t we use the base verb: buy." }
    ]
  },
  {
    id: "g10", title: "Comparatives & Superlatives", icon: "⚖️", level: "A2", tag: "Describing", color: "#fff6d9",
    summary: "Compare two things (-er / more) and name the number one (the -est / the most).",
    rules: "<p><strong>Short adjectives:</strong> add <em>-er</em> / <em>the -est</em> — tall → taller → the tallest · nice → nicer → the nicest · big → bigger → the biggest · easy → easier → the easiest.</p><p><strong>Longer adjectives:</strong> use <em>more</em> / <em>the most</em> — expensive → more expensive → the most expensive · interesting → more interesting → the most interesting.</p><p><strong>Irregular:</strong> good → better → the best · bad → worse → the worst · far → further → the furthest.</p><p><strong>Structures:</strong></p><ul><li>comparative + <strong>than</strong>: <em>She is taller than me.</em></li><li><strong>as</strong> + adjective + <strong>as</strong>: <em>He is as fast as his brother.</em></li><li><strong>less</strong> … than: <em>It’s less expensive than I thought.</em></li><li><strong>the</strong> + superlative: <em>It’s the best café in town.</em></li></ul><p>Tip: never use “more” with -er: NOT “more bigger”.</p>",
    examples: [
      { en: "My phone is faster than yours.", note: "fast → faster" },
      { en: "This is the most interesting book I have.", note: "long adjective → the most" },
      { en: "London is bigger than my city.", note: "big → bigger" },
      { en: "She’s as tall as her mother.", note: "equal: as…as" }
    ],
    exercises: [
      { q: "My bag is ___ than yours.", hint: "heavy → ?", options: ["heavy", "heavier", "heaviest"], answer: 1, why: "Consonant + y → ier: heavier." },
      { q: "This is the ___ restaurant in town.", hint: "good → ?", options: ["good", "better", "best"], answer: 2, why: "Superlative of good is the best." },
      { q: "She is as ___ as her sister.", hint: "as + adjective + as.", options: ["tall", "taller", "tallest"], answer: 0, why: "Between as…as we use the base adjective." },
      { q: "Today is ___ than yesterday.", hint: "hot → ?", options: ["hot", "hotter", "hottest"], answer: 1, why: "Short vowel + consonant doubles: hotter." },
      { q: "This phone is ___ expensive than that one.", hint: "Long adjective.", options: ["more", "most", "much"], answer: 0, why: "Long adjectives use more + adjective + than." }
    ]
  },
  {
    id: "g11", title: "Future Forms: will, going to, Present Continuous", icon: "📅", level: "A2", tag: "Tenses", color: "#e7e7ff",
    summary: "Choose the right way to talk about the future: decisions, plans, predictions and arrangements.",
    rules: "<p><strong>will + base verb</strong> — decisions made now, offers, promises, predictions:</p><ul><li><em>I’ll help you.</em> (offer) · <em>I think it will rain.</em> (prediction) · <em>I won’t be late.</em> (promise)</li></ul><p><strong>be going to + base verb</strong> — plans decided before, and predictions from evidence:</p><ul><li><em>We’re going to visit my uncle on Sunday.</em> (a plan)</li><li><em>Look at that boy! He’s going to fall!</em> (we can see it now)</li></ul><p><strong>Present Continuous</strong> — fixed arrangements with time and place:</p><ul><li><em>I’m meeting Sara at six.</em> · <em>They’re flying to Rome on Friday.</em></li></ul><p><strong>Questions:</strong> <em>Will you come? · Are you going to apply? · What time are you leaving?</em></p><p><strong>Time expressions:</strong> tomorrow, tonight, next week, this weekend, in two days, soon. Use <em>on</em> + day, <em>at</em> the weekend, <em>in</em> + month/year.</p>",
    examples: [
      { en: "I’ll answer the phone!", note: "decision made now" },
      { en: "We’re going to buy a new car next year.", note: "plan decided before" },
      { en: "She’s having lunch with her boss on Thursday.", note: "fixed arrangement" },
      { en: "It’s going to snow — look at the sky!", note: "prediction from evidence" }
    ],
    exercises: [
      { q: "Look at those clouds! It ___ rain.", hint: "You can see the evidence now.", options: ["will", "is going to", "is raining"], answer: 1, why: "Evidence in front of us → be going to." },
      { q: "I think she ___ the exam.", hint: "Prediction with ‘I think’.", options: ["will pass", "is passing", "passed"], answer: 0, why: "After ‘I think’ we usually use will for predictions." },
      { q: "Don’t worry — I ___ you with those bags!", hint: "Offer, decided at the moment of speaking.", options: ["will help", "helped", "was helping"], answer: 0, why: "Offers and spontaneous decisions use will." },
      { q: "We ___ dinner with my parents on Friday. It’s in my diary.", hint: "Fixed arrangement.", options: ["will have", "are having", "have"], answer: 1, why: "An arrangement in your diary → present continuous." },
      { q: "I ___ study medicine when I finish school. That’s my plan.", hint: "Plan decided before.", options: ["will", "am going to", "am"], answer: 1, why: "A plan or intention → be going to." }
    ]
  }
]);
