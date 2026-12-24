/* Grammar — new topics part A (g24–g28): A1/A2 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g24", title: "Present Continuous", icon: "🏃", level: "A1", tag: "Tenses", color: "#e7e7ff",
    summary: "Actions happening now, temporary situations and fixed future plans: I am working, she is reading, are they coming?",
    rules: "<p><strong>Form:</strong> am / is / are + verb + <strong>-ing</strong>.</p><ul><li>I <strong>am</strong> (= I’m) <strong>working</strong>.</li><li>He / she / it <strong>is</strong> (= he’s) <strong>working</strong>.</li><li>You / we / they <strong>are</strong> (= you’re) <strong>working</strong>.</li></ul><p><strong>Negative:</strong> am not / isn’t / aren’t + -ing — <em>She isn’t sleeping.</em></p><p><strong>Question:</strong> Am / Is / Are + person + -ing? — <em>Are you listening? Is he coming?</em></p><p><strong>Spelling:</strong> work → working · make → making (drop e) · run → running (double consonant) · lie → lying (ie → y).</p><p><strong>Use it for:</strong> actions happening now (<em>Look! It’s raining.</em>), temporary situations (<em>I’m staying with my aunt this week.</em>), changing situations (<em>Your English is getting better.</em>) and fixed future arrangements (<em>We’re meeting at six.</em>).</p><p><strong>Not usually with:</strong> like, love, want, know, understand, believe, need — say <em>I know</em>, not “I am knowing”.</p>",
    table: [
      { form: "Positive", rule: "am / is / are + verb-ing", example: "I am reading. She is cooking. They are playing." },
      { form: "Negative", rule: "am not / isn’t / aren’t + verb-ing", example: "I’m not sleeping. He isn’t working. We aren’t watching TV." },
      { form: "Question", rule: "Am / Is / Are + subject + verb-ing?", example: "Are you listening? Is she coming? What are they doing?" },
      { form: "Short answers", rule: "Yes, I am. / No, she isn’t.", example: "“Is it raining?” — “Yes, it is.”" },
      { form: "Spelling", rule: "drop -e · double consonant · ie → y", example: "make → making · sit → sitting · lie → lying" }
    ],
    detail: "<h3>When do we use the Present Continuous?</h3><ul><li><strong>Now, at this moment:</strong> <em>Please be quiet — the baby is sleeping.</em></li><li><strong>Around now, these days (temporary):</strong> <em>I’m reading a really good book at the moment.</em></li><li><strong>Changing situations:</strong> <em>The weather is getting warmer.</em> · <em>My English is improving.</em></li><li><strong>Fixed future arrangements:</strong> <em>We’re flying to Rome on Friday.</em> (the ticket is booked)</li><li><strong>Annoying repeated actions with <em>always</em>:</strong> <em>He’s always losing his keys!</em></li></ul><h3>Present Simple or Present Continuous?</h3><p>Use the <strong>Present Simple</strong> for routines, habits and facts: <em>I usually go to work by bus. Water boils at 100°C.</em> Use the <strong>Present Continuous</strong> for things happening now or around now: <em>Today I’m going to work by taxi because the buses are on strike.</em></p><h3>Signal words</h3><p><strong>now, right now, at the moment, today, this week, these days, look!, listen!</strong> — <em>Listen! Someone is knocking at the door.</em></p><h3>Verbs we usually don’t put in the -ing form</h3><p>Verbs of feeling, thinking and possession: <em>like, love, hate, want, need, know, understand, believe, remember, prefer, have</em> (= possess). Say <em>I want a coffee</em> (NOT “I am wanting”). In informal English you may hear <em>I’m loving it!</em>, but in exams and careful writing use <em>I love it</em>.</p>",
    mistakes: [
      { wrong: "She is work now.", right: "She is working now.", why: "After am / is / are we need the -ing form: is working." },
      { wrong: "I am know the answer.", right: "I know the answer.", why: "‘Know’ is a state verb — don’t use it in the continuous form." },
      { wrong: "What you are doing?", right: "What are you doing?", why: "In questions the auxiliary (are) comes before the subject (you)." },
      { wrong: "They are haveing dinner.", right: "They are having dinner.", why: "Drop the final -e before -ing: have → having." }
    ],
    examples: [
      { en: "Look! It is raining outside.", note: "happening now" },
      { en: "I am staying with my grandparents this week.", note: "temporary situation" },
      { en: "She is meeting her teacher at four.", note: "fixed future arrangement" },
      { en: "They aren’t watching TV right now.", note: "negative" },
      { en: "What are you doing at the moment?", note: "question" },
      { en: "My brother is getting taller every year.", note: "changing situation" }
    ],
    exercises: [
      { q: "Look! The baby ___ now.", hint: "Action happening at this moment.", options: ["sleeps", "is sleeping", "sleep"], answer: 1, why: "‘Look!’ and ‘now’ show an action happening now → is sleeping." },
      { q: "She ___ not working today.", hint: "Negative with ‘she’.", options: ["is", "are", "does"], answer: 0, why: "With she, use is + not: She isn’t working today." },
      { q: "___ you listening to me?", hint: "Question with ‘you’.", options: ["Do", "Are", "Is"], answer: 1, why: "Question form: Are you + -ing?" },
      { q: "They ___ playing football at the moment.", hint: "Subject = they.", options: ["is", "are", "do"], answer: 1, why: "With they, use are + -ing." },
      { q: "My father is ___ dinner in the kitchen.", hint: "After ‘is’, use -ing.", options: ["cook", "cooking", "cooks"], answer: 1, why: "After is, use the -ing form: is cooking." },
      { q: "What ___ she doing right now?", hint: "Question with ‘she’.", options: ["is", "are", "does"], answer: 0, why: "Question with she: Is she…? → What is she doing?" },
      { q: "We usually go to school by bus, but today we ___ walking.", hint: "Subject = we, today.", options: ["is", "am", "are"], answer: 2, why: "With we, use are + -ing: we are walking today." },
      { q: "I ___ reading a very good book this week.", hint: "Subject = I.", options: ["am", "is", "are"], answer: 0, why: "With I, use am + -ing." },
      { q: "Be quiet! The students ___ an exam.", hint: "Happening now.", options: ["take", "are taking", "takes"], answer: 1, why: "An action happening now → are taking." },
      { q: "He is ___ his homework in his room.", hint: "After ‘is’, use -ing.", options: ["do", "doing", "does"], answer: 1, why: "After is we use the -ing form: doing." }
    ]
  },
  {
    id: "g25", title: "Possessives: my, mine & ’s", icon: "🔑", level: "A1", tag: "Basics", color: "#dff7ec",
    summary: "Say who something belongs to: my book, mine, Sara’s bag, the door of the car and Whose…?",
    rules: "<p><strong>Possessive adjectives</strong> come before a noun: <em>my book, your pen, his car, her bag, its tail, our house, their school</em>.</p><p><strong>Possessive pronouns</strong> replace the noun — no noun after them: <em>mine, yours, his, hers, ours, theirs</em>.</p><ul><li>This is <strong>my</strong> phone. → This phone is <strong>mine</strong>.</li><li>Is that <strong>your</strong> seat? → Is that seat <strong>yours</strong>?</li><li>her bag → the bag is <strong>hers</strong> (no apostrophe!)</li></ul><p><strong>’s</strong> shows possession for people, animals and some time words: <em>Sara’s book · my mother’s car · the dog’s food · today’s lesson</em>.</p><p>For things, use <strong>of</strong>: <em>the door of the car</em> (or <em>the car door</em>), <em>the end of the film</em>.</p><p><strong>Whose?</strong> asks about the owner: <em>Whose bag is this? — It’s Ali’s.</em></p><p>⚠️ <strong>its</strong> = belonging to it; <strong>it’s</strong> = it is. <strong>her</strong> = possessive; <strong>she’s</strong> = she is.</p>",
    table: [
      { form: "Possessive adjective", rule: "my · your · his · her · its · our · their + noun", example: "This is her bag." },
      { form: "Possessive pronoun", rule: "mine · yours · his · hers · ours · theirs (no noun)", example: "This bag is hers." },
      { form: "’s", rule: "person / animal / time + ’s + thing", example: "Sara’s bike · the dog’s tail · yesterday’s news" },
      { form: "Plural ending in -s", rule: "plural + ’", example: "my parents’ house · the students’ books" },
      { form: "of", rule: "thing + of + thing", example: "the door of the car · the end of the film" },
      { form: "Question", rule: "Whose + noun + is this / are these?", example: "Whose pen is this? — It’s Tom’s." }
    ],
    detail: "<h3>Adjective or pronoun?</h3><p>A possessive <strong>adjective</strong> always needs a noun after it: <em>my keys</em>. A possessive <strong>pronoun</strong> stands alone: <em>The keys are mine.</em> Never write “mine keys” or “the keys are my”.</p><h3>Watch these pairs</h3><ul><li><strong>its</strong> / <strong>it’s</strong>: <em>The cat licked its paw.</em> (belonging to it) vs <em>It’s cold today.</em> (= it is)</li><li><strong>her</strong> / <strong>she’s</strong>: <em>I like her bag.</em> vs <em>She’s my sister.</em></li><li><strong>their</strong> / <strong>there</strong> / <strong>they’re</strong>: <em>their house</em> (belongs to them) · <em>there</em> (place) · <em>they’re</em> (= they are)</li><li><strong>your</strong> / <strong>you’re</strong>: <em>your coat</em> vs <em>You’re late.</em></li></ul><h3>’s or s’?</h3><p>For a singular person, add <strong>’s</strong>: <em>my brother’s room</em>. For a plural ending in -s, add only an apostrophe: <em>my parents’ room</em>. For irregular plurals, add <strong>’s</strong>: <em>the children’s toys</em>.</p><h3>Shared and double possession</h3><p><em>Tom and Anna’s house</em> = one house that belongs to both. <em>Tom’s and Anna’s cars</em> = two separate cars. <em>a friend of mine</em> = one of my friends.</p><h3>his = adjective AND pronoun</h3><p><em>This is his coat.</em> (adjective) · <em>This coat is his.</em> (pronoun) — the form is the same for both.</p>",
    mistakes: [
      { wrong: "This is she’s book.", right: "This is her book.", why: "Use the possessive adjective ‘her’ before a noun. ‘She’s’ = she is." },
      { wrong: "The bag is her.", right: "The bag is hers.", why: "After the verb ‘be’ use a possessive pronoun: hers." },
      { wrong: "The cat is washing it’s face.", right: "The cat is washing its face.", why: "‘its’ (no apostrophe) means belonging to it; ‘it’s’ = it is." },
      { wrong: "the car’s door", right: "the door of the car", why: "For things we usually use ‘of’: the door of the car (or the car door)." }
    ],
    examples: [
      { en: "This is my new phone.", note: "my + noun" },
      { en: "Those shoes are mine.", note: "mine = my shoes" },
      { en: "Whose jacket is this? — It’s Sara’s.", note: "whose asks the owner" },
      { en: "The dog is playing with its ball.", note: "its = belonging to it" },
      { en: "My parents’ house is near the park.", note: "plural -s → ’" },
      { en: "She is a friend of mine.", note: "double possessive: a friend of + mine" }
    ],
    exercises: [
      { q: "This is ___ bag. (I)", hint: "Before a noun.", options: ["my", "mine", "me"], answer: 0, why: "Before a noun we use the possessive adjective ‘my’." },
      { q: "That pen is ___. (you)", hint: "Stands alone.", options: ["your", "yours", "you’re"], answer: 1, why: "Stand alone at the end → possessive pronoun ‘yours’." },
      { q: "Whose car is this? It’s ___.", hint: "Sara’s car.", options: ["Sara", "Sara’s", "Saras"], answer: 1, why: "Possession with a name: Sara’s." },
      { q: "The cat is licking ___ paw.", hint: "Belonging to it.", options: ["its", "it’s", "his’s"], answer: 0, why: "‘its’ = belonging to it." },
      { q: "This is ___ book. (he)", hint: "Possessive of he.", options: ["him", "his", "he’s"], answer: 1, why: "Possessive adjective for he is ‘his’." },
      { q: "These seats are ___.", hint: "Belonging to us.", options: ["our", "ours", "us"], answer: 1, why: "Stand alone → possessive pronoun ‘ours’." },
      { q: "My ___ house is very big. (parents)", hint: "Plural ending in -s.", options: ["parents", "parent’s", "parents’"], answer: 2, why: "Plural ending in -s takes only an apostrophe: parents’." },
      { q: "___ phone is this?", hint: "Asking about the owner.", options: ["Who’s", "Whose", "Who"], answer: 1, why: "‘Whose’ asks about the owner (who’s = who is)." },
      { q: "The end ___ the film was sad.", hint: "Thing + of + thing.", options: ["of", "from", "’s"], answer: 0, why: "For things we use ‘of’: the end of the film." },
      { q: "Is this seat ___?", hint: "No noun after it.", options: ["your", "yours", "your’s"], answer: 1, why: "No noun after it → ‘yours’ (never your’s)." }
    ]
  },
  {
    id: "g26", title: "Countable & Uncountable Nouns (some, any, much, many)", icon: "🧮", level: "A2", tag: "Nouns & Quantifiers", color: "#fff6d9",
    summary: "Say how much or how many: a few apples, a little milk, some water, any money, much time, many books.",
    rules: "<p><strong>Countable nouns</strong> can be counted: one apple, two apples; one book, three books. They have a plural form and take <em>a / an</em> in the singular.</p><p><strong>Uncountable nouns</strong> cannot be counted: water, rice, bread, milk, money, information, advice, news, homework, furniture, music, work, time, weather. They have <strong>no plural</strong> and take a <strong>singular verb</strong>: <em>Water is healthy.</em> (NOT “waters are” / “informations”)</p><p><strong>some / any</strong>:</p><ul><li><strong>some</strong> in positive sentences: <em>I need some sugar.</em></li><li><strong>any</strong> in negatives and questions: <em>I don’t have any money. Is there any milk?</em></li><li><strong>some</strong> in offers and requests: <em>Would you like some tea? Can I have some water?</em></li></ul><p><strong>much / many / a lot of</strong>:</p><ul><li><strong>many</strong> + countable plural: <em>How many apples? I don’t have many friends.</em></li><li><strong>much</strong> + uncountable: <em>How much water? I don’t have much time.</em></li><li><strong>a lot of</strong> + both, in positive sentences: <em>a lot of books · a lot of money</em>.</li></ul><p><strong>a few / a little</strong>: <em>a few apples</em> (countable) · <em>a little milk</em> (uncountable).</p><p>To count uncountable things, use a container or measure: <em>a bottle of water, a cup of coffee, a piece of advice, a slice of bread.</em></p>",
    table: [
      { form: "Countable", rule: "a / an · many · a few · how many · plural -s", example: "two apples · many books · a few friends" },
      { form: "Uncountable", rule: "no a/an · much · a little · how much · singular verb", example: "some milk · a little rice · How much time?" },
      { form: "some / any", rule: "some = positive, offers, requests · any = negative & questions", example: "I have some money. I don’t have any money. Is there any water?" },
      { form: "a lot of", rule: "+ both countable and uncountable", example: "a lot of friends · a lot of homework" },
      { form: "Counting uncountable", rule: "a + container / measure + of", example: "a glass of water · a bowl of rice · a piece of advice" }
    ],
    detail: "<h3>Common uncountable nouns (no plural!)</h3><p><em>advice, information, news, furniture, luggage, equipment, homework, work, money, bread, rice, pasta, sugar, salt, coffee, tea, water, milk, weather, music, time, traffic, research.</em> They take a singular verb: <em>The news is good. My homework is finished.</em></p><h3>‘A’ or not?</h3><p>Uncountable nouns cannot take <em>a / an</em> or numbers: NOT “an advice”, NOT “two breads”. Use <em>some</em> or a measure word: <em>some advice · a piece of advice · two slices of bread</em>.</p><h3>Words that look plural but are singular</h3><p><em>news, maths, physics, economics, money, homework</em> are followed by a singular verb: <em>The news is surprising.</em> (But <em>police, people</em> take a plural verb: <em>The police are coming.</em>)</p><h3>‘Much’ in positive sentences</h3><p>In positive sentences we usually prefer <em>a lot of</em>: <em>I have a lot of time</em> rather than “I have much time”. Use <em>much</em> mainly in negatives and questions: <em>I don’t have much time. How much sugar?</em></p><h3>‘A few’ vs ‘few’, ‘a little’ vs ‘little’</h3><p><em>a few / a little</em> = some, enough (positive): <em>I have a few friends here.</em> <em>few / little</em> = almost none (negative idea): <em>I have few friends here, so I feel lonely.</em></p><h3>Some nouns are both countable and uncountable</h3><p><em>chicken</em> (meat, uncountable) vs <em>a chicken</em> (the animal); <em>coffee</em> (drink) vs <em>two coffees</em> (two cups, informal); <em>paper</em> (material) vs <em>a paper</em> (a newspaper/document); <em>hair</em> (all the hair) vs <em>two hairs</em> (individual strands).</p>",
    mistakes: [
      { wrong: "I have many informations.", right: "I have a lot of information.", why: "‘Information’ is uncountable: no plural, and use ‘much’/‘a lot of’, not ‘many’." },
      { wrong: "Can I have an advice?", right: "Can I have some advice?", why: "‘Advice’ is uncountable — use ‘some advice’ or ‘a piece of advice’." },
      { wrong: "There are much people here.", right: "There are a lot of people here.", why: "‘People’ is countable → many / a lot of." },
      { wrong: "She gave me two breads.", right: "She gave me two slices of bread.", why: "Bread is uncountable; use a measure word (slices/pieces/loaves)." }
    ],
    examples: [
      { en: "There is some milk in the fridge.", note: "uncountable + some + singular verb" },
      { en: "Would you like some coffee?", note: "offer uses some" },
      { en: "How many students are in your class?", note: "how many + countable plural" },
      { en: "How much sugar do you want?", note: "how much + uncountable" },
      { en: "I only have a little time today.", note: "a little + uncountable" },
      { en: "Can you give me a piece of advice?", note: "measure phrase for uncountable" }
    ],
    exercises: [
      { q: "How ___ money do you have?", hint: "Money is uncountable.", options: ["many", "much", "a few"], answer: 1, why: "Money is uncountable → how much." },
      { q: "There aren’t ___ chairs in this room.", hint: "Negative sentence.", options: ["some", "much", "any"], answer: 2, why: "Negative sentence with countable plural → any." },
      { q: "I have ___ friends in this city.", hint: "Countable plural, small number.", options: ["much", "a few", "a little"], answer: 1, why: "Friends is countable plural → a few." },
      { q: "Can you give me some ___?", hint: "Uncountable noun.", options: ["advices", "advice", "advice’s"], answer: 1, why: "Advice is uncountable: no plural." },
      { q: "There ___ some water on the table.", hint: "Water is uncountable.", options: ["is", "are", "have"], answer: 0, why: "Water is uncountable → singular verb is." },
      { q: "How ___ apples did you buy?", hint: "Apples are countable.", options: ["much", "many", "a little"], answer: 1, why: "Apples is countable plural → how many." },
      { q: "Would you like ___ tea?", hint: "Offer.", options: ["any", "some", "many"], answer: 1, why: "In an offer we usually use some." },
      { q: "I don’t have ___ time today.", hint: "Time is uncountable.", options: ["many", "much", "a few"], answer: 1, why: "Time is uncountable → much." },
      { q: "We need two ___ of bread.", hint: "Measure word for bread.", options: ["slices", "slice", "pieces"], answer: 0, why: "Two + plural measure noun: two slices of bread." },
      { q: "The news ___ very good today.", hint: "Singular or plural verb?", options: ["are", "is", "have"], answer: 1, why: "‘News’ is uncountable/singular → is." }
    ]
  },
  {
    id: "g27", title: "Prepositions of Time: in, on, at", icon: "📅", level: "A1", tag: "Small words", color: "#fff0e8",
    summary: "At 7 o’clock, on Monday, in July — the little words that tell us when.",
    rules: "<p><strong>at</strong> — clock times and some fixed expressions: <em>at 7 o’clock, at noon, at night, at midnight, at the weekend (BrE), at Christmas, at the moment</em>.</p><p><strong>on</strong> — days and dates: <em>on Monday, on Tuesdays, on 5 May, on my birthday, on New Year’s Day, on the weekend (AmE)</em>.</p><p><strong>in</strong> — longer periods: months, years, seasons, parts of the day: <em>in May, in 2025, in summer, in the morning / afternoon / evening</em>. We also use <em>in</em> for future time: <em>I’ll be back in ten minutes.</em></p><p><strong>No preposition</strong> before <em>this, next, last, every, today, tomorrow, yesterday</em>: <em>See you next Monday. I’ll call you tomorrow.</em> (NOT “on tomorrow”)</p><p><strong>for</strong> + period (<em>for two hours</em>) · <strong>since</strong> + starting point (<em>since 2020</em>) · <strong>during</strong> + noun (<em>during the film</em>) · <strong>until</strong> = up to a time (<em>until Friday</em>).</p>",
    table: [
      { form: "at", rule: "clock time · fixed phrases", example: "at 6:30 · at noon · at night · at the weekend (BrE)" },
      { form: "on", rule: "days · dates · special days", example: "on Monday · on 5 May · on my birthday" },
      { form: "in", rule: "months · years · seasons · parts of day · future period", example: "in July · in 2025 · in winter · in the morning · in two hours" },
      { form: "no preposition", rule: "this / next / last / every / today / tomorrow / yesterday", example: "next week · last night · every day · tomorrow morning" },
      { form: "for / since", rule: "for + period · since + starting point", example: "for three days · since Monday" },
      { form: "during / until", rule: "during + noun · until = up to a time", example: "during the lesson · until 5 o’clock" }
    ],
    detail: "<h3>Three small words, three time sizes</h3><p>Think from small to big: <strong>at</strong> a point in time (at 8:00) → <strong>on</strong> a day (on Monday) → <strong>in</strong> a bigger period (in June, in 2026, in summer).</p><h3>Special phrases to memorise</h3><ul><li><strong>at</strong> night, at noon, at midnight, at lunchtime, at the weekend (British English), at Christmas, at the moment, at the same time</li><li><strong>on</strong> Monday morning, on Friday night, on Christmas Day, on my birthday, on the weekend (American English)</li><li><strong>in</strong> the morning / afternoon / evening, in the past, in the future, in the end (= finally)</li></ul><h3>No preposition</h3><p>Before <em>this, next, last, every, today, tomorrow, yesterday</em>: <em>this morning, next week, last Friday, every day, tomorrow evening, yesterday afternoon</em>. Say <em>I’ll see you next Monday</em> — NOT “on next Monday”.</p><h3>Useful pairs</h3><ul><li><strong>in time</strong> = early enough: <em>We arrived in time for the film.</em> <strong>on time</strong> = exactly at the planned time: <em>The train left on time.</em></li><li><strong>at the end of</strong> + noun: <em>at the end of the lesson</em>; <strong>in the end</strong> = finally: <em>In the end, we stayed at home.</em></li><li><strong>by</strong> = not later than: <em>Finish it by Friday.</em> <strong>until</strong> = continue up to a time: <em>I worked until Friday.</em></li><li><strong>in</strong> + future period: <em>I’ll be ready in five minutes.</em></li></ul>",
    mistakes: [
      { wrong: "I will meet you on next Friday.", right: "I will meet you next Friday.", why: "No preposition before next / last / this / every." },
      { wrong: "She was born on 1998.", right: "She was born in 1998.", why: "Years take in." },
      { wrong: "The party is in Monday.", right: "The party is on Monday.", why: "Days take on." },
      { wrong: "We have a lesson at the morning.", right: "We have a lesson in the morning.", why: "Parts of the day use in: in the morning/afternoon/evening (but at night)." }
    ],
    examples: [
      { en: "My class starts at nine o’clock.", note: "clock time → at" },
      { en: "Her birthday is on 12 August.", note: "date → on" },
      { en: "We usually go on holiday in summer.", note: "season → in" },
      { en: "I’ll see you next Monday.", note: "no preposition before next" },
      { en: "I’ll be home in twenty minutes.", note: "in + future period" },
      { en: "She has worked here since 2020.", note: "since + starting point" }
    ],
    exercises: [
      { q: "Our lesson starts ___ 9 o’clock.", hint: "Clock time.", options: ["in", "on", "at"], answer: 2, why: "Clock time → at." },
      { q: "My birthday is ___ July.", hint: "Month.", options: ["in", "on", "at"], answer: 0, why: "Month → in." },
      { q: "The film is ___ Friday evening.", hint: "Day + part of day.", options: ["in", "on", "at"], answer: 1, why: "Day + part of day → on Friday evening." },
      { q: "I was born ___ 2010.", hint: "Year.", options: ["on", "at", "in"], answer: 2, why: "Year → in." },
      { q: "See you ___ next week!", hint: "Next / last / this.", options: ["in", "on", "no preposition"], answer: 2, why: "No preposition before next/last/this/every." },
      { q: "We usually watch TV ___ the evening.", hint: "Part of the day.", options: ["in", "at", "on"], answer: 0, why: "Part of the day → in the evening (but at night)." },
      { q: "The shop is open ___ night.", hint: "Fixed phrase.", options: ["in", "at", "on"], answer: 1, why: "Fixed phrase: at night." },
      { q: "I’ll finish my homework ___ ten minutes.", hint: "Future period: after ten minutes.", options: ["in", "on", "at"], answer: 0, why: "Future period → in ten minutes = after ten minutes." },
      { q: "They have lived here ___ 2018.", hint: "Starting point.", options: ["for", "since", "during"], answer: 1, why: "Starting point → since 2018." },
      { q: "We waited ___ an hour.", hint: "Period of time.", options: ["since", "during", "for"], answer: 2, why: "Period of time → for an hour." }
    ]
  },
  {
    id: "g28", title: "First Conditional", icon: "🌦️", level: "A2", tag: "Conditionals", color: "#e7e7ff",
    summary: "Talk about real possibilities in the future: If it rains, we’ll stay at home.",
    rules: "<p><strong>If + Present Simple, will + base verb.</strong> Use it for a real possibility in the future — something that may happen.</p><ul><li><em>If it <strong>rains</strong> tomorrow, we <strong>will stay</strong> at home.</em></li><li><em>If you <strong>study</strong> every day, you <strong>will pass</strong> the exam.</em></li></ul><p><strong>Never use ‘will’ in the if-clause:</strong> NOT “If it will rain…”.</p><p>The result clause can also use <strong>can, may, might, should</strong> or an <strong>imperative</strong>:</p><ul><li><em>If you finish early, you <strong>can</strong> go home.</em></li><li><em>If you see Anna, <strong>tell</strong> her I called.</em></li></ul><p><strong>unless</strong> = if… not: <em>You won’t pass <strong>unless</strong> you study.</em> (= if you don’t study)</p><p><strong>Questions:</strong> <em>What will you do if it rains? If you miss the bus, will you walk?</em></p><p><strong>if</strong> or <strong>when</strong>? Use <strong>if</strong> when you are not sure it will happen; use <strong>when</strong> for something certain: <em>When I get home, I’ll call you.</em></p>",
    table: [
      { form: "Positive", rule: "If + present simple, will + base verb", example: "If it rains, we will stay at home." },
      { form: "Negative", rule: "If + don’t/doesn’t + base verb, won’t + base verb", example: "If you don’t hurry, you won’t catch the bus." },
      { form: "Question", rule: "What will + subject + do + if + present simple?", example: "What will you do if you lose your phone?" },
      { form: "unless", rule: "unless = if… not", example: "We won’t go out unless the weather improves." },
      { form: "Imperative", rule: "If + present simple, base verb", example: "If you see her, tell her to call me." }
    ],
    detail: "<h3>Zero conditional vs First conditional</h3><p><strong>Zero conditional</strong> (<em>If + present simple, present simple</em>) = always true, facts, instructions: <em>If you heat ice, it melts.</em> <em>If I drink coffee at night, I can’t sleep.</em></p><p><strong>First conditional</strong> (<em>If + present simple, will/can/may/might + verb</em>) = one real future possibility: <em>If the weather is good tomorrow, we’ll go to the beach.</em></p><h3>Word order</h3><p>The if-clause can come first or second. If it comes first, write a comma: <em>If you hurry, we’ll be on time.</em> If the result comes first, no comma: <em>We’ll be on time if you hurry.</em></p><h3>If or when?</h3><p><strong>If</strong> = maybe (not sure): <em>I’ll call you if I get home early.</em> <strong>When</strong> = definitely (certain): <em>I’ll call you when I get home.</em></p><h3>unless / in case</h3><p><strong>unless</strong> = except if / if… not: <em>Take a taxi unless you want to walk.</em> <strong>in case</strong> = because something might happen: <em>Take an umbrella in case it rains.</em> (NOT “unless it rains”, which means “if it doesn’t rain”!)</p><h3>More formal: should</h3><p>In formal writing, <em>should</em> can replace <em>if</em>: <em>Should you have any questions, please contact us.</em> (= If you have any questions…)</p>",
    mistakes: [
      { wrong: "If it will rain, we will stay at home.", right: "If it rains, we will stay at home.", why: "Never use will in the if-clause of a first conditional." },
      { wrong: "If I will have time, I will help you.", right: "If I have time, I will help you.", why: "Use the present simple after if for future possibilities." },
      { wrong: "We will miss the train unless we don’t hurry.", right: "We will miss the train unless we hurry.", why: "Unless already means ‘if not’; don’t add another negative." },
      { wrong: "If she will call, tell her I’m busy.", right: "If she calls, tell her I’m busy.", why: "The if-clause uses the present simple, not will." }
    ],
    examples: [
      { en: "If it is sunny tomorrow, we will have a picnic.", note: "real future possibility" },
      { en: "If you don’t hurry, you will miss the train.", note: "negative if-clause + will" },
      { en: "What will you do if you see a snake?", note: "question with will" },
      { en: "Unless you study, you won’t pass the test.", note: "unless = if… not" },
      { en: "If you see Sara, tell her to call me.", note: "imperative result" },
      { en: "I’ll stay at home if it snows.", note: "result clause first — no comma" }
    ],
    exercises: [
      { q: "If it ___ tomorrow, we will stay at home.", hint: "If-clause.", options: ["will rain", "rains", "rained"], answer: 1, why: "First conditional if-clause uses present simple: rains." },
      { q: "If you study hard, you ___ the exam.", hint: "Result clause.", options: ["will pass", "pass", "passed"], answer: 0, why: "Result clause: will + base verb." },
      { q: "If you ___ hurry, you will miss the bus.", hint: "Negative if-clause.", options: ["won’t", "don’t", "aren’t"], answer: 1, why: "Negative if-clause: don’t + base verb." },
      { q: "You won’t finish ___ you start now.", hint: "if… not.", options: ["if", "unless", "when"], answer: 1, why: "unless = if… not: if you don’t start now." },
      { q: "If you see Anna, ___ her I’m looking for her.", hint: "Result clause.", options: ["tell", "will tell", "tells"], answer: 0, why: "Imperative in the result clause: tell her…" },
      { q: "What ___ you do if you lose your keys?", hint: "Question.", options: ["do", "will", "did"], answer: 1, why: "Question: What will you do if…?" },
      { q: "I’m going to bed early. If I ___ enough sleep, I’ll feel great.", hint: "If-clause.", options: ["get", "will get", "got"], answer: 0, why: "Present simple after if: get." },
      { q: "We’ll go to the beach if the weather ___ good.", hint: "If-clause after the result.", options: ["will be", "is", "was"], answer: 1, why: "Present simple in the if-clause: is." },
      { q: "Take an umbrella ___ it rains.", hint: "Because it might rain.", options: ["unless", "in case", "if not"], answer: 1, why: "in case = because it might rain." },
      { q: "She will call you when she ___ home.", hint: "After ‘when’ for the future.", options: ["will get", "gets", "got"], answer: 1, why: "Use present simple after when for the future too: when she gets home." }
    ]
  }
]);
