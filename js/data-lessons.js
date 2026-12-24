/* Easy Lessons — part 1 (lessons 1–5) */
window.LESSONS = [
  {
    id: "l01",
    title: "The English Alphabet",
    level: "A0",
    icon: "🔤",
    minutes: 8,
    desc: "Meet all 26 letters and the sound each one makes.",
    intro: "English has 26 letters. Every English word is built from these letters. Learn their names and sounds first — this is the foundation of reading, writing and speaking.",
    blocks: [
      {
        type: "text",
        title: "Why start here?",
        html: "<p>English writing goes from <strong>left to right</strong>. Each letter has a <strong>capital</strong> (big) form and a <strong>small</strong> form: <strong>A a</strong>, <strong>B b</strong>, <strong>C c</strong>.</p><p>There are <strong>5 vowels</strong>: A, E, I, O, U. The other 21 letters are <strong>consonants</strong>. Vowels are the “singing” sounds of English.</p>"
      },
      {
        type: "letters",
        title: "The 26 letters — click a card to hear it",
        words: ["apple", "ball", "cat", "dog", "egg", "fish", "go", "hat", "ice", "jam", "key", "leg", "man", "nose", "orange", "pen", "queen", "red", "sun", "top", "up", "van", "water", "box", "yes", "zoo"]
      },
      {
        type: "examples",
        title: "Say these words out loud",
        items: [
          { en: "A — apple", note: "short ‘a’ sound" },
          { en: "E — egg", note: "short ‘e’ sound" },
          { en: "I — ice", note: "long ‘i’ sound" },
          { en: "O — orange", note: "short ‘o’ sound" },
          { en: "U — up", note: "short ‘u’ sound" }
        ]
      },
      {
        type: "text",
        title: "Capital letters — when do we use them?",
        html: "<ul><li>At the start of a sentence: <strong>T</strong>his is a pen.</li><li>For names of people and places: <strong>A</strong>li, <strong>L</strong>ondon, <strong>E</strong>nglish.</li><li>For the word <strong>I</strong>: <strong>I</strong> am a student.</li><li>For days and months: <strong>M</strong>onday, <strong>J</strong>anuary.</li></ul>"
      },
      {
        type: "note",
        title: "Remember",
        text: "Don’t try to memorise everything at once. Say the alphabet every day for one week and it will feel natural."
      }
    ]
  },
  {
    id: "l02",
    title: "Hello! Greetings & Introductions",
    level: "A0",
    icon: "👋",
    minutes: 10,
    desc: "Say hello, introduce yourself and say goodbye.",
    intro: "In this lesson you will learn the first English words you will ever need: how to greet people, tell them your name, and say goodbye politely.",
    blocks: [
      {
        type: "phrases",
        title: "Greetings — listen and repeat",
        items: [
          { en: "Hello!", note: "A friendly greeting — at any time of day." },
          { en: "Hi!", note: "More informal — for friends and classmates." },
          { en: "Good morning.", note: "Before 12:00 (noon)." },
          { en: "Good afternoon.", note: "From 12:00 to about 18:00." },
          { en: "Good evening.", note: "After about 18:00." },
          { en: "Good night.", note: "When you go to bed or leave at night." }
        ]
      },
      {
        type: "phrases",
        title: "Introducing yourself",
        items: [
          { en: "What is your name?", note: "Ask for someone’s name. (Also: What’s your name?)" },
          { en: "My name is Sara.", note: "Answer with your name." },
          { en: "I am Sara.", note: "Short and simple! (I’m Sara.)" },
          { en: "Nice to meet you.", note: "Say this after you learn a name." },
          { en: "Nice to meet you too.", note: "The answer to ‘Nice to meet you.’" }
        ]
      },
      {
        type: "phrases",
        title: "How are you?",
        items: [
          { en: "How are you?", note: "A friendly question." },
          { en: "I am fine, thank you.", note: "A good, polite answer." },
          { en: "I am good, thanks. And you?", note: "Informal answer and return the question." },
          { en: "Not bad.", note: "Means ‘I am OK.’" }
        ]
      },
      {
        type: "phrases",
        title: "Saying goodbye",
        items: [
          { en: "Goodbye. / Bye.", note: "Goodbye is a little more formal." },
          { en: "See you later!", note: "For friends and classmates." },
          { en: "See you tomorrow.", note: "When you will meet again the next day." },
          { en: "Have a nice day!", note: "A kind wish." },
          { en: "Thank you. / You’re welcome.", note: "Thank you = thanks. You’re welcome = polite answer." }
        ]
      },
      {
        type: "note",
        title: "Practice now",
        text: "Look in a mirror and say: “Hello! My name is ______. Nice to meet you.” Say it three times, a little louder each time."
      }
    ]
  },
  {
    id: "l03",
    title: "Numbers 1–100",
    level: "A0",
    icon: "🔢",
    minutes: 10,
    desc: "Count, say prices, ages, phone numbers and time.",
    intro: "Numbers are everywhere: prices, ages, phone numbers, dates and time. Once you know 1–20, the rest of the numbers are easy to build.",
    blocks: [
      {
        type: "phrases",
        title: "Numbers 1–20",
        items: [
          { en: "one, two, three, four, five", note: "1, 2, 3, 4, 5" },
          { en: "six, seven, eight, nine, ten", note: "6, 7, 8, 9, 10" },
          { en: "eleven, twelve, thirteen", note: "11, 12, 13" },
          { en: "fourteen, fifteen, sixteen", note: "14, 15, 16" },
          { en: "seventeen, eighteen, nineteen", note: "17, 18, 19" },
          { en: "twenty", note: "20" }
        ]
      },
      {
        type: "text",
        title: "Building bigger numbers",
        html: "<p>After 20, say the tens number, then the small number:</p><ul><li>21 = <strong>twenty-one</strong></li><li>35 = <strong>thirty-five</strong></li><li>48 = <strong>forty-eight</strong></li><li>99 = <strong>ninety-nine</strong></li><li>100 = <strong>one hundred</strong></li></ul><p>The tens words are: 20 twenty · 30 thirty · 40 forty (no ‘u’!) · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety.</p>"
      },
      {
        type: "phrases",
        title: "Using numbers in real life",
        items: [
          { en: "I am twenty years old.", note: "Age" },
          { en: "It is five dollars.", note: "Price" },
          { en: "My phone number is 0-7-8-1…", note: "We say each digit separately in phone numbers; 0 is often “oh”." },
          { en: "It is three o’clock.", note: "Time: 3:00" },
          { en: "I have two brothers.", note: "Counting people" }
        ]
      },
      {
        type: "note",
        title: "Mini task",
        text: "Count from 1 to 20 out loud, then count down from 20 to 1. Next, say your age, your house number and your phone number in English."
      }
    ]
  },
  {
    id: "l04",
    title: "To Be: I am, you are, he is",
    level: "A1",
    icon: "🧍",
    minutes: 12,
    desc: "The most important verb in English — ‘to be’.",
    intro: "The verb ‘to be’ (am / is / are) is the most used verb in English. We use it to say who we are, how we feel, where we are, and to describe things.",
    blocks: [
      {
        type: "text",
        title: "The three forms",
        html: "<ul><li><strong>I am</strong> = I’m &nbsp;(only with I)</li><li><strong>You are</strong> = You’re &nbsp;(you, we, they)</li><li><strong>He is</strong> = He’s &nbsp;(he, she, it)</li></ul><p>The full table:</p><ul><li>I <strong>am</strong> happy.</li><li>You <strong>are</strong> my friend.</li><li>He <strong>is</strong> a teacher.</li><li>She <strong>is</strong> a doctor.</li><li>It <strong>is</strong> a cat.</li><li>We <strong>are</strong> students.</li><li>They <strong>are</strong> at home.</li></ul>"
      },
      {
        type: "examples",
        title: "Examples — listen and repeat",
        items: [
          { en: "I am a student.", note: "I’m a student." },
          { en: "She is my sister.", note: "She’s my sister." },
          { en: "We are from Egypt.", note: "We’re from Egypt." },
          { en: "It is a big book.", note: "It’s a big book." },
          { en: "They are very happy.", note: "They’re very happy." }
        ]
      },
      {
        type: "text",
        title: "Negative: add ‘not’",
        html: "<p>To say ‘no’, put <strong>not</strong> after am / is / are:</p><ul><li>I am <strong>not</strong> tired. (I’m not tired.)</li><li>He is <strong>not</strong> a teacher. (He isn’t a teacher.)</li><li>They are <strong>not</strong> at home. (They aren’t at home.)</li></ul>"
      },
      {
        type: "text",
        title: "Questions: put am / is / are first",
        html: "<ul><li><strong>Are</strong> you a student? — Yes, I am. / No, I’m not.</li><li><strong>Is</strong> she your friend? — Yes, she is. / No, she isn’t.</li><li><strong>Is</strong> it cold today? — Yes, it is.</li></ul><p>Short answers always use the same pronoun: <em>Yes, he is.</em> (NOT <em>Yes, he’s.</em>)</p>"
      },
      {
        type: "phrases",
        title: "Useful sentences",
        items: [
          { en: "I am from [your country].", note: "Tell people where you are from." },
          { en: "I am a [student / teacher / engineer].", note: "Your job or role." },
          { en: "He is my best friend.", note: "Talk about people." },
          { en: "Are you OK?", note: "Ask about someone." },
          { en: "I am not sure.", note: "A very useful sentence!" }
        ]
      },
      {
        type: "note",
        title: "Golden rule",
        text: "Never forget the verb ‘to be’ in English: say “I am happy”, NOT “I happy”. Unlike some languages, English always needs am / is / are."
      }
    ]
  },
  {
    id: "l05",
    title: "This, That & Everyday Things",
    level: "A1",
    icon: "🎒",
    minutes: 10,
    desc: "Name things around you and use a / an correctly.",
    intro: "Look around your room. In this lesson you will name everyday things in English and use the little words a and an correctly.",
    blocks: [
      {
        type: "phrases",
        title: "Things around you",
        items: [
          { en: "a book", note: "📕 You read it." },
          { en: "a pen / a pencil", note: "✏️ You write with it." },
          { en: "a table / a chair", note: "🪑 You sit on a chair." },
          { en: "a phone", note: "📱 You call and text with it." },
          { en: "a bag", note: "🎒 You carry books in it." },
          { en: "a bottle of water", note: "💧 You drink from it." },
          { en: "a key", note: "🔑 You open a door with it." },
          { en: "a window / a door", note: "🚪 You walk through a door." }
        ]
      },
      {
        type: "text",
        title: "a or an?",
        html: "<p>Use <strong>a</strong> before a consonant sound, and <strong>an</strong> before a vowel sound (a, e, i, o, u):</p><ul><li><strong>a</strong> book, <strong>a</strong> pen, <strong>a</strong> table</li><li><strong>an</strong> apple, <strong>an</strong> egg, <strong>an</strong> orange, <strong>an</strong> umbrella</li></ul><p>‘a / an’ means <em>one</em> of something, but not a specific one.</p>"
      },
      {
        type: "phrases",
        title: "This / That / These / Those",
        items: [
          { en: "This is a pen.", note: "One thing, near you." },
          { en: "That is a car.", note: "One thing, far from you." },
          { en: "These are my books.", note: "Many things, near you." },
          { en: "Those are my friends.", note: "Many people, far from you." }
        ]
      },
      {
        type: "examples",
        title: "Asking about things",
        items: [
          { en: "What is this?", note: "Ask about something near you." },
          { en: "It is a phone.", note: "Answer with It is / It’s." },
          { en: "What is that?", note: "Ask about something far away." },
          { en: "That is a school.", note: "Answer with That is." },
          { en: "Is this your bag?", note: "Yes, it is. / No, it isn’t." }
        ]
      },
      {
        type: "note",
        title: "Mini task",
        text: "Point at 5 things in your room and say them in English: “This is a ______.” If you don’t know a word, describe its colour: “This is a red thing.”"
      }
    ]
  }
];
