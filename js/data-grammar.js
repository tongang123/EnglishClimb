/* Grammar — part 1 (topics 1–4) */
window.GRAMMAR = [
  {
    id: "g01", title: "The Verb “To Be”", icon: "🧍", level: "A1", tag: "Very important", color: "#e7e7ff",
    summary: "am / is / are — the verb we use to say who we are and how things are.",
    rules: "<p>Use <strong>am</strong> with I, <strong>is</strong> with he / she / it, and <strong>are</strong> with you / we / they.</p><ul><li>I <strong>am</strong> a student. (I’m)</li><li>He <strong>is</strong> my friend. (He’s)</li><li>She <strong>is</strong> a teacher. (She’s)</li><li>It <strong>is</strong> a cat. (It’s)</li><li>You <strong>are</strong> welcome. (You’re)</li><li>We <strong>are</strong> ready. (We’re)</li><li>They <strong>are</strong> at home. (They’re)</li></ul><p><strong>Negative:</strong> add <em>not</em> → I am not / He is not (isn’t) / They are not (aren’t).</p><p><strong>Question:</strong> put am / is / are first → <em>Are you OK? Is she a doctor?</em></p>",
    examples: [
      { en: "I am happy today.", note: "I’m happy today." },
      { en: "She is not at school.", note: "She isn’t at school." },
      { en: "Are they your friends?", note: "Yes, they are." },
      { en: "It is not cold.", note: "It isn’t cold." }
    ],
    exercises: [
      { q: "I ___ a student.", hint: "Which form goes with ‘I’?", options: ["am", "is", "are"], answer: 0, why: "With ‘I’ we always use ‘am’." },
      { q: "She ___ my sister.", hint: "Which form goes with ‘she’?", options: ["am", "is", "are"], answer: 1, why: "With he / she / it we use ‘is’." },
      { q: "They ___ at home.", hint: "Which form goes with ‘they’?", options: ["am", "is", "are"], answer: 2, why: "With you / we / they we use ‘are’." },
      { q: "___ you a teacher?", hint: "Make a question.", options: ["Am", "Is", "Are"], answer: 2, why: "Question form with ‘you’ → Are you…?" },
      { q: "He ___ not tired.", hint: "Choose the negative.", options: ["am", "is", "are"], answer: 1, why: "He is not (isn’t) tired." }
    ]
  },
  {
    id: "g02", title: "Subject Pronouns", icon: "🙋", level: "A0", tag: "Basics", color: "#dff7ec",
    summary: "I, you, he, she, it, we, they — the small words that replace names.",
    rules: "<p>Instead of repeating a name, we use a pronoun:</p><ul><li><strong>I</strong> = the person speaking (always a capital letter!)</li><li><strong>you</strong> = the person you speak to (one or many)</li><li><strong>he</strong> = a man or boy</li><li><strong>she</strong> = a woman or girl</li><li><strong>it</strong> = a thing, an animal or a place</li><li><strong>we</strong> = I + other people</li><li><strong>they</strong> = other people or things</li></ul><p>Example: <em>Sara is my friend. <strong>She</strong> is a doctor.</em> (NOT: <em>Sara is my friend. Sara is a doctor.</em> — it sounds repetitive.)</p>",
    examples: [
      { en: "Ali is my brother. He is ten.", note: "Ali → he" },
      { en: "My mother is at work. She is busy.", note: "my mother → she" },
      { en: "The book is new. It is on the table.", note: "the book → it" },
      { en: "My parents are here. They are happy.", note: "my parents → they" }
    ],
    exercises: [
      { q: "My father is a doctor. ___ works in a hospital.", hint: "Father → ?", options: ["He", "She", "It"], answer: 0, why: "‘My father’ is a man → He." },
      { q: "The cat is sleeping. ___ is on the sofa.", hint: "A cat is an animal.", options: ["He", "She", "It"], answer: 2, why: "For an animal or thing, use ‘It’." },
      { q: "Sara and I are students. ___ study English.", hint: "Sara + I = ?", options: ["They", "We", "You"], answer: 1, why: "‘Sara and I’ = we." },
      { q: "My sister and my brother are at school. ___ are happy.", hint: "Two people → plural.", options: ["He", "It", "They"], answer: 2, why: "More than one person → They." },
      { q: "___ am from Egypt.", hint: "Who is speaking?", options: ["I", "You", "She"], answer: 0, why: "The speaker uses ‘I’." }
    ]
  },
  {
    id: "g03", title: "a / an / the", icon: "📎", level: "A1", tag: "Small words", color: "#fff0e8",
    summary: "The little words we put before nouns — and when to use each one.",
    rules: "<p><strong>a / an</strong> = one of many (not specific):</p><ul><li><strong>a</strong> + consonant sound: a book, a pen, a car</li><li><strong>an</strong> + vowel sound (a, e, i, o, u): an apple, an egg, an orange, an umbrella, an hour</li></ul><p><strong>the</strong> = a specific thing that we both know:</p><ul><li>Close the door, please. (the door in this room)</li><li>The book on the table is mine.</li></ul><p><strong>No article</strong> with: names (Ali), countries (Egypt), languages (English), meals (breakfast), and plural general things (I like apples).</p>",
    examples: [
      { en: "I have a pen.", note: "one pen, not specific" },
      { en: "She eats an apple every day.", note: "vowel sound → an" },
      { en: "The pen is on the desk.", note: "we know which pen" },
      { en: "I like music.", note: "general idea → no article" }
    ],
    exercises: [
      { q: "I have ___ orange.", hint: "‘orange’ starts with a vowel sound.", options: ["a", "an", "the"], answer: 1, why: "Vowel sound → an orange." },
      { q: "She is ___ teacher.", hint: "One teacher, not a specific one.", options: ["a", "an", "the"], answer: 0, why: "Consonant sound, general → a teacher." },
      { q: "___ sun is hot.", hint: "There is only one sun.", options: ["A", "An", "The"], answer: 2, why: "Only one sun → the sun." },
      { q: "I eat ___ egg for breakfast.", hint: "‘egg’ starts with a vowel sound.", options: ["a", "an", "the"], answer: 1, why: "Vowel sound → an egg." },
      { q: "Close ___ door, please.", hint: "A specific door in this room.", options: ["a", "an", "the"], answer: 2, why: "A specific door → the door." }
    ]
  },
  {
    id: "g04", title: "Plural Nouns", icon: "🔢", level: "A1", tag: "Basics", color: "#fff6d9",
    summary: "How to make one thing into many: book → books, box → boxes, child → children.",
    rules: "<p>To make most nouns plural, add <strong>-s</strong>: book → books, pen → pens, cat → cats.</p><p>Add <strong>-es</strong> after -s, -sh, -ch, -x: bus → buses, watch → watches, box → boxes.</p><p>If a noun ends in consonant + y, change y → <strong>ies</strong>: city → cities, baby → babies.</p><p>Some are irregular — learn them as words:</p><ul><li>man → <strong>men</strong>, woman → <strong>women</strong></li><li>child → <strong>children</strong>, person → <strong>people</strong></li><li>foot → <strong>feet</strong>, tooth → <strong>teeth</strong></li><li>fish → <strong>fish</strong> (no change!)</li></ul>",
    examples: [
      { en: "one book → two books", note: "regular: + s" },
      { en: "one watch → three watches", note: "-ch: + es" },
      { en: "one city → many cities", note: "consonant + y → ies" },
      { en: "one child → four children", note: "irregular" }
    ],
    exercises: [
      { q: "one pen → two ___", hint: "Regular noun.", options: ["pens", "penses", "penes"], answer: 0, why: "Just add -s: pens." },
      { q: "one box → three ___", hint: "Ends in -x.", options: ["boxs", "boxes", "boxies"], answer: 1, why: "After -x, add -es: boxes." },
      { q: "one baby → two ___", hint: "Consonant + y.", options: ["babys", "babyes", "babies"], answer: 2, why: "Change y → ies: babies." },
      { q: "one child → many ___", hint: "Irregular!", options: ["childs", "children", "childes"], answer: 1, why: "Irregular plural: children." },
      { q: "one man → two ___", hint: "Irregular!", options: ["mans", "men", "mens"], answer: 1, why: "Irregular plural: men." }
    ]
  }
];
