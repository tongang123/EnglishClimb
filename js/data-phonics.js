/* Phonics — sounds, spelling patterns and example words (with audio via speech synthesis) */
window.PHONICS = [
  {
    id: "letters",
    title: "The 26 letter sounds",
    icon: "🔤",
    level: "A0",
    desc: "Every letter has a name and a sound. Tap a card to hear the letter name, its sound and a word.",
    tip: "Say the sound, not just the letter name: /b/ as in ball — not “bee”. Some letters (c, g, i, o, u, y) make more than one sound; here are their most common first sounds.",
    items: [
      { main: "Aa", ipa: "/æ/", say: "A says ah, apple", words: ["apple", "ant", "cat"] },
      { main: "Bb", ipa: "/b/", say: "B says buh, ball", words: ["ball", "book", "boy"] },
      { main: "Cc", ipa: "/k/", say: "C says kuh, cat", words: ["cat", "cup", "car"] },
      { main: "Dd", ipa: "/d/", say: "D says duh, dog", words: ["dog", "door", "bed"] },
      { main: "Ee", ipa: "/e/", say: "E says eh, egg", words: ["egg", "bed", "pen"] },
      { main: "Ff", ipa: "/f/", say: "F says fff, fish", words: ["fish", "fan", "coffee"] },
      { main: "Gg", ipa: "/g/", say: "G says guh, go", words: ["go", "good", "bag"] },
      { main: "Hh", ipa: "/h/", say: "H says huh, hat", words: ["hat", "hand", "home"] },
      { main: "Ii", ipa: "/ɪ/", say: "I says ih, igloo", words: ["igloo", "insect", "sit"] },
      { main: "Jj", ipa: "/dʒ/", say: "J says juh, jam", words: ["jam", "jump", "juice"] },
      { main: "Kk", ipa: "/k/", say: "K says kuh, kite", words: ["kite", "key", "book"] },
      { main: "Ll", ipa: "/l/", say: "L says lll, leg", words: ["leg", "lion", "ball"] },
      { main: "Mm", ipa: "/m/", say: "M says mmm, man", words: ["man", "milk", "mum"] },
      { main: "Nn", ipa: "/n/", say: "N says nnn, nose", words: ["nose", "net", "sun"] },
      { main: "Oo", ipa: "/ɒ/", say: "O says aw, orange", words: ["orange", "ox", "dog"] },
      { main: "Pp", ipa: "/p/", say: "P says puh, pen", words: ["pen", "pig", "cup"] },
      { main: "Qq", ipa: "/kw/", say: "Q says kw, queen", words: ["queen", "quilt", "quick"] },
      { main: "Rr", ipa: "/r/", say: "R says rrr, red", words: ["red", "run", "car"] },
      { main: "Ss", ipa: "/s/", say: "S says sss, sun", words: ["sun", "sit", "bus"] },
      { main: "Tt", ipa: "/t/", say: "T says tuh, top", words: ["top", "ten", "cat"] },
      { main: "Uu", ipa: "/ʌ/", say: "U says uh, up", words: ["up", "umbrella", "cup"] },
      { main: "Vv", ipa: "/v/", say: "V says vvv, van", words: ["van", "vest", "five"] },
      { main: "Ww", ipa: "/w/", say: "W says wuh, water", words: ["water", "web", "window"] },
      { main: "Xx", ipa: "/ks/", say: "X says ks, box", words: ["box", "fox", "six"] },
      { main: "Yy", ipa: "/j/", say: "Y says yuh, yes", words: ["yes", "yellow", "toy"] },
      { main: "Zz", ipa: "/z/", say: "Z says zzz, zoo", words: ["zoo", "zebra", "zero"] }
    ]
  },
  {
    id: "short-vowels",
    title: "Short vowels: a, e, i, o, u",
    icon: "🍎",
    level: "A0",
    desc: "The five short vowel sounds are the heartbeat of English reading: cat, bed, sit, dog, cup.",
    tip: "Short vowels are quick and relaxed. Tap 🔊 and repeat each sound, then read the word family out loud: cat – bat – hat – mat.",
    items: [
      { main: "a", ipa: "/æ/", say: "ah, cat, bat, hat", words: ["cat", "bat", "hat", "mat", "bag"] },
      { main: "e", ipa: "/e/", say: "eh, bed, red, pen", words: ["bed", "red", "pen", "ten", "leg"] },
      { main: "i", ipa: "/ɪ/", say: "ih, sit, big, pig", words: ["sit", "big", "pig", "fish", "six"] },
      { main: "o", ipa: "/ɒ/", say: "aw, dog, hot, box", words: ["dog", "hot", "box", "log", "pot"] },
      { main: "u", ipa: "/ʌ/", say: "uh, cup, bus, sun", words: ["cup", "bus", "sun", "run", "nut"] }
    ]
  },
  {
    id: "magic-e",
    title: "Magic e: long vowel sounds",
    icon: "✨",
    level: "A1",
    desc: "A silent e at the end of a word makes the vowel say its own name: cap → cape, hid → hide.",
    tip: "Compare the pair: cap / cape, bit / bite, not / note. The final e is silent, but it changes the vowel sound.",
    items: [
      { main: "a_e", ipa: "/eɪ/", say: "ay, cake, name, game", words: ["cake", "name", "game", "late", "plane"] },
      { main: "e_e", ipa: "/iː/", say: "ee, these, theme, complete", words: ["these", "theme", "complete", "Chinese"] },
      { main: "i_e", ipa: "/aɪ/", say: "eye, bike, time, kite", words: ["bike", "time", "kite", "five", "line"] },
      { main: "o_e", ipa: "/əʊ/", say: "oh, home, nose, note", words: ["home", "nose", "note", "bone", "rope"] },
      { main: "u_e", ipa: "/juː/", say: "yoo, cube, tube, cute", words: ["cube", "tube", "cute", "huge", "use"] }
    ]
  },
  {
    id: "digraphs",
    title: "Consonant digraphs",
    icon: "🤝",
    level: "A1",
    desc: "Two letters that make one new sound: sh, ch, th, ph, wh, ck, ng, qu.",
    tip: "Don’t say the two letters separately. “sh” is one smooth sound /ʃ/, not “s” + “h”.",
    items: [
      { main: "sh", ipa: "/ʃ/", say: "shh, ship, shoe, fish", words: ["ship", "shoe", "fish", "shop", "wash"] },
      { main: "ch", ipa: "/tʃ/", say: "ch, chair, cheese, lunch", words: ["chair", "cheese", "lunch", "teacher", "much"] },
      { main: "th", ipa: "/θ/", say: "th, think, three, mouth", words: ["think", "three", "mouth", "bath", "thank"] },
      { main: "th", ipa: "/ð/", say: "th, this, mother, brother", words: ["this", "that", "mother", "brother", "the"] },
      { main: "ph", ipa: "/f/", say: "ff, phone, photo, elephant", words: ["phone", "photo", "elephant", "graph"] },
      { main: "wh", ipa: "/w/", say: "w, whale, white, wheel", words: ["whale", "white", "wheel", "when", "where"] },
      { main: "ck", ipa: "/k/", say: "k, sock, duck, clock", words: ["sock", "duck", "clock", "back", "black"] },
      { main: "ng", ipa: "/ŋ/", say: "ng, ring, sing, long", words: ["ring", "sing", "long", "king", "morning"] },
      { main: "qu", ipa: "/kw/", say: "kw, queen, quick, quiet", words: ["queen", "quick", "quiet", "question"] }
    ]
  },
  {
    id: "blends",
    title: "Consonant blends",
    icon: "🧩",
    level: "A1",
    desc: "Two consonants that you can still hear separately: bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, st, tr, sp, sk, sn, sm, sw.",
    tip: "Blend the two sounds smoothly: /b/ + /l/ → black. Start slow, then say the word at normal speed.",
    items: [
      { main: "bl", ipa: "/bl/", say: "bl, black, blue, block", words: ["black", "blue", "block", "blind"] },
      { main: "br", ipa: "/br/", say: "br, bread, brown, brother", words: ["bread", "brown", "brother", "brush"] },
      { main: "cl", ipa: "/kl/", say: "cl, clock, clean, class", words: ["clock", "clean", "class", "club"] },
      { main: "cr", ipa: "/kr/", say: "cr, crab, cry, cream", words: ["crab", "cry", "cream", "cross"] },
      { main: "dr", ipa: "/dr/", say: "dr, drum, drink, drive", words: ["drum", "drink", "drive", "dress"] },
      { main: "fl", ipa: "/fl/", say: "fl, flag, flower, fly", words: ["flag", "flower", "fly", "floor"] },
      { main: "fr", ipa: "/fr/", say: "fr, frog, friend, fruit", words: ["frog", "friend", "fruit", "Friday"] },
      { main: "gl", ipa: "/gl/", say: "gl, glass, glue, glove", words: ["glass", "glue", "glove", "glad"] },
      { main: "gr", ipa: "/gr/", say: "gr, green, grass, grape", words: ["green", "grass", "grape", "grow"] },
      { main: "pl", ipa: "/pl/", say: "pl, plane, play, please", words: ["plane", "play", "please", "plate"] },
      { main: "pr", ipa: "/pr/", say: "pr, present, prince, price", words: ["present", "prince", "price", "practise"] },
      { main: "st", ipa: "/st/", say: "st, star, stop, story", words: ["star", "stop", "story", "street"] },
      { main: "tr", ipa: "/tr/", say: "tr, tree, train, trip", words: ["tree", "train", "trip", "truck"] },
      { main: "sp", ipa: "/sp/", say: "sp, spoon, sport, spider", words: ["spoon", "sport", "spider", "speak"] },
      { main: "sk", ipa: "/sk/", say: "sk, sky, school, skirt", words: ["sky", "school", "skirt", "skip"] },
      { main: "sn", ipa: "/sn/", say: "sn, snake, snow, snack", words: ["snake", "snow", "snack", "snore"] },
      { main: "sm", ipa: "/sm/", say: "sm, smile, small, smoke", words: ["smile", "small", "smoke", "smart"] },
      { main: "sw", ipa: "/sw/", say: "sw, swim, sweet, swing", words: ["swim", "sweet", "swing", "sweater"] }
    ]
  },
  {
    id: "vowel-teams",
    title: "Vowel teams",
    icon: "🌈",
    level: "A2",
    desc: "Two vowels together often make one long sound: ai, ay, ee, ea, ie, igh, oa, ow, oo, ou, oi, oy, au, aw.",
    tip: "When two vowels go walking, the first one often does the talking: rain, boat, team — say the long vowel sound, not two short sounds.",
    items: [
      { main: "ai / ay", ipa: "/eɪ/", say: "ay, rain, train, play", words: ["rain", "train", "play", "day"] },
      { main: "ee / ea", ipa: "/iː/", say: "ee, tree, green, sea", words: ["tree", "green", "sea", "read"] },
      { main: "ea (short e)", ipa: "/e/", say: "eh, bread, head, weather", words: ["bread", "head", "weather", "ready"] },
      { main: "ie / igh", ipa: "/aɪ/", say: "eye, pie, night, light", words: ["pie", "tie", "night", "light"] },
      { main: "oa / ow", ipa: "/əʊ/", say: "oh, boat, coat, snow", words: ["boat", "coat", "snow", "window"] },
      { main: "oo (short)", ipa: "/ʊ/", say: "oo, book, look, good", words: ["book", "look", "good", "foot"] },
      { main: "oo (long)", ipa: "/uː/", say: "oo, moon, food, cool", words: ["moon", "food", "cool", "school"] },
      { main: "ou / ow", ipa: "/aʊ/", say: "ow, cloud, house, cow", words: ["cloud", "house", "cow", "brown"] },
      { main: "oi / oy", ipa: "/ɔɪ/", say: "oy, coin, boy, toy", words: ["coin", "boy", "toy", "voice"] },
      { main: "au / aw", ipa: "/ɔː/", say: "aw, autumn, saw, draw", words: ["autumn", "saw", "draw", "August"] }
    ]
  },
  {
    id: "r-controlled",
    title: "R-controlled vowels",
    icon: "🚗",
    level: "A2",
    desc: "When a vowel is followed by r, the r changes its sound: car, her, bird, fork, nurse.",
    tip: "Say the vowel and the /r/ together as one sound: ar in car, ir/ur/er in bird, nurse, teacher.",
    items: [
      { main: "ar", ipa: "/ɑːr/", say: "ar, car, star, park", words: ["car", "star", "park", "garden"] },
      { main: "er", ipa: "/ər/", say: "er, teacher, water, sister", words: ["teacher", "water", "sister", "dinner"] },
      { main: "ir", ipa: "/ɜːr/", say: "ir, bird, girl, shirt", words: ["bird", "girl", "shirt", "first"] },
      { main: "or", ipa: "/ɔːr/", say: "or, fork, horse, short", words: ["fork", "horse", "short", "morning"] },
      { main: "ur", ipa: "/ɜːr/", say: "ur, nurse, turn, purple", words: ["nurse", "turn", "purple", "Thursday"] },
      { main: "air / are", ipa: "/eər/", say: "air, chair, hair, square", words: ["chair", "hair", "square", "stairs"] },
      { main: "ear", ipa: "/ɪər/", say: "ear, ear, hear, near", words: ["ear", "hear", "near", "year"] },
      { main: "oor / ore", ipa: "/ɔːr/", say: "or, door, floor, board", words: ["door", "floor", "board", "four"] }
    ]
  },
  {
    id: "advanced",
    title: "Tricky sounds & advanced spelling",
    icon: "🎓",
    level: "B1",
    desc: "Silent letters, soft c and g, -tion, -sion, -ture, the many sounds of -ough, and the schwa /ə/.",
    tip: "English spelling is not always phonetic. Learn these patterns as whole word families — and always listen and repeat.",
    items: [
      { main: "kn", ipa: "/n/", say: "n, knife, know, knee", words: ["knife", "know", "knee", "knock"] },
      { main: "wr", ipa: "/r/", say: "r, write, wrong, wrist", words: ["write", "wrong", "wrist", "wrap"] },
      { main: "mb", ipa: "/m/", say: "m, lamb, climb, comb", words: ["lamb", "climb", "comb", "thumb"] },
      { main: "silent t", ipa: "/s/", say: "listen, castle, whistle", words: ["listen", "castle", "whistle", "often"] },
      { main: "soft c", ipa: "/s/", say: "s, city, centre, cycle", words: ["city", "centre", "cycle", "face"] },
      { main: "soft g", ipa: "/dʒ/", say: "j, giant, gym, age", words: ["giant", "gym", "age", "bridge"] },
      { main: "-tion", ipa: "/ʃən/", say: "shun, station, nation, action", words: ["station", "nation", "action", "information"] },
      { main: "-sion", ipa: "/ʒən/", say: "zhun, television, vision, decision", words: ["television", "vision", "decision", "occasion"] },
      { main: "-ture", ipa: "/tʃər/", say: "cher, picture, nature, future", words: ["picture", "nature", "future", "furniture"] },
      { main: "ough /ʌf/", ipa: "/ʌf/", say: "uff, tough, rough, enough", words: ["tough", "rough", "enough"] },
      { main: "ough /əʊ/", ipa: "/əʊ/", say: "oh, though, although, dough", words: ["though", "although", "dough"] },
      { main: "ough /uː/", ipa: "/uː/", say: "oo, through", words: ["through"] },
      { main: "ough /ɔː/", ipa: "/ɔː/", say: "aw, thought, bought, fought", words: ["thought", "bought", "fought"] },
      { main: "schwa", ipa: "/ə/", say: "uh, banana, sofa, teacher", words: ["banana", "sofa", "teacher", "computer"] }
    ]
  }
];
