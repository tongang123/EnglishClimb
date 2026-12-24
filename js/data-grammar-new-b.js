/* Grammar — new topics part B (g29–g32): B1/B2 */
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "g29", title: "Defining Relative Clauses", icon: "🪢", level: "B1", tag: "Clauses", color: "#dff7ec",
    summary: "Join two ideas and say exactly which person, thing, place or time you mean: the woman who lives next door, the book I bought.",
    rules: "<p>A <strong>defining relative clause</strong> tells us <em>which</em> person or thing we mean. It is essential to the meaning — without it, the sentence is incomplete. <strong>No commas!</strong></p><ul><li><strong>who</strong> = people (subject or object): <em>The woman <strong>who</strong> lives next door is a doctor.</em></li><li><strong>which</strong> = things: <em>The book <strong>which</strong> I bought is good.</em></li><li><strong>that</strong> = people or things (common in speech): <em>The man <strong>that</strong> called you is my uncle.</em></li><li><strong>whose</strong> = possession: <em>The girl <strong>whose</strong> father is a pilot.</em></li><li><strong>where</strong> = places: <em>The café <strong>where</strong> we met is closed.</em></li><li><strong>when</strong> = times: <em>I remember the day <strong>when</strong> we first met.</em></li></ul><p><strong>Object pronouns can be left out:</strong> <em>The book (which) I bought…</em> · <em>The man (who) we met…</em></p><p><strong>Subject pronouns cannot be left out:</strong> <em>The woman who lives next door…</em> (NOT “The woman lives next door is a doctor”.)</p><p>⚠️ Never repeat the pronoun: NOT “The man who he called…”.</p><p>After prepositions, put the preposition at the end in informal English: <em>the person I spoke <strong>to</strong></em>; very formal: <em>the person <strong>to whom</strong> I spoke</em>.</p>",
    table: [
      { form: "who", rule: "people — subject or object", example: "The teacher who helped me was very kind." },
      { form: "which", rule: "things — subject or object", example: "The phone which I bought is very fast." },
      { form: "that", rule: "people or things — defining clauses only", example: "The film that we saw was funny." },
      { form: "whose", rule: "possession (people / things)", example: "The boy whose bike was stolen called the police." },
      { form: "where", rule: "places", example: "The house where I grew up is still there." },
      { form: "when", rule: "times", example: "I’ll never forget the day when we met." },
      { form: "omitted pronoun", rule: "object only (who / which / that)", example: "The book (which) I read was great." }
    ],
    detail: "<h3>Defining vs non-defining — commas change the meaning</h3><p><strong>Defining</strong> (no commas): <em>The students who study hard pass the exam.</em> = only the hard-working students pass.</p><p><strong>Non-defining</strong> (with commas): <em>The students, who study hard, pass the exam.</em> = all the students pass; the extra information is not essential. <strong>Never use ‘that’</strong> in a non-defining clause: <em>My uncle, who lives in Rome, is a doctor.</em> (NOT “My uncle, that lives in Rome…”).</p><h3>Subject or object?</h3><ul><li><strong>Subject</strong> relative (the pronoun is the subject of the clause): <em>The woman <strong>who</strong> called you…</em> → cannot be omitted.</li><li><strong>Object</strong> relative (there is another subject): <em>The woman <strong>who</strong> I called…</em> → can be omitted: <em>The woman I called…</em></li></ul><h3>Prepositions</h3><p>Informal: <em>the friend I went <strong>with</strong></em> · <em>the pen I wrote <strong>with</strong></em>. Formal: <em>the friend <strong>with whom</strong> I went</em> · <em>the pen <strong>with which</strong> I wrote</em>. In formal style we never use ‘that’ after a preposition: NOT “the person to that I spoke”.</p><h3>Useful details</h3><ul><li><strong>whose</strong> vs <strong>who’s</strong>: <em>whose</em> = possession; <em>who’s</em> = who is.</li><li><strong>where</strong> = <em>in / at which</em>: <em>the town where I live</em> = <em>the town in which I live</em>.</li><li><strong>when</strong> = <em>on / in which</em>: <em>the day when we met</em>.</li><li>After superlatives, <em>all, everything, only</em> and ordinal numbers, use <strong>that</strong>: <em>It’s the best film that I have ever seen.</em></li></ul>",
    mistakes: [
      { wrong: "The man who he called you is my uncle.", right: "The man who called you is my uncle.", why: "Never repeat the subject pronoun after who / that." },
      { wrong: "The woman lives next door is a doctor.", right: "The woman who lives next door is a doctor.", why: "A subject relative pronoun cannot be left out." },
      { wrong: "My uncle, that lives in Rome, is a doctor.", right: "My uncle, who lives in Rome, is a doctor.", why: "Non-defining clauses (with commas) never use that." },
      { wrong: "This is the book whose I told you about.", right: "This is the book which I told you about.", why: "Use which/that for things; whose means possession." }
    ],
    examples: [
      { en: "The woman who lives next door is a doctor.", note: "who = subject (people)" },
      { en: "The book which I bought yesterday is excellent.", note: "which = object (things) — or omit it" },
      { en: "That’s the man whose car was stolen.", note: "whose = possession" },
      { en: "The café where we had lunch has closed.", note: "where = place" },
      { en: "I’ll never forget the day when we first met.", note: "when = time" },
      { en: "The friend I went to school with lives in Canada.", note: "preposition at the end; object pronoun omitted" }
    ],
    exercises: [
      { q: "The woman ___ lives next door is a doctor.", hint: "People, subject.", options: ["which", "who", "whose"], answer: 1, why: "People → who (subject)." },
      { q: "This is the book ___ I told you about.", hint: "Things.", options: ["who", "where", "which"], answer: 2, why: "Things → which (or that)." },
      { q: "The café ___ we had lunch has closed.", hint: "Place.", options: ["which", "where", "who"], answer: 1, why: "Place → where (= in which)." },
      { q: "The girl ___ bike was stolen is crying.", hint: "Possession.", options: ["who", "whose", "which"], answer: 1, why: "Possession → whose." },
      { q: "The film ___ we saw last night was amazing.", hint: "Things, object.", options: ["that", "who", "whose"], answer: 0, why: "Things → that / which." },
      { q: "Do you know the man ___ is talking to Sara?", hint: "People, subject.", options: ["whose", "which", "who"], answer: 2, why: "People, subject → who." },
      { q: "This is the best coffee ___ I have ever tasted.", hint: "After a superlative.", options: ["which", "that", "what"], answer: 1, why: "After superlatives we usually use that." },
      { q: "The people ___ we met at the party were very friendly.", hint: "People, object.", options: ["whose", "who", "which"], answer: 1, why: "People (object) → who / that, or omit it." },
      { q: "I’ll never forget the day ___ I got my first job.", hint: "Time.", options: ["which", "where", "when"], answer: 2, why: "Time → when (= on which)." },
      { q: "The restaurant ___ we went to was expensive.", hint: "The pronoun is the object of ‘to’.", options: ["which", "whose", "where"], answer: 0, why: "The relative pronoun is the object of ‘to’ → which / that (or omit)." }
    ]
  },
  {
    id: "g30", title: "Gerunds & Infinitives", icon: "🔁", level: "B1", tag: "Verb patterns", color: "#fff0e8",
    summary: "When to say I enjoy reading, I want to read, I stopped smoking or I stopped to smoke — and why.",
    rules: "<p>After some verbs we use the <strong>-ing</strong> form (gerund); after others we use the <strong>to-infinitive</strong>. Learn the verb groups.</p><p><strong>Verb + -ing</strong>: enjoy, finish, mind, keep, suggest, avoid, practise, imagine, consider, miss, deny, admit, recommend, <strong>look forward to</strong>, <strong>be used to</strong>, <strong>be good at</strong>, interested in, without.</p><ul><li><em>I enjoy <strong>reading</strong>.</em> · <em>She suggested <strong>taking</strong> a taxi.</em></li><li><em>I’m looking forward to <strong>seeing</strong> you.</em> (to = preposition → -ing)</li></ul><p><strong>Verb + to + infinitive</strong>: want, need, decide, plan, hope, learn, agree, refuse, promise, offer, seem, expect, choose, manage, afford, would like, would love.</p><ul><li><em>They decided <strong>to stay</strong>.</em> · <em>She promised <strong>to help</strong> me.</em></li></ul><p><strong>Verb + object + to + infinitive</strong>: ask, tell, want, advise, allow, encourage, expect, order, remind, warn, invite, would like.</p><ul><li><em>He asked me <strong>to wait</strong>.</em> · <em>My parents allow me <strong>to stay</strong> up late.</em></li></ul><p><strong>Both forms, same meaning</strong>: like, love, hate, prefer, begin, start, continue.</p><p><strong>Both forms, different meaning</strong>: stop, remember, forget, regret, try.</p><ul><li><em>I stopped <strong>smoking</strong>.</em> (quit) vs <em>I stopped <strong>to smoke</strong>.</em> (paused in order to smoke)</li><li><em>Remember <strong>to lock</strong> the door!</em> (a task) vs <em>I remember <strong>locking</strong> it.</em> (a memory)</li><li><em>Try <strong>pushing</strong> the door.</em> (experiment) vs <em>Try <strong>to push</strong> it.</em> (make an effort)</li></ul><p><strong>After prepositions → -ing</strong>: <em>good at <strong>cooking</strong>, interested in <strong>learning</strong>, before <strong>leaving</strong>, without <strong>saying</strong> goodbye.</em></p><p><strong>make / let + person + base verb</strong>: <em>She made me <strong>laugh</strong>.</em> · <em>He let me <strong>go</strong>.</em> (help + (to) do)</p><p><strong>go + -ing</strong> (sports/activities): <em>go swimming, go shopping</em>. <strong>Infinitive of purpose</strong>: <em>I went out <strong>to buy</strong> milk.</em></p>",
    table: [
      { form: "verb + -ing", rule: "enjoy, finish, mind, keep, suggest, avoid, practise, look forward to", example: "I enjoy listening to podcasts." },
      { form: "verb + to + infinitive", rule: "want, decide, plan, hope, learn, agree, refuse, promise, manage", example: "She decided to study abroad." },
      { form: "verb + object + to", rule: "ask, tell, advise, allow, encourage, expect, remind, want", example: "He asked me to wait." },
      { form: "same meaning", rule: "like, love, hate, begin, start, continue", example: "I like reading / to read before bed." },
      { form: "different meaning", rule: "stop, remember, forget, regret, try", example: "He stopped smoking. / He stopped to smoke." },
      { form: "preposition + -ing", rule: "good at, interested in, before, after, without", example: "Thanks for helping me." },
      { form: "make / let + person", rule: "base verb (no to)", example: "She made me laugh. He let me go." }
    ],
    detail: "<h3>Spelling the -ing form</h3><ul><li>Most verbs: <em>work → working, read → reading</em></li><li>Ends in -e: drop the e → <em>make → making, write → writing</em></li><li>Short vowel + one consonant: double the consonant → <em>run → running, sit → sitting, swim → swimming</em></li><li>Ends in -ie: change to -y → <em>lie → lying, die → dying</em></li></ul><h3>‘To’ is sometimes a preposition</h3><p>In <em>look forward to, be used to, get used to, object to, be committed to</em>, the word ‘to’ is a preposition, so it is followed by <strong>-ing</strong>: <em>I’m looking forward to meeting you.</em> (NOT “to meet you” in careful grammar). Compare <em>I want to meet you</em> (infinitive).</p><h3>Stop, remember, forget, try, regret</h3><ul><li><strong>stop + -ing</strong> = quit: <em>He stopped eating sugar.</em> · <strong>stop + to do</strong> = pause in order to do something: <em>We stopped to buy petrol.</em></li><li><strong>remember + -ing</strong> = a memory: <em>I remember meeting her at the party.</em> · <strong>remember + to do</strong> = don’t forget to do a task: <em>Remember to call your mother.</em></li><li><strong>forget + -ing</strong> = a memory you don’t have: <em>I’ll never forget seeing the sea for the first time.</em> · <strong>forget + to do</strong> = fail to do a task: <em>I forgot to lock the door.</em></li><li><strong>try + -ing</strong> = experiment: <em>Try adding more salt.</em> · <strong>try + to do</strong> = make an effort: <em>I tried to open the jar, but I couldn’t.</em></li><li><strong>regret + -ing</strong> = feel sorry about the past: <em>I regret saying that.</em> · <strong>regret + to do</strong> = give sad news: <em>We regret to inform you…</em></li></ul><h3>Other useful patterns</h3><ul><li><strong>need + -ing</strong> (BrE): <em>My car needs washing.</em> (= needs to be washed)</li><li><strong>make / let</strong> + person + base verb: <em>He made me cry.</em> But in the passive we add ‘to’: <em>I was made to wait.</em></li><li><strong>help</strong> + (to): <em>She helped me (to) carry the bags.</em></li><li><strong>go + -ing</strong>: <em>go shopping, go swimming, go fishing</em>.</li></ul>",
    mistakes: [
      { wrong: "I enjoy to listen to music.", right: "I enjoy listening to music.", why: "enjoy is always followed by the -ing form." },
      { wrong: "She suggested to take a taxi.", right: "She suggested taking a taxi.", why: "suggest + -ing (or suggest that + clause)." },
      { wrong: "He made me to wait.", right: "He made me wait.", why: "make + person + base verb, without to." },
      { wrong: "I’m looking forward to see you.", right: "I’m looking forward to seeing you.", why: "In ‘look forward to’, to is a preposition → -ing." }
    ],
    examples: [
      { en: "I enjoy listening to music while I cook.", note: "enjoy + -ing" },
      { en: "They decided to look for a new house.", note: "decide + to-infinitive" },
      { en: "Would you mind opening the window?", note: "mind + -ing" },
      { en: "My parents let me stay up late at weekends.", note: "let + person + base verb" },
      { en: "He stopped smoking two years ago.", note: "stop + -ing = quit" },
      { en: "I’m looking forward to seeing you again.", note: "to = preposition → -ing" }
    ],
    exercises: [
      { q: "I enjoy ___ music while I cook.", hint: "enjoy + ?", options: ["listen", "to listen", "listening"], answer: 2, why: "enjoy + -ing: enjoy listening." },
      { q: "She decided ___ a new job.", hint: "decide + ?", options: ["to look for", "looking for", "look for"], answer: 0, why: "decide + to-infinitive." },
      { q: "Would you mind ___ the window?", hint: "mind + ?", options: ["to open", "opening", "open"], answer: 1, why: "mind + -ing." },
      { q: "My parents let me ___ out late at weekends.", hint: "let + person + ?", options: ["to stay", "staying", "stay"], answer: 2, why: "let + person + base verb." },
      { q: "He stopped ___ two years ago. He feels much healthier now.", hint: "Quit a habit.", options: ["to smoke", "smoking", "smoke"], answer: 1, why: "stop + -ing = quit a habit." },
      { q: "I’m looking forward to ___ you again.", hint: "‘to’ is a preposition here.", options: ["see", "seeing", "to see"], answer: 1, why: "look forward to + -ing." },
      { q: "Don’t forget ___ the lights when you leave.", hint: "A task you must do.", options: ["to turn off", "turning off", "turn off"], answer: 0, why: "forget + to do = not forget a task you must do." },
      { q: "She is very good at ___ problems.", hint: "good at + ?", options: ["solve", "to solve", "solving"], answer: 2, why: "good at + -ing." },
      { q: "We went to the shop ___ some bread.", hint: "Purpose.", options: ["buying", "to buy", "buy"], answer: 1, why: "Infinitive of purpose: in order to buy." },
      { q: "I remember ___ him at the party last year.", hint: "A memory of the past.", options: ["to meet", "meeting", "meet"], answer: 1, why: "remember + -ing = a memory of the past." }
    ]
  },
  {
    id: "g31", title: "Causatives: have / get something done", icon: "🔧", level: "B2", tag: "Structures", color: "#fff6d9",
    summary: "Say that someone else does something for you: I had my car repaired. She got her hair cut.",
    rules: "<p><strong>have + object + past participle</strong> = someone else does something for you (often because you arranged it): <em>I <strong>had my car repaired</strong>.</em> · <em>She’s <strong>having her hair cut</strong>.</em> · <em>We <strong>had our house painted</strong>.</em></p><p><strong>get + object + past participle</strong> = the same meaning, a little more informal: <em>I <strong>got my phone fixed</strong>.</em></p><p><strong>have + person + base verb</strong> = arrange for someone to do something: <em>I <strong>had the plumber fix</strong> the tap.</em></p><p><strong>get + person + to + base verb</strong> = persuade someone to do it: <em>I <strong>got my brother to help</strong> me.</em></p><p><strong>make + person + base verb</strong> = force: <em>The teacher <strong>made us work</strong> hard.</em></p><p><strong>have something done</strong> can also describe something that happens to you (usually bad): <em>He <strong>had his wallet stolen</strong>.</em> · <em>She <strong>had her bike damaged</strong>.</em></p><p><strong>Tenses:</strong> have / has / had + object + past participle · will have · am having · have had.<br><em>Did you <strong>have your eyes tested</strong>?</em> · <em>I’<strong>m having my car serviced</strong> tomorrow.</em></p><p><strong>need + object + past participle</strong> (or need + -ing): <em>My hair <strong>needs cutting</strong>.</em> = <em>My hair needs to be cut.</em></p><p><strong>Word order:</strong> the object goes between have/get and the past participle: <em>I had <strong>my hair cut</strong>.</em> (NOT “I had cut my hair” — that means you did it yourself!)</p>",
    table: [
      { form: "have + object + p.p.", rule: "arrange for something to be done (service)", example: "I had my car repaired." },
      { form: "get + object + p.p.", rule: "same, more informal", example: "I got my phone fixed." },
      { form: "have + person + base verb", rule: "arrange for a person to do something", example: "I had the plumber fix the tap." },
      { form: "get + person + to + verb", rule: "persuade someone to do something", example: "I got my brother to help me." },
      { form: "make + person + base verb", rule: "force someone to do something", example: "The teacher made us work hard." },
      { form: "have + object + p.p. (experience)", rule: "something happened to you (often bad)", example: "He had his wallet stolen." },
      { form: "need + -ing / p.p.", rule: "passive meaning", example: "My hair needs cutting." }
    ],
    detail: "<h3>Doing it yourself or having it done?</h3><ul><li><em>I cut my hair yesterday.</em> = I used the scissors myself.</li><li><em>I had my hair cut yesterday.</em> = a hairdresser did it for me.</li><li><em>We painted the house.</em> = we did the work.</li><li><em>We had the house painted.</em> = painters did the work for us.</li></ul><h3>Why do we use the causative?</h3><ul><li><strong>Services and arrangements:</strong> <em>I had my hair cut. She had her nails done. We’re having the kitchen redesigned.</em></li><li><strong>Bad experiences (something that happened to you):</strong> <em>He had his phone stolen. They had their car broken into. I had my leg injured in the match.</em></li><li><strong>Ordering someone else’s work:</strong> <em>The manager had the report rewritten.</em></li></ul><h3>Tense and form</h3><p>The verb <em>have</em> changes tense; the past participle never changes:</p><ul><li>Present: <em>I have my hair cut every month.</em></li><li>Past: <em>I had my hair cut last week.</em></li><li>Continuous: <em>She is having her car repaired right now.</em></li><li>Perfect: <em>We have had our windows cleaned.</em></li><li>Future: <em>I’ll have my eyes tested tomorrow.</em></li><li>Questions and negatives use do/does/did: <em>Did you have your suit cleaned? I didn’t have it fixed.</em></li></ul><h3>‘Have someone do’ vs ‘get someone to do’</h3><p><em>have</em> sounds more organised/formal, <em>get</em> more informal and often involves persuasion: <em>The boss had the secretary type the letter.</em> / <em>I finally got him to apologise.</em></p><h3>By + doer</h3><p>We can add who did it with <em>by</em>: <em>We had the wall painted by a local artist.</em></p>",
    mistakes: [
      { wrong: "I had cut my hair at the salon.", right: "I had my hair cut at the salon.", why: "Causative word order: have + object + past participle. ‘I had cut my hair’ means you cut it yourself." },
      { wrong: "She got fixed her phone.", right: "She got her phone fixed.", why: "The object comes between get and the past participle." },
      { wrong: "He made me to wait.", right: "He made me wait.", why: "make + person + base verb (no to)." },
      { wrong: "I got him help me.", right: "I got him to help me.", why: "get + person + to + base verb." }
    ],
    examples: [
      { en: "I had my car repaired yesterday.", note: "past causative: had + object + p.p." },
      { en: "She is having her hair cut this afternoon.", note: "present continuous causative" },
      { en: "We got a plumber to fix the leak.", note: "get + person + to + verb" },
      { en: "Did you have your eyes tested?", note: "causative question with did" },
      { en: "He had his wallet stolen on the bus.", note: "bad experience — had + object + p.p." },
      { en: "My hair needs cutting.", note: "need + -ing = needs to be cut" }
    ],
    exercises: [
      { q: "I ___ my car repaired yesterday.", hint: "Past causative.", options: ["had", "have had repaired", "repaired"], answer: 0, why: "Past causative: had + object + past participle." },
      { q: "She is having her hair ___ this afternoon.", hint: "Causative: have + object + ?", options: ["cut", "to cut", "cutting"], answer: 0, why: "have + object + past participle: have her hair cut." },
      { q: "We got a plumber ___ the leak.", hint: "get + person + ?", options: ["fix", "to fix", "fixing"], answer: 1, why: "get + person + to + base verb." },
      { q: "Did you have your eyes ___?", hint: "Causative question.", options: ["test", "tested", "to test"], answer: 1, why: "Past participle in the causative: have your eyes tested." },
      { q: "He had his wallet ___ on the bus.", hint: "Something bad happened to him.", options: ["stolen", "steal", "stealing"], answer: 0, why: "Experience (something bad): had his wallet stolen." },
      { q: "My parents made me ___ my room.", hint: "make + person + ?", options: ["to clean", "cleaning", "clean"], answer: 2, why: "make + person + base verb." },
      { q: "I think my hair needs ___.", hint: "need + -ing (passive meaning).", options: ["cut", "to cut", "cutting"], answer: 2, why: "need + -ing (passive meaning): needs cutting = needs to be cut." },
      { q: "I’ll have my assistant ___ you the report.", hint: "Arrange for someone to do something.", options: ["send", "to send", "sending"], answer: 0, why: "have + person + base verb = arrange for someone to do something." },
      { q: "Choose the sentence about a haircut done by a professional.", hint: "Someone else did it.", options: ["I cut my hair yesterday.", "I had my hair cut yesterday.", "My hair was cutting yesterday."], answer: 1, why: "Causative ‘had my hair cut’ shows someone else did it." },
      { q: "She got her brother ___ her with her homework.", hint: "get + person + ?", options: ["help", "helping", "to help"], answer: 2, why: "get + person + to + base verb." }
    ]
  },
  {
    id: "g32", title: "Modals of Deduction & Past Speculation", icon: "🕵️", level: "B2", tag: "Modals", color: "#e7e7ff",
    summary: "Say how sure you are: she must be at home, he can’t have done it, they might have missed the bus, I should have called.",
    rules: "<p><strong>Present deduction</strong>:</p><ul><li><strong>must be</strong> = I’m sure it’s true: <em>The lights are on — she <strong>must be</strong> at home.</em></li><li><strong>can’t be / couldn’t be</strong> = I’m sure it’s not true: <em>He <strong>can’t be</strong> at work; it’s Sunday.</em></li><li><strong>might / may / could be</strong> = it’s possible: <em>She <strong>might be</strong> at the gym.</em></li><li><strong>Continuous</strong>: <strong>must be doing / can’t be doing</strong>: <em>He <strong>must be sleeping</strong>.</em></li></ul><p><strong>Past deduction</strong>:</p><ul><li><strong>must have + past participle</strong> = I’m sure it happened: <em>She <strong>must have forgotten</strong> the appointment.</em></li><li><strong>can’t have / couldn’t have + p.p.</strong> = I’m sure it didn’t happen: <em>They <strong>can’t have arrived</strong> yet; it’s only eight o’clock.</em></li><li><strong>might / may / could have + p.p.</strong> = it possibly happened: <em>He <strong>might have missed</strong> the bus.</em></li><li><strong>must have been doing</strong>: <em>She <strong>must have been working</strong> late.</em></li></ul><p><strong>Criticism & regret</strong>: <strong>should have / ought to have + p.p.</strong> = it was a good idea but didn’t happen: <em>You <strong>should have called</strong> me.</em> · <strong>shouldn’t have + p.p.</strong> = you did it and now regret it: <em>I <strong>shouldn’t have said</strong> that.</em></p><p><strong>Unrealised past possibilities</strong>: <strong>could have + p.p.</strong> = it was possible but didn’t happen: <em>We <strong>could have won</strong> the match, but we made too many mistakes.</em></p><p><strong>Unnecessary past</strong>: <strong>needn’t have + p.p.</strong> = you did it but it wasn’t necessary: <em>You <strong>needn’t have bought</strong> bread — we already had some.</em> · <strong>didn’t need to + base</strong> = it wasn’t necessary (so probably you didn’t do it).</p><p><strong>would have + p.p.</strong> = unreal past result: <em>I <strong>would have come</strong> if you had told me.</em></p><p>Other structures: <strong>be likely to</strong> · <strong>be bound to</strong> · <strong>seem / appear</strong>: <em>She seems <strong>to be</strong> tired.</em> · <em>He appears <strong>to have left</strong>.</em></p>",
    table: [
      { form: "must be", rule: "present — certain it is true", example: "She must be at home; the lights are on." },
      { form: "can’t be", rule: "present — certain it is NOT true", example: "He can’t be at work today; it’s Sunday." },
      { form: "might / may / could be", rule: "present — possible", example: "She might be at the gym." },
      { form: "must have + p.p.", rule: "past — certain it happened", example: "She must have forgotten the meeting." },
      { form: "can’t have + p.p.", rule: "past — certain it did NOT happen", example: "They can’t have arrived yet." },
      { form: "might have + p.p.", rule: "past — possibly happened", example: "He might have missed the bus." },
      { form: "should (not) have + p.p.", rule: "past advice / regret", example: "You should have called me. I shouldn’t have said that." },
      { form: "could have + p.p.", rule: "past possibility not realised", example: "We could have won, but we didn’t." },
      { form: "needn’t have + p.p.", rule: "did it, but it wasn’t necessary", example: "You needn’t have bought bread." }
    ],
    detail: "<h3>The certainty scale</h3><p><strong>100% true:</strong> must be / must have done · <strong>100% not true:</strong> can’t be / can’t have done · <strong>about 50% (possible):</strong> might / may / could be / might have done.</p><h3>must vs have to; can’t vs mustn’t</h3><ul><li><strong>must</strong> for deduction: <em>You’ve worked all day — you must be tired.</em> <strong>have to</strong> for obligation: <em>I have to wear a uniform at work.</em></li><li><strong>can’t</strong> for negative deduction: <em>She can’t be at home; her car isn’t there.</em> <strong>mustn’t</strong> for prohibition: <em>You mustn’t smoke here.</em></li><li>For the <strong>past</strong> negative deduction use <strong>can’t have / couldn’t have</strong>, never “mustn’t have”: <em>He can’t have taken it — he wasn’t here.</em></li></ul><h3>should have, could have, would have, needn’t have</h3><ul><li><strong>should have + p.p.</strong> — it was a good idea, but you didn’t do it: <em>You should have told me.</em></li><li><strong>shouldn’t have + p.p.</strong> — you did it, and it was a mistake: <em>I shouldn’t have eaten so much.</em></li><li><strong>could have + p.p.</strong> — it was possible, but you didn’t do it: <em>I could have helped you, but you didn’t ask.</em></li><li><strong>would have + p.p.</strong> — the result of an unreal condition: <em>I would have come if I had known.</em></li><li><strong>needn’t have + p.p.</strong> — you did it, but it wasn’t necessary: <em>You needn’t have waited for me.</em></li><li><strong>didn’t need to + base</strong> — it wasn’t necessary, so usually you didn’t do it: <em>I didn’t need to buy a ticket because it was free.</em></li></ul><h3>Past ability: could vs was able to</h3><p><em>could</em> = general ability in the past: <em>She could swim when she was three.</em> For one specific achievement, use <em>was/were able to</em> or <em>managed to</em>: <em>Although the traffic was terrible, we were able to get to the airport on time.</em> (NOT “we could get to the airport on time”.)</p><h3>Continuous forms and structures</h3><p><em>He must be working.</em> · <em>They must have been driving all night.</em> · <em>She is likely to arrive late.</em> · <em>He seems to have forgotten.</em></p>",
    mistakes: [
      { wrong: "He mustn’t be at home; the lights are off.", right: "He can’t be at home; the lights are off.", why: "For negative deduction use can’t/couldn’t, not mustn’t." },
      { wrong: "She must forgot her keys.", right: "She must have forgotten her keys.", why: "Past deduction = must have + past participle." },
      { wrong: "You mustn’t have bought milk.", right: "You needn’t have bought milk.", why: "Past unnecessary action = needn’t have + past participle." },
      { wrong: "I should called you yesterday.", right: "I should have called you yesterday.", why: "should have + past participle for past advice or regret." }
    ],
    examples: [
      { en: "The lights are on — she must be at home.", note: "certain: present deduction" },
      { en: "He can’t be at work today; it’s a public holiday.", note: "certain negative: present deduction" },
      { en: "She must have forgotten about the meeting.", note: "certain: past deduction" },
      { en: "They can’t have arrived yet — it’s only eight o’clock.", note: "certain negative: past deduction" },
      { en: "I shouldn’t have said that to him.", note: "regret about the past" },
      { en: "You needn’t have bought bread — we already have some.", note: "did it, but it wasn’t necessary" }
    ],
    exercises: [
      { q: "The lights are on. She ___ be at home.", hint: "Certain that it’s true.", options: ["can’t", "must", "might"], answer: 1, why: "Certain that it’s true → must be." },
      { q: "He ___ be at work today — it’s a public holiday.", hint: "Certain that it’s not true.", options: ["must", "can’t", "might"], answer: 1, why: "Certain that it’s not true → can’t be." },
      { q: "I’m not sure where Tom is. He ___ be in the garden.", hint: "Possibility.", options: ["must", "can’t", "might"], answer: 2, why: "Possibility → might be." },
      { q: "The road is wet. It ___ have rained during the night.", hint: "Certain deduction about the past.", options: ["can’t", "must", "shouldn’t"], answer: 1, why: "Certain deduction about the past → must have rained." },
      { q: "They ___ have arrived yet — their flight only left an hour ago.", hint: "Certain negative about the past.", options: ["must", "can’t", "should"], answer: 1, why: "Certain negative deduction about the past → can’t have arrived." },
      { q: "He looks worried. He ___ have missed his train.", hint: "Possible past event.", options: ["might", "mustn’t", "shouldn’t"], answer: 0, why: "Possible past event → might have missed." },
      { q: "I’m sorry I said that. I ___ have been so rude.", hint: "Regret about the past.", options: ["shouldn’t", "needn’t", "can’t"], answer: 0, why: "Criticism/regret: shouldn’t have + past participle." },
      { q: "You ___ have bought bread — we already have two loaves.", hint: "You did it, but it wasn’t necessary.", options: ["mustn’t", "needn’t", "shouldn’t"], answer: 1, why: "You did it but it wasn’t necessary → needn’t have bought." },
      { q: "You ___ have told me you were coming! I would have cooked something.", hint: "It was a good idea but you didn’t do it.", options: ["should", "mustn’t", "needn’t"], answer: 0, why: "It was a good idea but you didn’t do it → should have told." },
      { q: "We ___ have won the match, but we made too many mistakes.", hint: "Unrealised past possibility.", options: ["must", "could", "can’t"], answer: 1, why: "Unrealised past possibility: it was possible but didn’t happen → could have won." }
    ]
  }
]);
