/* Grammar — deep detail for g17–g23: form tables, extra explanations, common mistakes, extra examples & exercises */
(function () {
  "use strict";
  var add = {
    g17: {
      table: [
        { form: "Tense shift", rule: "present simple → past simple · present continuous → past continuous", example: "“I am tired.” → He said he was tired. · “I’m working.” → She said she was working." },
        { form: "Tense shift 2", rule: "past simple → past perfect · present perfect → past perfect", example: "“I saw her.” → He said he had seen her. · “I’ve lost it.” → She said she had lost it." },
        { form: "Modals", rule: "will → would · can → could · may → might · must → had to", example: "“I’ll call you.” → He said he would call me. · “I can drive.” → She said she could drive." },
        { form: "Pronouns", rule: "I → he / she · my → his / her · you → me / us · we → they", example: "“I’m looking for my keys.” → He said he was looking for his keys." },
        { form: "Time & place words", rule: "now → then · today → that day · yesterday → the day before · tomorrow → the next day · here → there · this → that", example: "“I’ll see you tomorrow here.” → He said he would see me the next day there." },
        { form: "say / tell", rule: "say + something (to somebody) · tell + somebody + something", example: "She said (to me) she was tired. = She told me she was tired." },
        { form: "Reported questions", rule: "asked (somebody) + if / whether / wh- word + subject + verb (no inversion)", example: "“Where do you live?” → He asked me where I lived. · “Are you ready?” → She asked if I was ready." },
        { form: "Commands & requests", rule: "told / asked + object + (not) to + base verb", example: "“Sit down!” → He told us to sit down. · “Don’t touch it!” → She told me not to touch it." }
      ],
      detail: "<h3>The big idea: reporting what someone said</h3><p>Direct speech gives the exact words: <em>Tom said, “I’m tired.”</em> Reported (indirect) speech tells someone’s words from another point of view: <em>Tom said (that) he was tired.</em> Notice three changes: <strong>pronouns</strong>, <strong>verb tense</strong> (backshift), and <strong>time/place words</strong>.</p><h3>Backshift — when do we move the tense back?</h3><p>If the reporting verb is in the <strong>past</strong> (<em>said, told, asked, explained</em>), the verb in the reported clause usually moves one step back into the past. If the reporting verb is in the <strong>present</strong> (<em>says, tells, asks</em>), we keep the original tense: <em>Tom says he <strong>is</strong> tired.</em></p><p>Sometimes the tense does not change even after a past reporting verb:</p><ul><li>When the situation is still true now: <em>She said she <strong>lives</strong> in Madrid.</em> (she still lives there)</li><li>With past perfect — it is already the most past tense: <em>He said he <strong>had finished</strong>.</em></li><li>When we report a recent statement: <em>Yesterday he told me he <strong>is</strong> coming to the party.</em></li></ul><h3>Reported questions</h3><p>The reported question is <strong>not a question any more</strong> — it has normal statement word order: subject + verb.</p><ul><li>Yes/No questions → <em>asked + if / whether</em> + statement: <em>“Do you like tea?” → She asked me if I liked tea.</em></li><li>Wh- questions → <em>asked + question word</em> + statement: <em>“Where did you go?” → He asked me where I had gone.</em></li><li>No do / does / did in the reported clause: NOT “He asked me where did I live.”</li><li>Politeness: <em>asked me to…</em> for requests: <em>“Could you open the window?” → She asked me to open the window.</em></li></ul><h3>Reported commands, requests and advice</h3><ul><li><strong>Commands:</strong> told + person + to + verb: <em>“Stand up!” → The teacher told us to stand up.</em></li><li><strong>Negative commands:</strong> told + person + not to + verb: <em>“Don’t be late.” → She told me not to be late.</em></li><li><strong>Requests:</strong> asked + person + to + verb</li><li><strong>Advice:</strong> advised + person + to + verb · <strong>warnings:</strong> warned + person + not to / about · <strong>invitations:</strong> invited + person + to · <strong>reminders:</strong> reminded + person + to</li><li><strong>Suggestions:</strong> suggested + -ing / suggested that + subject + (should) + verb: <em>“Let’s go to the cinema.” → He suggested going to the cinema.</em></li></ul><h3>Useful reporting verbs</h3><p><em>say, tell, ask, answer, reply, explain, add, admit, promise, agree, refuse, offer, complain, apologise, insist, warn, advise, invite, remind, suggest, mention.</em></p>",
      mistakes: [
        { wrong: "She said me she was tired.", right: "She told me she was tired. / She said to me she was tired.", why: "‘Say’ needs ‘to’ before a person; ‘tell’ is followed directly by a person." },
        { wrong: "He asked me where did I live.", right: "He asked me where I lived.", why: "Reported questions use statement word order: subject + verb, no did." },
        { wrong: "He told that he was happy.", right: "He told me that he was happy. / He said that he was happy.", why: "‘Tell’ needs a person after it; ‘say’ does not." },
        { wrong: "She said she will come later.", right: "She said she would come later.", why: "After a past reporting verb, will usually becomes would." }
      ],
      moreExamples: [
        { en: "She said she had never been to Paris.", note: "present perfect → past perfect" },
        { en: "He asked me if I could help him.", note: "reported yes/no question" },
        { en: "The doctor told me to drink more water.", note: "reported command with told + object + to" }
      ],
      moreExercises: [
        { q: "She said she ___ very tired after work.", hint: "Backshift of ‘is’.", options: ["is", "was", "will be"], answer: 1, why: "After a past reporting verb, present becomes past: was." },
        { q: "He asked me where I ___.", hint: "Reported question — statement word order.", options: ["live", "lived", "did live"], answer: 1, why: "Reported question: where I lived (no did)." },
        { q: "The teacher told us ___ quiet.", hint: "Reported command.", options: ["to be", "be", "being"], answer: 0, why: "told + person + to + base verb." },
        { q: "Tom said he ___ call me the next day.", hint: "Backshift of ‘will’.", options: ["will", "would", "would have"], answer: 1, why: "will → would after a past reporting verb." }
      ]
    },
    g18: {
      table: [
        { form: "Third Conditional", rule: "If + past perfect, would have + past participle", example: "If I had studied harder, I would have passed the exam." },
        { form: "Negative", rule: "If + hadn’t + p.p., wouldn’t have + p.p.", example: "If she hadn’t missed the bus, she wouldn’t have been late." },
        { form: "Question", rule: "What would + subject + have + p.p. + if + past perfect?", example: "What would you have done if you had seen the accident?" },
        { form: "Could / might", rule: "could / might have + p.p. in the result", example: "If we had left earlier, we might have caught the train." },
        { form: "Mixed 1: past → present", rule: "If + past perfect, would + base verb", example: "If I had taken that job, I would be a manager now." },
        { form: "Mixed 2: present → past", rule: "If + past simple, would have + p.p.", example: "If I were braver, I would have spoken up at the meeting." },
        { form: "Alternatives to if", rule: "unless · provided / providing · as long as · on condition that · suppose · even if · but for + noun", example: "But for your help, I would have failed. · As long as you finish by Friday, you can go." },
        { form: "Inversion", rule: "Had + subject + p.p. … (= If … had …)", example: "Had I known the truth, I would have told you." }
      ],
      detail: "<h3>Third Conditional: the past that cannot change</h3><p>We use the Third Conditional to imagine a <strong>different past</strong> — something that didn’t happen — and its imagined result. It often expresses <strong>regret</strong> or criticism:</p><ul><li><em>If I <strong>had known</strong> you were coming, I <strong>would have cooked</strong> something better.</em> (I didn’t know → I didn’t cook)</li><li><em>If they <strong>hadn’t helped</strong> us, we <strong>wouldn’t have finished</strong> on time.</em></li></ul><p>Form: <strong>If + had + past participle, would have + past participle.</strong> In the result you can also use <em>could have</em> (possibility/ability) or <em>might have</em> (possibility).</p><h3>Mixed conditionals</h3><p>Sometimes the condition is in one time and the result in another:</p><ul><li><strong>Past cause → present result:</strong> <em>If I <strong>had taken</strong> that job, I <strong>would be</strong> a manager now.</em> (I didn’t take it → not a manager now)</li><li><strong>Present cause → past result:</strong> <em>If I <strong>were</strong> braver, I <strong>would have spoken</strong> up at the meeting.</em> (I am not brave in general → I didn’t speak up then)</li></ul><h3>Alternatives to ‘if’</h3><ul><li><strong>unless</strong> = if … not: <em>You wouldn’t have passed <strong>unless</strong> you had studied.</em></li><li><strong>provided / providing (that)</strong>, <strong>as long as</strong>, <strong>on condition that</strong> = only if: <em>We’ll go for a walk, <strong>as long as</strong> it doesn’t rain.</em></li><li><strong>suppose / supposing</strong> = imagine that: <em>Suppose he had said no — what would you have done?</em></li><li><strong>even if</strong> = it doesn’t matter whether: <em>Even if you had asked me, I wouldn’t have agreed.</em></li><li><strong>but for + noun</strong> = if it wasn’t for / if it hadn’t been for: <em>But for your help, I would have failed.</em> · <em>If it hadn’t been for the rain, we would have eaten outside.</em></li></ul><h3>Formal inversion</h3><p>Drop <em>if</em> and put <strong>Had</strong> before the subject:</p><ul><li><em><strong>Had I known</strong> the truth, I would have told you.</em></li><li><em><strong>Had she not called</strong>, we would have forgotten the appointment.</em></li><li><em><strong>Should</strong> you need any help, please let me know.</em> (future formal)</li><li><em><strong>Were</strong> I to accept the offer, I would have to move abroad.</em> (formal future)</li></ul>",
      mistakes: [
        { wrong: "If I would have known, I would have come.", right: "If I had known, I would have come.", why: "Use had + past participle in the if-clause, never ‘would have’." },
        { wrong: "If I had studied harder, I will have passed.", right: "If I had studied harder, I would have passed.", why: "The result clause needs would have + past participle." },
        { wrong: "If I would be you, I would apologise.", right: "If I were you, I would apologise.", why: "Second/mixed conditional uses the past simple; with ‘be’ use ‘were’." },
        { wrong: "But for your help, I would fail.", right: "But for your help, I would have failed.", why: "‘But for’ + past result refers to the past → would have + past participle." }
      ],
      moreExamples: [
        { en: "If we had left earlier, we would have caught the train.", note: "third conditional — unreal past" },
        { en: "If I had taken that job, I would be a manager now.", note: "mixed: past cause → present result" },
        { en: "Had I known the truth, I would have told you.", note: "formal inversion" }
      ],
      moreExercises: [
        { q: "If I ___ about the traffic, I would have been on time.", hint: "If-clause in the third conditional.", options: ["had known", "knew", "would know"], answer: 0, why: "Third conditional if-clause = had + past participle." },
        { q: "If I had saved more money, I ___ a car now.", hint: "Mixed conditional: past cause → present result.", options: ["would have", "would have had", "will have"], answer: 0, why: "Present result in a mixed conditional: would + base verb." },
        { q: "___ I known the truth, I would have told you.", hint: "Formal inversion of ‘If I had known’.", options: ["Had", "If", "Have"], answer: 0, why: "Conditional inversion: Had I known = If I had known." },
        { q: "You can borrow my bike ___ you bring it back by Friday.", hint: "A condition: only if.", options: ["as long as", "unless", "even if"], answer: 0, why: "as long as = on condition that." }
      ]
    },
    g19: {
      table: [
        { form: "Never / Rarely / Seldom / Little", rule: "negative adverb + auxiliary + subject + verb", example: "Never have I seen such a beautiful sunset." },
        { form: "Under no circumstances / At no time / On no account", rule: "fronted phrase + auxiliary + subject", example: "Under no circumstances should you open this door." },
        { form: "Not only … but also", rule: "Not only + auxiliary + subject + verb, but (also) …", example: "Not only did she sing, but she also played the piano." },
        { form: "No sooner … than", rule: "No sooner + had + subject + p.p. + than + past simple", example: "No sooner had we left the house than it started to rain." },
        { form: "Hardly … when", rule: "Hardly + had + subject + p.p. + when + past simple", example: "Hardly had she sat down when the phone rang." },
        { form: "Only when / after / then / Not until", rule: "Only + phrase + auxiliary + subject", example: "Only when I got home did I realise my mistake." },
        { form: "So + adjective / Such", rule: "So + adj + be + subject + that … · Such + be + subject + that …", example: "So difficult was the exam that nobody finished it. Such was the demand that tickets sold out." },
        { form: "Concession with ‘as’", rule: "adjective / adverb + as + subject + be / verb", example: "Tired as I was, I carried on working." },
        { form: "Conditional inversion", rule: "Had / Should / Were + subject …", example: "Had I known, I would have helped. Should you need help, just call." }
      ],
      detail: "<h3>What is inversion?</h3><p>In normal English statements the subject comes before the verb: <em>I have never seen such a mess.</em> When we move a <strong>negative or limiting adverbial</strong> to the front for emphasis, the subject and the auxiliary swap places — just like in a question:</p><ul><li><em>I have never seen such a mess.</em> → <em><strong>Never have I</strong> seen such a mess.</em></li><li><em>She not only sings, but she also plays the piano.</em> → <em><strong>Not only does she sing</strong>, but she also plays the piano.</em></li></ul><p>If the original sentence has no auxiliary (present or past simple), add do/does/did:</p><ul><li><em>I little realised what would happen.</em> → <em><strong>Little did I realise</strong> what would happen.</em></li><li><em>He only understood later.</em> → <em><strong>Only later did he understand</strong>.</em></li></ul><h3>Negative / limiting fronted phrases</h3><ul><li>Never · Rarely · Seldom · Little · Hardly ever</li><li>Under no circumstances · On no account · At no time · In no way</li><li>Not only … but also · Not until · Not since</li><li>No sooner … than · Hardly … when · Scarcely … when</li><li>Only when / Only after / Only then / Only by / Only once</li></ul><h3>So and such</h3><ul><li><em><strong>So</strong> + adjective + be + subject + that …</em>: <em>So beautiful was the view that we stopped the car.</em></li><li><em><strong>Such</strong> + be + noun + that …</em>: <em>Such was the demand that tickets sold out in an hour.</em></li><li>With an ordinary verb, no inversion is needed: <em>He spoke so fast that I couldn’t follow him.</em></li></ul><h3>Concession and conditional inversion</h3><ul><li><strong>as / though</strong> = although: <em>Expensive as it was, I bought it.</em> · <em>Try as he might, he couldn’t open the jar.</em></li><li><strong>Had I known</strong> = If I had known: <em>Had I known the truth, I would have told you.</em></li><li><strong>Should you</strong> = If you should: <em>Should you have any questions, please contact us.</em></li><li><strong>Were I / Were he</strong> = If I were / If he were: <em>Were she here, she would know what to do.</em></li></ul><h3>Style and register</h3><p>Inversion is a mark of formal, literary and rhetorical English — great for essays, speeches and headlines. In everyday conversation, normal word order plus intonation (or <em>really</em>, <em>absolutely</em>) is more natural: <em>I’ve never seen such a mess!</em></p>",
      mistakes: [
        { wrong: "Never I have seen such a mess.", right: "Never have I seen such a mess.", why: "After a negative fronted adverb, invert the auxiliary and subject." },
        { wrong: "No sooner he had left than the phone rang.", right: "No sooner had he left than the phone rang.", why: "Negative fronting requires inversion: had he left." },
        { wrong: "Hardly she had sat down when the bell rang.", right: "Hardly had she sat down when the bell rang.", why: "Hardly … when uses inversion after ‘Hardly’: had she sat down." },
        { wrong: "Only after the meeting I understood the decision.", right: "Only after the meeting did I understand the decision.", why: "After ‘Only after…’ we invert with did + base verb." }
      ],
      moreExamples: [
        { en: "Never have I tasted such delicious food.", note: "present perfect inversion" },
        { en: "No sooner had we sat down than the lights went out.", note: "No sooner … than" },
        { en: "Only when you see it for yourself will you believe it.", note: "Only when + inversion" }
      ],
      moreExercises: [
        { q: "Never ___ such a delicious meal!", hint: "Present perfect inversion.", options: ["have I eaten", "I have eaten", "did I ate"], answer: 0, why: "Never have I eaten… (auxiliary before subject)." },
        { q: "No sooner had we left the house ___ it started to rain.", hint: "No sooner … ?", options: ["than", "when", "then"], answer: 0, why: "The pair is ‘No sooner … than’." },
        { q: "Only when I got home ___ that I had lost my keys.", hint: "Inversion after ‘Only when…’.", options: ["I realised", "did I realise", "I did realise"], answer: 1, why: "Only when …, did I realise…" },
        { q: "So ___ was the film that we watched it twice.", hint: "So + adjective + be + subject.", options: ["good", "a good", "better"], answer: 0, why: "So good was the film that…" }
      ]
    },
    g20: {
      table: [
        { form: "Nominalisation", rule: "verb / adjective → noun (often -tion, -ment, -ance, -ity, -ness)", example: "decide → decision · arrive → arrival · fail → failure · analyse → analysis · grow → growth · possible → possibility" },
        { form: "Why nominalise?", rule: "compact, impersonal, formal academic style", example: "The government decided to raise taxes. → The government’s decision to raise taxes…" },
        { form: "Hedging (softening claims)", rule: "may / might / could · appear / seem · tend to · it can be argued · arguably · to some extent · in most cases", example: "The rise in prices may be partly due to the war." },
        { form: "Contrast connectors", rule: "however · nevertheless · nonetheless · whereas · while · although + clause · despite / in spite of + noun / -ing", example: "Although it was cold, we went out. = Despite the cold, we went out." },
        { form: "Addition & cause", rule: "furthermore · moreover · in addition · consequently · therefore · thus · hence · as a result · due to + noun", example: "The road was flooded; consequently, the match was cancelled." },
        { form: "Reformulating", rule: "in other words · that is to say · more simply · in short · to sum up", example: "The evidence is inconclusive — in other words, we simply do not know." },
        { form: "Semi-formal connectors", rule: "albeit + adjective / phrase · notwithstanding + noun · whereby", example: "The plan was accepted, albeit reluctantly. · Notwithstanding the bad weather, the event went ahead." }
      ],
      detail: "<h3>What is nominalisation?</h3><p>Nominalisation means turning a <strong>verb or adjective into a noun</strong>. It makes sentences shorter, more formal and more impersonal — very common in academic papers, reports and news:</p><ul><li>Verb sentence: <em>The company <strong>grew</strong> rapidly and this <strong>surprised</strong> analysts.</em></li><li>Nominalised: <em>The rapid <strong>growth</strong> of the company <strong>surprised</strong> analysts.</em></li></ul><p>Useful suffixes: <strong>-tion</strong> (decide → decision), <strong>-ment</strong> (develop → development), <strong>-ance / -ence</strong> (arrive → arrival), <strong>-ity</strong> (possible → possibility), <strong>-ness</strong> (aware → awareness), <strong>-al</strong> (refuse → refusal), <strong>-th</strong> (grow → growth), <strong>-sis</strong> (analyse → analysis).</p><p><strong>Caution:</strong> too much nominalisation makes writing heavy and hard to read. Balance it with clear active verbs: <em>The government made a decision to undertake an investigation into the incident</em> → better: <em>The government decided to investigate the incident.</em></p><h3>Hedging: saying it carefully</h3><p>Academic writers avoid sounding too certain. Hedging protects your claim and shows care:</p><ul><li><strong>Modals:</strong> may, might, could, would</li><li><strong>Verbs:</strong> appear, seem, tend to, suggest, indicate, it is likely that</li><li><strong>Adverbs:</strong> possibly, probably, arguably, generally, typically, in most cases, to some extent, in part</li><li><strong>Phrases:</strong> It could be argued that… · There is evidence to suggest that… · It is widely believed that… · One possible explanation is…</li></ul><p>Compare: <em>Social media causes depression.</em> (too strong) → <em>Heavy social media use <strong>may contribute to</strong> anxiety in some young people.</em> (careful, defensible)</p><h3>Formal connectors — and their grammar</h3><ul><li><strong>However / Nevertheless / Nonetheless</strong> are adverbs, not conjunctions. They usually begin a sentence (with a comma) or follow a semicolon: <em>The plan was risky. <strong>However</strong>, it succeeded.</em> NOT “However the plan was risky, it succeeded.”</li><li><strong>Although / though / even though / while / whereas</strong> + <strong>clause</strong>: <em>Although the plan was risky, it succeeded.</em></li><li><strong>Despite / in spite of</strong> + <strong>noun / pronoun / -ing</strong>: <em>Despite the risk, it succeeded.</em> · <em>Despite being risky, the plan succeeded.</em> (NO ‘of’ after despite!)</li><li><strong>Because / since / as</strong> + clause; <strong>because of / owing to / due to</strong> + noun: <em>Because of the rain, we stayed in.</em></li><li><strong>Therefore / Consequently / As a result / Thus / Hence</strong> show a result: <em>He had not studied; <strong>therefore</strong>, he failed.</em></li><li><strong>Furthermore / Moreover / In addition / What is more</strong> add information.</li></ul>",
      mistakes: [
        { wrong: "Despite of the rain, we went out.", right: "Despite the rain, we went out.", why: "‘Despite’ is never followed by ‘of’. Compare: in spite of." },
        { wrong: "Although the bad weather, we went out.", right: "Although the weather was bad, we went out.", why: "‘Although’ needs a clause with a verb; for a noun use ‘despite’." },
        { wrong: "However the plan was risky, it succeeded.", right: "The plan was risky. However, it succeeded. / Although the plan was risky, it succeeded.", why: "‘However’ is an adverb, not a conjunction; use ‘although’ to join two clauses." },
        { wrong: "Because of he was ill, he stayed home.", right: "Because he was ill, he stayed home. / Because of his illness, he stayed home.", why: "‘Because of’ takes a noun; ‘because’ takes a clause." }
      ],
      moreExamples: [
        { en: "The rapid growth of cities has created new challenges.", note: "nominalisation of ‘grow / rapid’" },
        { en: "The results may partly be explained by the small sample size.", note: "hedging the claim" },
        { en: "Despite being tired, she finished the report.", note: "despite + -ing" }
      ],
      moreExercises: [
        { q: "___ the heavy rain, the match continued.", hint: "Followed by a noun phrase.", options: ["Despite", "Although", "However"], answer: 0, why: "Despite + noun phrase: Despite the heavy rain." },
        { q: "The team played well; ___, they lost the final.", hint: "Contrast between two sentences.", options: ["however", "although", "therefore"], answer: 0, why: "However, … shows contrast between two clauses/sentences." },
        { q: "The ___ of the new law caused a lot of discussion.", hint: "Noun form of ‘introduce’.", options: ["introduction", "introduce", "introduced"], answer: 0, why: "Nominalisation: introduce → introduction." },
        { q: "Sales fell last year; ___, profits were still high.", hint: "Contrast.", options: ["nevertheless", "despite", "because"], answer: 0, why: "Nevertheless = however; it shows contrast between two clauses." }
      ]
    },
    g21: {
      table: [
        { form: "Mandative subjunctive", rule: "verb of demand / suggestion + that + subject + base verb (all persons)", example: "The doctor recommended that he rest. · I insist that she be told the truth." },
        { form: "Negative subjunctive", rule: "not + base verb", example: "She demanded that he not be released. · It is vital that we not forget." },
        { form: "Passive subjunctive", rule: "be + past participle", example: "The committee requested that the report be submitted by Friday." },
        { form: "Adjectives + subjunctive", rule: "It is essential / vital / necessary / important / crucial / imperative / desirable + that + base verb", example: "It is essential that every student have a library card. · It is imperative that he be informed." },
        { form: "British alternative", rule: "should + base verb is common in British English", example: "They suggested that he should apologise." },
        { form: "Fixed formulae", rule: "frozen subjunctive phrases", example: "Long live the King! · God save the Queen! · Be that as it may… · Come what may… · Suffice it to say… · If need be… · Lest we forget. · So be it." },
        { form: "‘It’s time’ + past", rule: "It’s (high) time + subject + past simple", example: "It’s time we left. · It’s high time you apologised." },
        { form: "‘Lest’", rule: "lest + subject + (should) + base verb — for fear that", example: "Speak quietly lest you wake the baby." }
      ],
      detail: "<h3>What is the subjunctive?</h3><p>The subjunctive is a special verb form used in very formal English to express demands, suggestions, recommendations, necessity and wishes. In the <strong>mandative subjunctive</strong>, the verb stays in its <strong>base form</strong> for every person — even <em>he / she / it</em>:</p><ul><li><em>The doctor recommended that he <strong>rest</strong> for a week.</em> (NOT “rests”)</li><li><em>I insist that she <strong>be</strong> told the truth.</em></li><li><em>It is essential that every student <strong>have</strong> a library card.</em></li><li>Negative: <em>She demanded that he <strong>not be</strong> released.</em></li><li>Passive: <em>The committee requested that the report <strong>be submitted</strong> by Friday.</em></li></ul><h3>When is it used?</h3><ul><li><strong>Verbs:</strong> suggest, recommend, demand, insist, propose, request, require, urge, order, command, ask, prefer, advise</li><li><strong>Adjectives:</strong> essential, vital, necessary, important, crucial, imperative, desirable, advisable, appropriate, mandatory, unacceptable</li><li><strong>Nouns:</strong> suggestion, recommendation, demand, requirement, proposal, request, condition</li></ul><p>Typical pattern: <em>It is vital that <strong>everyone</strong> be present. · The manager’s recommendation was that the deadline <strong>be extended</strong>.</em></p><h3>British vs American English</h3><p>American English strongly prefers the subjunctive: <em>They insisted that he <strong>leave</strong>.</em> British English often avoids it, using <em>should</em> or a different structure: <em>They insisted that he <strong>should</strong> leave.</em> / <em>They insisted on him leaving.</em> Both are acceptable in formal British writing, but the bare subjunctive is standard in exams like IELTS, CAE and CPE.</p><h3>Fixed subjunctive expressions</h3><ul><li><em>Long live the King!</em> · <em>God save the Queen!</em></li><li><em>Be that as it may…</em> (= even if that is true)</li><li><em>Come what may…</em> (= whatever happens)</li><li><em>Suffice it to say…</em> (= it is enough to say)</li><li><em>If need be…</em> (= if necessary)</li><li><em>Lest we forget.</em> (= for fear that we forget)</li><li><em>So be it.</em> (= let it be so)</li><li><em>May you live long and prosper.</em></li><li><em>Truth be told…</em> · <em>Far be it from me to…</em></li></ul><h3>Related structures</h3><ul><li><strong>It’s time + past simple:</strong> <em>It’s time we went home.</em> (NOT “It’s time we go home”.)</li><li><strong>I’d rather + past simple:</strong> <em>I’d rather you didn’t smoke here.</em></li><li><strong>I wish + past simple:</strong> <em>I wish I knew.</em></li></ul>",
      mistakes: [
        { wrong: "The doctor recommended that he rests.", right: "The doctor recommended that he rest.", why: "Mandative subjunctive: use the base verb, not the -s form." },
        { wrong: "It is essential that she is informed immediately.", right: "It is essential that she be informed immediately.", why: "After ‘It is essential that…’, use the base/subjunctive ‘be’." },
        { wrong: "It is vital that he doesn’t be late.", right: "It is vital that he not be late.", why: "Negative subjunctive = not + base verb, without do/does." },
        { wrong: "It’s time we go home.", right: "It’s time we went home.", why: "‘It’s time’ is followed by the past simple for an unreal present wish." }
      ],
      moreExamples: [
        { en: "It is essential that every patient be treated with respect.", note: "passive subjunctive" },
        { en: "They insisted that he not be told about the problem.", note: "negative passive subjunctive" },
        { en: "Be that as it may, we still have to make a decision.", note: "fixed formula" }
      ],
      moreExercises: [
        { q: "It is essential that every student ___ a library card.", hint: "Subjunctive after an adjective of necessity.", options: ["have", "has", "having"], answer: 0, why: "Subjunctive base form: that every student have…" },
        { q: "The doctor recommended that he ___ for a week.", hint: "Subjunctive after ‘recommend’.", options: ["rests", "rest", "resting"], answer: 1, why: "Base verb in the mandative subjunctive: that he rest." },
        { q: "The committee requested that the report ___ by Friday.", hint: "Passive subjunctive.", options: ["be submitted", "is submitted", "submitted"], answer: 0, why: "Passive subjunctive: be + past participle." },
        { q: "It’s high time we ___ home.", hint: "After ‘It’s high time’.", options: ["go", "went", "will go"], answer: 1, why: "It’s high time + past simple: we went." }
      ]
    },
    g22: {
      table: [
        { form: "Preposition + relative pronoun", rule: "preposition + which / whom (formal)", example: "the city in which I grew up · the person to whom I spoke · the method by which it works" },
        { form: "Non-defining clauses", rule: "comma + who / which / whose / where / when + clause", example: "My uncle, who lives in Rome, is a doctor." },
        { form: "Sentential ‘which’", rule: "whole previous clause + , which …", example: "He was late again, which annoyed his boss." },
        { form: "Present participle clause", rule: "-ing (active; same subject as main clause)", example: "Walking home, I met an old friend. (= While I was walking…)" },
        { form: "Past participle clause", rule: "-ed / past participle (passive)", example: "Built in 1900, the house is now a museum. (= which was built…)" },
        { form: "Perfect participle clause", rule: "having + past participle (earlier action, active)", example: "Having finished the report, she emailed it to her manager." },
        { form: "Perfect passive participle", rule: "having been + past participle", example: "Having been warned about the traffic, we left early." },
        { form: "Reduced relative clause", rule: "noun + -ing / past participle (instead of who/which + be)", example: "The man standing at the door is my teacher. · The letter sent yesterday arrived today." },
        { form: "Time & reason clauses with -ing", rule: "when / while / after / before / on / by + -ing · Being + adjective", example: "On arriving at the station, I called my parents. · Being tired, she went to bed early." }
      ],
      detail: "<h3>Formal relative structures</h3><p>In formal writing, prepositions often come before <em>which</em> or <em>whom</em>:</p><ul><li>Informal: <em>the city I grew up in</em> → Formal: <em>the city <strong>in which</strong> I grew up</em></li><li>Informal: <em>the person I spoke to</em> → Formal: <em>the person <strong>to whom</strong> I spoke</em></li><li><em>the extent <strong>to which</strong>… · the degree <strong>to which</strong>… · the means <strong>by which</strong>… · the rate <strong>at which</strong>…</em></li></ul><p>After a preposition never use <em>who</em> or <em>that</em>: NOT “the person to who I spoke” / “the city in that I grew up”. Use <em>whom</em> (people) or <em>which</em> (things).</p><h3>Sentential ‘which’</h3><p><em>Which</em> can refer to the whole idea in the previous clause: <em>He forgot my birthday, <strong>which</strong> upset me.</em> (NOT “that upset me” in careful writing.) Use <strong>which</strong>, never <em>what</em>.</p><h3>Participle clauses — the golden rule</h3><p>A participle clause has <strong>no subject</strong>, so its hidden subject must be the same as the subject of the main clause. If it isn’t, you get a ‘dangling participle’ error:</p><ul><li>WRONG: <em>Walking home, the bag fell from my bike.</em> (the bag wasn’t walking!)</li><li>RIGHT: <em>Walking home, I dropped my bag.</em> / <em>As I was walking home, my bag fell from my bike.</em></li></ul><h3>Types of participle clause</h3><ul><li><strong>Present participle (-ing) — active:</strong> <em><strong>Seeing</strong> the police car, the thief ran away.</em> (= When he saw… / Because he saw…)</li><li><strong>Past participle (-ed/p.p.) — passive:</strong> <em><strong>Written</strong> in 1600, the play is still popular.</em> (= which was written)</li><li><strong>Perfect participle (having + p.p.) — earlier action:</strong> <em><strong>Having finished</strong> the report, she sent it to her manager.</em></li><li><strong>Perfect passive (having been + p.p.):</strong> <em><strong>Having been warned</strong> about the storm, they cancelled the trip.</em></li><li><strong>Negative:</strong> <em><strong>Not knowing</strong> what to say, he remained silent.</em></li><li><strong>Reason with ‘being’:</strong> <em><strong>Being</strong> the youngest, she got the small room.</em></li></ul><h3>Reduced relative clauses</h3><p>Replace ‘who / which + be’ with a participle:</p><ul><li><em>The man who is standing at the door…</em> → <em>The man <strong>standing</strong> at the door…</em></li><li><em>The letter which was sent yesterday…</em> → <em>The letter <strong>sent</strong> yesterday…</em></li><li>Only works for subject relative clauses with <em>be</em>: NOT for “The man who I met…” (can’t say “the man met”).</li></ul><h3>Preposition + -ing</h3><p>Time expressions: <em>on arriving (= when we arrived), while waiting, after finishing, before leaving, by working hard, in spite of being ill, instead of complaining, without saying goodbye.</em></p>",
      mistakes: [
        { wrong: "Walking home, the bag fell from my bike.", right: "Walking home, I dropped my bag. / As I was walking home, my bag fell.", why: "The subject of the participle clause must be the same as the main clause." },
        { wrong: "The city in that I grew up has changed.", right: "The city in which I grew up has changed.", why: "After a preposition use ‘which’ (things) or ‘whom’ (people), never ‘that’." },
        { wrong: "The person to who I spoke was very helpful.", right: "The person to whom I spoke was very helpful.", why: "After a preposition use ‘whom’ for people in formal English." },
        { wrong: "He was late again, that annoyed his boss.", right: "He was late again, which annoyed his boss.", why: "A sentential relative clause uses ‘which’, not ‘that’ or ‘what’." }
      ],
      moreExamples: [
        { en: "The city in which I grew up has changed a lot.", note: "preposition + which" },
        { en: "Having finished the report, she emailed it to her manager.", note: "perfect participle — earlier action" },
        { en: "The letter sent yesterday still hasn’t arrived.", note: "reduced relative clause (passive)" }
      ],
      moreExercises: [
        { q: "The city in ___ I grew up has changed a lot.", hint: "After a preposition.", options: ["which", "that", "where"], answer: 0, why: "Preposition + which: in which I grew up." },
        { q: "___ the report, she emailed it to her manager.", hint: "An action completed before another past action.", options: ["Having finished", "Finished", "Finishing"], answer: 0, why: "Perfect participle for an earlier active action: Having finished…" },
        { q: "The person to ___ I spoke was very helpful.", hint: "People after a preposition (formal).", options: ["who", "whom", "which"], answer: 1, why: "After a preposition use whom for people." },
        { q: "He was late again, ___ annoyed his boss.", hint: "The whole previous clause.", options: ["that", "which", "what"], answer: 1, why: "Sentential relative clause uses which." }
      ]
    },
    g23: {
      table: [
        { form: "Verb phrase ellipsis", rule: "leave out repeated verb after an auxiliary / modal", example: "She has finished her homework, but I haven’t. (= finished mine) · I can swim and she can too." },
        { form: "so / neither + auxiliary", rule: "So + aux + subject (agreeing) · Neither + aux + subject (negative agreement)", example: "“I love tea.” — “So do I.” · “I can’t drive.” — “Neither can I.”" },
        { form: "too / either", rule: "too at the end for positive · either at the end for negative", example: "“I’m tired.” — “I am too.” · “I don’t like it.” — “I don’t either.”" },
        { form: "Substitution with one / ones", rule: "one (singular) · ones (plural) — replace a countable noun", example: "I’ll take the red one. · The old shoes were better than the new ones." },
        { form: "Substitution with do / did", rule: "do / does / did replaces a repeated verb phrase", example: "She runs faster than I do. · He didn’t call, so I did." },
        { form: "so / not after hope, think, suppose, believe, expect, be afraid", rule: "I think so · I hope so · I’m afraid not · I hope not", example: "“Will it rain?” — “I hope not.” · “Is she coming?” — “I think so.”" },
        { form: "do so (formal)", rule: "formal substitute for a verb phrase", example: "If you need help, please ask me to do so." },
        { form: "the former … the latter", rule: "refer to the first / second of two things", example: "We visited Paris and Lyon; the former was busier." }
      ],
      detail: "<h3>Ellipsis: leave out what is obvious</h3><p>English speakers avoid repeating words when the meaning is clear. Leaving them out makes speech and writing more natural:</p><ul><li><em>She ordered fish and I (ordered) chicken.</em></li><li><em>I asked him to help and he did (help).</em></li><li><em>Some people prefer tea; others (prefer) coffee.</em></li></ul><p>With an auxiliary or modal, we keep only the auxiliary: <em>I have finished, but Tom hasn’t (finished).</em> · <em>He can speak English, but I can’t (speak English).</em> · <em>She shouldn’t be late, but she might (be late).</em></p><h3>Agreeing and disagreeing</h3><ul><li><strong>So + auxiliary + subject</strong> = me too: <em>“I love pizza.” — “So do I.”</em> · <em>“I’m tired.” — “So am I.”</em></li><li><strong>Neither / Nor + auxiliary + subject</strong> = me neither: <em>“I can’t swim.” — “Neither can I.”</em></li><li><strong>too / either</strong> at the end: <em>“I’m from Spain.” — “I’m from Spain too.”</em> · <em>“I don’t like noise.” — “I don’t like noise either.”</em></li><li>Be careful with <strong>So + subject + auxiliary</strong> = “yes, you’re right”: <em>“You’re late.” — “So I am!”</em> (= indeed I am)</li></ul><h3>Substitution</h3><ul><li><strong>one / ones</strong> replaces a countable noun: <em>Which bag do you prefer? — The blue one.</em> · <em>My new shoes are nicer than the old ones.</em></li><li><strong>do / does / did</strong> replaces a whole verb phrase: <em>She works harder than she did last year.</em> · <em>I didn’t go, but my brother did.</em></li><li><strong>so / not</strong> after <em>think, believe, suppose, hope, expect, imagine, guess, be afraid</em>: <em>“Is it going to rain?” — “I hope not.”</em> · <em>“Will you come?” — “I expect so.”</em> · <em>“Did she call?” — “I think not.”</em></li><li><strong>do so</strong> is formal: <em>Please fill in the form. You can do so online.</em></li></ul><h3>Discourse patterns for strong writing</h3><ul><li><strong>The former … the latter:</strong> <em>Between Paris and Lyon, the former is larger.</em></li><li><strong>Respectively:</strong> <em>Tom and Sara scored 90 and 85 respectively.</em></li><li><strong>Parallel structure:</strong> <em>She likes reading, writing and painting.</em> (same grammatical form in a list)</li><li><strong>Cohesion:</strong> use pronouns and pointing words to link sentences: <em>This result suggests… · Such measures are necessary… · That is why…</em> Rather than repeating the noun, point back to it clearly.</li><li><strong>Discourse markers:</strong> <em>To begin with… · Furthermore… · On the other hand… · By contrast… · As a result… · In other words… · That said… · All in all… · To sum up…</em></li></ul>",
      mistakes: [
        { wrong: "I don’t like coffee. — Neither I do.", right: "I don’t like coffee. — Neither do I.", why: "The pattern is Neither + auxiliary + subject." },
        { wrong: "I think it so.", right: "I think so.", why: "After think/hope + so/not, don’t add ‘it’." },
        { wrong: "She runs faster than me does.", right: "She runs faster than I do. / She runs faster than me.", why: "Use do to substitute the verb, with the correct subject form: than I do." },
        { wrong: "I was born in Paris. — So was my sister born.", right: "I was born in Paris. — So was my sister.", why: "After So + auxiliary + subject, don’t repeat the whole verb phrase." }
      ],
      moreExamples: [
        { en: "I can’t swim very well, but my brother can.", note: "modal ellipsis: can (= can swim well)" },
        { en: "I don’t like spicy food. — Neither do I.", note: "negative agreement with Neither + aux + subject" },
        { en: "Will it rain? — I hope not.", note: "substitution with so / not" }
      ],
      moreExercises: [
        { q: "I love pizza. — ___ do I.", hint: "Positive agreement.", options: ["So", "Neither", "Too"], answer: 0, why: "Positive agreement: So + auxiliary + subject: So do I." },
        { q: "She can’t drive. — ___ can I.", hint: "Negative agreement.", options: ["So", "Neither", "Either"], answer: 1, why: "Negative agreement: Neither + auxiliary + subject: Neither can I." },
        { q: "Will it rain tomorrow? — I hope ___.", hint: "Negative hope.", options: ["not", "no", "don’t"], answer: 0, why: "The fixed pattern is ‘I hope not’." },
        { q: "Which shirt do you prefer — the white one or the blue ___?", hint: "Replace a singular countable noun.", options: ["it", "one", "ones"], answer: 1, why: "Use ‘one’ to replace a singular countable noun: the blue one." }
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
