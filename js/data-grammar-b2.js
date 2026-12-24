/* Grammar — CEFR B2 (topics g15–g17) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g15", title: "The Passive Voice", icon: "🏭", level: "B2", tag: "Voice", color: "#dff7ec",
    summary: "Focus on the action and the result instead of the doer: is made, was built, must be worn.",
    rules: "<p><strong>Form:</strong> be (in any tense) + past participle.</p><ul><li>Present simple: <em>English <strong>is spoken</strong> all over the world.</em></li><li>Past simple: <em>The bridge <strong>was built</strong> in 1890.</em></li><li>Present continuous: <em>The road <strong>is being repaired</strong>.</em></li><li>Present perfect: <em>The tickets <strong>have been sold</strong>.</em></li><li>Past perfect: <em>The letter <strong>had been sent</strong> before I called.</em></li><li>Future: <em>The results <strong>will be announced</strong> tomorrow.</em></li><li>Modal: <em>Seatbelts <strong>must be worn</strong>.</em> · <em>It <strong>can be completed</strong> online.</em></li><li>Negative / question: <em>It wasn’t damaged.</em> · <em>Was the email sent?</em></li></ul><p><strong>How to make it:</strong> take the object of the active sentence and make it the subject.</p><ul><li>Active: <em>Scientists discovered a new planet.</em></li><li>Passive: <em>A new planet <strong>was discovered</strong> (by scientists).</em></li></ul><p><strong>When do we use it?</strong></p><ul><li>The doer is unknown: <em>My bike was stolen.</em></li><li>The doer is obvious or unimportant: <em>The thief was arrested.</em></li><li>We want to focus on the result or process: <em>The data were analysed.</em></li><li>In news, science, formal writing and instructions.</li></ul><p>Use <strong>by + doer</strong> only when it matters: <em>The novel was written by a fifteen-year-old student.</em></p><p><strong>Useful passive patterns:</strong> <em>It is said that… · She is expected to… · He is believed to… · This is used to…</em></p>",
    examples: [
      { en: "The new hospital was opened by the mayor last week.", note: "past simple passive" },
      { en: "The results will be published in June.", note: "future passive" },
      { en: "It is said that the company is losing money.", note: "It is said that… = people say that…" },
      { en: "She is expected to arrive at nine.", note: "be expected to" },
      { en: "Paper is made from wood.", note: "made from = completely changed; made of = material still recognisable" },
      { en: "First the beans are picked, then they are washed and dried.", note: "process: present simple passive" }
    ],
    exercises: [
      { q: "The emails ___ sent yesterday morning.", hint: "Past simple passive, plural subject.", options: ["was", "were", "are"], answer: 1, why: "Plural subject + past simple: were + sent." },
      { q: "The road ___ repaired at the moment.", hint: "Present continuous passive.", options: ["is being", "is", "has been"], answer: 0, why: "Present continuous passive = is/are being + past participle." },
      { q: "This form ___ be signed by a parent.", hint: "Obligation in the passive.", options: ["must", "must to", "is must"], answer: 0, why: "Modal + be + past participle: must be signed." },
      { q: "Rewrite in the passive: “They built the school in 1998.”", hint: "Object → subject.", options: ["The school was built in 1998.", "The school is built in 1998.", "The school built in 1998."], answer: 0, why: "Past simple: The school was built in 1998." },
      { q: "___ the parcel delivered this morning?", hint: "Question, singular subject.", options: ["Did", "Was", "Were"], answer: 1, why: "Passive question in the past simple: Was + subject + past participle?" },
      { q: "Choose the correct passive sentence.", hint: "Focus on the result.", options: ["The data was analysed by software.", "The data were analysed by software.", "Software analysed the data was."], answer: 1, why: "‘data’ is plural in formal English: were analysed." }
    ]
  },
  {
    id: "g16", title: "Second Conditional & I wish", icon: "💭", level: "B2", tag: "Conditionals", color: "#e7e7ff",
    summary: "Talk about imaginary situations, unlikely dreams and wishes about the present.",
    rules: "<p><strong>Second Conditional:</strong> If + past simple, would + base verb.</p><ul><li>If I <strong>had</strong> more time, I <strong>would learn</strong> the guitar. (I don’t have time)</li><li>If she <strong>lived</strong> closer, we <strong>would see</strong> her more often.</li><li>If I <strong>were</strong> you, I <strong>would apologise</strong>. (advice)</li><li>Question: <strong>What would you do if</strong> you <strong>saw</strong> a ghost?</li></ul><p>The past form does NOT mean past time — it shows the situation is imaginary or unlikely.</p><p><strong>could / might</strong> can replace would: <em>If we left now, we <strong>could</strong> catch the train.</em> · <em>If you asked him, he <strong>might</strong> agree.</em></p><p>⚠️ Never use <em>would</em> in the if-clause: <em>If I <strong>had</strong> more money…</em> (NOT “If I would have…”).</p><p><strong>I wish / If only</strong> + past simple = wish about the present:</p><ul><li>I <strong>wish I knew</strong> more people here. (I don’t know many)</li><li>I <strong>wish I were</strong> / <strong>was</strong> taller.</li><li><strong>If only</strong> I <strong>could</strong> speak French! (stronger, more emotional)</li><li><strong>I wish + would</strong> = annoyance about someone/something: <em>I wish he <strong>would</strong> stop shouting.</em></li></ul><p><strong>First vs Second:</strong> First = real possibility (<em>If it rains, we’ll stay at home</em>). Second = imaginary or unlikely (<em>If it rained in summer, we’d be surprised</em>).</p>",
    examples: [
      { en: "What would you do if you won the lottery?", note: "imaginary question" },
      { en: "If I won, I would travel around the world.", note: "If + past, would + base verb" },
      { en: "If I were in your position, I’d wait a little longer.", note: "polite advice" },
      { en: "I wish I could stay longer, but I have to go.", note: "wish + could" },
      { en: "I wish it would stop raining.", note: "wish + would (annoyance)" },
      { en: "If only we had more time!", note: "strong wish" }
    ],
    exercises: [
      { q: "If I ___ more time, I would learn the guitar.", hint: "If-clause uses a past form.", options: ["have", "had", "would have"], answer: 1, why: "Second Conditional: If + past simple (had). Never ‘would’ in the if-clause." },
      { q: "What ___ you do if you saw a ghost?", hint: "Main clause with ‘would’.", options: ["will", "would", "did"], answer: 1, why: "would + base verb in the result clause." },
      { q: "If she lived closer, we ___ see her more often.", hint: "Result clause.", options: ["will", "would", "would have"], answer: 1, why: "Second Conditional result: would + base verb." },
      { q: "I wish I ___ more people here. I feel a bit lonely.", hint: "Wish about the present.", options: ["know", "knew", "will know"], answer: 1, why: "I wish + past simple for a present wish: knew." },
      { q: "I wish he ___ calling me at midnight!", hint: "Annoyance about someone.", options: ["stops", "will stop", "would stop"], answer: 2, why: "I wish + would + base verb shows annoyance." },
      { q: "If I ___ you, I would apologise to her.", hint: "Polite advice.", options: ["am", "were", "would be"], answer: 1, why: "If I were you, I would… is the standard advice phrase." }
    ]
  },
  {
    id: "g17", title: "Reported Speech", icon: "🗣️", level: "B2", tag: "Narration", color: "#fff6d9",
    summary: "Tell people what someone said, asked or told you to do.",
    rules: "<p><strong>Tense backshift</strong> (when the reporting verb is past: said, told, asked):</p><ul><li>present simple → past simple: “I <strong>work</strong> here.” → He said he <strong>worked</strong> there.</li><li>present continuous → past continuous: “I<strong>’m leaving</strong>.” → She said she <strong>was leaving</strong>.</li><li>past simple → past perfect: “We <strong>went</strong> to Rome.” → They said they <strong>had been</strong> to Rome.</li><li>present perfect → past perfect: “I<strong>’ve finished</strong>.” → He said he <strong>had finished</strong>.</li><li>will → would · can → could · may → might · must → had to</li></ul><p><strong>Words that change:</strong> I → he/she · we → they · my → his/her · you → me/us · this → that · here → there · now → then · today → that day · tomorrow → the next day · yesterday → the day before · last week → the week before · ago → before.</p><p><strong>say or tell?</strong></p><ul><li><strong>tell + person</strong>: <em>She <strong>told me</strong> that she was tired.</em></li><li><strong>say (+ to + person)</strong>: <em>She <strong>said</strong> that she was tired.</em> · <em>She <strong>said to me</strong> that…</em></li></ul><p><strong>Reported questions</strong> use statement word order — no do/did, no question mark:</p><ul><li>“Where do you live?” → He asked me <strong>where I lived</strong>.</li><li>“Did you like it?” → She asked <strong>if / whether I had liked</strong> it.</li></ul><p><strong>Commands & requests:</strong> tell / ask + person + to + verb:</p><ul><li>“Close the door.” → He told me <strong>to close</strong> the door.</li><li>“Please help me.” → She asked me <strong>to help</strong> her.</li><li>“Don’t wait.” → He told me <strong>not to wait</strong>.</li></ul><p><strong>Reporting verbs:</strong> promise / agree / offer / refuse + to do · advise / warn + person + to do · suggest + -ing · admit / explain / announce + (that) + clause.</p>",
    examples: [
      { en: "“I’m tired.” → He said he was tired.", note: "present → past" },
      { en: "“I’ll call you.” → She said she would call me.", note: "will → would; you → me" },
      { en: "“Where do you live?” → He asked me where I lived.", note: "no do/did in reported questions" },
      { en: "“Did you enjoy it?” → She asked if I had enjoyed it.", note: "yes/no question → if / whether" },
      { en: "“Don’t touch it!” → He warned me not to touch it.", note: "negative command: not to" },
      { en: "“Let’s go to the beach.” → She suggested going to the beach.", note: "suggest + -ing" }
    ],
    exercises: [
      { q: "“I am hungry,” said Tom. → Tom said he ___ hungry.", hint: "Present → past.", options: ["is", "was", "has been"], answer: 1, why: "am → was after a past reporting verb." },
      { q: "“I will help you,” she said. → She said she ___ help me.", hint: "will → ?", options: ["will", "would", "can"], answer: 1, why: "will changes to would in reported speech." },
      { q: "“Where do you work?” → She asked me where I ___.", hint: "Statement word order, no ‘do’.", options: ["work", "worked", "did work"], answer: 1, why: "Present simple → past simple, and no auxiliary do/did." },
      { q: "“Close the window, please.” → He asked me ___ the window.", hint: "ask + person + to…", options: ["close", "to close", "closing"], answer: 1, why: "Requests: ask someone to do something." },
      { q: "“Don’t be late,” she said. → She told me ___ late.", hint: "Negative command.", options: ["not to be", "to not be", "don’t be"], answer: 0, why: "Negative commands: told me not to + verb." },
      { q: "She ___ me that she had lost her phone.", hint: "Which verb needs a person?", options: ["said", "told", "spoke"], answer: 1, why: "tell + person + that-clause; say cannot take a person directly." }
    ]
  }
]);
