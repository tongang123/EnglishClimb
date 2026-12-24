/* Book — six short stories & dialogues for beginners */
window.BOOK = [
  {
    id: "c1", title: "My First Day", icon: "🏫", level: "A0", pages: 1,
    summary: "Omar’s first day at a new school — and the friend he makes there.",
    lines: [
      { text: "Hello! My name is Omar. I am nineteen years old." },
      { text: "I am from Egypt. I am a student at a small school in Cairo." },
      { text: "Today is my first day. The school is near my house, so I walk there every day." },
      { text: "I am a little nervous. I walk to the school and go to my classroom." },
      { who: "Teacher", text: "Good morning! What is your name?" },
      { who: "Omar", text: "My name is Omar. I am new here." },
      { who: "Teacher", text: "Welcome, Omar! This is your class. Sit here, please." },
      { text: "Next to me, a boy smiles. He says, “Hi! I am Adam. Nice to meet you.”" },
      { who: "Omar", text: "Nice to meet you too, Adam!" },
      { text: "Now I am not nervous. I am happy. I have a new friend and an English class!" }
    ],
    vocab: [
      { w: "nervous", m: "worried and a little afraid" },
      { w: "classroom", m: "a room where students learn" },
      { w: "new", m: "not old; recently arrived" },
      { w: "next to", m: "beside" },
      { w: "walk", m: "to go on foot" },
      { w: "welcome", m: "a kind word you say to a guest" }
    ],
    quiz: [
      { q: "Where is Omar from?", options: ["Egypt", "England", "Morocco"], answer: 0, why: "He says, “I am from Egypt.”" },
      { q: "Why does Omar walk to school?", options: ["He likes walking", "The school is near his house", "The bus is late"], answer: 1, why: "“The school is near my house, so I walk there.”" },
      { q: "How does Omar feel at the end?", options: ["Nervous", "Sad", "Happy"], answer: 2, why: "“Now I am not nervous. I am happy.”" }
    ]
  },
  {
    id: "c2", title: "My Family", icon: "👨‍👩‍👧", level: "A0", pages: 1,
    summary: "Layla introduces the six people in her family.",
    lines: [
      { text: "Hello! I am Layla. I am fifteen years old. I live in Morocco with my family." },
      { text: "My family is not very big. There are six people in my family." },
      { text: "My father is a teacher. He works in a school. He likes books and tea." },
      { text: "My mother is a nurse. She works in a hospital. She is very kind." },
      { text: "I have one brother and one sister. My brother is eight. His name is Sami. He likes football and cats." },
      { text: "My sister is twelve. Her name is Nada. She loves music and drawing." },
      { text: "My grandmother lives with us too. She tells us nice stories in the evening." },
      { text: "We are not rich, but we are happy. I love my family very much." }
    ],
    vocab: [
      { w: "nurse", m: "a person who helps sick people in a hospital" },
      { w: "kind", m: "nice and friendly to other people" },
      { w: "lives", m: "has a home in a place" },
      { w: "rich", m: "having a lot of money" },
      { w: "stories", m: "things that happen, real or made up" },
      { w: "drawing", m: "making pictures with a pencil or pen" }
    ],
    quiz: [
      { q: "What is Layla’s mother’s job?", options: ["A teacher", "A nurse", "A doctor"], answer: 1, why: "“My mother is a nurse.”" },
      { q: "Who is Nada?", options: ["Layla’s sister", "Layla’s mother", "Layla’s friend"], answer: 0, why: "“My sister is twelve. Her name is Nada.”" },
      { q: "Where does the grandmother live?", options: ["In a hospital", "In a big house", "With Layla’s family"], answer: 2, why: "“My grandmother lives with us too.”" }
    ]
  },
  {
    id: "c3", title: "A Day in My Life", icon: "⏰", level: "A1", pages: 1,
    summary: "From waking up at six to sleeping at ten — a simple daily routine.",
    lines: [
      { text: "Every morning I wake up at six o’clock. I brush my teeth and wash my face." },
      { text: "I eat breakfast with my family. We usually have bread, eggs and tea." },
      { text: "At seven, I go to school by bus. School starts at eight." },
      { text: "I study many subjects: English, maths, science and history. My favourite subject is English." },
      { text: "At four o’clock I come home. I do my homework and then I help my mother." },
      { text: "In the evening, I read a book or watch a little TV. Sometimes I play football with my friends." },
      { text: "I go to bed at ten. Before I sleep, I study English for ten minutes." },
      { text: "I like my day. It is simple, but it is good." }
    ],
    vocab: [
      { w: "usually", m: "most of the time" },
      { w: "starts", m: "begins" },
      { w: "subjects", m: "things you study at school" },
      { w: "favourite", m: "the one you like best" },
      { w: "homework", m: "school work you do at home" },
      { w: "sometimes", m: "on some days, not every day" },
      { w: "simple", m: "easy, not complicated" }
    ],
    quiz: [
      { q: "What time does the writer wake up?", options: ["At seven", "At six", "At eight"], answer: 1, why: "“I wake up at six o’clock.”" },
      { q: "What is the writer’s favourite subject?", options: ["Maths", "History", "English"], answer: 2, why: "“My favourite subject is English.”" },
      { q: "How does the writer go to school?", options: ["By bus", "On foot", "By car"], answer: 0, why: "“I go to school by bus.”" }
    ]
  },
  {
    id: "c4", title: "At the Market", icon: "🛒", level: "A1", pages: 1,
    summary: "Sami and his father buy apples, bread and cheese on Saturday morning.",
    lines: [
      { text: "Every Saturday, Sami goes to the market with his father." },
      { who: "Sami", text: "Look, Dad! The apples are red and beautiful." },
      { who: "Father", text: "Yes, they are. Do you want some apples?" },
      { who: "Sami", text: "Yes, please. Can we buy some bread too?" },
      { who: "Father", text: "Of course. The bread is over there, next to the cheese." },
      { who: "Sami", text: "How much are the apples?" },
      { who: "Seller", text: "Two kilos are three dollars." },
      { who: "Father", text: "Here you are. And we would like some bread and some cheese, please." },
      { who: "Seller", text: "Here you are. That is eight dollars in total. Thank you!" },
      { who: "Sami", text: "Thank you! I love Saturday mornings." }
    ],
    vocab: [
      { w: "market", m: "a place where people buy and sell food and things" },
      { w: "kilo", m: "a measure of weight: 1000 grams" },
      { w: "seller", m: "a person who sells things" },
      { w: "of course", m: "yes, certainly" },
      { w: "total", m: "the full price or amount" },
      { w: "buy", m: "to get something by paying money" }
    ],
    quiz: [
      { q: "What do Sami and his father buy?", options: ["Apples, bread and cheese", "Milk and eggs", "Fish and rice"], answer: 0, why: "They buy apples, then bread and cheese." },
      { q: "How much are two kilos of apples?", options: ["Eight dollars", "Three dollars", "Two dollars"], answer: 1, why: "The seller says, “Two kilos are three dollars.”" },
      { q: "When does Sami go to the market?", options: ["Every Sunday", "Every Friday evening", "Every Saturday"], answer: 2, why: "“Every Saturday, Sami goes to the market…”" }
    ]
  },
  {
    id: "c5", title: "The Lost Cat", icon: "🐱", level: "A1", pages: 2,
    summary: "Where is Mimi? Lina and Karim look for the little grey cat.",
    lines: [
      { text: "Lina has a small grey cat. His name is Mimi. He is two years old and he loves milk." },
      { text: "One evening, Lina comes home from school and looks for Mimi. He is not in the house." },
      { who: "Lina", text: "Mimi! Mimi!" },
      { text: "But the cat does not come. Lina is very sad." },
      { text: "She looks under the bed and behind the door, but Mimi is not there." },
      { text: "Then her brother, Karim, has an idea." },
      { who: "Karim", text: "Mimi likes warm places. Let’s look in the kitchen!" },
      { text: "They go to the kitchen. Yes! Mimi is sleeping in a basket, next to the warm oven." },
      { text: "Lina picks him up and smiles." },
      { who: "Lina", text: "Oh, Mimi! You are a naughty cat!" },
      { text: "Mimi opens one eye, drinks his milk, and goes back to sleep." }
    ],
    vocab: [
      { w: "sleeping", m: "resting with your eyes closed" },
      { w: "grey", m: "the colour between black and white" },
      { w: "looks for", m: "tries to find" },
      { w: "behind", m: "at the back of something" },
      { w: "warm", m: "a little hot, in a nice way" },
      { w: "basket", m: "a container made of thin wood or plastic" },
      { w: "oven", m: "the hot part of a kitchen where you cook" },
      { w: "naughty", m: "behaving a little badly, but in a funny way" }
    ],
    quiz: [
      { q: "What colour is Mimi?", options: ["Black", "Grey", "White"], answer: 1, why: "“Lina has a small grey cat.”" },
      { q: "Where is Mimi sleeping?", options: ["Under the bed", "Behind the door", "In a basket next to the oven"], answer: 2, why: "“Mimi is sleeping in a basket, next to the warm oven.”" },
      { q: "Who is Karim?", options: ["Lina’s brother", "Lina’s father", "Lina’s friend"], answer: 0, why: "“Then her brother, Karim, has an idea.”" }
    ]
  },
  {
    id: "c6", title: "A New Friend", icon: "💬", level: "A1", pages: 1,
    summary: "Lucy is new in Cairo. Her classmate Ahmed says hello — and a friendship starts.",
    lines: [
      { text: "Lucy is a new student at a school in Cairo. Ahmed is her classmate." },
      { who: "Ahmed", text: "Hi! You are new here, right? I’m Ahmed." },
      { who: "Lucy", text: "Hello, Ahmed. Yes, I’m Lucy. I’m from England. Nice to meet you." },
      { who: "Ahmed", text: "Nice to meet you too. How do you like Egypt?" },
      { who: "Lucy", text: "I love it! The people are very friendly. But the weather is very hot!" },
      { who: "Ahmed", text: "Yes, it is hot in summer. Can you speak Arabic?" },
      { who: "Lucy", text: "Not yet. I can say “shukran” — thank you!" },
      { who: "Ahmed", text: "That’s very good! I can speak a little English, and you can help me." },
      { who: "Lucy", text: "Great idea! And you can teach me Arabic." },
      { who: "Ahmed", text: "Perfect. We can study together every Tuesday. See you tomorrow, Lucy!" },
      { who: "Lucy", text: "See you, Ahmed! Goodbye!" }
    ],
    vocab: [
      { w: "classmate", m: "a student in the same class as you" },
      { w: "friendly", m: "kind and nice to other people" },
      { w: "weather", m: "sun, rain, wind and temperature outside" },
      { w: "Arabic", m: "the language of Egypt and many other countries" },
      { w: "not yet", m: "not now, but maybe later" },
      { w: "together", m: "with each other" },
      { w: "teach", m: "to help someone learn something" }
    ],
    quiz: [
      { q: "Where is Lucy from?", options: ["Egypt", "England", "Morocco"], answer: 1, why: "“I’m from England.”" },
      { q: "What can Lucy say in Arabic?", options: ["Hello", "Goodbye", "Shukran"], answer: 2, why: "She can say “shukran” — thank you." },
      { q: "When do they plan to study together?", options: ["Every Tuesday", "Every Saturday", "Every morning"], answer: 0, why: "“We can study together every Tuesday.”" }
    ]
  }
];
