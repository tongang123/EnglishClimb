/* Grammar — CEFR B1 (topics g12–g14) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g12", title: "Present Perfect", icon: "🌍", level: "B1", tag: "Tenses", color: "#dff7ec",
    summary: "Connect the past with now: experiences, recent results, unfinished time and how long.",
    rules: "<p><strong>Form:</strong> have / has + past participle.</p><ul><li>I / you / we / they <strong>have</strong> (+ ’ve) · he / she / it <strong>has</strong> (+ ’s)</li><li>Regular participles end in <em>-ed</em>: work → worked · study → studied</li><li>Irregular: be → <strong>been</strong> · go → <strong>gone</strong> · see → <strong>seen</strong> · do → <strong>done</strong> · eat → <strong>eaten</strong> · write → <strong>written</strong> · speak → <strong>spoken</strong> · take → <strong>taken</strong> · break → <strong>broken</strong> · know → <strong>known</strong> · give → <strong>given</strong> · forget → <strong>forgotten</strong> · fly → <strong>flown</strong> · win → <strong>won</strong> · lose → <strong>lost</strong> · make → <strong>made</strong> · buy → <strong>bought</strong></li></ul><p><strong>Negative:</strong> haven’t / hasn’t + past participle — <em>I haven’t finished yet.</em></p><p><strong>Question:</strong> Have / Has + subject + past participle — <em>Have you ever been to London?</em></p><p><strong>Uses:</strong></p><ul><li><strong>Experience</strong> (when? not important): <em>I’ve been to Japan twice.</em> with ever / never</li><li><strong>Recent result</strong> (result now): <em>She has just finished her homework.</em> with just / already / yet / recently</li><li><strong>Unfinished time</strong>: <em>I’ve seen him this morning.</em> · <em>I haven’t seen him today.</em></li><li><strong>How long</strong> (still true now): <em>We have lived here for ten years / since 2015.</em></li></ul><p><strong>for</strong> + period (two years, a long time) · <strong>since</strong> + starting point (2020, Monday, I was a child).</p><p><strong>vs Past Simple:</strong> finished time → past simple: <em>I went to Japan in 2019.</em> · <em>She finished ten minutes ago.</em></p>",
    examples: [
      { en: "Have you ever eaten Thai food?", note: "experience question" },
      { en: "I’ve never been to South America.", note: "never = not at any time" },
      { en: "He has just left the office.", note: "just = a moment ago" },
      { en: "We’ve already seen that film.", note: "already = before now" },
      { en: "I haven’t finished the report yet.", note: "yet = until now (negatives / questions)" },
      { en: "She has worked here since 2021.", note: "since + starting point" }
    ],
    exercises: [
      { q: "I ___ never been to Paris.", hint: "Subject = I.", options: ["have", "has", "am"], answer: 0, why: "With I / you / we / they, use have: I have never been…" },
      { q: "She ___ just finished her homework.", hint: "Subject = she.", options: ["have", "has", "is"], answer: 1, why: "With he / she / it, use has + past participle." },
      { q: "We have lived here ___ 2015.", hint: "2015 is a starting point.", options: ["for", "since", "from"], answer: 1, why: "since + starting point in time; for + period of time." },
      { q: "___ you ever seen a whale?", hint: "Question with ‘you’.", options: ["Did", "Have", "Has"], answer: 1, why: "Experience question: Have you ever + past participle?" },
      { q: "I ___ my keys yesterday, so I can’t open the door.", hint: "‘yesterday’ = finished time.", options: ["have lost", "lost", "lose"], answer: 1, why: "Yesterday is finished time → Past Simple: lost." },
      { q: "Don’t worry — I ___ my homework yet, but I’ll do it now.", hint: "Negative + yet.", options: ["haven’t finished", "didn’t finish", "hasn’t finished"], answer: 0, why: "Negative Present Perfect with I: haven’t + finished; yet goes at the end." }
    ]
  },
  {
    id: "g13", title: "Past Continuous & used to", icon: "📖", level: "B1", tag: "Tenses", color: "#e7e7ff",
    summary: "Describe background actions in the past, interrupted events and past habits.",
    rules: "<p><strong>Past Continuous:</strong> was / were + verb-ing.</p><ul><li>I / he / she / it <strong>was</strong> · you / we / they <strong>were</strong></li><li>I <strong>was watching</strong> TV. · They <strong>were playing</strong> football. · It <strong>was raining</strong>.</li><li>Negative: <strong>wasn’t</strong> / <strong>weren’t</strong> + -ing</li><li>Question: <strong>What were</strong> you <strong>doing</strong>? · <strong>Was</strong> he <strong>working</strong>?</li></ul><p><strong>Spelling:</strong> write → writing · make → making · sit → sitting · run → running · lie → lying.</p><p><strong>Long action + short interruption:</strong> Past Continuous (background) + <em>when</em> + Past Simple (short event).</p><ul><li>I <strong>was walking</strong> home <strong>when</strong> it <strong>started</strong> to rain.</li><li><strong>While</strong> she <strong>was cooking</strong>, the phone <strong>rang</strong>.</li><li>He <strong>fell</strong> asleep <strong>while</strong> he <strong>was reading</strong>.</li></ul><p>Use <strong>while</strong> + the long action (past continuous), and usually <strong>when</strong> + the short action (past simple).</p><p><strong>used to + base verb</strong> = a past habit or state that is not true now:</p><ul><li>I <strong>used to play</strong> football every weekend.</li><li>She <strong>used to live</strong> in the countryside.</li><li>Negative: <strong>didn’t use to</strong> (+ base verb) · Question: <strong>Did</strong> you <strong>use to</strong>…?</li></ul><p>⚠️ Don’t confuse with <em>be used to + -ing</em> (= be accustomed to): <em>I’m used to getting up early.</em></p>",
    examples: [
      { en: "I was walking home when I heard a strange noise.", note: "long action + short interruption" },
      { en: "While we were having dinner, the lights went out.", note: "while + past continuous" },
      { en: "She was talking on the phone and I was cooking.", note: "two long actions together" },
      { en: "I used to play football every weekend.", note: "past habit — not now" },
      { en: "Did you use to have long hair?", note: "question with Did you use to…?" }
    ],
    exercises: [
      { q: "I ___ TV when the phone rang.", hint: "Background action.", options: ["watched", "was watching", "watch"], answer: 1, why: "The long background action uses the Past Continuous: was watching." },
      { q: "We ___ football at five o’clock yesterday afternoon.", hint: "Subject = we.", options: ["was playing", "were playing", "played"], answer: 1, why: "With we/you/they, use were + -ing for an action in progress." },
      { q: "___ she working when you called?", hint: "Question form, subject ‘she’.", options: ["Did", "Was", "Were"], answer: 1, why: "With she, the question is Was she working…?" },
      { q: "While I ___ dinner, the doorbell rang.", hint: "Long action after ‘while’.", options: ["cooked", "was cooking", "am cooking"], answer: 1, why: "While + Past Continuous for the background action." },
      { q: "My father ___ smoke, but he stopped five years ago.", hint: "Past habit, now finished.", options: ["used to", "use to", "is used to"], answer: 0, why: "used to + base verb = a past habit that is no longer true." },
      { q: "He fell asleep ___ he was reading.", hint: "Which word goes with the long action?", options: ["when", "while", "until"], answer: 1, why: "While + Past Continuous for the action in progress." }
    ]
  },
  {
    id: "g14", title: "Modals: Obligation, Advice & Possibility", icon: "🚦", level: "B1", tag: "Modals", color: "#fff6d9",
    summary: "must, have to, should, had better, may, might, could and be allowed to — in the right situation.",
    rules: "<p><strong>Obligation:</strong></p><ul><li><strong>must</strong> = strong obligation from the speaker or a rule: <em>I must call my mother.</em></li><li><strong>have to</strong> = obligation from outside (rules, circumstances): <em>She has to wear a uniform.</em> Past: <em>We had to leave early.</em></li><li><strong>mustn’t</strong> = prohibition (do NOT do it): <em>You mustn’t smoke here.</em></li><li><strong>don’t have to</strong> / <strong>doesn’t have to</strong> = not necessary: <em>You don’t have to come early.</em></li></ul><p><strong>Advice:</strong></p><ul><li><strong>should / shouldn’t</strong> + base verb: <em>You should see a doctor.</em> · <em>You shouldn’t drink so much coffee.</em></li><li><strong>ought to</strong> = same as should (a little more formal)</li><li><strong>had better</strong> + base verb (no “to”) = strong advice, often with a warning: <em>You’d better hurry, or you’ll miss the train.</em> Negative: <em>You’d better not be late.</em></li></ul><p><strong>Ability, permission, possibility:</strong></p><ul><li><strong>can / can’t</strong> = ability, informal permission: <em>Can I borrow your pen?</em></li><li><strong>could</strong> = past ability; polite request: <em>Could you help me?</em></li><li><strong>may</strong> = formal permission or possibility: <em>May I come in? It may rain later.</em></li><li><strong>might</strong> = possibility (less certain): <em>She might be late.</em></li><li><strong>be allowed to</strong> = permission in all tenses: <em>We’ll be allowed to leave early.</em></li></ul><p>⚠️ Modals never add -s and are followed by the base verb: <em>he can swim</em> (NOT “he cans swims”).</p>",
    examples: [
      { en: "You must wear a seatbelt in the car.", note: "obligation / rule" },
      { en: "We had to leave the party early.", note: "past form of have to" },
      { en: "You mustn’t touch that switch.", note: "prohibition" },
      { en: "You don’t have to pay — it’s free.", note: "not necessary" },
      { en: "You should get some rest.", note: "friendly advice" },
      { en: "You’d better book early — it gets busy.", note: "strong advice" },
      { en: "It might snow tonight.", note: "possibility" }
    ],
    exercises: [
      { q: "You ___ smoke in the hospital. It’s against the law.", hint: "Prohibition.", options: ["mustn’t", "don’t have to", "shouldn’t"], answer: 0, why: "mustn’t = it is forbidden. (don’t have to = it’s not necessary)" },
      { q: "It’s free — you ___ pay.", hint: "Not necessary.", options: ["mustn’t", "don’t have to", "can’t"], answer: 1, why: "don’t have to = it’s not necessary." },
      { q: "You look tired. You ___ take a break.", hint: "Advice.", options: ["should", "mustn’t", "had better not"], answer: 0, why: "should = it’s a good idea (advice)." },
      { q: "We ___ leave early yesterday because of the storm.", hint: "Past obligation from circumstances.", options: ["must", "had to", "should"], answer: 1, why: "Past form of have to is had to." },
      { q: "You’d better ___ now, or you’ll miss the bus.", hint: "After had better: base verb.", options: ["to go", "going", "go"], answer: 2, why: "had better + base verb (no ‘to’, no -ing)." },
      { q: "Look at those dark clouds — it ___ rain.", hint: "Possibility, not certain.", options: ["might", "must", "should"], answer: 0, why: "might = it is possible." }
    ]
  }
]);
