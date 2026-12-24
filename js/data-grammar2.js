/* Grammar — part 2 (topics 5–8) */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g05", title: "Present Simple", icon: "⏰", level: "A1", tag: "Very important", color: "#e7e7ff",
    summary: "Talk about routines, habits and facts: I work, she works, do you work?",
    rules: "<p><strong>Positive:</strong> I / you / we / they + verb · he / she / it + verb + <strong>s</strong></p><ul><li>I <strong>play</strong> football. → He <strong>plays</strong> football.</li><li>We <strong>watch</strong> TV. → She <strong>watches</strong> TV.</li><li>I <strong>go</strong> to school. → He <strong>goes</strong> to school.</li></ul><p><strong>Negative:</strong> don’t / doesn’t + base verb</p><ul><li>I <strong>don’t like</strong> coffee.</li><li>She <strong>doesn’t like</strong> coffee. (NO -s on ‘like’!)</li></ul><p><strong>Question:</strong> Do / Does + person + base verb</p><ul><li><strong>Do</strong> you speak English? — Yes, I do.</li><li><strong>Does</strong> he live here? — No, he doesn’t.</li></ul>",
    examples: [
      { en: "I wake up at seven every day.", note: "routine" },
      { en: "My brother studies English.", note: "he → studies (y → ies)" },
      { en: "She doesn’t eat meat.", note: "doesn’t + base verb" },
      { en: "Do they play tennis on Friday?", note: "question with Do" }
    ],
    exercises: [
      { q: "She ___ English every day.", hint: "he / she / it → verb + s", options: ["study", "studies", "studys"], answer: 1, why: "study → studies (y → ies) for she." },
      { q: "He ___ not like fish.", hint: "Negative for he.", options: ["do", "does", "is"], answer: 1, why: "He doesn’t like fish." },
      { q: "___ you play football?", hint: "Question with ‘you’.", options: ["Do", "Does", "Are"], answer: 0, why: "With you / we / they, use Do." },
      { q: "My father ___ in a hospital.", hint: "father → he.", options: ["work", "works", "working"], answer: 1, why: "He works — add -s." },
      { q: "They ___ like coffee.", hint: "Negative for they.", options: ["doesn’t", "isn’t", "don’t"], answer: 2, why: "With they, use don’t." }
    ]
  },
  {
    id: "g06", title: "There is / There are", icon: "📍", level: "A1", tag: "Useful", color: "#dff7ec",
    summary: "Say what exists or what is in a place: There is a book on the table.",
    rules: "<p>We use <strong>there is / there are</strong> to say that something exists or is in a place.</p><ul><li><strong>There is</strong> + one thing: There is a cat in the garden.</li><li><strong>There are</strong> + many things: There are three books on the desk.</li></ul><p><strong>Negative:</strong> There isn’t a pen. / There aren’t any chairs.</p><p><strong>Question:</strong> Is there a bank near here? — Yes, there is. / No, there isn’t.<br>Are there any students? — Yes, there are. / No, there aren’t.</p><p>💡 Don’t confuse with <em>It is</em>: <em>It is a cat</em> (we already know which cat) vs <em>There is a cat</em> (a cat exists somewhere).</p>",
    examples: [
      { en: "There is a phone on the table.", note: "one thing" },
      { en: "There are two windows in my room.", note: "many things" },
      { en: "There isn’t any milk in the fridge.", note: "negative" },
      { en: "Is there a supermarket near here?", note: "question" }
    ],
    exercises: [
      { q: "___ a book on the table.", hint: "One book.", options: ["There is", "There are", "It is"], answer: 0, why: "One thing → There is." },
      { q: "___ five students in the class.", hint: "Five things.", options: ["There is", "There are", "There isn’t"], answer: 1, why: "Many things → There are." },
      { q: "___ any chairs in the room?", hint: "Question, plural.", options: ["Is there", "Are there", "There are"], answer: 1, why: "Plural question → Are there…?" },
      { q: "There ___ not any water in the bottle.", hint: "‘water’ is uncountable → singular.", options: ["is", "are", "am"], answer: 0, why: "Uncountable nouns use ‘is’." },
      { q: "There ___ three cats in the garden.", hint: "Choose positive or negative.", options: ["isn’t", "aren’t", "are"], answer: 2, why: "Positive plural → There are three cats." }
    ]
  },
  {
    id: "g07", title: "Prepositions of Place", icon: "📦", level: "A1", tag: "Words of position", color: "#fff0e8",
    summary: "in, on, under, next to, behind, in front of, between — say where things are.",
    rules: "<ul><li><strong>in</strong> = inside: The keys are <strong>in</strong> the bag.</li><li><strong>on</strong> = on a surface: The book is <strong>on</strong> the table.</li><li><strong>under</strong> = below: The cat is <strong>under</strong> the chair.</li><li><strong>next to</strong> = beside: The bank is <strong>next to</strong> the school.</li><li><strong>behind</strong> = at the back of: The garden is <strong>behind</strong> the house.</li><li><strong>in front of</strong> = before, facing: The car is <strong>in front of</strong> the shop.</li><li><strong>between</strong> = in the middle of two things: The café is <strong>between</strong> the bank and the school.</li></ul><p>Structure: <em>subject + is/are + preposition + place</em></p>",
    examples: [
      { en: "The pen is in my bag.", note: "inside" },
      { en: "The phone is on the table.", note: "on a surface" },
      { en: "The cat is under the bed.", note: "below" },
      { en: "The café is between the bank and the school.", note: "in the middle" }
    ],
    exercises: [
      { q: "The keys are ___ my bag.", hint: "Inside.", options: ["on", "in", "under"], answer: 1, why: "Inside a bag → in." },
      { q: "Your coffee is ___ the table.", hint: "On a surface.", options: ["in", "under", "on"], answer: 2, why: "On a table → on." },
      { q: "The dog is sleeping ___ the chair (below it).", hint: "Below.", options: ["under", "on", "next to"], answer: 0, why: "Below → under." },
      { q: "The pharmacy is ___ the bank and the school.", hint: "In the middle of two places.", options: ["behind", "between", "in front of"], answer: 1, why: "Two things → between." },
      { q: "Sara is sitting ___ me (beside me).", hint: "Beside.", options: ["next to", "on", "in"], answer: 0, why: "Beside → next to." }
    ]
  },
  {
    id: "g08", title: "Can / Can’t", icon: "💪", level: "A1", tag: "Ability", color: "#fff6d9",
    summary: "Say what you are able to do: I can swim. I can’t drive.",
    rules: "<p><strong>can</strong> = to be able to do something. It never changes: can + base verb for ALL persons.</p><ul><li>I <strong>can</strong> swim. / She <strong>can</strong> swim. (NO ‘cans’!)</li><li>He <strong>can’t</strong> drive. (can’t = cannot)</li><li><strong>Can</strong> you help me? — Yes, I can. / No, I can’t.</li></ul><p>We also use <strong>can</strong> to ask for something politely:</p><ul><li><strong>Can I have</strong> a coffee, please?</li><li><strong>Can you repeat</strong> that, please?</li></ul><p>Follow-up: “Can you swim?” answers with <em>can / can’t</em>, never with <em>am / is / are</em>.</p>",
    examples: [
      { en: "I can speak a little English.", note: "ability" },
      { en: "She can’t come today.", note: "negative: can’t" },
      { en: "Can you help me, please?", note: "polite request" },
      { en: "Can I have some water?", note: "asking for something" }
    ],
    exercises: [
      { q: "I ___ swim very fast.", hint: "Ability, positive.", options: ["can", "cans", "to can"], answer: 0, why: "‘can’ never changes: I can swim." },
      { q: "She ___ not drive a car.", hint: "Negative of ‘can’.", options: ["can", "do", "is"], answer: 0, why: "can + not = cannot / can’t." },
      { q: "___ you play the guitar?", hint: "Question with ‘can’.", options: ["Do", "Can", "Are"], answer: 1, why: "Ability question → Can you…?" },
      { q: "He can ___ English.", hint: "After ‘can’, use the base verb.", options: ["speaks", "speaking", "speak"], answer: 2, why: "can + base verb: can speak." },
      { q: "Can I ___ a glass of water, please?", hint: "Polite request.", options: ["have", "has", "having"], answer: 0, why: "Can I have…? is the polite request." }
    ]
  }
]);

/* The first eight grammar topics belong to CEFR A1 */
(window.GRAMMAR || []).forEach(function (g) { if (!g.level) g.level = "A1"; });
