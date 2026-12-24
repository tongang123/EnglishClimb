/* Grammar — deep detail for g01–g08: form tables, extra explanations, common mistakes, extra examples & exercises */
(function () {
  "use strict";
  var add = {
    g01: {
      table: [
        { form: "Positive", rule: "I am · he / she / it is · you / we / they are", example: "I am a student. She is my sister. They are at home." },
        { form: "Short forms", rule: "I’m · you’re · he’s · she’s · it’s · we’re · they’re", example: "I’m tired. He’s a doctor. We’re ready." },
        { form: "Negative", rule: "I am not (I’m not) · is not (isn’t) · are not (aren’t)", example: "I’m not hungry. He isn’t here. They aren’t late." },
        { form: "Question", rule: "Am / Is / Are + subject …?", example: "Am I late? Is she your teacher? Are you OK?" },
        { form: "Short answers", rule: "Yes, I am. / No, I’m not. · Yes, she is. / No, she isn’t.", example: "“Are you tired?” — “Yes, I am.”" },
        { form: "Word order", rule: "subject + be + adjective / noun / place / age", example: "She is happy. He is a chef. They are in the garden. I am ten." }
      ],
      detail: "<h3>What is ‘be’ for?</h3><p>‘Be’ connects a person or thing to information about it. Use it for:</p><ul><li><strong>Identity / names:</strong> <em>I am Anna. He is my brother.</em></li><li><strong>Jobs:</strong> <em>She is a nurse.</em> (always use <em>a / an</em> with jobs)</li><li><strong>Age:</strong> <em>I am twelve.</em> (NOT “I have twelve years”)</li><li><strong>Feelings & states:</strong> <em>We are happy. He is tired. It is cold.</em></li><li><strong>Nationality / origin:</strong> <em>She is from Japan. They are Brazilian.</em></li><li><strong>Place:</strong> <em>My keys are on the table.</em></li></ul><h3>Negatives and questions</h3><p>To make a negative, put <strong>not</strong> after <em>am / is / are</em>: <em>He is not (isn’t) tall.</em> To make a question, put the form of <em>be</em> <strong>before</strong> the subject: <em>She is a doctor.</em> → <em>Is she a doctor?</em></p><h3>Short answers</h3><p>In positive short answers we never contract the verb: <em>Yes, I <strong>am</strong>.</em> (NOT “Yes, I’m.”) In negative short answers we normally contract: <em>No, I’m <strong>not</strong>.</em> / <em>No, they <strong>aren’t</strong>.</em></p><h3>Watch out for these</h3><ul><li>There is no short form “amn’t” — say <em>I’m not</em> or <em>aren’t I?</em></li><li>In questions with a question word: <em>Where is she? What is your name? How are you?</em></li><li>‘Be’ is a main verb in English. Do NOT use do/does with it: NOT “Do you are ready?” → <em>Are you ready?</em></li></ul>",
      mistakes: [
        { wrong: "I have 20 years old.", right: "I am 20 years old.", why: "For age we use be, not have: I am 20 years old." },
        { wrong: "Are you tired? — Yes, I’m.", right: "Are you tired? — Yes, I am.", why: "Positive short answers don’t use contractions: Yes, I am." },
        { wrong: "She are my sister.", right: "She is my sister.", why: "She / he / it take is." },
        { wrong: "Do you are ready?", right: "Are you ready?", why: "Never use do with the verb be — move be before the subject." }
      ],
      moreExamples: [
        { en: "I am not hungry, thanks.", note: "negative with I" },
        { en: "Is your mother a teacher?", note: "question" },
        { en: "My grandparents are from Canada.", note: "origin with are" }
      ],
      moreExercises: [
        { q: "My brother ___ ten years old.", hint: "He → is / are / am.", options: ["is", "are", "am"], answer: 0, why: "My brother = he → is." },
        { q: "I ___ not from Spain.", hint: "Negative with I.", options: ["am", "is", "are"], answer: 0, why: "With I, use am: I am not from Spain." },
        { q: "___ she your teacher?", hint: "Question with she.", options: ["Is", "Are", "Am"], answer: 0, why: "With she, use is: Is she your teacher?" },
        { q: "We ___ good friends.", hint: "Subject = we.", options: ["am", "is", "are"], answer: 2, why: "With we, use are." },
        { q: "They ___ at home today.", hint: "Negative with they.", options: ["isn’t", "aren’t", "am not"], answer: 1, why: "With they, use aren’t." }
      ]
    },
    g02: {
      table: [
        { form: "I", rule: "the person speaking", example: "I am a student." },
        { form: "you", rule: "one person or many people you speak to", example: "You are my friend. You are welcome." },
        { form: "he", rule: "one man or boy", example: "He is my uncle." },
        { form: "she", rule: "one woman or girl", example: "She is a doctor." },
        { form: "it", rule: "one thing, animal, place, idea, weather", example: "It is a cat. It is cold today." },
        { form: "we", rule: "I + other people", example: "We are a family." },
        { form: "they", rule: "two or more people, things or animals", example: "They are my parents." }
      ],
      detail: "<h3>Why do we use pronouns?</h3><p>Instead of repeating a name again and again, we replace it with a subject pronoun: <em>Maria is a doctor. <strong>She</strong> works in a hospital.</em></p><h3>Special uses of ‘it’</h3><ul><li><strong>Things:</strong> <em>I bought a book. It is very interesting.</em></li><li><strong>Animals:</strong> <em>Look at that dog — it is so big!</em> (For a pet we know well, we often say <em>he / she</em>: <em>My cat is white. She likes milk.</em>)</li><li><strong>Weather, time, dates:</strong> <em>It is raining. It is five o’clock. It is Monday.</em></li><li><strong>Distance:</strong> <em>It is far from here.</em></li></ul><h3>We, you, they</h3><p><strong>We</strong> = I + one or more other people: <em>Tom and I → We</em> (NOT “I and Tom” first). <strong>You</strong> can be one person or a group: <em>You are late, Tom.</em> / <em>You are late, children!</em> <strong>They</strong> = two or more people or things: <em>My books are new. They are on the desk.</em></p><h3>Singular ‘they’</h3><p>In modern English, we also use <strong>they</strong> for one person when we don’t know or don’t want to say if the person is a man or a woman: <em>Someone is at the door. They are looking for you.</em></p><h3>One subject only</h3><p>Don’t use a noun and a pronoun together as the subject: NOT “My mother she is a nurse.” Choose one: <em>My mother is a nurse.</em> OR <em>She is a nurse.</em></p><h3>Subject vs object pronouns</h3><p>Subject pronouns go <strong>before</strong> the verb: <em><strong>I</strong> like him. <strong>She</strong> called me.</em> After a verb or preposition we use object forms: <em>me, you, him, her, it, us, them</em> — <em>This is for <strong>me</strong>. I saw <strong>them</strong>.</em></p>",
      mistakes: [
        { wrong: "My father he is a doctor.", right: "My father is a doctor. / He is a doctor.", why: "Use the noun OR the pronoun as subject, not both." },
        { wrong: "Me am tired.", right: "I am tired.", why: "‘Me’ is an object pronoun; before a verb we need the subject pronoun ‘I’." },
        { wrong: "The book is on the table. She is new.", right: "The book is on the table. It is new.", why: "For a thing we use ‘it’." },
        { wrong: "Him is my friend.", right: "He is my friend.", why: "Before the verb use the subject pronoun ‘he’." }
      ],
      moreExamples: [
        { en: "It is very cold today.", note: "it for weather" },
        { en: "We are students at this school.", note: "we = the speaker + others" },
        { en: "They are my cousins.", note: "they for more than one person" }
      ],
      moreExercises: [
        { q: "___ am a student.", hint: "Subject pronoun for the speaker.", options: ["I", "Me", "My"], answer: 0, why: "Before a verb use the subject pronoun ‘I’." },
        { q: "My sister is ten. ___ is at school.", hint: "A girl / woman.", options: ["He", "She", "It"], answer: 1, why: "My sister → she." },
        { q: "Tom and I are friends. ___ play football.", hint: "I + another person.", options: ["We", "They", "You"], answer: 0, why: "Tom and I = we." },
        { q: "This is my book. ___ is new.", hint: "A thing.", options: ["He", "She", "It"], answer: 2, why: "For a thing we use ‘it’." },
        { q: "___ are my parents.", hint: "More than one person.", options: ["They", "Them", "Their"], answer: 0, why: "Before the verb use the subject pronoun ‘they’." }
      ]
    },
    g03: {
      table: [
        { form: "a", rule: "before a singular countable noun with a consonant sound", example: "a book · a car · a teacher · a university (/juː/)" },
        { form: "an", rule: "before a singular countable noun with a vowel sound", example: "an apple · an egg · an hour (silent h) · an honest man" },
        { form: "the", rule: "a specific thing both people know · unique things · superlatives", example: "the sun · the book on my desk · the best café · the first day" },
        { form: "no article", rule: "general ideas, plural nouns and uncountable nouns in general", example: "I like music. Books are useful. Water is healthy." },
        { form: "first → second mention", rule: "a / an for the first time, the for the next time", example: "I saw a dog. The dog was very friendly." },
        { form: "jobs", rule: "be + a / an + job", example: "She is an engineer. He is a chef." }
      ],
      detail: "<h3>a / an = one, or any one</h3><p>Use <strong>a / an</strong> for one thing when it is not specific: <em>I need <strong>a</strong> pen.</em> (= any pen). The choice between a and an depends on the <strong>sound</strong>, not the letter: <em>a university</em> (sounds like “yoo”), <em>an hour</em> (h is silent), <em>an X-ray</em> (sounds like “ex”).</p><h3>the = you know which one</h3><p>Use <strong>the</strong> when the listener knows exactly which person or thing you mean:</p><ul><li>It was already mentioned: <em>I bought a dress. <strong>The</strong> dress is blue.</em></li><li>There is only one: <em>the sun, the moon, the sky, the internet, the world</em></li><li>It is clear from the situation: <em>Please close <strong>the</strong> door.</em> (the door of this room)</li><li>It is defined by a phrase: <em>the book <strong>on the table</strong></em>, <em>the girl <strong>in the red coat</strong></em></li><li>Superlatives & ordinals: <em>the best, the tallest, the first, the second</em></li></ul><h3>No article</h3><p>Don’t use articles for general ideas: <em><strong>Books</strong> are expensive. <strong>Life</strong> is beautiful. I love <strong>music</strong>.</em> Also with most meals (<em>have breakfast</em>), sports (<em>play football</em>), languages (<em>speak English</em>), and by transport: <em>go by bus / by car / on foot</em>.</p><h3>Useful contrasts</h3><ul><li><em>I go to <strong>school</strong>.</em> (I am a student) vs <em>I go to <strong>the school</strong></em> (to the building, e.g. for a meeting)</li><li><em>go to <strong>bed</strong> / <strong>work</strong> / <strong>home</strong></em> (no ‘the’) vs <em>go to <strong>the</strong> bank / <strong>the</strong> cinema / <strong>the</strong> supermarket</em></li><li><em>in <strong>the</strong> morning</em>, <em>in the afternoon</em>, <em>at night</em></li></ul>",
      mistakes: [
        { wrong: "I have a umbrella.", right: "I have an umbrella.", why: "‘Umbrella’ starts with a vowel sound → an umbrella." },
        { wrong: "She is engineer.", right: "She is an engineer.", why: "Jobs need a / an: an engineer." },
        { wrong: "I like the music.", right: "I like music.", why: "For general ideas we don’t use ‘the’." },
        { wrong: "He is an university student.", right: "He is a university student.", why: "‘University’ starts with a /juː/ consonant sound → a university." }
      ],
      moreExamples: [
        { en: "I saw a cat in the garden. The cat was black.", note: "first mention → second mention" },
        { en: "She is an honest person.", note: "an + silent h" },
        { en: "The sun rises in the east.", note: "unique things" }
      ],
      moreExercises: [
        { q: "I eat ___ apple every day.", hint: "One apple — vowel sound.", options: ["a", "an", "the"], answer: 1, why: "‘Apple’ starts with a vowel sound → an apple." },
        { q: "She is ___ doctor.", hint: "Job.", options: ["a", "an", "the"], answer: 0, why: "A job in the singular needs a / an: a doctor." },
        { q: "Look at ___ moon! It is so bright.", hint: "There is only one moon.", options: ["a", "an", "the"], answer: 2, why: "Unique thing → the moon." },
        { q: "I love ___ music.", hint: "General idea.", options: ["a", "the", "— (no article)"], answer: 2, why: "General ideas take no article: I love music." },
        { q: "We have a cat and a dog. ___ cat is white.", hint: "Second mention.", options: ["A", "An", "The"], answer: 2, why: "We already mentioned the cat → the cat." }
      ]
    },
    g04: {
      table: [
        { form: "most nouns", rule: "+ s", example: "book → books · cat → cats · friend → friends" },
        { form: "-s, -x, -ch, -sh", rule: "+ es", example: "bus → buses · box → boxes · watch → watches · dish → dishes" },
        { form: "consonant + y", rule: "y → ies", example: "city → cities · baby → babies · story → stories" },
        { form: "-f / -fe", rule: "f / fe → ves", example: "leaf → leaves · knife → knives · wife → wives" },
        { form: "-o", rule: "some + es, some + s", example: "tomato → tomatoes · potato → potatoes · photo → photos · piano → pianos" },
        { form: "irregular", rule: "learn these by heart", example: "man → men · woman → women · child → children · foot → feet · tooth → teeth · mouse → mice · person → people" },
        { form: "same form", rule: "singular = plural", example: "sheep · fish · deer · series" }
      ],
      detail: "<h3>How plural nouns sound</h3><p>The <strong>s</strong> at the end of a plural has three sounds:</p><ul><li>/s/ after voiceless sounds: <em>books, cats, stops</em></li><li>/z/ after voiced sounds: <em>dogs, pens, friends</em></li><li>/ɪz/ after s, x, ch, sh, ge: <em>buses, boxes, watches, dishes, pages</em></li></ul><p>Practise saying <em>cats</em> (one syllable) and <em>buses</em> (two syllables).</p><h3>Irregular plurals to know</h3><ul><li><strong>men / women</strong> — notice the pronunciation: /ˈwɪmɪn/</li><li><strong>children</strong> — NOT “childs”</li><li><strong>people</strong> — the plural of person. <em>Three people came.</em> (NOT “three persons” in normal English)</li><li><strong>feet, teeth</strong>; <strong>mice</strong></li></ul><h3>More spelling patterns</h3><ul><li>Vowel + y: just add s — <em>day → days, boy → boys, key → keys</em></li><li>Some -f words are regular: <em>roofs, beliefs, chiefs</em></li><li>-ch pronounced /k/: just add s — <em>stomach → stomachs</em></li></ul><h3>Words that are always plural</h3><p><em>trousers, jeans, glasses</em> (for eyes), <em>scissors, clothes</em> take a plural verb: <em>My jeans <strong>are</strong> new. Where <strong>are</strong> my glasses?</em></p><h3>Words that look plural but are singular</h3><p><em>news</em> is uncountable: <em>The news <strong>is</strong> good.</em> <em>Money</em> is uncountable too: <em>Money is not everything.</em></p><h3>Plural subjects need plural verbs</h3><p><em>The children <strong>are</strong> playing.</em> · <em>Those shoes <strong>are</strong> expensive.</em></p>",
      mistakes: [
        { wrong: "I have two childs.", right: "I have two children.", why: "Child has an irregular plural: children." },
        { wrong: "There are many citys here.", right: "There are many cities here.", why: "Consonant + y → ies: city → cities." },
        { wrong: "She bought three boxs.", right: "She bought three boxes.", why: "Words ending in x take -es: boxes." },
        { wrong: "My clothes is new.", right: "My clothes are new.", why: "‘Clothes’ is always plural and takes a plural verb." }
      ],
      moreExamples: [
        { en: "There are three children in the garden.", note: "irregular plural" },
        { en: "We need two tomatoes and some potatoes.", note: "-o + es" },
        { en: "The leaves fall from the trees in autumn.", note: "leaf → leaves" }
      ],
      moreExercises: [
        { q: "I have two ___. (child)", hint: "Irregular plural.", options: ["childs", "children", "childes"], answer: 1, why: "child → children." },
        { q: "There are many ___ in the park. (leaf)", hint: "-f → ves.", options: ["leafs", "leaves", "leafes"], answer: 1, why: "leaf → leaves." },
        { q: "She bought three ___. (tomato)", hint: "-o + es.", options: ["tomato", "tomatos", "tomatoes"], answer: 2, why: "tomato → tomatoes." },
        { q: "These ___ are very sharp. (knife)", hint: "-fe → ves.", options: ["knifes", "knives", "knifs"], answer: 1, why: "knife → knives." },
        { q: "How many ___ live in this city? (person)", hint: "Irregular plural.", options: ["person", "persons", "people"], answer: 2, why: "The normal plural of person is people." }
      ]
    },
    g05: {
      table: [
        { form: "Positive", rule: "I / you / we / they + base verb · he / she / it + verb-s", example: "I work. We live here. She works. He plays." },
        { form: "Negative", rule: "don’t / doesn’t + base verb", example: "I don’t like coffee. She doesn’t like tea." },
        { form: "Question", rule: "Do / Does + subject + base verb …?", example: "Do you work here? Does he live near you?" },
        { form: "Short answers", rule: "Yes, I do. / No, she doesn’t.", example: "“Does Tom play tennis?” — “Yes, he does.”" },
        { form: "Spelling: he/she/it", rule: "+s · consonant + y → ies · -o/-s/-ch/-sh/-x → +es", example: "works · tries · goes · watches · washes · fixes" },
        { form: "Question words", rule: "What / Where / When / Why + do / does + subject + verb?", example: "Where do you live? What time does she start work?" }
      ],
      detail: "<h3>When to use the Present Simple</h3><ul><li><strong>Habits and routines:</strong> <em>I brush my teeth twice a day.</em></li><li><strong>Facts and general truths:</strong> <em>The sun rises in the east. Water boils at 100°C.</em></li><li><strong>Permanent situations:</strong> <em>She lives in London and works in a hospital.</em></li><li><strong>Timetables and schedules:</strong> <em>The train leaves at 7:15. Our lesson starts at nine.</em></li><li><strong>Instructions and directions:</strong> <em>You take the first street on the right…</em></li><li><strong>Likes, feelings and states:</strong> <em>I like jazz. He knows my sister.</em></li></ul><h3>Frequency adverbs</h3><p><strong>always · usually · often · sometimes · occasionally · hardly ever · never.</strong> They go <strong>before</strong> the main verb, but <strong>after</strong> the verb be:</p><ul><li><em>I always drink tea in the morning.</em> (before the main verb)</li><li><em>She is never late.</em> (after ‘be’)</li><li><em>They don’t often go out.</em> (after the auxiliary don’t)</li></ul><p>Time expressions usually go at the end (or beginning) of the sentence: <em>every day, on Mondays, at weekends, twice a week, in the morning.</em></p><h3>The ‘s’ rule in three places</h3><ol><li>In positive sentences: <em>He work<strong>s</strong>.</em></li><li>NOT in negative sentences with doesn’t: <em>He doesn’t work.</em> (NOT “doesn’t works”)</li><li>NOT in questions with does: <em>Does he work?</em> (NOT “Does he works?”)</li></ol><h3>Tricky spellings</h3><p><em>go → goes, do → does, have → has, study → studies, carry → carries, play → plays, watch → watches, finish → finishes, miss → misses, fix → fixes.</em></p>",
      mistakes: [
        { wrong: "She go to school by bus.", right: "She goes to school by bus.", why: "He / she / it adds -s in the Present Simple." },
        { wrong: "He don’t like fish.", right: "He doesn’t like fish.", why: "With he / she / it use doesn’t + base verb." },
        { wrong: "Does she likes coffee?", right: "Does she like coffee?", why: "After does we use the base verb without -s." },
        { wrong: "I usually am tired in the evening.", right: "I am usually tired in the evening.", why: "Frequency adverbs go after the verb be." }
      ],
      moreExamples: [
        { en: "My father works in a bank.", note: "he / she / it + -s" },
        { en: "We don’t watch TV in the morning.", note: "negative with don’t" },
        { en: "She is always polite to everyone.", note: "frequency adverb after be" }
      ],
      moreExercises: [
        { q: "My sister ___ TV every evening.", hint: "She → verb + es.", options: ["watch", "watches", "watchs"], answer: 1, why: "Watch → watches after she." },
        { q: "They ___ not live here any more.", hint: "Subject = they.", options: ["do", "does", "are"], answer: 0, why: "With they, use don’t + verb: They don’t live here." },
        { q: "___ your father work in a bank?", hint: "Question with he.", options: ["Do", "Does", "Is"], answer: 1, why: "He → does: Does your father work…?" },
        { q: "Water ___ at 100 degrees.", hint: "A fact.", options: ["boil", "boils", "is boil"], answer: 1, why: "Water = it → boils." },
        { q: "He ___ late for class.", hint: "Position of ‘never’.", options: ["never is", "is never", "never be"], answer: 1, why: "Frequency adverbs go after the verb be: He is never late." }
      ]
    },
    g06: {
      table: [
        { form: "Positive singular", rule: "There is / There’s + a / an + singular noun", example: "There is a park near my house. There’s an egg on the plate." },
        { form: "Positive plural", rule: "There are + plural noun", example: "There are two books on the desk." },
        { form: "Uncountable", rule: "There is + uncountable noun", example: "There is some milk in the fridge. There is water on the floor." },
        { form: "Negative", rule: "There isn’t a / any … · There aren’t any …", example: "There isn’t a lift. There aren’t any shops here." },
        { form: "Question", rule: "Is there …? · Are there …?", example: "Is there a bank near here? Are there any chairs?" },
        { form: "Short answers", rule: "Yes, there is. / No, there isn’t. · Yes, there are. / No, there aren’t.", example: "“Is there any bread?” — “Yes, there is.”" },
        { form: "Other tenses", rule: "There was / were · There will be", example: "There was a party yesterday. There will be a test tomorrow." }
      ],
      detail: "<h3>‘There is’ vs ‘It is’</h3><p>Use <strong>there is / there are</strong> to say that something <strong>exists</strong> or is in a place: <em>There is a cat under the table.</em> (= a cat exists / is there). Use <strong>it is</strong> when you already know which thing you are talking about: <em>I have a cat. It is white.</em> (NOT “There is white”.)</p><h3>Singular or plural?</h3><p>Look at the noun that comes <strong>after</strong> the verb:</p><ul><li><em>There <strong>is</strong> a book</em> (singular) · <em>There <strong>is</strong> some water</em> (uncountable)</li><li><em>There <strong>are</strong> two books</em> (plural) · <em>There <strong>are</strong> many people</em> (plural)</li><li>With a list, the verb agrees with the first noun: <em>There <strong>is</strong> a desk and two chairs.</em></li></ul><h3>some or any?</h3><p><strong>some</strong> in positive sentences; <strong>any</strong> in negatives and questions:</p><ul><li><em>There are <strong>some</strong> apples on the table.</em></li><li><em>There aren’t <strong>any</strong> apples.</em></li><li><em>Are there <strong>any</strong> apples?</em></li></ul><p>With uncountable nouns use <em>some</em> + singular verb: <em>There is some cheese.</em></p><h3>Talking about the past and future</h3><ul><li>Past singular: <em>There <strong>was</strong> a cinema here ten years ago.</em></li><li>Past plural: <em>There <strong>were</strong> many people at the party.</em></li><li>Future: <em>There <strong>will be</strong> a concert next week.</em> · <em>There’s going to be a storm.</em></li></ul><h3>Common questions</h3><p><em>How many students are there in your class?</em> · <em>What’s in the box?</em> · <em>Is there anything to eat?</em></p>",
      mistakes: [
        { wrong: "There is many books on the shelf.", right: "There are many books on the shelf.", why: "‘Books’ is plural → there are." },
        { wrong: "It is a cat in the room.", right: "There is a cat in the room.", why: "To say something exists in a place, use there is / there are." },
        { wrong: "There are some water.", right: "There is some water.", why: "‘Water’ is uncountable → there is." },
        { wrong: "Is there any chairs?", right: "Are there any chairs?", why: "‘Chairs’ is plural → Are there…?" }
      ],
      moreExamples: [
        { en: "There are some apples in the bowl.", note: "plural + some" },
        { en: "Is there a supermarket near here?", note: "question singular" },
        { en: "There was a big storm last night.", note: "past singular" }
      ],
      moreExercises: [
        { q: "___ a bank near here?", hint: "Question with singular noun.", options: ["Is there", "Are there", "There is"], answer: 0, why: "Singular → Is there a bank…?" },
        { q: "There ___ some milk in the fridge.", hint: "Milk is uncountable.", options: ["is", "are", "have"], answer: 0, why: "Uncountable → There is some milk." },
        { q: "There ___ any chairs in the room.", hint: "Negative plural.", options: ["isn’t", "aren’t", "haven’t"], answer: 1, why: "Plural chairs → There aren’t any chairs." },
        { q: "There ___ two cats under the table.", hint: "Plural.", options: ["is", "are", "has"], answer: 1, why: "Two cats → There are." },
        { q: "___ there any bread?", hint: "Bread is uncountable.", options: ["Is", "Are", "Do"], answer: 0, why: "Uncountable bread → Is there any bread?" }
      ]
    },
    g07: {
      table: [
        { form: "in", rule: "inside something or a place / city / country", example: "in the box · in the room · in the car · in London" },
        { form: "on", rule: "on a surface · on transport (bus, train, plane) · on a floor/wall", example: "on the table · on the wall · on the bus · on the first floor" },
        { form: "under / below", rule: "lower than something (under = directly below)", example: "under the bed · under the tree · below the window" },
        { form: "next to / beside", rule: "at the side of", example: "next to the bank · beside me" },
        { form: "behind / in front of", rule: "at the back / at the front", example: "behind the car · in front of the mirror" },
        { form: "between / among", rule: "between two things · among three or more", example: "between the bank and the school · among the trees" },
        { form: "at", rule: "at a point / place / event", example: "at the door · at home · at school · at work · at the bus stop · at the top" }
      ],
      detail: "<h3>in, on or at?</h3><p>Think about size and position:</p><ul><li><strong>in</strong> = inside / surrounded: <em>in a box, in a room, in a town, in Spain, in a photo</em></li><li><strong>on</strong> = touching a surface: <em>on a table, on a shelf, on the wall, on the floor, on a map</em></li><li><strong>at</strong> = a point or location: <em>at the door, at the window, at the bus stop, at the corner, at work, at school, at home</em></li></ul><h3>Transport</h3><p><strong>on</strong> a bus, train, plane, ship, bike, motorbike · <strong>in</strong> a car, taxi</p><h3>Useful phrases</h3><ul><li><em>on the left / on the right</em> · <em>on the first floor</em> (BrE) / <em>on the first floor</em> (AmE = ground floor)</li><li><em>in the middle (of)</em> · <em>at the top / at the bottom (of)</em></li><li><em>in the sky</em> · <em>in the sea</em> · <em>in the sun</em> · <em>in the rain</em></li><li><em>at the doctor’s / at the hairdresser’s</em> · <em>at a party / at a concert</em></li><li><em>in the picture / in the photo</em> (NOT “on the photo” for things inside a picture)</li></ul><h3>between vs among</h3><p><strong>between</strong> is usually for two clearly separate things: <em>The café is between the bank and the school.</em> <strong>among</strong> is for a group: <em>She was sitting among her friends.</em></p>",
      mistakes: [
        { wrong: "The book is in the table.", right: "The book is on the table.", why: "The book is on the surface of the table → on." },
        { wrong: "She is next the door.", right: "She is next to the door.", why: "The phrase is ‘next to’." },
        { wrong: "The cat is under of the chair.", right: "The cat is under the chair.", why: "No ‘of’ after under / behind / on." },
        { wrong: "The keys are on the photo.", right: "The keys are in the photo.", why: "Things you see inside a picture are ‘in’ the photo." }
      ],
      moreExamples: [
        { en: "The cat is sleeping under the bed.", note: "under = directly below" },
        { en: "Our flat is on the third floor.", note: "on a floor" },
        { en: "The supermarket is between the bank and the park.", note: "between two places" }
      ],
      moreExercises: [
        { q: "The cup is ___ the table.", hint: "On a surface.", options: ["in", "on", "under"], answer: 1, why: "On the surface → on the table." },
        { q: "The ball is ___ the box.", hint: "Inside.", options: ["in", "on", "at"], answer: 0, why: "Inside → in the box." },
        { q: "The bank is ___ the supermarket and the school.", hint: "Two places.", options: ["among", "between", "next"], answer: 1, why: "Between two things → between A and B." },
        { q: "Your shoes are ___ the bed.", hint: "Below the bed.", options: ["under", "on", "in front"], answer: 0, why: "Below → under the bed." },
        { q: "She is standing ___ front of the mirror.", hint: "The phrase is ‘in front of’.", options: ["on", "in", "at"], answer: 1, why: "Fixed phrase: in front of." }
      ]
    },
    g08: {
      table: [
        { form: "Positive", rule: "subject + can + base verb", example: "I can swim. She can speak French. They can come." },
        { form: "Negative", rule: "subject + can’t / cannot + base verb", example: "He can’t drive. We cannot stay." },
        { form: "Question", rule: "Can + subject + base verb …?", example: "Can you swim? Can she come with us?" },
        { form: "Short answers", rule: "Yes, I can. / No, I can’t.", example: "“Can Tom cook?” — “Yes, he can.”" },
        { form: "Past ability", rule: "could / couldn’t (general ability in the past)", example: "I could swim when I was four. She couldn’t read at three." },
        { form: "Other tenses", rule: "be able to (future, perfect, infinitive)", example: "I will be able to help you tomorrow. I’d like to be able to fly." }
      ],
      detail: "<h3>What ‘can’ expresses</h3><ul><li><strong>Ability:</strong> <em>I can ride a bike. She can play the piano.</em></li><li><strong>Permission (informal):</strong> <em>Can I go out, Mum?</em> (More formal: <em>May I…?</em>)</li><li><strong>Requests:</strong> <em>Can you open the window, please?</em> (More polite: <em>Could you…?</em>)</li><li><strong>Offers:</strong> <em>Can I help you?</em></li><li><strong>Possibility:</strong> <em>It can be very hot here in summer.</em></li></ul><h3>Can is a modal verb — three rules</h3><ol><li>No <strong>to</strong> after can: <em>I can swim.</em> (NOT “I can to swim”)</li><li>No <strong>-s</strong> for he / she / it: <em>He can swim.</em> (NOT “He cans swim”)</li><li>Use the <strong>base verb</strong>: <em>She can play.</em> (NOT “plays / playing”)</li></ol><p>Word order in questions is simply Can + subject + verb: <em>Can you help me?</em> (NOT “Do you can help me?”)</p><h3>can, could, be able to</h3><ul><li><strong>can</strong> = present ability or permission</li><li><strong>could</strong> = general past ability: <em>I could swim when I was five.</em> Also polite requests: <em>Could you help me, please?</em></li><li>For one specific past achievement use <strong>was/were able to</strong>: <em>The fire spread quickly, but everyone <strong>was able to</strong> escape.</em></li><li>For future / perfect / infinitive forms use <strong>be able to</strong>: <em>I’ll be able to come. She has been able to read since she was five.</em></li></ul>",
      mistakes: [
        { wrong: "He can to swim.", right: "He can swim.", why: "No ‘to’ after can — use can + base verb." },
        { wrong: "She cans sing very well.", right: "She can sing very well.", why: "Modal verbs never add -s." },
        { wrong: "Can you to help me?", right: "Can you help me?", why: "After can + subject use the base verb without ‘to’." },
        { wrong: "Do you can play tennis?", right: "Can you play tennis?", why: "‘Can’ makes its own question — no ‘do’." }
      ],
      moreExamples: [
        { en: "Birds can fly, but penguins can’t.", note: "ability and negative ability" },
        { en: "Can I open the window, please?", note: "permission / request" },
        { en: "I could read when I was four.", note: "past ability with could" }
      ],
      moreExercises: [
        { q: "My sister ___ speak three languages.", hint: "Ability with she.", options: ["can", "cans", "can to"], answer: 0, why: "After she, use can + base verb — can never adds -s." },
        { q: "___ you help me, please?", hint: "Polite request.", options: ["Can", "Do", "Are"], answer: 0, why: "Requests with can: Can you help me?" },
        { q: "A fish ___ walk, but it can swim.", hint: "Negative ability.", options: ["can’t", "don’t", "isn’t"], answer: 0, why: "Negative ability → can’t + base verb." },
        { q: "He ___ ride a bike when he was five.", hint: "Past ability.", options: ["could", "can", "cans"], answer: 0, why: "Past ability → could." },
        { q: "Can she ___ the piano?", hint: "After can + subject.", options: ["play", "plays", "playing"], answer: 0, why: "After can we use the base verb: play." }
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
