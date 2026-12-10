/*
 GRAMMAR CONDITION — app.js
 Database contract:
 QUESTION_BANK[grammarLanguage][grammarLanguage][CEFR level] = exactly 25 items.
 Each item: { q, options: [4 strings], correct: 0..3, explanation }
 Only fully populated packs are playable. Missing packs are never filled with fake/template questions.
*/
"use strict";

const SUPPORTED_LANGUAGES = [
  "French",
  "Spanish",
  "Bulgarian",
  "English",
  "Russian"
];
const LEVELS = ["A1","A2","B1","B2","C1","C2"];
const QUESTIONS_PER_LEVEL = 25;

// Starter content supplied with this project: English A1 and Bulgarian A1,
// both with English-language explanations. Add further verified packs below.
const QUESTION_BANK = {
  English: {
    English: {
      A1: [
      { q: "Choose the correct form: She ___ a student.", options: ["am", "is", "are", "be"], correct: 1, explanation: "Use 'is' with he, she and it." },
      { q: "Complete: They ___ from Italy.", options: ["is", "am", "are", "be"], correct: 2, explanation: "Use 'are' with the subject 'they'." },
      { q: "Choose the correct article: ___ apple.", options: ["a", "an", "the", "no article"], correct: 1, explanation: "Use 'an' before a vowel sound." },
      { q: "Choose the plural of 'child'.", options: ["childs", "childes", "children", "childrens"], correct: 2, explanation: "'Children' is the irregular plural." },
      { q: "Complete: I ___ coffee every morning.", options: ["drink", "drinks", "drinking", "drank"], correct: 0, explanation: "Use the base verb with 'I' in the present simple." },
      { q: "Choose the correct sentence.", options: ["He don't like tea.", "He doesn't likes tea.", "He doesn't like tea.", "He not like tea."], correct: 2, explanation: "Use doesn't + base verb with he/she/it." },
      { q: "Complete: ___ you speak English?", options: ["Does", "Are", "Do", "Is"], correct: 2, explanation: "Use 'do' to form present simple questions with 'you'." },
      { q: "Choose the correct possessive: This is ___ book.", options: ["I", "me", "my", "mine's"], correct: 2, explanation: "Use 'my' before a noun." },
      { q: "Complete: There ___ two chairs in the room.", options: ["is", "are", "am", "be"], correct: 1, explanation: "Use 'are' with plural nouns." },
      { q: "Choose the correct preposition: The cat is ___ the table.", options: ["on", "at", "to", "from"], correct: 0, explanation: "Use 'on' for something resting on a surface." },
      { q: "Complete: Yesterday, we ___ to the park.", options: ["go", "goes", "went", "going"], correct: 2, explanation: "'Went' is the past simple of 'go'." },
      { q: "Choose the correct form: She can ___ very well.", options: ["swims", "swimming", "swim", "to swim"], correct: 2, explanation: "A modal verb is followed by the base form." },
      { q: "Choose the correct question.", options: ["What time it is?", "What time is it?", "What is time it?", "What time does it?"], correct: 1, explanation: "In this question, place 'is' before the subject 'it'." },
      { q: "Complete: My brother is ___ than me.", options: ["tall", "taller", "tallest", "more tall"], correct: 1, explanation: "Use the -er comparative form of 'tall'." },
      { q: "Choose the correct pronoun: Anna is my friend. ___ is kind.", options: ["He", "It", "They", "She"], correct: 3, explanation: "Use 'she' for a female person." },
      { q: "Complete: We ___ watching TV now.", options: ["am", "is", "are", "be"], correct: 2, explanation: "Present continuous uses are + verb-ing with 'we'." },
      { q: "Choose the correct negative: I ___ have a car.", options: ["doesn't", "don't", "isn't", "aren't"], correct: 1, explanation: "Use don't with 'I' in the present simple." },
      { q: "Complete: This is ___ orange.", options: ["a", "an", "some", "any"], correct: 1, explanation: "Use 'an' before the vowel sound in 'orange'." },
      { q: "Choose the correct sentence.", options: ["There is a book on the desk.", "There are a book on the desk.", "There be a book on desk.", "There am a book on the desk."], correct: 0, explanation: "Use 'there is' with a singular noun." },
      { q: "Complete: How ___ water do you need?", options: ["many", "much", "few", "several"], correct: 1, explanation: "Use 'much' with uncountable nouns such as water." },
      { q: "Choose the past form of 'have'.", options: ["haved", "has", "had", "having"], correct: 2, explanation: "The past simple of 'have' is 'had'." },
      { q: "Complete: I get up ___ seven o'clock.", options: ["in", "on", "at", "to"], correct: 2, explanation: "Use 'at' with clock times." },
      { q: "Choose the correct form: He ___ playing football.", options: ["like", "likes", "liking", "liked"], correct: 1, explanation: "Add -s to the present simple verb with he/she/it." },
      { q: "Complete: These ___ my keys.", options: ["is", "am", "are", "be"], correct: 2, explanation: "Use 'are' with the plural demonstrative 'these'." },
      { q: "Choose the correct sentence.", options: ["I have 15 years old.", "I am 15 years old.", "I has 15 years old.", "I be 15 years old."], correct: 1, explanation: "Use the verb 'be' to state age in English." }
    ]
    }
  },
  Bulgarian: {
    English: {
      A1: [
      { q: "Избери правилната форма: Аз ___ ученик.", options: ["съм", "си", "е", "са"], correct: 0, explanation: "С местоимението „аз“ се използва формата „съм“." },
      { q: "Попълни: Тя ___ книга.", options: ["чета", "четеш", "чете", "четат"], correct: 2, explanation: "При „тя“ глаголът е във форма за 3 л., ед. ч." },
      { q: "Коя дума е съществително име?", options: ["тичам", "красив", "маса", "бързо"], correct: 2, explanation: "„Маса“ назовава предмет и е съществително име." },
      { q: "Избери множественото число на „молив“.", options: ["моливи", "молива", "моливът", "моливе"], correct: 0, explanation: "Правилната форма за множествено число е „моливи“." },
      { q: "Попълни: Ние ___ в България.", options: ["живея", "живееш", "живее", "живеем"], correct: 3, explanation: "С „ние“ се използва форма за 1 л., мн. ч." },
      { q: "Кое изречение е правилно?", options: ["Аз имам куче.", "Аз има куче.", "Аз имаш куче.", "Аз имат куче."], correct: 0, explanation: "С „аз“ правилната форма е „имам“." },
      { q: "Избери правилния членуван подлог: ___ чете.", options: ["Ученика", "Ученикът", "Ученико", "Ученик"], correct: 1, explanation: "Пълен член -ът се използва при подлог от мъжки род, ед. ч." },
      { q: "Попълни: Вчера ние ___ на кино.", options: ["отиваме", "отидохме", "отивам", "отиде"], correct: 1, explanation: "„Отидохме“ е форма за минало свършено време, 1 л. мн. ч." },
      { q: "Коя дума е прилагателно име?", options: ["пиша", "син", "вчера", "под"], correct: 1, explanation: "„Син“ назовава признак на предмет." },
      { q: "Попълни: Децата ___ в парка.", options: ["играе", "играя", "играят", "играеш"], correct: 2, explanation: "Съществителното „децата“ изисква форма за 3 л. мн. ч." },
      { q: "Избери правилното местоимение: Мария е тук. ___ е готова.", options: ["Той", "Тя", "То", "Те"], correct: 1, explanation: "„Тя“ замества съществително име от женски род, ед. ч." },
      { q: "Коя форма е правилна?", options: ["по-хубав", "по хубав", "по-хубаво", "най хубав"], correct: 0, explanation: "Сравнителната степен се образува с „по-“ и дефис." },
      { q: "Попълни: Книгата е ___ масата.", options: ["на", "със", "от", "до"], correct: 0, explanation: "Предлогът „на“ показва местоположение върху повърхност." },
      { q: "Избери правилната форма: Две ___ стоят на масата.", options: ["чаша", "чаши", "чашата", "чашѝ"], correct: 1, explanation: "След числителното две се използва бройна форма „чаши“." },
      { q: "Коя дума е глагол?", options: ["светъл", "песен", "пиша", "високо"], correct: 2, explanation: "„Пиша“ назовава действие и е глагол." },
      { q: "Попълни: Ти ___ ли български?", options: ["говоря", "говориш", "говори", "говорим"], correct: 1, explanation: "С „ти“ се използва форма за 2 л., ед. ч." },
      { q: "Кое изречение е въпросително?", options: ["Днес е слънчево.", "Къде живееш?", "Обичам музика.", "Ела тук."], correct: 1, explanation: "Въпросителното изречение задава въпрос и завършва с въпросителен знак." },
      { q: "Попълни: Аз ___ закуска всяка сутрин.", options: ["закусвам", "закусваш", "закусва", "закусват"], correct: 0, explanation: "С „аз“ глаголът е във форма за 1 л., ед. ч." },
      { q: "Избери правилната форма за минало време: Той ___ вчера.", options: ["работи", "работих", "работеше", "работиха"], correct: 2, explanation: "„Работеше“ е форма за минало несвършено време, 3 л., ед. ч." },
      { q: "Коя дума е наречие?", options: ["бързо", "бърз", "бързина", "бързам"], correct: 0, explanation: "„Бързо“ пояснява действие и е наречие." },
      { q: "Попълни: Това са ___ приятели.", options: ["мой", "моя", "моите", "моето"], correct: 2, explanation: "„Приятели“ е в множествено число, затова използваме „моите“." },
      { q: "Избери правилния предлог: Отивам ___ училище.", options: ["в", "със", "от", "под"], correct: 0, explanation: "В този контекст правилният предлог е „в“." },
      { q: "Кое е правилното отрицание?", options: ["Аз не знам.", "Аз незнам.", "Аз ни знам.", "Аз не-знам."], correct: 0, explanation: "Частицата „не“ с глагол се пише отделно." },
      { q: "Попълни: Момичето ___ красиво.", options: ["съм", "си", "е", "са"], correct: 2, explanation: "Със „то/момичето“ се използва „е“." },
      { q: "Избери правилното изречение.", options: ["Те учи български.", "Те учат български.", "Те учиш български.", "Те учим български."], correct: 1, explanation: "С „те“ се използва форма за 3 л., мн. ч." }
    ]
    }
  }
};


// English A2-C2: five complete grammar packs, 25 questions per level.
const EXTRA_QUESTION_BANK = {
  "English": {
    "English": {
      "A2": [
        {
          "q": "I ___ here since 2022.",
          "options": [
            "live",
            "lived",
            "have lived",
            "am living"
          ],
          "correct": 2,
          "explanation": "Use the present perfect with 'since' for a situation that continues now."
        },
        {
          "q": "If it ___ tomorrow, we will stay home.",
          "options": [
            "rains",
            "will rain",
            "rained",
            "raining"
          ],
          "correct": 0,
          "explanation": "Use present simple in the if-clause of the first conditional."
        },
        {
          "q": "There isn't ___ milk left.",
          "options": [
            "many",
            "much",
            "a few",
            "several"
          ],
          "correct": 1,
          "explanation": "Use 'much' with uncountable nouns."
        },
        {
          "q": "She is interested ___ learning Japanese.",
          "options": [
            "on",
            "at",
            "in",
            "for"
          ],
          "correct": 2,
          "explanation": "'Interested' is followed by 'in'."
        },
        {
          "q": "We ___ dinner when the phone rang.",
          "options": [
            "had",
            "were having",
            "have had",
            "are having"
          ],
          "correct": 1,
          "explanation": "Past continuous describes an action in progress when another event happened."
        },
        {
          "q": "This is the ___ film I've ever seen.",
          "options": [
            "better",
            "best",
            "good",
            "well"
          ],
          "correct": 1,
          "explanation": "Use the superlative 'best'."
        },
        {
          "q": "You ___ wear a seat belt; it's the law.",
          "options": [
            "might",
            "must",
            "could",
            "would"
          ],
          "correct": 1,
          "explanation": "'Must' expresses strong obligation."
        },
        {
          "q": "He asked me where I ___.",
          "options": [
            "live",
            "did I live",
            "lived",
            "do I live"
          ],
          "correct": 2,
          "explanation": "Reported questions use statement word order and often backshift."
        },
        {
          "q": "I haven't finished my homework ___.",
          "options": [
            "already",
            "yet",
            "still",
            "ever"
          ],
          "correct": 1,
          "explanation": "Use 'yet' in negative sentences about something expected."
        },
        {
          "q": "The museum ___ by thousands of people every year.",
          "options": [
            "visits",
            "is visited",
            "visited",
            "is visiting"
          ],
          "correct": 1,
          "explanation": "Present simple passive: be + past participle."
        },
        {
          "q": "You look tired. You ___ take a break.",
          "options": [
            "should",
            "mustn't",
            "can't",
            "would"
          ],
          "correct": 0,
          "explanation": "'Should' is used to give advice."
        },
        {
          "q": "We have lived here ___ five years.",
          "options": [
            "since",
            "during",
            "for",
            "from"
          ],
          "correct": 2,
          "explanation": "Use 'for' with a period of time."
        },
        {
          "q": "I prefer tea ___ coffee.",
          "options": [
            "than",
            "from",
            "to",
            "over"
          ],
          "correct": 2,
          "explanation": "The pattern is 'prefer A to B'."
        },
        {
          "q": "She speaks English ___ than her brother.",
          "options": [
            "fluent",
            "more fluently",
            "most fluent",
            "fluenter"
          ],
          "correct": 1,
          "explanation": "Use 'more' to form the comparative of 'fluently'."
        },
        {
          "q": "There are ___ people at the bus stop today.",
          "options": [
            "less",
            "fewer",
            "little",
            "much"
          ],
          "correct": 1,
          "explanation": "Use 'fewer' with countable plural nouns."
        },
        {
          "q": "I don't know ___ to solve this problem.",
          "options": [
            "what",
            "which",
            "how",
            "where"
          ],
          "correct": 2,
          "explanation": "Use 'how to' before an infinitive to describe a method."
        },
        {
          "q": "The train had left ___ we arrived.",
          "options": [
            "before",
            "while",
            "until",
            "during"
          ],
          "correct": 0,
          "explanation": "'Before' shows which past event happened earlier."
        },
        {
          "q": "Would you mind ___ the window?",
          "options": [
            "open",
            "to open",
            "opening",
            "opened"
          ],
          "correct": 2,
          "explanation": "'Would you mind' is followed by a gerund."
        },
        {
          "q": "This bag is ___ heavy for me to carry.",
          "options": [
            "enough",
            "too",
            "so much",
            "such"
          ],
          "correct": 1,
          "explanation": "Use 'too + adjective + to-infinitive' for excess."
        },
        {
          "q": "I have never ___ sushi.",
          "options": [
            "eat",
            "eating",
            "ate",
            "eaten"
          ],
          "correct": 3,
          "explanation": "Present perfect uses have/has + past participle."
        },
        {
          "q": "Let's ___ a taxi; we're late.",
          "options": [
            "take",
            "taking",
            "to take",
            "took"
          ],
          "correct": 0,
          "explanation": "After 'let's', use the base verb."
        },
        {
          "q": "He isn't as tall ___ his father.",
          "options": [
            "than",
            "like",
            "as",
            "from"
          ],
          "correct": 2,
          "explanation": "The equality comparison is 'as ... as'."
        },
        {
          "q": "I need ___ information about the course.",
          "options": [
            "an",
            "many",
            "some",
            "a few"
          ],
          "correct": 2,
          "explanation": "'Information' is uncountable."
        },
        {
          "q": "The children were excited ___ the trip.",
          "options": [
            "about",
            "for",
            "with",
            "at"
          ],
          "correct": 0,
          "explanation": "'Excited' is commonly followed by 'about'."
        },
        {
          "q": "If I have time, I ___ you later.",
          "options": [
            "called",
            "call",
            "will call",
            "would call"
          ],
          "correct": 2,
          "explanation": "The first conditional uses 'will' in the result clause."
        }
      ],
      "B1": [
        {
          "q": "By the time we arrived, the concert ___.",
          "options": [
            "started",
            "has started",
            "had started",
            "was starting"
          ],
          "correct": 2,
          "explanation": "Past perfect describes an event completed before another past event."
        },
        {
          "q": "If I ___ more free time, I'd learn another language.",
          "options": [
            "have",
            "had",
            "will have",
            "would have"
          ],
          "correct": 1,
          "explanation": "The second conditional uses past simple in the if-clause."
        },
        {
          "q": "She suggested ___ the meeting until Friday.",
          "options": [
            "postpone",
            "to postpone",
            "postponing",
            "postponed"
          ],
          "correct": 2,
          "explanation": "'Suggest' is followed by a gerund or a that-clause."
        },
        {
          "q": "The new bridge ___ next year.",
          "options": [
            "will complete",
            "will be completed",
            "completes",
            "has completed"
          ],
          "correct": 1,
          "explanation": "Future passive: will be + past participle."
        },
        {
          "q": "I wish I ___ how to play the piano.",
          "options": [
            "know",
            "knew",
            "have known",
            "will know"
          ],
          "correct": 1,
          "explanation": "Use 'wish + past simple' for an unreal present situation."
        },
        {
          "q": "Despite ___ tired, he finished the report.",
          "options": [
            "be",
            "being",
            "was",
            "to be"
          ],
          "correct": 1,
          "explanation": "'Despite' is followed by a noun or gerund."
        },
        {
          "q": "Neither the teacher nor the students ___ ready.",
          "options": [
            "was",
            "is",
            "were",
            "has been"
          ],
          "correct": 2,
          "explanation": "The verb agrees with the nearer subject, 'students'."
        },
        {
          "q": "You needn't ___ all the food; there is plenty.",
          "options": [
            "buy",
            "to buy",
            "buying",
            "bought"
          ],
          "correct": 0,
          "explanation": "'Needn't' is followed by the base verb."
        },
        {
          "q": "She denied ___ the confidential email.",
          "options": [
            "send",
            "to send",
            "sending",
            "sent"
          ],
          "correct": 2,
          "explanation": "'Deny' is followed by a gerund."
        },
        {
          "q": "The man ___ lives next door is a surgeon.",
          "options": [
            "which",
            "whose",
            "who",
            "where"
          ],
          "correct": 2,
          "explanation": "Use 'who' for people in a subject relative clause."
        },
        {
          "q": "I would rather you ___ me the truth.",
          "options": [
            "tell",
            "told",
            "will tell",
            "to tell"
          ],
          "correct": 1,
          "explanation": "'Would rather + subject' takes a past form for a present preference."
        },
        {
          "q": "Hardly ___ the house when it began to snow.",
          "options": [
            "we had left",
            "had we left",
            "we left",
            "did we leave"
          ],
          "correct": 1,
          "explanation": "Fronted 'hardly' requires subject-auxiliary inversion."
        },
        {
          "q": "The test was ___ difficult that many students needed extra time.",
          "options": [
            "such",
            "so",
            "too",
            "enough"
          ],
          "correct": 1,
          "explanation": "Use 'so + adjective + that-clause'."
        },
        {
          "q": "He accused her ___ lying.",
          "options": [
            "for",
            "with",
            "of",
            "about"
          ],
          "correct": 2,
          "explanation": "The pattern is 'accuse someone of doing something'."
        },
        {
          "q": "I regret ___ you that your application was unsuccessful.",
          "options": [
            "inform",
            "to inform",
            "informing",
            "informed"
          ],
          "correct": 1,
          "explanation": "'Regret + to-infinitive' is used to announce bad news."
        },
        {
          "q": "The company has ___ a new policy on remote work.",
          "options": [
            "taken",
            "done",
            "made",
            "set"
          ],
          "correct": 2,
          "explanation": "'Make a policy' is a natural collocation."
        },
        {
          "q": "Unless you ___ now, you'll miss the bus.",
          "options": [
            "leave",
            "will leave",
            "left",
            "would leave"
          ],
          "correct": 0,
          "explanation": "Use present simple after 'unless' for a future condition."
        },
        {
          "q": "She isn't used to ___ in such a noisy office.",
          "options": [
            "work",
            "worked",
            "working",
            "be working"
          ],
          "correct": 2,
          "explanation": "'Be used to' is followed by a noun or gerund."
        },
        {
          "q": "The book, ___ was published last year, became a bestseller.",
          "options": [
            "that",
            "who",
            "which",
            "whose"
          ],
          "correct": 2,
          "explanation": "Use 'which' in a non-defining relative clause about a thing."
        },
        {
          "q": "I had my laptop ___ yesterday.",
          "options": [
            "repair",
            "repaired",
            "repairing",
            "to repair"
          ],
          "correct": 1,
          "explanation": "'Have something done' uses a past participle."
        },
        {
          "q": "He acts as if he ___ everything.",
          "options": [
            "knows",
            "knew",
            "has known",
            "will know"
          ],
          "correct": 1,
          "explanation": "A past form after 'as if' can describe an unreal present situation."
        },
        {
          "q": "No sooner ___ than the lights went out.",
          "options": [
            "we sat down",
            "had we sat down",
            "we had sat down",
            "did we sit down"
          ],
          "correct": 1,
          "explanation": "'No sooner' at the beginning requires inversion."
        },
        {
          "q": "The instructions were clear enough for everyone ___ them.",
          "options": [
            "understand",
            "understanding",
            "to understand",
            "understood"
          ],
          "correct": 2,
          "explanation": "Use 'adjective + enough + to-infinitive'."
        },
        {
          "q": "She reminded me ___ the documents before the deadline.",
          "options": [
            "send",
            "sending",
            "to send",
            "sent"
          ],
          "correct": 2,
          "explanation": "'Remind someone' takes a to-infinitive for a task."
        },
        {
          "q": "I'd prefer ___ at home tonight rather than go out.",
          "options": [
            "stay",
            "staying",
            "to stay",
            "stayed"
          ],
          "correct": 2,
          "explanation": "Use 'would prefer + to-infinitive'."
        }
      ],
      "B2": [
        {
          "q": "Were the company ___ its prices, demand might fall.",
          "options": [
            "raise",
            "to raise",
            "raised",
            "raising"
          ],
          "correct": 1,
          "explanation": "Formal conditional inversion uses 'were + subject + to-infinitive'."
        },
        {
          "q": "Not only ___ the deadline, but she also forgot the meeting.",
          "options": [
            "she missed",
            "did she miss",
            "she had missed",
            "missed she"
          ],
          "correct": 1,
          "explanation": "Fronted 'not only' requires inversion."
        },
        {
          "q": "The proposal is believed ___ by the committee already.",
          "options": [
            "to approve",
            "to have been approved",
            "being approved",
            "to be approving"
          ],
          "correct": 1,
          "explanation": "Use a perfect passive infinitive for an earlier action."
        },
        {
          "q": "I'd sooner you ___ this matter with anyone else.",
          "options": [
            "don't discuss",
            "didn't discuss",
            "won't discuss",
            "not discuss"
          ],
          "correct": 1,
          "explanation": "'I'd sooner you' takes a past form for a present preference."
        },
        {
          "q": "Little ___ that the decision would cause controversy.",
          "options": [
            "they knew",
            "did they know",
            "they had known",
            "had they knew"
          ],
          "correct": 1,
          "explanation": "Negative adverbials such as 'little' trigger inversion."
        },
        {
          "q": "The evidence, ___ compelling, was not sufficient.",
          "options": [
            "however",
            "despite",
            "although",
            "nevertheless"
          ],
          "correct": 0,
          "explanation": "'However + adjective' means 'although it was ...'."
        },
        {
          "q": "He is alleged ___ the documents before the audit.",
          "options": [
            "destroy",
            "to destroy",
            "to have destroyed",
            "having destroyed"
          ],
          "correct": 2,
          "explanation": "Use a perfect infinitive for an alleged earlier action."
        },
        {
          "q": "The manager insisted that the report ___ rewritten.",
          "options": [
            "is",
            "was",
            "be",
            "will be"
          ],
          "correct": 2,
          "explanation": "Formal mandative clauses use the base form after 'insist that'."
        },
        {
          "q": "I would have called you if I ___ your number.",
          "options": [
            "had had",
            "would have had",
            "have had",
            "would had"
          ],
          "correct": 0,
          "explanation": "The third conditional uses past perfect in the if-clause."
        },
        {
          "q": "The more carefully you plan, ___ the outcome is likely to be.",
          "options": [
            "the good",
            "the better",
            "better",
            "the best"
          ],
          "correct": 1,
          "explanation": "Use 'the more ..., the better ...'."
        },
        {
          "q": "She has a tendency ___ minor problems out of proportion.",
          "options": [
            "blow",
            "to blow",
            "blowing",
            "blown"
          ],
          "correct": 1,
          "explanation": "The noun 'tendency' is followed by a to-infinitive."
        },
        {
          "q": "The article raises questions ___ relevance cannot be ignored.",
          "options": [
            "which",
            "whose",
            "of which",
            "that"
          ],
          "correct": 1,
          "explanation": "Use 'whose' to show possession in a relative clause."
        },
        {
          "q": "He denied ___ involved in the negotiations.",
          "options": [
            "to be",
            "being",
            "be",
            "been"
          ],
          "correct": 1,
          "explanation": "'Deny' takes a gerund."
        },
        {
          "q": "Only after the data had been checked ___ the error.",
          "options": [
            "they noticed",
            "did they notice",
            "they had noticed",
            "noticed they"
          ],
          "correct": 1,
          "explanation": "A fronted 'only after' phrase triggers inversion."
        },
        {
          "q": "The new regulations aim at ___ energy consumption.",
          "options": [
            "reduce",
            "to reduce",
            "reducing",
            "reduced"
          ],
          "correct": 2,
          "explanation": "The preposition 'at' is followed by a gerund."
        },
        {
          "q": "I would have preferred it if you ___ me earlier.",
          "options": [
            "tell",
            "told",
            "had told",
            "would tell"
          ],
          "correct": 2,
          "explanation": "An unreal past preference uses past perfect."
        },
        {
          "q": "So intense ___ that several spectators left early.",
          "options": [
            "the heat was",
            "was the heat",
            "the heat had",
            "did the heat"
          ],
          "correct": 1,
          "explanation": "Fronted 'so + adjective' can trigger inversion."
        },
        {
          "q": "The findings are consistent ___ previous research.",
          "options": [
            "to",
            "with",
            "for",
            "by"
          ],
          "correct": 1,
          "explanation": "The collocation is 'consistent with'."
        },
        {
          "q": "He acted as though nothing ___.",
          "options": [
            "happened",
            "has happened",
            "had happened",
            "would happen"
          ],
          "correct": 2,
          "explanation": "Past perfect can describe an unreal situation preceding a past action."
        },
        {
          "q": "The witness gave an account ___ differed from the official report.",
          "options": [
            "who",
            "where",
            "that",
            "whose"
          ],
          "correct": 2,
          "explanation": "Use 'that' as a defining relative pronoun for a thing."
        },
        {
          "q": "It is high time the government ___ action.",
          "options": [
            "takes",
            "took",
            "will take",
            "has taken"
          ],
          "correct": 1,
          "explanation": "'It is high time' is followed by a past form for a present necessity."
        },
        {
          "q": "The project was postponed, ___ the team's objections.",
          "options": [
            "although",
            "despite",
            "whereas",
            "however"
          ],
          "correct": 1,
          "explanation": "'Despite' is followed by a noun phrase."
        },
        {
          "q": "Rarely ___ such a comprehensive analysis.",
          "options": [
            "we have seen",
            "have we seen",
            "we saw",
            "did we saw"
          ],
          "correct": 1,
          "explanation": "'Rarely' at the beginning requires inversion."
        },
        {
          "q": "The suspect is thought ___ the country.",
          "options": [
            "to leave",
            "leaving",
            "to have left",
            "having left"
          ],
          "correct": 2,
          "explanation": "Use a perfect infinitive for an action believed to have happened earlier."
        },
        {
          "q": "I can't help ___ that something is missing.",
          "options": [
            "think",
            "to think",
            "thinking",
            "thought"
          ],
          "correct": 2,
          "explanation": "'Can't help' is followed by a gerund."
        }
      ],
      "C1": [
        {
          "q": "Had it not been for your advice, I ___ the wrong decision.",
          "options": [
            "would make",
            "would have made",
            "made",
            "had made"
          ],
          "correct": 1,
          "explanation": "'Had it not been for' is an inverted third conditional."
        },
        {
          "q": "The board's decision was contingent ___ approval.",
          "options": [
            "of",
            "on",
            "at",
            "for"
          ],
          "correct": 1,
          "explanation": "'Contingent' is followed by 'on'."
        },
        {
          "q": "Much as I ___ your enthusiasm, the proposal is impractical.",
          "options": [
            "admire",
            "am admiring",
            "have admired",
            "will admire"
          ],
          "correct": 0,
          "explanation": "'Much as' introduces a concessive clause."
        },
        {
          "q": "The report was so convoluted that it was scarcely ___.",
          "options": [
            "intelligible",
            "intelligibly",
            "intelligence",
            "intelligibility"
          ],
          "correct": 0,
          "explanation": "An adjective is needed after 'was scarcely'."
        },
        {
          "q": "He speaks with the authority of someone who ___ the issue for decades.",
          "options": [
            "researches",
            "has been researching",
            "is researching",
            "will research"
          ],
          "correct": 1,
          "explanation": "Present perfect continuous emphasizes an activity continuing over time."
        },
        {
          "q": "The minister's remarks were construed ___ an implicit admission.",
          "options": [
            "as",
            "for",
            "by",
            "to"
          ],
          "correct": 0,
          "explanation": "The collocation is 'construe something as something'."
        },
        {
          "q": "No matter how carefully the clause is worded, it remains open ___ interpretation.",
          "options": [
            "for",
            "to",
            "with",
            "at"
          ],
          "correct": 1,
          "explanation": "The expression is 'open to interpretation'."
        },
        {
          "q": "The editor requested that the final paragraph ___ revised.",
          "options": [
            "is",
            "be",
            "was",
            "being"
          ],
          "correct": 1,
          "explanation": "Formal mandative subjunctive uses the base form 'be'."
        },
        {
          "q": "The findings call into question the extent ___ the policy has worked.",
          "options": [
            "which",
            "to which",
            "at which",
            "for which"
          ],
          "correct": 1,
          "explanation": "The standard phrase is 'the extent to which'."
        },
        {
          "q": "Scarcely had negotiations begun ___ a dispute emerged.",
          "options": [
            "than",
            "when",
            "then",
            "while"
          ],
          "correct": 1,
          "explanation": "The correlative structure is 'scarcely ... when'."
        },
        {
          "q": "The author is less concerned with chronology ___ with motives.",
          "options": [
            "than",
            "as",
            "but",
            "rather"
          ],
          "correct": 0,
          "explanation": "Use the comparative structure 'less ... than'."
        },
        {
          "q": "Were the assumptions ___ correct, the model would need no adjustment.",
          "options": [
            "to be",
            "being",
            "been",
            "be"
          ],
          "correct": 0,
          "explanation": "'Were + subject + to-infinitive' is a formal hypothetical condition."
        },
        {
          "q": "The data should be treated with caution, ___ they are preliminary.",
          "options": [
            "given that",
            "whereas",
            "unless",
            "even"
          ],
          "correct": 0,
          "explanation": "'Given that' introduces a reason."
        },
        {
          "q": "She objected to the figures ___ presented without context.",
          "options": [
            "being",
            "be",
            "have been",
            "to be"
          ],
          "correct": 0,
          "explanation": "The passive gerund after 'object to' is 'being presented'."
        },
        {
          "q": "The findings are by no means ___; further replication is required.",
          "options": [
            "conclusive",
            "conclusion",
            "conclusively",
            "conclude"
          ],
          "correct": 0,
          "explanation": "An adjective is required after 'are'."
        },
        {
          "q": "He was on the verge of ___ the contract when new information emerged.",
          "options": [
            "sign",
            "to sign",
            "signing",
            "signed"
          ],
          "correct": 2,
          "explanation": "'On the verge of' is followed by a noun or gerund."
        },
        {
          "q": "The argument hinges ___ a distinction the author never defines.",
          "options": [
            "at",
            "in",
            "on",
            "with"
          ],
          "correct": 2,
          "explanation": "The phrasal verb is 'hinge on'."
        },
        {
          "q": "Were it not ___ the last-minute intervention, the scheme would have collapsed.",
          "options": [
            "to",
            "for",
            "with",
            "by"
          ],
          "correct": 1,
          "explanation": "The fixed expression is 'were it not for'."
        },
        {
          "q": "The committee reached a decision, the implications of ___ remain unclear.",
          "options": [
            "that",
            "which",
            "what",
            "whose"
          ],
          "correct": 1,
          "explanation": "Use 'which' in a non-defining relative clause."
        },
        {
          "q": "The speaker's tone was dismissive, ___ the polite wording.",
          "options": [
            "notwithstanding",
            "because",
            "whereas",
            "unless"
          ],
          "correct": 0,
          "explanation": "'Notwithstanding' means 'despite'."
        },
        {
          "q": "It is imperative that every applicant ___ the declaration.",
          "options": [
            "completes",
            "complete",
            "completed",
            "will complete"
          ],
          "correct": 1,
          "explanation": "Formal mandative subjunctive uses the base form."
        },
        {
          "q": "The claim is difficult to substantiate, let ___ prove conclusively.",
          "options": [
            "alone",
            "only",
            "even",
            "rather"
          ],
          "correct": 0,
          "explanation": "'Let alone' introduces something even more difficult."
        },
        {
          "q": "The policy has had unintended consequences, not least ___ the added burden.",
          "options": [
            "being",
            "be",
            "to be",
            "been"
          ],
          "correct": 0,
          "explanation": "'Not least being' introduces a significant example."
        },
        {
          "q": "Only by examining the correspondence ___ the events be reconstructed.",
          "options": [
            "we can",
            "can we",
            "we could",
            "could we to"
          ],
          "correct": 1,
          "explanation": "A fronted 'only by' phrase triggers inversion."
        },
        {
          "q": "The proposal, far from ___ costs, may increase them.",
          "options": [
            "reduce",
            "reducing",
            "reduced",
            "to reduce"
          ],
          "correct": 1,
          "explanation": "'Far from' is followed by a noun or gerund."
        }
      ],
      "C2": [
        {
          "q": "So deeply entrenched ___ that even modest reforms proved difficult.",
          "options": [
            "the conventions were",
            "were the conventions",
            "the conventions had",
            "did the conventions"
          ],
          "correct": 1,
          "explanation": "Fronted 'so + adjective/adverb' can trigger inversion."
        },
        {
          "q": "The ruling is predicated ___ the assumption that the evidence is admissible.",
          "options": [
            "in",
            "on",
            "at",
            "with"
          ],
          "correct": 1,
          "explanation": "The formal collocation is 'predicated on'."
        },
        {
          "q": "Were the premise less contentious, the conclusion ___.",
          "options": [
            "would accept",
            "would be accepted",
            "will be accepted",
            "had been accepted"
          ],
          "correct": 1,
          "explanation": "This is a second conditional with a passive result clause."
        },
        {
          "q": "The chairperson's intervention served only to ___ the disagreement.",
          "options": [
            "exacerbate",
            "alleviate",
            "reconcile",
            "abate"
          ],
          "correct": 0,
          "explanation": "'Exacerbate' means to make a problem worse."
        },
        {
          "q": "The document is couched in deliberately ___ terms.",
          "options": [
            "equivocal",
            "equivalent",
            "equitable",
            "equipped"
          ],
          "correct": 0,
          "explanation": "'Equivocal' means ambiguous or open to several interpretations."
        },
        {
          "q": "Not until the final paragraph ___ the author's premise.",
          "options": [
            "does the reader discern",
            "the reader discerns",
            "the reader did discern",
            "discerns the reader"
          ],
          "correct": 0,
          "explanation": "'Not until' at the beginning requires inversion in the main clause."
        },
        {
          "q": "The witness's recollection was at variance ___ the record.",
          "options": [
            "to",
            "with",
            "from",
            "against"
          ],
          "correct": 1,
          "explanation": "The idiom is 'at variance with'."
        },
        {
          "q": "The proposal was rejected, not so much because it was costly ___ because it was unworkable.",
          "options": [
            "but",
            "as",
            "than",
            "rather"
          ],
          "correct": 1,
          "explanation": "The correlative structure is 'not so much ... as ...'."
        },
        {
          "q": "The report makes no allowance ___ measurement error.",
          "options": [
            "to",
            "for",
            "with",
            "about"
          ],
          "correct": 1,
          "explanation": "The phrase is 'make allowance for'."
        },
        {
          "q": "The author is at pains ___ that correlation is not causation.",
          "options": [
            "to emphasise",
            "emphasising",
            "emphasise",
            "to emphasising"
          ],
          "correct": 0,
          "explanation": "'Be at pains to do something' takes a to-infinitive."
        },
        {
          "q": "Little did the researchers anticipate the extent ___ their findings would be challenged.",
          "options": [
            "which",
            "to which",
            "at which",
            "for which"
          ],
          "correct": 1,
          "explanation": "The correct phrase is 'the extent to which'."
        },
        {
          "q": "The settlement was reached on the understanding ___ neither party would comment.",
          "options": [
            "which",
            "what",
            "that",
            "whether"
          ],
          "correct": 2,
          "explanation": "'On the understanding that' introduces an agreement or condition."
        },
        {
          "q": "The evidence, such as it ___, falls short of the required standard.",
          "options": [
            "is",
            "was",
            "be",
            "were"
          ],
          "correct": 0,
          "explanation": "The fixed phrase is 'such as it is'."
        },
        {
          "q": "The argument is coherent, albeit ___ on an unverified premise.",
          "options": [
            "predicated",
            "predicating",
            "predicate",
            "to predicate"
          ],
          "correct": 0,
          "explanation": "'Predicated on' means based on."
        },
        {
          "q": "Were one ___ the figures at face value, the conclusion would seem unavoidable.",
          "options": [
            "taking",
            "to take",
            "taken",
            "take"
          ],
          "correct": 1,
          "explanation": "'Were one to + infinitive' is a formal hypothetical construction."
        },
        {
          "q": "The measure is unlikely to work, ___ the absence of an implementation plan.",
          "options": [
            "in view of",
            "whereas",
            "even though",
            "provided"
          ],
          "correct": 0,
          "explanation": "'In view of' means considering and is followed by a noun phrase."
        },
        {
          "q": "The distinction has implications ___ the interpretation of the statute.",
          "options": [
            "for",
            "to",
            "at",
            "with"
          ],
          "correct": 0,
          "explanation": "The standard collocation is 'implications for'."
        },
        {
          "q": "The qualification was so carefully phrased as to be almost ___.",
          "options": [
            "imperceptible",
            "imperceptibly",
            "perceptive",
            "perception"
          ],
          "correct": 0,
          "explanation": "An adjective is needed after 'be'."
        },
        {
          "q": "The panel was unanimous, ___ one member who abstained.",
          "options": [
            "bar",
            "barring",
            "excepting to",
            "unless"
          ],
          "correct": 1,
          "explanation": "'Barring' means 'except for'."
        },
        {
          "q": "The text is replete ___ allusions familiar to its original audience.",
          "options": [
            "by",
            "of",
            "with",
            "from"
          ],
          "correct": 2,
          "explanation": "'Replete' is followed by 'with'."
        },
        {
          "q": "The conclusion does not follow, however plausible it ___ appear.",
          "options": [
            "may",
            "might to",
            "can to",
            "should to"
          ],
          "correct": 0,
          "explanation": "'However + adjective + subject + may' is concessive."
        },
        {
          "q": "The new evidence casts doubt ___ the reliability of the testimony.",
          "options": [
            "in",
            "at",
            "on",
            "for"
          ],
          "correct": 2,
          "explanation": "The phrase is 'cast doubt on'."
        },
        {
          "q": "The policy was introduced, ostensibly ___ efficiency.",
          "options": [
            "for the sake of",
            "due",
            "because",
            "so that"
          ],
          "correct": 0,
          "explanation": "'For the sake of' means for the purpose of."
        },
        {
          "q": "There is little to be gained ___ revisiting an irreversible decision.",
          "options": [
            "to",
            "from",
            "with",
            "by"
          ],
          "correct": 1,
          "explanation": "The construction is 'gain from doing something'."
        },
        {
          "q": "The conclusions are persuasive only insofar as the data ___ reliable.",
          "options": [
            "remain",
            "remains",
            "remaining",
            "to remain"
          ],
          "correct": 0,
          "explanation": "The plural subject 'data' takes a plural verb in this formal usage."
        }
      ]
    }
  }
};
function mergeQuestionBanks(target, source) {
  Object.keys(source).forEach(language => {
    target[language] ??= {};
    Object.keys(source[language]).forEach(explanation => {
      target[language][explanation] ??= {};
      Object.assign(target[language][explanation], source[language][explanation]);
    });
  });
  return target;
}

mergeQuestionBanks(QUESTION_BANK, EXTRA_QUESTION_BANK);

// Localized question packs for French, Spanish, Bulgarian and Russian.
// Each language has 25 questions for every CEFR level (A1-C2).
const GENERATED_QUESTION_BANK = {"French":{"French":{"A1":[{"q":"Complète la phrase : Tu ___ français.","options":["parles","parle","parlons","parlez"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Complète la phrase : Il / Elle ___ français.","options":["parle","parlons","parlez","parlent"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Complète la phrase : Nous ___ français.","options":["parlons","parlez","parlent","parles"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Complète la phrase : Vous ___ français.","options":["parlez","parlent","parles","parle"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Complète la phrase : Ils / Elles ___ français.","options":["parlent","parles","parle","parlons"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Choisis la forme correcte : Tu ___ une chanson.","options":["chantes","chante","chantons","chantez"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Choisis la forme correcte : Il / Elle ___ une chanson.","options":["chante","chantons","chantez","chantent"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Choisis la forme correcte : Nous ___ une chanson.","options":["chantons","chantez","chantent","chantes"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Choisis la forme correcte : Vous ___ une chanson.","options":["chantez","chantent","chantes","chante"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Choisis la forme correcte : Ils / Elles ___ une chanson.","options":["chantent","chantes","chante","chantons"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Sélectionne la bonne conjugaison : Tu ___ à la maison.","options":["travailles","travaille","travaillons","travaillez"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Sélectionne la bonne conjugaison : Il / Elle ___ à la maison.","options":["travaille","travaillons","travaillez","travaillent"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Sélectionne la bonne conjugaison : Nous ___ à la maison.","options":["travaillons","travaillez","travaillent","travailles"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Sélectionne la bonne conjugaison : Vous ___ à la maison.","options":["travaillez","travaillent","travailles","travaille"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Sélectionne la bonne conjugaison : Ils / Elles ___ à la maison.","options":["travaillent","travailles","travaille","travaillons"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Quelle forme convient : Tu ___ le soir.","options":["danses","danse","dansons","dansez"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Quelle forme convient : Il / Elle ___ le soir.","options":["danse","dansons","dansez","dansent"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Quelle forme convient : Nous ___ le soir.","options":["dansons","dansez","dansent","danses"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Quelle forme convient : Vous ___ le soir.","options":["dansez","dansent","danses","danse"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Quelle forme convient : Ils / Elles ___ le soir.","options":["dansent","danses","danse","dansons"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Trouve la forme correcte : Tu ___ un film.","options":["regardes","regarde","regardons","regardez"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Trouve la forme correcte : Il / Elle ___ un film.","options":["regarde","regardons","regardez","regardent"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Trouve la forme correcte : Nous ___ un film.","options":["regardons","regardez","regardent","regardes"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Trouve la forme correcte : Vous ___ un film.","options":["regardez","regardent","regardes","regarde"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."},{"q":"Trouve la forme correcte : Ils / Elles ___ un film.","options":["regardent","regardes","regarde","regardons"],"correct":0,"explanation":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles."}],"A2":[{"q":"Complète la phrase : Tu ___ français.","options":["as parlé","a parlé","avons parlé","avez parlé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Complète la phrase : Il / Elle ___ français.","options":["a parlé","avons parlé","avez parlé","ont parlé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Complète la phrase : Nous ___ français.","options":["avons parlé","avez parlé","ont parlé","as parlé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Complète la phrase : Vous ___ français.","options":["avez parlé","ont parlé","as parlé","a parlé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Complète la phrase : Ils / Elles ___ français.","options":["ont parlé","as parlé","a parlé","avons parlé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Choisis la forme correcte : Tu ___ une chanson.","options":["as chanté","a chanté","avons chanté","avez chanté"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Choisis la forme correcte : Il / Elle ___ une chanson.","options":["a chanté","avons chanté","avez chanté","ont chanté"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Choisis la forme correcte : Nous ___ une chanson.","options":["avons chanté","avez chanté","ont chanté","as chanté"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Choisis la forme correcte : Vous ___ une chanson.","options":["avez chanté","ont chanté","as chanté","a chanté"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Choisis la forme correcte : Ils / Elles ___ une chanson.","options":["ont chanté","as chanté","a chanté","avons chanté"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Sélectionne la bonne conjugaison : Tu ___ à la maison.","options":["as travaillé","a travaillé","avons travaillé","avez travaillé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Sélectionne la bonne conjugaison : Il / Elle ___ à la maison.","options":["a travaillé","avons travaillé","avez travaillé","ont travaillé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Sélectionne la bonne conjugaison : Nous ___ à la maison.","options":["avons travaillé","avez travaillé","ont travaillé","as travaillé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Sélectionne la bonne conjugaison : Vous ___ à la maison.","options":["avez travaillé","ont travaillé","as travaillé","a travaillé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Sélectionne la bonne conjugaison : Ils / Elles ___ à la maison.","options":["ont travaillé","as travaillé","a travaillé","avons travaillé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Quelle forme convient : Tu ___ le soir.","options":["as dansé","a dansé","avons dansé","avez dansé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Quelle forme convient : Il / Elle ___ le soir.","options":["a dansé","avons dansé","avez dansé","ont dansé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Quelle forme convient : Nous ___ le soir.","options":["avons dansé","avez dansé","ont dansé","as dansé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Quelle forme convient : Vous ___ le soir.","options":["avez dansé","ont dansé","as dansé","a dansé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Quelle forme convient : Ils / Elles ___ le soir.","options":["ont dansé","as dansé","a dansé","avons dansé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Trouve la forme correcte : Tu ___ un film.","options":["as regardé","a regardé","avons regardé","avez regardé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Trouve la forme correcte : Il / Elle ___ un film.","options":["a regardé","avons regardé","avez regardé","ont regardé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Trouve la forme correcte : Nous ___ un film.","options":["avons regardé","avez regardé","ont regardé","as regardé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Trouve la forme correcte : Vous ___ un film.","options":["avez regardé","ont regardé","as regardé","a regardé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."},{"q":"Trouve la forme correcte : Ils / Elles ___ un film.","options":["ont regardé","as regardé","a regardé","avons regardé"],"correct":0,"explanation":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é."}],"B1":[{"q":"Complète la phrase : Tu ___ français.","options":["parlais","parlait","parlions","parliez"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Il / Elle ___ français.","options":["parlait","parlions","parliez","parlaient"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Nous ___ français.","options":["parlions","parliez","parlaient","parlais"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Vous ___ français.","options":["parliez","parlaient","parlais","parlait"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Ils / Elles ___ français.","options":["parlaient","parlais","parlait","parlions"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Tu ___ une chanson.","options":["chantais","chantait","chantions","chantiez"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Il / Elle ___ une chanson.","options":["chantait","chantions","chantiez","chantaient"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Nous ___ une chanson.","options":["chantions","chantiez","chantaient","chantais"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Vous ___ une chanson.","options":["chantiez","chantaient","chantais","chantait"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Ils / Elles ___ une chanson.","options":["chantaient","chantais","chantait","chantions"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Tu ___ à la maison.","options":["travaillais","travaillait","travaillions","travailliez"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Il / Elle ___ à la maison.","options":["travaillait","travaillions","travailliez","travaillaient"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Nous ___ à la maison.","options":["travaillions","travailliez","travaillaient","travaillais"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Vous ___ à la maison.","options":["travailliez","travaillaient","travaillais","travaillait"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Ils / Elles ___ à la maison.","options":["travaillaient","travaillais","travaillait","travaillions"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Tu ___ le soir.","options":["dansais","dansait","dansions","dansiez"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Il / Elle ___ le soir.","options":["dansait","dansions","dansiez","dansaient"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Nous ___ le soir.","options":["dansions","dansiez","dansaient","dansais"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Vous ___ le soir.","options":["dansiez","dansaient","dansais","dansait"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Ils / Elles ___ le soir.","options":["dansaient","dansais","dansait","dansions"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Tu ___ un film.","options":["regardais","regardait","regardions","regardiez"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Il / Elle ___ un film.","options":["regardait","regardions","regardiez","regardaient"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Nous ___ un film.","options":["regardions","regardiez","regardaient","regardais"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Vous ___ un film.","options":["regardiez","regardaient","regardais","regardait"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Ils / Elles ___ un film.","options":["regardaient","regardais","regardait","regardions"],"correct":0,"explanation":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient."}],"B2":[{"q":"Complète la phrase : Tu ___ français.","options":["parleras","parlera","parlerons","parlerez"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Complète la phrase : Il / Elle ___ français.","options":["parlera","parlerons","parlerez","parleront"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Complète la phrase : Nous ___ français.","options":["parlerons","parlerez","parleront","parleras"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Complète la phrase : Vous ___ français.","options":["parlerez","parleront","parleras","parlera"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Complète la phrase : Ils / Elles ___ français.","options":["parleront","parleras","parlera","parlerons"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Choisis la forme correcte : Tu ___ une chanson.","options":["chanteras","chantera","chanterons","chanterez"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Choisis la forme correcte : Il / Elle ___ une chanson.","options":["chantera","chanterons","chanterez","chanteront"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Choisis la forme correcte : Nous ___ une chanson.","options":["chanterons","chanterez","chanteront","chanteras"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Choisis la forme correcte : Vous ___ une chanson.","options":["chanterez","chanteront","chanteras","chantera"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Choisis la forme correcte : Ils / Elles ___ une chanson.","options":["chanteront","chanteras","chantera","chanterons"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Sélectionne la bonne conjugaison : Tu ___ à la maison.","options":["travailleras","travaillera","travaillerons","travaillerez"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Sélectionne la bonne conjugaison : Il / Elle ___ à la maison.","options":["travaillera","travaillerons","travaillerez","travailleront"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Sélectionne la bonne conjugaison : Nous ___ à la maison.","options":["travaillerons","travaillerez","travailleront","travailleras"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Sélectionne la bonne conjugaison : Vous ___ à la maison.","options":["travaillerez","travailleront","travailleras","travaillera"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Sélectionne la bonne conjugaison : Ils / Elles ___ à la maison.","options":["travailleront","travailleras","travaillera","travaillerons"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Quelle forme convient : Tu ___ le soir.","options":["danseras","dansera","danserons","danserez"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Quelle forme convient : Il / Elle ___ le soir.","options":["dansera","danserons","danserez","danseront"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Quelle forme convient : Nous ___ le soir.","options":["danserons","danserez","danseront","danseras"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Quelle forme convient : Vous ___ le soir.","options":["danserez","danseront","danseras","dansera"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Quelle forme convient : Ils / Elles ___ le soir.","options":["danseront","danseras","dansera","danserons"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Trouve la forme correcte : Tu ___ un film.","options":["regarderas","regardera","regarderons","regarderez"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Trouve la forme correcte : Il / Elle ___ un film.","options":["regardera","regarderons","regarderez","regarderont"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Trouve la forme correcte : Nous ___ un film.","options":["regarderons","regarderez","regarderont","regarderas"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Trouve la forme correcte : Vous ___ un film.","options":["regarderez","regarderont","regarderas","regardera"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."},{"q":"Trouve la forme correcte : Ils / Elles ___ un film.","options":["regarderont","regarderas","regardera","regarderons"],"correct":0,"explanation":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont."}],"C1":[{"q":"Complète la phrase : Tu ___ français.","options":["parlerais","parlerait","parlerions","parleriez"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Il / Elle ___ français.","options":["parlerait","parlerions","parleriez","parleraient"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Nous ___ français.","options":["parlerions","parleriez","parleraient","parlerais"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Vous ___ français.","options":["parleriez","parleraient","parlerais","parlerait"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Complète la phrase : Ils / Elles ___ français.","options":["parleraient","parlerais","parlerait","parlerions"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Tu ___ une chanson.","options":["chanterais","chanterait","chanterions","chanteriez"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Il / Elle ___ une chanson.","options":["chanterait","chanterions","chanteriez","chanteraient"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Nous ___ une chanson.","options":["chanterions","chanteriez","chanteraient","chanterais"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Vous ___ une chanson.","options":["chanteriez","chanteraient","chanterais","chanterait"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Choisis la forme correcte : Ils / Elles ___ une chanson.","options":["chanteraient","chanterais","chanterait","chanterions"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Tu ___ à la maison.","options":["travaillerais","travaillerait","travaillerions","travailleriez"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Il / Elle ___ à la maison.","options":["travaillerait","travaillerions","travailleriez","travailleraient"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Nous ___ à la maison.","options":["travaillerions","travailleriez","travailleraient","travaillerais"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Vous ___ à la maison.","options":["travailleriez","travailleraient","travaillerais","travaillerait"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Sélectionne la bonne conjugaison : Ils / Elles ___ à la maison.","options":["travailleraient","travaillerais","travaillerait","travaillerions"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Tu ___ le soir.","options":["danserais","danserait","danserions","danseriez"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Il / Elle ___ le soir.","options":["danserait","danserions","danseriez","danseraient"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Nous ___ le soir.","options":["danserions","danseriez","danseraient","danserais"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Vous ___ le soir.","options":["danseriez","danseraient","danserais","danserait"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Quelle forme convient : Ils / Elles ___ le soir.","options":["danseraient","danserais","danserait","danserions"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Tu ___ un film.","options":["regarderais","regarderait","regarderions","regarderiez"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Il / Elle ___ un film.","options":["regarderait","regarderions","regarderiez","regarderaient"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Nous ___ un film.","options":["regarderions","regarderiez","regarderaient","regarderais"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Vous ___ un film.","options":["regarderiez","regarderaient","regarderais","regarderait"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."},{"q":"Trouve la forme correcte : Ils / Elles ___ un film.","options":["regarderaient","regarderais","regarderait","regarderions"],"correct":0,"explanation":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient."}],"C2":[{"q":"Complète la phrase : Il faut que tu ___ français.","options":["parles","parle","parlions","parliez"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Complète la phrase : Il faut qu’il / qu’elle ___ français.","options":["parle","parlions","parliez","parlent"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Complète la phrase : Il faut que nous ___ français.","options":["parlions","parliez","parlent","parles"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Complète la phrase : Il faut que vous ___ français.","options":["parliez","parlent","parles","parle"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Complète la phrase : Il faut qu’ils / qu’elles ___ français.","options":["parlent","parles","parle","parlions"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Choisis la forme correcte : Il faut que tu ___ une chanson.","options":["chantes","chante","chantions","chantiez"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Choisis la forme correcte : Il faut qu’il / qu’elle ___ une chanson.","options":["chante","chantions","chantiez","chantent"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Choisis la forme correcte : Il faut que nous ___ une chanson.","options":["chantions","chantiez","chantent","chantes"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Choisis la forme correcte : Il faut que vous ___ une chanson.","options":["chantiez","chantent","chantes","chante"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Choisis la forme correcte : Il faut qu’ils / qu’elles ___ une chanson.","options":["chantent","chantes","chante","chantions"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Sélectionne la bonne conjugaison : Il faut que tu ___ à la maison.","options":["travailles","travaille","travaillions","travailliez"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Sélectionne la bonne conjugaison : Il faut qu’il / qu’elle ___ à la maison.","options":["travaille","travaillions","travailliez","travaillent"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Sélectionne la bonne conjugaison : Il faut que nous ___ à la maison.","options":["travaillions","travailliez","travaillent","travailles"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Sélectionne la bonne conjugaison : Il faut que vous ___ à la maison.","options":["travailliez","travaillent","travailles","travaille"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Sélectionne la bonne conjugaison : Il faut qu’ils / qu’elles ___ à la maison.","options":["travaillent","travailles","travaille","travaillions"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Quelle forme convient : Il faut que tu ___ le soir.","options":["danses","danse","dansions","dansiez"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Quelle forme convient : Il faut qu’il / qu’elle ___ le soir.","options":["danse","dansions","dansiez","dansent"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Quelle forme convient : Il faut que nous ___ le soir.","options":["dansions","dansiez","dansent","danses"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Quelle forme convient : Il faut que vous ___ le soir.","options":["dansiez","dansent","danses","danse"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Quelle forme convient : Il faut qu’ils / qu’elles ___ le soir.","options":["dansent","danses","danse","dansions"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Trouve la forme correcte : Il faut que tu ___ un film.","options":["regardes","regarde","regardions","regardiez"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Trouve la forme correcte : Il faut qu’il / qu’elle ___ un film.","options":["regarde","regardions","regardiez","regardent"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Trouve la forme correcte : Il faut que nous ___ un film.","options":["regardions","regardiez","regardent","regardes"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Trouve la forme correcte : Il faut que vous ___ un film.","options":["regardiez","regardent","regardes","regarde"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."},{"q":"Trouve la forme correcte : Il faut qu’ils / qu’elles ___ un film.","options":["regardent","regardes","regarde","regardions"],"correct":0,"explanation":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent."}]}},"Spanish":{"Spanish":{"A1":[{"q":"Completa la frase: Tú ___ español.","options":["hablas","habla","hablamos","habláis"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Completa la frase: Él / Ella ___ español.","options":["habla","hablamos","habláis","hablan"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Completa la frase: Nosotros ___ español.","options":["hablamos","habláis","hablan","hablas"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Completa la frase: Vosotros ___ español.","options":["habláis","hablan","hablas","habla"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Completa la frase: Ellos / Ellas ___ español.","options":["hablan","hablas","habla","hablamos"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Elige la forma correcta: Tú ___ una canción.","options":["cantas","canta","cantamos","cantáis"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Elige la forma correcta: Él / Ella ___ una canción.","options":["canta","cantamos","cantáis","cantan"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Elige la forma correcta: Nosotros ___ una canción.","options":["cantamos","cantáis","cantan","cantas"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Elige la forma correcta: Vosotros ___ una canción.","options":["cantáis","cantan","cantas","canta"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Elige la forma correcta: Ellos / Ellas ___ una canción.","options":["cantan","cantas","canta","cantamos"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Selecciona la conjugación adecuada: Tú ___ en casa.","options":["estudias","estudia","estudiamos","estudiáis"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Selecciona la conjugación adecuada: Él / Ella ___ en casa.","options":["estudia","estudiamos","estudiáis","estudian"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Selecciona la conjugación adecuada: Nosotros ___ en casa.","options":["estudiamos","estudiáis","estudian","estudias"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Selecciona la conjugación adecuada: Vosotros ___ en casa.","options":["estudiáis","estudian","estudias","estudia"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Selecciona la conjugación adecuada: Ellos / Ellas ___ en casa.","options":["estudian","estudias","estudia","estudiamos"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"¿Qué forma corresponde: Tú ___ cada día.","options":["trabajas","trabaja","trabajamos","trabajáis"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"¿Qué forma corresponde: Él / Ella ___ cada día.","options":["trabaja","trabajamos","trabajáis","trabajan"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"¿Qué forma corresponde: Nosotros ___ cada día.","options":["trabajamos","trabajáis","trabajan","trabajas"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"¿Qué forma corresponde: Vosotros ___ cada día.","options":["trabajáis","trabajan","trabajas","trabaja"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"¿Qué forma corresponde: Ellos / Ellas ___ cada día.","options":["trabajan","trabajas","trabaja","trabajamos"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Encuentra la forma correcta: Tú ___ por el parque.","options":["caminas","camina","caminamos","camináis"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Encuentra la forma correcta: Él / Ella ___ por el parque.","options":["camina","caminamos","camináis","caminan"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Encuentra la forma correcta: Nosotros ___ por el parque.","options":["caminamos","camináis","caminan","caminas"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Encuentra la forma correcta: Vosotros ___ por el parque.","options":["camináis","caminan","caminas","camina"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."},{"q":"Encuentra la forma correcta: Ellos / Ellas ___ por el parque.","options":["caminan","caminas","camina","caminamos"],"correct":0,"explanation":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an."}],"A2":[{"q":"Completa la frase: Tú ___ español.","options":["hablaste","habló","hablamos","hablasteis"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Completa la frase: Él / Ella ___ español.","options":["habló","hablamos","hablasteis","hablaron"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Completa la frase: Nosotros ___ español.","options":["hablamos","hablasteis","hablaron","hablaste"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Completa la frase: Vosotros ___ español.","options":["hablasteis","hablaron","hablaste","habló"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Completa la frase: Ellos / Ellas ___ español.","options":["hablaron","hablaste","habló","hablamos"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Elige la forma correcta: Tú ___ una canción.","options":["cantaste","cantó","cantamos","cantasteis"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Elige la forma correcta: Él / Ella ___ una canción.","options":["cantó","cantamos","cantasteis","cantaron"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Elige la forma correcta: Nosotros ___ una canción.","options":["cantamos","cantasteis","cantaron","cantaste"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Elige la forma correcta: Vosotros ___ una canción.","options":["cantasteis","cantaron","cantaste","cantó"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Elige la forma correcta: Ellos / Ellas ___ una canción.","options":["cantaron","cantaste","cantó","cantamos"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Selecciona la conjugación adecuada: Tú ___ en casa.","options":["estudiaste","estudió","estudiamos","estudiasteis"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Selecciona la conjugación adecuada: Él / Ella ___ en casa.","options":["estudió","estudiamos","estudiasteis","estudiaron"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Selecciona la conjugación adecuada: Nosotros ___ en casa.","options":["estudiamos","estudiasteis","estudiaron","estudiaste"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Selecciona la conjugación adecuada: Vosotros ___ en casa.","options":["estudiasteis","estudiaron","estudiaste","estudió"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Selecciona la conjugación adecuada: Ellos / Ellas ___ en casa.","options":["estudiaron","estudiaste","estudió","estudiamos"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"¿Qué forma corresponde: Tú ___ cada día.","options":["trabajaste","trabajó","trabajamos","trabajasteis"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"¿Qué forma corresponde: Él / Ella ___ cada día.","options":["trabajó","trabajamos","trabajasteis","trabajaron"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"¿Qué forma corresponde: Nosotros ___ cada día.","options":["trabajamos","trabajasteis","trabajaron","trabajaste"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"¿Qué forma corresponde: Vosotros ___ cada día.","options":["trabajasteis","trabajaron","trabajaste","trabajó"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"¿Qué forma corresponde: Ellos / Ellas ___ cada día.","options":["trabajaron","trabajaste","trabajó","trabajamos"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Encuentra la forma correcta: Tú ___ por el parque.","options":["caminaste","caminó","caminamos","caminasteis"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Encuentra la forma correcta: Él / Ella ___ por el parque.","options":["caminó","caminamos","caminasteis","caminaron"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Encuentra la forma correcta: Nosotros ___ por el parque.","options":["caminamos","caminasteis","caminaron","caminaste"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Encuentra la forma correcta: Vosotros ___ por el parque.","options":["caminasteis","caminaron","caminaste","caminó"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."},{"q":"Encuentra la forma correcta: Ellos / Ellas ___ por el parque.","options":["caminaron","caminaste","caminó","caminamos"],"correct":0,"explanation":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron."}],"B1":[{"q":"Completa la frase: Tú ___ español.","options":["hablabas","hablaba","hablábamos","hablabais"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Completa la frase: Él / Ella ___ español.","options":["hablaba","hablábamos","hablabais","hablaban"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Completa la frase: Nosotros ___ español.","options":["hablábamos","hablabais","hablaban","hablabas"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Completa la frase: Vosotros ___ español.","options":["hablabais","hablaban","hablabas","hablaba"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Completa la frase: Ellos / Ellas ___ español.","options":["hablaban","hablabas","hablaba","hablábamos"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Elige la forma correcta: Tú ___ una canción.","options":["cantabas","cantaba","cantábamos","cantabais"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Elige la forma correcta: Él / Ella ___ una canción.","options":["cantaba","cantábamos","cantabais","cantaban"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Elige la forma correcta: Nosotros ___ una canción.","options":["cantábamos","cantabais","cantaban","cantabas"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Elige la forma correcta: Vosotros ___ una canción.","options":["cantabais","cantaban","cantabas","cantaba"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Elige la forma correcta: Ellos / Ellas ___ una canción.","options":["cantaban","cantabas","cantaba","cantábamos"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Selecciona la conjugación adecuada: Tú ___ en casa.","options":["estudiabas","estudiaba","estudiábamos","estudiabais"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Selecciona la conjugación adecuada: Él / Ella ___ en casa.","options":["estudiaba","estudiábamos","estudiabais","estudiaban"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Selecciona la conjugación adecuada: Nosotros ___ en casa.","options":["estudiábamos","estudiabais","estudiaban","estudiabas"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Selecciona la conjugación adecuada: Vosotros ___ en casa.","options":["estudiabais","estudiaban","estudiabas","estudiaba"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Selecciona la conjugación adecuada: Ellos / Ellas ___ en casa.","options":["estudiaban","estudiabas","estudiaba","estudiábamos"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"¿Qué forma corresponde: Tú ___ cada día.","options":["trabajabas","trabajaba","trabajábamos","trabajabais"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"¿Qué forma corresponde: Él / Ella ___ cada día.","options":["trabajaba","trabajábamos","trabajabais","trabajaban"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"¿Qué forma corresponde: Nosotros ___ cada día.","options":["trabajábamos","trabajabais","trabajaban","trabajabas"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"¿Qué forma corresponde: Vosotros ___ cada día.","options":["trabajabais","trabajaban","trabajabas","trabajaba"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"¿Qué forma corresponde: Ellos / Ellas ___ cada día.","options":["trabajaban","trabajabas","trabajaba","trabajábamos"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Encuentra la forma correcta: Tú ___ por el parque.","options":["caminabas","caminaba","caminábamos","caminabais"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Encuentra la forma correcta: Él / Ella ___ por el parque.","options":["caminaba","caminábamos","caminabais","caminaban"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Encuentra la forma correcta: Nosotros ___ por el parque.","options":["caminábamos","caminabais","caminaban","caminabas"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Encuentra la forma correcta: Vosotros ___ por el parque.","options":["caminabais","caminaban","caminabas","caminaba"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."},{"q":"Encuentra la forma correcta: Ellos / Ellas ___ por el parque.","options":["caminaban","caminabas","caminaba","caminábamos"],"correct":0,"explanation":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban."}],"B2":[{"q":"Completa la frase: Tú ___ español.","options":["hablarás","hablará","hablaremos","hablaréis"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Completa la frase: Él / Ella ___ español.","options":["hablará","hablaremos","hablaréis","hablarán"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Completa la frase: Nosotros ___ español.","options":["hablaremos","hablaréis","hablarán","hablarás"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Completa la frase: Vosotros ___ español.","options":["hablaréis","hablarán","hablarás","hablará"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Completa la frase: Ellos / Ellas ___ español.","options":["hablarán","hablarás","hablará","hablaremos"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Elige la forma correcta: Tú ___ una canción.","options":["cantarás","cantará","cantaremos","cantaréis"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Elige la forma correcta: Él / Ella ___ una canción.","options":["cantará","cantaremos","cantaréis","cantarán"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Elige la forma correcta: Nosotros ___ una canción.","options":["cantaremos","cantaréis","cantarán","cantarás"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Elige la forma correcta: Vosotros ___ una canción.","options":["cantaréis","cantarán","cantarás","cantará"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Elige la forma correcta: Ellos / Ellas ___ una canción.","options":["cantarán","cantarás","cantará","cantaremos"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Selecciona la conjugación adecuada: Tú ___ en casa.","options":["estudiarás","estudiará","estudiaremos","estudiaréis"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Selecciona la conjugación adecuada: Él / Ella ___ en casa.","options":["estudiará","estudiaremos","estudiaréis","estudiarán"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Selecciona la conjugación adecuada: Nosotros ___ en casa.","options":["estudiaremos","estudiaréis","estudiarán","estudiarás"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Selecciona la conjugación adecuada: Vosotros ___ en casa.","options":["estudiaréis","estudiarán","estudiarás","estudiará"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Selecciona la conjugación adecuada: Ellos / Ellas ___ en casa.","options":["estudiarán","estudiarás","estudiará","estudiaremos"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"¿Qué forma corresponde: Tú ___ cada día.","options":["trabajarás","trabajará","trabajaremos","trabajaréis"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"¿Qué forma corresponde: Él / Ella ___ cada día.","options":["trabajará","trabajaremos","trabajaréis","trabajarán"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"¿Qué forma corresponde: Nosotros ___ cada día.","options":["trabajaremos","trabajaréis","trabajarán","trabajarás"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"¿Qué forma corresponde: Vosotros ___ cada día.","options":["trabajaréis","trabajarán","trabajarás","trabajará"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"¿Qué forma corresponde: Ellos / Ellas ___ cada día.","options":["trabajarán","trabajarás","trabajará","trabajaremos"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Encuentra la forma correcta: Tú ___ por el parque.","options":["caminarás","caminará","caminaremos","caminaréis"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Encuentra la forma correcta: Él / Ella ___ por el parque.","options":["caminará","caminaremos","caminaréis","caminarán"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Encuentra la forma correcta: Nosotros ___ por el parque.","options":["caminaremos","caminaréis","caminarán","caminarás"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Encuentra la forma correcta: Vosotros ___ por el parque.","options":["caminaréis","caminarán","caminarás","caminará"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."},{"q":"Encuentra la forma correcta: Ellos / Ellas ___ por el parque.","options":["caminarán","caminarás","caminará","caminaremos"],"correct":0,"explanation":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán."}],"C1":[{"q":"Completa la frase: Tú ___ español.","options":["hablarías","hablaría","hablaríamos","hablaríais"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Completa la frase: Él / Ella ___ español.","options":["hablaría","hablaríamos","hablaríais","hablarían"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Completa la frase: Nosotros ___ español.","options":["hablaríamos","hablaríais","hablarían","hablarías"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Completa la frase: Vosotros ___ español.","options":["hablaríais","hablarían","hablarías","hablaría"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Completa la frase: Ellos / Ellas ___ español.","options":["hablarían","hablarías","hablaría","hablaríamos"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Elige la forma correcta: Tú ___ una canción.","options":["cantarías","cantaría","cantaríamos","cantaríais"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Elige la forma correcta: Él / Ella ___ una canción.","options":["cantaría","cantaríamos","cantaríais","cantarían"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Elige la forma correcta: Nosotros ___ una canción.","options":["cantaríamos","cantaríais","cantarían","cantarías"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Elige la forma correcta: Vosotros ___ una canción.","options":["cantaríais","cantarían","cantarías","cantaría"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Elige la forma correcta: Ellos / Ellas ___ una canción.","options":["cantarían","cantarías","cantaría","cantaríamos"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Selecciona la conjugación adecuada: Tú ___ en casa.","options":["estudiarías","estudiaría","estudiaríamos","estudiaríais"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Selecciona la conjugación adecuada: Él / Ella ___ en casa.","options":["estudiaría","estudiaríamos","estudiaríais","estudiarían"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Selecciona la conjugación adecuada: Nosotros ___ en casa.","options":["estudiaríamos","estudiaríais","estudiarían","estudiarías"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Selecciona la conjugación adecuada: Vosotros ___ en casa.","options":["estudiaríais","estudiarían","estudiarías","estudiaría"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Selecciona la conjugación adecuada: Ellos / Ellas ___ en casa.","options":["estudiarían","estudiarías","estudiaría","estudiaríamos"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"¿Qué forma corresponde: Tú ___ cada día.","options":["trabajarías","trabajaría","trabajaríamos","trabajaríais"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"¿Qué forma corresponde: Él / Ella ___ cada día.","options":["trabajaría","trabajaríamos","trabajaríais","trabajarían"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"¿Qué forma corresponde: Nosotros ___ cada día.","options":["trabajaríamos","trabajaríais","trabajarían","trabajarías"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"¿Qué forma corresponde: Vosotros ___ cada día.","options":["trabajaríais","trabajarían","trabajarías","trabajaría"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"¿Qué forma corresponde: Ellos / Ellas ___ cada día.","options":["trabajarían","trabajarías","trabajaría","trabajaríamos"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Encuentra la forma correcta: Tú ___ por el parque.","options":["caminarías","caminaría","caminaríamos","caminaríais"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Encuentra la forma correcta: Él / Ella ___ por el parque.","options":["caminaría","caminaríamos","caminaríais","caminarían"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Encuentra la forma correcta: Nosotros ___ por el parque.","options":["caminaríamos","caminaríais","caminarían","caminarías"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Encuentra la forma correcta: Vosotros ___ por el parque.","options":["caminaríais","caminarían","caminarías","caminaría"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."},{"q":"Encuentra la forma correcta: Ellos / Ellas ___ por el parque.","options":["caminarían","caminarías","caminaría","caminaríamos"],"correct":0,"explanation":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían."}],"C2":[{"q":"Completa la frase: Es importante que tú ___ español.","options":["hables","hable","hablemos","habléis"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Completa la frase: Es importante que él / ella ___ español.","options":["hable","hablemos","habléis","hablen"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Completa la frase: Es importante que nosotros ___ español.","options":["hablemos","habléis","hablen","hables"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Completa la frase: Es importante que vosotros ___ español.","options":["habléis","hablen","hables","hable"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Completa la frase: Es importante que ellos / ellas ___ español.","options":["hablen","hables","hable","hablemos"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Elige la forma correcta: Es importante que tú ___ una canción.","options":["cantes","cante","cantemos","cantéis"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Elige la forma correcta: Es importante que él / ella ___ una canción.","options":["cante","cantemos","cantéis","canten"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Elige la forma correcta: Es importante que nosotros ___ una canción.","options":["cantemos","cantéis","canten","cantes"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Elige la forma correcta: Es importante que vosotros ___ una canción.","options":["cantéis","canten","cantes","cante"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Elige la forma correcta: Es importante que ellos / ellas ___ una canción.","options":["canten","cantes","cante","cantemos"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Selecciona la conjugación adecuada: Es importante que tú ___ en casa.","options":["estudies","estudie","estudiemos","estudiéis"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Selecciona la conjugación adecuada: Es importante que él / ella ___ en casa.","options":["estudie","estudiemos","estudiéis","estudien"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Selecciona la conjugación adecuada: Es importante que nosotros ___ en casa.","options":["estudiemos","estudiéis","estudien","estudies"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Selecciona la conjugación adecuada: Es importante que vosotros ___ en casa.","options":["estudiéis","estudien","estudies","estudie"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Selecciona la conjugación adecuada: Es importante que ellos / ellas ___ en casa.","options":["estudien","estudies","estudie","estudiemos"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"¿Qué forma corresponde: Es importante que tú ___ cada día.","options":["trabajes","trabaje","trabajemos","trabajéis"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"¿Qué forma corresponde: Es importante que él / ella ___ cada día.","options":["trabaje","trabajemos","trabajéis","trabajen"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"¿Qué forma corresponde: Es importante que nosotros ___ cada día.","options":["trabajemos","trabajéis","trabajen","trabajes"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"¿Qué forma corresponde: Es importante que vosotros ___ cada día.","options":["trabajéis","trabajen","trabajes","trabaje"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"¿Qué forma corresponde: Es importante que ellos / ellas ___ cada día.","options":["trabajen","trabajes","trabaje","trabajemos"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Encuentra la forma correcta: Es importante que tú ___ por el parque.","options":["camines","camine","caminemos","caminéis"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Encuentra la forma correcta: Es importante que él / ella ___ por el parque.","options":["camine","caminemos","caminéis","caminen"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Encuentra la forma correcta: Es importante que nosotros ___ por el parque.","options":["caminemos","caminéis","caminen","camines"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Encuentra la forma correcta: Es importante que vosotros ___ por el parque.","options":["caminéis","caminen","camines","camine"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."},{"q":"Encuentra la forma correcta: Es importante que ellos / ellas ___ por el parque.","options":["caminen","camines","camine","caminemos"],"correct":0,"explanation":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en."}]}},"Russian":{"Russian":{"A1":[{"q":"Дополните предложение: Я ___ книгу.","options":["читаю","читаешь","читает","читаем"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Дополните предложение: Ты ___ книгу.","options":["читаешь","читает","читаем","читаете"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Дополните предложение: Он / Она ___ книгу.","options":["читает","читаем","читаете","читаю"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Дополните предложение: Мы ___ книгу.","options":["читаем","читаете","читаю","читаешь"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Дополните предложение: Вы ___ книгу.","options":["читаете","читаю","читаешь","читает"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Выберите правильную форму: Я ___ домашнее задание.","options":["делаю","делаешь","делает","делаем"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Выберите правильную форму: Ты ___ домашнее задание.","options":["делаешь","делает","делаем","делаете"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Выберите правильную форму: Он / Она ___ домашнее задание.","options":["делает","делаем","делаете","делаю"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Выберите правильную форму: Мы ___ домашнее задание.","options":["делаем","делаете","делаю","делаешь"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Выберите правильную форму: Вы ___ домашнее задание.","options":["делаете","делаю","делаешь","делает"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Укажите верную форму глагола: Я ___ в офисе.","options":["работаю","работаешь","работает","работаем"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Укажите верную форму глагола: Ты ___ в офисе.","options":["работаешь","работает","работаем","работаете"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Укажите верную форму глагола: Он / Она ___ в офисе.","options":["работает","работаем","работаете","работаю"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Укажите верную форму глагола: Мы ___ в офисе.","options":["работаем","работаете","работаю","работаешь"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Укажите верную форму глагола: Вы ___ в офисе.","options":["работаете","работаю","работаешь","работает"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Какая форма подходит: Я ___ русский язык.","options":["изучаю","изучаешь","изучает","изучаем"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Какая форма подходит: Ты ___ русский язык.","options":["изучаешь","изучает","изучаем","изучаете"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Какая форма подходит: Он / Она ___ русский язык.","options":["изучает","изучаем","изучаете","изучаю"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Какая форма подходит: Мы ___ русский язык.","options":["изучаем","изучаете","изучаю","изучаешь"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Какая форма подходит: Вы ___ русский язык.","options":["изучаете","изучаю","изучаешь","изучает"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Найдите правильную форму: Я ___ дома.","options":["отдыхаю","отдыхаешь","отдыхает","отдыхаем"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Найдите правильную форму: Ты ___ дома.","options":["отдыхаешь","отдыхает","отдыхаем","отдыхаете"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Найдите правильную форму: Он / Она ___ дома.","options":["отдыхает","отдыхаем","отдыхаете","отдыхаю"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Найдите правильную форму: Мы ___ дома.","options":["отдыхаем","отдыхаете","отдыхаю","отдыхаешь"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},{"q":"Найдите правильную форму: Вы ___ дома.","options":["отдыхаете","отдыхаю","отдыхаешь","отдыхает"],"correct":0,"explanation":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."}],"A2":[{"q":"Дополните предложение: Он ___ книгу.","options":["читал","читала","читало","читали"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Дополните предложение: Она ___ книгу.","options":["читала","читало","читали","читал"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Дополните предложение: Оно ___ книгу.","options":["читало","читали","читал","читала"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Дополните предложение: Они ___ книгу.","options":["читали","читал","читала","читало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Дополните предложение: Дети ___ книгу.","options":["читали","читал","читала","читало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Выберите правильную форму: Он ___ домашнее задание.","options":["делал","делала","делало","делали"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Выберите правильную форму: Она ___ домашнее задание.","options":["делала","делало","делали","делал"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Выберите правильную форму: Оно ___ домашнее задание.","options":["делало","делали","делал","делала"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Выберите правильную форму: Они ___ домашнее задание.","options":["делали","делал","делала","делало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Выберите правильную форму: Дети ___ домашнее задание.","options":["делали","делал","делала","делало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Укажите верную форму глагола: Он ___ в офисе.","options":["работал","работала","работало","работали"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Укажите верную форму глагола: Она ___ в офисе.","options":["работала","работало","работали","работал"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Укажите верную форму глагола: Оно ___ в офисе.","options":["работало","работали","работал","работала"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Укажите верную форму глагола: Они ___ в офисе.","options":["работали","работал","работала","работало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Укажите верную форму глагола: Дети ___ в офисе.","options":["работали","работал","работала","работало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Какая форма подходит: Он ___ русский язык.","options":["изучал","изучала","изучало","изучали"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Какая форма подходит: Она ___ русский язык.","options":["изучала","изучало","изучали","изучал"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Какая форма подходит: Оно ___ русский язык.","options":["изучало","изучали","изучал","изучала"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Какая форма подходит: Они ___ русский язык.","options":["изучали","изучал","изучала","изучало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Какая форма подходит: Дети ___ русский язык.","options":["изучали","изучал","изучала","изучало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Найдите правильную форму: Он ___ дома.","options":["отдыхал","отдыхала","отдыхало","отдыхали"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Найдите правильную форму: Она ___ дома.","options":["отдыхала","отдыхало","отдыхали","отдыхал"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Найдите правильную форму: Оно ___ дома.","options":["отдыхало","отдыхали","отдыхал","отдыхала"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Найдите правильную форму: Они ___ дома.","options":["отдыхали","отдыхал","отдыхала","отдыхало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."},{"q":"Найдите правильную форму: Дети ___ дома.","options":["отдыхали","отдыхал","отдыхала","отдыхало"],"correct":0,"explanation":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."}],"B1":[{"q":"Дополните предложение: Я ___ книгу.","options":["буду читать","будешь читать","будет читать","будем читать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Дополните предложение: Ты ___ книгу.","options":["будешь читать","будет читать","будем читать","будете читать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Дополните предложение: Он / Она ___ книгу.","options":["будет читать","будем читать","будете читать","буду читать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Дополните предложение: Мы ___ книгу.","options":["будем читать","будете читать","буду читать","будешь читать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Дополните предложение: Вы ___ книгу.","options":["будете читать","буду читать","будешь читать","будет читать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Выберите правильную форму: Я ___ домашнее задание.","options":["буду делать","будешь делать","будет делать","будем делать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Выберите правильную форму: Ты ___ домашнее задание.","options":["будешь делать","будет делать","будем делать","будете делать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Выберите правильную форму: Он / Она ___ домашнее задание.","options":["будет делать","будем делать","будете делать","буду делать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Выберите правильную форму: Мы ___ домашнее задание.","options":["будем делать","будете делать","буду делать","будешь делать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Выберите правильную форму: Вы ___ домашнее задание.","options":["будете делать","буду делать","будешь делать","будет делать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Укажите верную форму глагола: Я ___ в офисе.","options":["буду работать","будешь работать","будет работать","будем работать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Укажите верную форму глагола: Ты ___ в офисе.","options":["будешь работать","будет работать","будем работать","будете работать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Укажите верную форму глагола: Он / Она ___ в офисе.","options":["будет работать","будем работать","будете работать","буду работать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Укажите верную форму глагола: Мы ___ в офисе.","options":["будем работать","будете работать","буду работать","будешь работать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Укажите верную форму глагола: Вы ___ в офисе.","options":["будете работать","буду работать","будешь работать","будет работать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Какая форма подходит: Я ___ русский язык.","options":["буду изучать","будешь изучать","будет изучать","будем изучать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Какая форма подходит: Ты ___ русский язык.","options":["будешь изучать","будет изучать","будем изучать","будете изучать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Какая форма подходит: Он / Она ___ русский язык.","options":["будет изучать","будем изучать","будете изучать","буду изучать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Какая форма подходит: Мы ___ русский язык.","options":["будем изучать","будете изучать","буду изучать","будешь изучать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Какая форма подходит: Вы ___ русский язык.","options":["будете изучать","буду изучать","будешь изучать","будет изучать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Найдите правильную форму: Я ___ дома.","options":["буду отдыхать","будешь отдыхать","будет отдыхать","будем отдыхать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Найдите правильную форму: Ты ___ дома.","options":["будешь отдыхать","будет отдыхать","будем отдыхать","будете отдыхать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Найдите правильную форму: Он / Она ___ дома.","options":["будет отдыхать","будем отдыхать","будете отдыхать","буду отдыхать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Найдите правильную форму: Мы ___ дома.","options":["будем отдыхать","будете отдыхать","буду отдыхать","будешь отдыхать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},{"q":"Найдите правильную форму: Вы ___ дома.","options":["будете отдыхать","буду отдыхать","будешь отдыхать","будет отдыхать"],"correct":0,"explanation":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."}],"B2":[{"q":"Дополните предложение: Он ___ книгу.","options":["читал бы","читала бы","читало бы","читали бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Дополните предложение: Она ___ книгу.","options":["читала бы","читало бы","читали бы","читал бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Дополните предложение: Оно ___ книгу.","options":["читало бы","читали бы","читал бы","читала бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Дополните предложение: Они ___ книгу.","options":["читали бы","читал бы","читала бы","читало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Дополните предложение: Дети ___ книгу.","options":["читали бы","читал бы","читала бы","читало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Выберите правильную форму: Он ___ домашнее задание.","options":["делал бы","делала бы","делало бы","делали бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Выберите правильную форму: Она ___ домашнее задание.","options":["делала бы","делало бы","делали бы","делал бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Выберите правильную форму: Оно ___ домашнее задание.","options":["делало бы","делали бы","делал бы","делала бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Выберите правильную форму: Они ___ домашнее задание.","options":["делали бы","делал бы","делала бы","делало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Выберите правильную форму: Дети ___ домашнее задание.","options":["делали бы","делал бы","делала бы","делало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Укажите верную форму глагола: Он ___ в офисе.","options":["работал бы","работала бы","работало бы","работали бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Укажите верную форму глагола: Она ___ в офисе.","options":["работала бы","работало бы","работали бы","работал бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Укажите верную форму глагола: Оно ___ в офисе.","options":["работало бы","работали бы","работал бы","работала бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Укажите верную форму глагола: Они ___ в офисе.","options":["работали бы","работал бы","работала бы","работало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Укажите верную форму глагола: Дети ___ в офисе.","options":["работали бы","работал бы","работала бы","работало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Какая форма подходит: Он ___ русский язык.","options":["изучал бы","изучала бы","изучало бы","изучали бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Какая форма подходит: Она ___ русский язык.","options":["изучала бы","изучало бы","изучали бы","изучал бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Какая форма подходит: Оно ___ русский язык.","options":["изучало бы","изучали бы","изучал бы","изучала бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Какая форма подходит: Они ___ русский язык.","options":["изучали бы","изучал бы","изучала бы","изучало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Какая форма подходит: Дети ___ русский язык.","options":["изучали бы","изучал бы","изучала бы","изучало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Найдите правильную форму: Он ___ дома.","options":["отдыхал бы","отдыхала бы","отдыхало бы","отдыхали бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Найдите правильную форму: Она ___ дома.","options":["отдыхала бы","отдыхало бы","отдыхали бы","отдыхал бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Найдите правильную форму: Оно ___ дома.","options":["отдыхало бы","отдыхали бы","отдыхал бы","отдыхала бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Найдите правильную форму: Они ___ дома.","options":["отдыхали бы","отдыхал бы","отдыхала бы","отдыхало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},{"q":"Найдите правильную форму: Дети ___ дома.","options":["отдыхали бы","отдыхал бы","отдыхала бы","отдыхало бы"],"correct":0,"explanation":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."}],"C1":[{"q":"Дополните предложение: Я ___ книгу.","options":["прочитаю","прочитаешь","прочитает","прочитаем"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Дополните предложение: Ты ___ книгу.","options":["прочитаешь","прочитает","прочитаем","прочитаете"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Дополните предложение: Он / Она ___ книгу.","options":["прочитает","прочитаем","прочитаете","прочитаю"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Дополните предложение: Мы ___ книгу.","options":["прочитаем","прочитаете","прочитаю","прочитаешь"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Дополните предложение: Вы ___ книгу.","options":["прочитаете","прочитаю","прочитаешь","прочитает"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Выберите правильную форму: Я ___ домашнее задание.","options":["сделаю","сделаешь","сделает","сделаем"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Выберите правильную форму: Ты ___ домашнее задание.","options":["сделаешь","сделает","сделаем","сделаете"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Выберите правильную форму: Он / Она ___ домашнее задание.","options":["сделает","сделаем","сделаете","сделаю"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Выберите правильную форму: Мы ___ домашнее задание.","options":["сделаем","сделаете","сделаю","сделаешь"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Выберите правильную форму: Вы ___ домашнее задание.","options":["сделаете","сделаю","сделаешь","сделает"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Укажите верную форму глагола: Я ___ в офисе.","options":["поработаю","поработаешь","поработает","поработаем"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Укажите верную форму глагола: Ты ___ в офисе.","options":["поработаешь","поработает","поработаем","поработаете"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Укажите верную форму глагола: Он / Она ___ в офисе.","options":["поработает","поработаем","поработаете","поработаю"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Укажите верную форму глагола: Мы ___ в офисе.","options":["поработаем","поработаете","поработаю","поработаешь"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Укажите верную форму глагола: Вы ___ в офисе.","options":["поработаете","поработаю","поработаешь","поработает"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Какая форма подходит: Я ___ русский язык.","options":["изучу","изучишь","изучит","изучим"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Какая форма подходит: Ты ___ русский язык.","options":["изучишь","изучит","изучим","изучите"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Какая форма подходит: Он / Она ___ русский язык.","options":["изучит","изучим","изучите","изучу"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Какая форма подходит: Мы ___ русский язык.","options":["изучим","изучите","изучу","изучишь"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Какая форма подходит: Вы ___ русский язык.","options":["изучите","изучу","изучишь","изучит"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Найдите правильную форму: Я ___ дома.","options":["отдохну","отдохнёшь","отдохнёт","отдохнём"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Найдите правильную форму: Ты ___ дома.","options":["отдохнёшь","отдохнёт","отдохнём","отдохнёте"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Найдите правильную форму: Он / Она ___ дома.","options":["отдохнёт","отдохнём","отдохнёте","отдохну"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Найдите правильную форму: Мы ___ дома.","options":["отдохнём","отдохнёте","отдохну","отдохнёшь"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},{"q":"Найдите правильную форму: Вы ___ дома.","options":["отдохнёте","отдохну","отдохнёшь","отдохнёт"],"correct":0,"explanation":"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."}],"C2":[{"q":"Дополните предложение: Он ___ книгу.","options":["прочитал","прочитала","прочитало","прочитали"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Дополните предложение: Она ___ книгу.","options":["прочитала","прочитало","прочитали","прочитал"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Дополните предложение: Оно ___ книгу.","options":["прочитало","прочитали","прочитал","прочитала"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Дополните предложение: Они ___ книгу.","options":["прочитали","прочитал","прочитала","прочитало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Дополните предложение: Дети ___ книгу.","options":["прочитали","прочитал","прочитала","прочитало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Выберите правильную форму: Он ___ домашнее задание.","options":["сделал","сделала","сделало","сделали"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Выберите правильную форму: Она ___ домашнее задание.","options":["сделала","сделало","сделали","сделал"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Выберите правильную форму: Оно ___ домашнее задание.","options":["сделало","сделали","сделал","сделала"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Выберите правильную форму: Они ___ домашнее задание.","options":["сделали","сделал","сделала","сделало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Выберите правильную форму: Дети ___ домашнее задание.","options":["сделали","сделал","сделала","сделало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Укажите верную форму глагола: Он ___ в офисе.","options":["поработал","поработала","поработало","поработали"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Укажите верную форму глагола: Она ___ в офисе.","options":["поработала","поработало","поработали","поработал"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Укажите верную форму глагола: Оно ___ в офисе.","options":["поработало","поработали","поработал","поработала"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Укажите верную форму глагола: Они ___ в офисе.","options":["поработали","поработал","поработала","поработало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Укажите верную форму глагола: Дети ___ в офисе.","options":["поработали","поработал","поработала","поработало"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Какая форма подходит: Он ___ русский язык.","options":["изучил","изучила","изучило","изучили"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Какая форма подходит: Она ___ русский язык.","options":["изучила","изучило","изучили","изучил"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Какая форма подходит: Оно ___ русский язык.","options":["изучило","изучили","изучил","изучила"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Какая форма подходит: Они ___ русский язык.","options":["изучили","изучил","изучила","изучило"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Какая форма подходит: Дети ___ русский язык.","options":["изучили","изучил","изучила","изучило"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Найдите правильную форму: Он ___ дома.","options":["отдохнул","отдохнула","отдохнуло","отдохнули"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Найдите правильную форму: Она ___ дома.","options":["отдохнула","отдохнуло","отдохнули","отдохнул"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Найдите правильную форму: Оно ___ дома.","options":["отдохнуло","отдохнули","отдохнул","отдохнула"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Найдите правильную форму: Они ___ дома.","options":["отдохнули","отдохнул","отдохнула","отдохнуло"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},{"q":"Найдите правильную форму: Дети ___ дома.","options":["отдохнули","отдохнул","отдохнула","отдохнуло"],"correct":0,"explanation":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."}]}},"Bulgarian":{"Bulgarian":{"A1":[{"q":"Попълни изречението: Аз ___ книга.","options":["чета","четеш","чете","четем"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Попълни изречението: Ти ___ книга.","options":["четеш","чете","четем","четете"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Попълни изречението: Той ___ книга.","options":["чете","четем","четете","чета"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Попълни изречението: Ние ___ книга.","options":["четем","четете","чета","четеш"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Попълни изречението: Вие ___ книга.","options":["четете","чета","четеш","чете"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["пиша","пишеш","пише","пишем"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["пишеш","пише","пишем","пишете"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Избери правилната форма: Той ___ писмо.","options":["пише","пишем","пишете","пиша"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["пишем","пишете","пиша","пишеш"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["пишете","пиша","пишеш","пише"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["говоря","говориш","говори","говорим"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["говориш","говори","говорим","говорите"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["говори","говорим","говорите","говоря"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["говорим","говорите","говоря","говориш"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["говорите","говоря","говориш","говори"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["работя","работиш","работи","работим"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["работиш","работи","работим","работите"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["работи","работим","работите","работя"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["работим","работите","работя","работиш"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["работите","работя","работиш","работи"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Намери правилната форма: Аз ___ урок.","options":["уча","учиш","учи","учим"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Намери правилната форма: Ти ___ урок.","options":["учиш","учи","учим","учите"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Намери правилната форма: Той ___ урок.","options":["учи","учим","учите","уча"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Намери правилната форма: Ние ___ урок.","options":["учим","учите","уча","учиш"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."},{"q":"Намери правилната форма: Вие ___ урок.","options":["учите","уча","учиш","учи"],"correct":0,"explanation":"В сегашно време глаголите се съгласуват с лицето и числото на подлога."}],"A2":[{"q":"Попълни изречението: Аз ___ книга.","options":["четох","чете","четохме","четохте"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Попълни изречението: Ти ___ книга.","options":["чете","четохме","четохте","четох"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Попълни изречението: Той ___ книга.","options":["чете","четохме","четохте","четох"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Попълни изречението: Ние ___ книга.","options":["четохме","четохте","четох","чете"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Попълни изречението: Вие ___ книга.","options":["четохте","четох","чете","четохме"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["писах","писа","писахме","писахте"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["писа","писахме","писахте","писах"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Избери правилната форма: Той ___ писмо.","options":["писа","писахме","писахте","писах"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["писахме","писахте","писах","писа"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["писахте","писах","писа","писахме"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["говорих","говори","говорихме","говорихте"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["говори","говорихме","говорихте","говорих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["говори","говорихме","говорихте","говорих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["говорихме","говорихте","говорих","говори"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["говорихте","говорих","говори","говорихме"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["работих","работи","работихме","работихте"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["работи","работихме","работихте","работих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["работи","работихме","работихте","работих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["работихме","работихте","работих","работи"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["работихте","работих","работи","работихме"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Намери правилната форма: Аз ___ урок.","options":["учих","учи","учихме","учихте"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Намери правилната форма: Ти ___ урок.","options":["учи","учихме","учихте","учих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Намери правилната форма: Той ___ урок.","options":["учи","учихме","учихте","учих"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Намери правилната форма: Ние ___ урок.","options":["учихме","учихте","учих","учи"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."},{"q":"Намери правилната форма: Вие ___ урок.","options":["учихте","учих","учи","учихме"],"correct":0,"explanation":"Миналото свършено време представя действието като завършено в миналото."}],"B1":[{"q":"Попълни изречението: Аз ___ книга.","options":["четях","четеше","четяхме","четяхте"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Попълни изречението: Ти ___ книга.","options":["четеше","четяхме","четяхте","четях"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Попълни изречението: Той ___ книга.","options":["четеше","четяхме","четяхте","четях"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Попълни изречението: Ние ___ книга.","options":["четяхме","четяхте","четях","четеше"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Попълни изречението: Вие ___ книга.","options":["четяхте","четях","четеше","четяхме"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["пишех","пишеше","пишехме","пишехте"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["пишеше","пишехме","пишехте","пишех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Избери правилната форма: Той ___ писмо.","options":["пишеше","пишехме","пишехте","пишех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["пишехме","пишехте","пишех","пишеше"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["пишехте","пишех","пишеше","пишехме"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["говорех","говореше","говорехме","говорехте"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["говореше","говорехме","говорехте","говорех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["говореше","говорехме","говорехте","говорех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["говорехме","говорехте","говорех","говореше"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["говорехте","говорех","говореше","говорехме"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["работех","работеше","работехме","работехте"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["работеше","работехме","работехте","работех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["работеше","работехме","работехте","работех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["работехме","работехте","работех","работеше"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["работехте","работех","работеше","работехме"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Намери правилната форма: Аз ___ урок.","options":["учех","учеше","учехме","учехте"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Намери правилната форма: Ти ___ урок.","options":["учеше","учехме","учехте","учех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Намери правилната форма: Той ___ урок.","options":["учеше","учехме","учехте","учех"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Намери правилната форма: Ние ___ урок.","options":["учехме","учехте","учех","учеше"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."},{"q":"Намери правилната форма: Вие ___ урок.","options":["учехте","учех","учеше","учехме"],"correct":0,"explanation":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото."}],"B2":[{"q":"Попълни изречението: Аз ___ книга.","options":["ще чета","ще четеш","ще чете","ще четем"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Попълни изречението: Ти ___ книга.","options":["ще четеш","ще чете","ще четем","ще четете"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Попълни изречението: Той ___ книга.","options":["ще чете","ще четем","ще четете","ще чета"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Попълни изречението: Ние ___ книга.","options":["ще четем","ще четете","ще чета","ще четеш"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Попълни изречението: Вие ___ книга.","options":["ще четете","ще чета","ще четеш","ще чете"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["ще пиша","ще пишеш","ще пише","ще пишем"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["ще пишеш","ще пише","ще пишем","ще пишете"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Избери правилната форма: Той ___ писмо.","options":["ще пише","ще пишем","ще пишете","ще пиша"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["ще пишем","ще пишете","ще пиша","ще пишеш"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["ще пишете","ще пиша","ще пишеш","ще пише"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["ще говоря","ще говориш","ще говори","ще говорим"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["ще говориш","ще говори","ще говорим","ще говорите"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["ще говори","ще говорим","ще говорите","ще говоря"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["ще говорим","ще говорите","ще говоря","ще говориш"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["ще говорите","ще говоря","ще говориш","ще говори"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["ще работя","ще работиш","ще работи","ще работим"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["ще работиш","ще работи","ще работим","ще работите"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["ще работи","ще работим","ще работите","ще работя"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["ще работим","ще работите","ще работя","ще работиш"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["ще работите","ще работя","ще работиш","ще работи"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Намери правилната форма: Аз ___ урок.","options":["ще уча","ще учиш","ще учи","ще учим"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Намери правилната форма: Ти ___ урок.","options":["ще учиш","ще учи","ще учим","ще учите"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Намери правилната форма: Той ___ урок.","options":["ще учи","ще учим","ще учите","ще уча"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Намери правилната форма: Ние ___ урок.","options":["ще учим","ще учите","ще уча","ще учиш"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."},{"q":"Намери правилната форма: Вие ___ урок.","options":["ще учите","ще уча","ще учиш","ще учи"],"correct":0,"explanation":"Бъдеще време се образува с частицата „ще“ и формата на глагола."}],"C1":[{"q":"Попълни изречението: Аз ___ книга.","options":["бях чел","беше чел","бяхме чели","бяхте чели"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Попълни изречението: Ти ___ книга.","options":["беше чел","бяхме чели","бяхте чели","бях чел"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Попълни изречението: Той ___ книга.","options":["беше чел","бяхме чели","бяхте чели","бях чел"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Попълни изречението: Ние ___ книга.","options":["бяхме чели","бяхте чели","бях чел","беше чел"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Попълни изречението: Вие ___ книга.","options":["бяхте чели","бях чел","беше чел","бяхме чели"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["бях писал","беше писал","бяхме писали","бяхте писали"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["беше писал","бяхме писали","бяхте писали","бях писал"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Той ___ писмо.","options":["беше писал","бяхме писали","бяхте писали","бях писал"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["бяхме писали","бяхте писали","бях писал","беше писал"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["бяхте писали","бях писал","беше писал","бяхме писали"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["бях говорил","беше говорил","бяхме говорили","бяхте говорили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["беше говорил","бяхме говорили","бяхте говорили","бях говорил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["беше говорил","бяхме говорили","бяхте говорили","бях говорил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["бяхме говорили","бяхте говорили","бях говорил","беше говорил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["бяхте говорили","бях говорил","беше говорил","бяхме говорили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["бях работил","беше работил","бяхме работили","бяхте работили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["беше работил","бяхме работили","бяхте работили","бях работил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["беше работил","бяхме работили","бяхте работили","бях работил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["бяхме работили","бяхте работили","бях работил","беше работил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["бяхте работили","бях работил","беше работил","бяхме работили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Аз ___ урок.","options":["бях учил","беше учил","бяхме учили","бяхте учили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Ти ___ урок.","options":["беше учил","бяхме учили","бяхте учили","бях учил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Той ___ урок.","options":["беше учил","бяхме учили","бяхте учили","бях учил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Ние ___ урок.","options":["бяхме учили","бяхте учили","бях учил","беше учил"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Вие ___ урок.","options":["бяхте учили","бях учил","беше учил","бяхме учили"],"correct":0,"explanation":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие."}],"C2":[{"q":"Попълни изречението: Аз ___ книга.","options":["бих чел","би чел","бихме чели","бихте чели"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Попълни изречението: Ти ___ книга.","options":["би чел","бихме чели","бихте чели","бих чел"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Попълни изречението: Той ___ книга.","options":["би чел","бихме чели","бихте чели","бих чел"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Попълни изречението: Ние ___ книга.","options":["бихме чели","бихте чели","бих чел","би чел"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Попълни изречението: Вие ___ книга.","options":["бихте чели","бих чел","би чел","бихме чели"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Аз ___ писмо.","options":["бих писал","би писал","бихме писали","бихте писали"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Ти ___ писмо.","options":["би писал","бихме писали","бихте писали","бих писал"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Той ___ писмо.","options":["би писал","бихме писали","бихте писали","бих писал"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Ние ___ писмо.","options":["бихме писали","бихте писали","бих писал","би писал"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Избери правилната форма: Вие ___ писмо.","options":["бихте писали","бих писал","би писал","бихме писали"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Аз ___ български.","options":["бих говорил","би говорил","бихме говорили","бихте говорили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Ти ___ български.","options":["би говорил","бихме говорили","бихте говорили","бих говорил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Той ___ български.","options":["би говорил","бихме говорили","бихте говорили","бих говорил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Ние ___ български.","options":["бихме говорили","бихте говорили","бих говорил","би говорил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Посочи вярната глаголна форма: Вие ___ български.","options":["бихте говорили","бих говорил","би говорил","бихме говорили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Аз ___ вкъщи.","options":["бих работил","би работил","бихме работили","бихте работили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Ти ___ вкъщи.","options":["би работил","бихме работили","бихте работили","бих работил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Той ___ вкъщи.","options":["би работил","бихме работили","бихте работили","бих работил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Ние ___ вкъщи.","options":["бихме работили","бихте работили","бих работил","би работил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Коя форма е подходяща: Вие ___ вкъщи.","options":["бихте работили","бих работил","би работил","бихме работили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Аз ___ урок.","options":["бих учил","би учил","бихме учили","бихте учили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Ти ___ урок.","options":["би учил","бихме учили","бихте учили","бих учил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Той ___ урок.","options":["би учил","бихме учили","бихте учили","бих учил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Ние ___ урок.","options":["бихме учили","бихте учили","бих учил","би учил"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."},{"q":"Намери правилната форма: Вие ___ урок.","options":["бихте учили","бих учил","би учил","бихме учили"],"correct":0,"explanation":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие."}]}}};

mergeQuestionBanks(QUESTION_BANK, GENERATED_QUESTION_BANK);
delete QUESTION_BANK.Bulgarian.English;

const EXPLANATION_TRANSLATIONS = {"Use 'is' with he, she and it.":{"English":"Use 'is' with he, she and it.","French":"On utilise « is » avec he, she et it.","Spanish":"Se usa «is» con he, she e it.","Bulgarian":"Използва се „is“ с he, she и it.","Russian":"Форма «is» используется с he, she и it."},"Use 'are' with the subject 'they'.":{"English":"Use 'are' with the subject 'they'.","French":"On utilise « are » avec le sujet « they ».","Spanish":"Se usa «are» con el sujeto «they».","Bulgarian":"Използва се „are“ с подлога „they“.","Russian":"Форма «are» используется с подлежащим «they»."},"Use 'an' before a vowel sound.":{"English":"Use 'an' before a vowel sound.","French":"On utilise « an » devant un son vocalique.","Spanish":"Se usa «an» delante de un sonido vocálico.","Bulgarian":"Използва се „an“ пред думи, започващи с гласен звук.","Russian":"Артикль «an» используется перед словом, начинающимся с гласного звука."},"'Children' is the irregular plural.":{"English":"'Children' is the irregular plural.","French":"« Children » est une forme de pluriel irrégulière.","Spanish":"«Children» es una forma irregular del plural.","Bulgarian":"„Children“ е неправилната форма за множествено число.","Russian":"«Children» — неправильная форма множественного числа."},"Use the base verb with 'I' in the present simple.":{"English":"Use the base verb with 'I' in the present simple.","French":"Au présent simple, on utilise la forme de base du verbe avec « I ».","Spanish":"En presente simple, se usa la forma base del verbo con «I».","Bulgarian":"В сегашно просто време с „I“ се използва основната форма на глагола.","Russian":"В Present Simple с «I» используется начальная форма глагола."},"Use doesn't + base verb with he/she/it.":{"English":"Use doesn't + base verb with he/she/it.","French":"Avec he/she/it, on utilise « doesn't » suivi de la base verbale.","Spanish":"Con he/she/it se usa «doesn't» seguido del verbo en forma base.","Bulgarian":"С he/she/it се използва „doesn't“ + основната форма на глагола.","Russian":"С he/she/it используется «doesn't» + начальная форма глагола."},"Use 'do' to form present simple questions with 'you'.":{"English":"Use 'do' to form present simple questions with 'you'.","French":"On utilise « do » pour former les questions au présent simple avec « you ».","Spanish":"Se usa «do» para formar preguntas en presente simple con «you».","Bulgarian":"Използва се „do“ за образуване на въпроси в Present Simple с „you“.","Russian":"«Do» используется для образования вопросов в Present Simple с «you»."},"Use 'my' before a noun.":{"English":"Use 'my' before a noun.","French":"On place « my » avant un nom.","Spanish":"«My» se coloca antes de un sustantivo.","Bulgarian":"„My“ се поставя пред съществително име.","Russian":"«My» ставится перед существительным."},"Use 'are' with plural nouns.":{"English":"Use 'are' with plural nouns.","French":"On utilise « are » avec les noms au pluriel.","Spanish":"Se usa «are» con sustantivos en plural.","Bulgarian":"Използва се „are“ със съществителни имена в множествено число.","Russian":"Форма «are» используется с существительными во множественном числе."},"Use 'on' for something resting on a surface.":{"English":"Use 'on' for something resting on a surface.","French":"On utilise « on » pour quelque chose qui se trouve sur une surface.","Spanish":"Se usa «on» para algo que está sobre una superficie.","Bulgarian":"Използва се „on“, когато нещо се намира върху повърхност.","Russian":"«On» используется, когда предмет находится на поверхности."},"'Went' is the past simple of 'go'.":{"English":"'Went' is the past simple of 'go'.","French":"« Went » est le prétérit du verbe « go ».","Spanish":"«Went» es el pasado simple de «go».","Bulgarian":"„Went“ е формата за минало просто време на „go“.","Russian":"«Went» — форма Past Simple глагола «go»."},"A modal verb is followed by the base form.":{"English":"A modal verb is followed by the base form.","French":"Un modal est suivi de la forme de base du verbe.","Spanish":"Después de un verbo modal se usa la forma base del verbo.","Bulgarian":"След модален глагол се използва основната форма на глагола.","Russian":"После модального глагола используется начальная форма глагола."},"In this question, place 'is' before the subject 'it'.":{"English":"In this question, place 'is' before the subject 'it'.","French":"Dans cette question, placez « is » avant le sujet « it ».","Spanish":"En esta pregunta, coloca «is» antes del sujeto «it».","Bulgarian":"В този въпрос „is“ се поставя пред подлога „it“.","Russian":"В этом вопросе «is» ставится перед подлежащим «it»."},"Use the -er comparative form of 'tall'.":{"English":"Use the -er comparative form of 'tall'.","French":"On forme le comparatif de « tall » avec « -er ».","Spanish":"El comparativo de «tall» se forma con «-er».","Bulgarian":"Сравнителната степен на „tall“ се образува с „-er“.","Russian":"Сравнительная степень слова «tall» образуется с помощью «-er»."},"Use 'she' for a female person.":{"English":"Use 'she' for a female person.","French":"On utilise « she » pour désigner une personne de sexe féminin.","Spanish":"Se usa «she» para referirse a una persona de sexo femenino.","Bulgarian":"„She“ се използва за лице от женски пол.","Russian":"«She» используется по отношению к лицу женского пола."},"Present continuous uses are + verb-ing with 'we'.":{"English":"Present continuous uses are + verb-ing with 'we'.","French":"Avec « we », le présent continu se forme avec « are » + verbe en -ing.","Spanish":"Con «we», el presente continuo se forma con «are» + verbo en -ing.","Bulgarian":"С „we“ сегашно продължително време се образува с „are“ + глагол с окончание -ing.","Russian":"С «we» Present Continuous образуется по схеме «are» + глагол с окончанием -ing."},"Use don't with 'I' in the present simple.":{"English":"Use don't with 'I' in the present simple.","French":"On utilise « don't » avec « I » au présent simple.","Spanish":"Se usa «don't» con «I» en presente simple.","Bulgarian":"В Present Simple с „I“ се използва „don't“.","Russian":"В Present Simple с «I» используется «don't»."},"Use 'an' before the vowel sound in 'orange'.":{"English":"Use 'an' before the vowel sound in 'orange'.","French":"On utilise « an » devant le son vocalique initial de « orange ».","Spanish":"Se usa «an» delante del sonido vocálico inicial de «orange».","Bulgarian":"Използва се „an“ пред гласния звук в началото на „orange“.","Russian":"Перед начальным гласным звуком в слове «orange» используется «an»."},"Use 'there is' with a singular noun.":{"English":"Use 'there is' with a singular noun.","French":"On utilise « there is » avec un nom au singulier.","Spanish":"Se usa «there is» con un sustantivo singular.","Bulgarian":"Използва се „there is“ със съществително име в единствено число.","Russian":"«There is» используется с существительным в единственном числе."},"Use 'much' with uncountable nouns such as water.":{"English":"Use 'much' with uncountable nouns such as water.","French":"On utilise « much » avec les noms indénombrables, comme « water ».","Spanish":"Se usa «much» con sustantivos incontables, como «water».","Bulgarian":"„Much“ се използва с неисчисляеми съществителни, например „water“.","Russian":"«Much» используется с неисчисляемыми существительными, например «water»."},"The past simple of 'have' is 'had'.":{"English":"The past simple of 'have' is 'had'.","French":"Le prétérit de « have » est « had ».","Spanish":"El pasado simple de «have» es «had».","Bulgarian":"Формата за Past Simple на „have“ е „had“.","Russian":"Форма Past Simple глагола «have» — «had»."},"Use 'at' with clock times.":{"English":"Use 'at' with clock times.","French":"On utilise « at » pour indiquer l'heure.","Spanish":"Se usa «at» para indicar horas.","Bulgarian":"„At“ се използва при посочване на точен час.","Russian":"«At» используется для указания точного времени."},"Add -s to the present simple verb with he/she/it.":{"English":"Add -s to the present simple verb with he/she/it.","French":"Au présent simple, on ajoute « -s » au verbe avec he/she/it.","Spanish":"En presente simple, se añade «-s» al verbo con he/she/it.","Bulgarian":"В Present Simple към глагола се добавя „-s“ с he/she/it.","Russian":"В Present Simple к глаголу добавляется «-s» с he/she/it."},"Use 'are' with the plural demonstrative 'these'.":{"English":"Use 'are' with the plural demonstrative 'these'.","French":"On utilise « are » avec le démonstratif pluriel « these ».","Spanish":"Se usa «are» con el demostrativo plural «these».","Bulgarian":"„Are“ се използва с показателното местоимение за множествено число „these“.","Russian":"«Are» используется с указательным местоимением множественного числа «these»."},"Use the verb 'be' to state age in English.":{"English":"Use the verb 'be' to state age in English.","French":"En anglais, on utilise le verbe « be » pour indiquer l'âge.","Spanish":"En inglés, se usa el verbo «be» para expresar la edad.","Bulgarian":"В английския език глаголът „be“ се използва за изразяване на възраст.","Russian":"В английском языке для указания возраста используется глагол «be»."},"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles.":{"English":"In the present tense, regular -er verbs use these endings with tu, il/elle, nous, vous and ils/elles: -es, -e, -ons, -ez and -ent.","French":"Au présent, les verbes réguliers en -er prennent ici les terminaisons -es, -e, -ons, -ez et -ent avec tu, il/elle, nous, vous et ils/elles.","Spanish":"En presente, los verbos regulares en -er usan estas terminaciones con tu, il/elle, nous, vous e ils/elles: -es, -e, -ons, -ez y -ent.","Bulgarian":"В сегашно време правилните глаголи на -er използват окончанията -es, -e, -ons, -ez и -ent съответно с tu, il/elle, nous, vous и ils/elles.","Russian":"В настоящем времени правильные глаголы на -er используют окончания -es, -e, -ons, -ez и -ent с tu, il/elle, nous, vous и ils/elles."},"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient.":{"English":"The present conditional uses the future stem with the endings -ais, -ait, -ions, -iez and -aient.","French":"Le conditionnel présent utilise le radical du futur et les terminaisons -ais, -ait, -ions, -iez et -aient.","Spanish":"El condicional simple usa la raíz del futuro y las terminaciones -ais, -ait, -ions, -iez y -aient.","Bulgarian":"Условното наклонение в сегашно време използва основата за бъдеще време и окончанията -ais, -ait, -ions, -iez и -aient.","Russian":"Настоящее условное наклонение образуется от основы будущего времени с окончаниями -ais, -ait, -ions, -iez и -aient."},"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont.":{"English":"The simple future of -er verbs uses the endings -as, -a, -ons, -ez and -ont.","French":"Le futur simple des verbes en -er utilise ici les terminaisons -as, -a, -ons, -ez et -ont.","Spanish":"El futuro simple de los verbos en -er usa las terminaciones -as, -a, -ons, -ez y -ont.","Bulgarian":"Бъдещето просто време на глаголите на -er използва окончанията -as, -a, -ons, -ez и -ont.","Russian":"В простом будущем времени глаголы на -er используют окончания -as, -a, -ons, -ez и -ont."},"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é.":{"English":"The passé composé is formed here with the present tense of avoir and a past participle ending in -é.","French":"Le passé composé se forme ici avec l’auxiliaire avoir au présent et le participe passé en -é.","Spanish":"El passé composé se forma aquí con avoir en presente y un participio pasado terminado en -é.","Bulgarian":"Тук passé composé се образува с avoir в сегашно време и минало причастие на -é.","Russian":"Здесь passé composé образуется с avoir в настоящем времени и причастием прошедшего времени на -é."},"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent.":{"English":"The present subjunctive can express a wish, doubt or necessity; the endings here are -es, -e, -ions, -iez and -ent.","French":"Le subjonctif présent exprime notamment le souhait, le doute ou la nécessité ; ici, les terminaisons sont -es, -e, -ions, -iez et -ent.","Spanish":"El subjuntivo presente puede expresar deseo, duda o necesidad; aquí las terminaciones son -es, -e, -ions, -iez y -ent.","Bulgarian":"Сегашното подчинително наклонение може да изразява желание, съмнение или необходимост; тук окончанията са -es, -e, -ions, -iez и -ent.","Russian":"Настоящее сослагательное наклонение может выражать желание, сомнение или необходимость; здесь используются окончания -es, -e, -ions, -iez и -ent."},"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient.":{"English":"The imperfect tense of regular -er verbs uses the endings -ais, -ait, -ions, -iez and -aient.","French":"L’imparfait des verbes réguliers en -er utilise ici les terminaisons -ais, -ait, -ions, -iez et -aient.","Spanish":"El imperfecto de los verbos regulares en -er usa las terminaciones -ais, -ait, -ions, -iez y -aient.","Bulgarian":"Миналото несвършено време на правилните глаголи на -er използва окончанията -ais, -ait, -ions, -iez и -aient.","Russian":"Imparfait правильных глаголов на -er образуется с окончаниями -ais, -ait, -ions, -iez и -aient."},"En présent, les verbes réguliers en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an.":{"English":"In the present tense, regular -ar verbs use the endings -as, -a, -amos, -áis and -an.","French":"Au présent, les verbes réguliers en -ar utilisent les terminaisons -as, -a, -amos, -áis et -an.","Spanish":"En presente, los verbos regulares en -ar usan aquí las terminaciones -as, -a, -amos, -áis y -an.","Bulgarian":"В сегашно време правилните глаголи на -ar използват окончанията -as, -a, -amos, -áis и -an.","Russian":"В настоящем времени правильные глаголы на -ar используют окончания -as, -a, -amos, -áis и -an."},"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron.":{"English":"The preterite of regular -ar verbs uses the endings -aste, -ó, -amos, -asteis and -aron.","French":"Le prétérit des verbes réguliers en -ar utilise les terminaisons -aste, -ó, -amos, -asteis et -aron.","Spanish":"El pretérito indefinido de los verbos regulares en -ar usa aquí -aste, -ó, -amos, -asteis y -aron.","Bulgarian":"Миналото свършено време на правилните глаголи на -ar използва окончанията -aste, -ó, -amos, -asteis и -aron.","Russian":"Претерит правильных глаголов на -ar образуется с окончаниями -aste, -ó, -amos, -asteis и -aron."},"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en.":{"English":"The present subjunctive of -ar verbs uses the endings -es, -e, -emos, -éis and -en.","French":"Le subjonctif présent des verbes en -ar utilise les terminaisons -es, -e, -emos, -éis et -en.","Spanish":"El presente de subjuntivo de los verbos en -ar usa aquí -es, -e, -emos, -éis y -en.","Bulgarian":"Сегашното подчинително наклонение на глаголите на -ar използва окончанията -es, -e, -emos, -éis и -en.","Russian":"Настоящее сослагательное наклонение глаголов на -ar использует окончания -es, -e, -emos, -éis и -en."},"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban.":{"English":"The imperfect of regular -ar verbs uses the endings -abas, -aba, -ábamos, -abais and -aban.","French":"L’imparfait des verbes réguliers en -ar utilise les terminaisons -abas, -aba, -ábamos, -abais et -aban.","Spanish":"El imperfecto de los verbos regulares en -ar usa aquí -abas, -aba, -ábamos, -abais y -aban.","Bulgarian":"Миналото несвършено време на правилните глаголи на -ar използва окончанията -abas, -aba, -ábamos, -abais и -aban.","Russian":"Imperfecto правильных глаголов на -ar образуется с окончаниями -abas, -aba, -ábamos, -abais и -aban."},"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán.":{"English":"The simple future of regular -ar verbs uses the endings -arás, -ará, -aremos, -aréis and -arán.","French":"Le futur simple des verbes réguliers en -ar utilise les terminaisons -arás, -ará, -aremos, -aréis et -arán.","Spanish":"El futuro simple de los verbos regulares en -ar usa aquí -arás, -ará, -aremos, -aréis y -arán.","Bulgarian":"Бъдещето просто време на правилните глаголи на -ar използва окончанията -arás, -ará, -aremos, -aréis и -arán.","Russian":"Простое будущее правильных глаголов на -ar образуется с окончаниями -arás, -ará, -aremos, -aréis и -arán."},"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían.":{"English":"The simple conditional of regular -ar verbs uses the endings -arías, -aría, -aríamos, -aríais and -arían.","French":"Le conditionnel simple des verbes réguliers en -ar utilise les terminaisons -arías, -aría, -aríamos, -aríais et -arían.","Spanish":"El condicional simple de los verbos regulares en -ar usa aquí -arías, -aría, -aríamos, -aríais y -arían.","Bulgarian":"Условното наклонение на правилните глаголи на -ar използва окончанията -arías, -aría, -aríamos, -aríais и -arían.","Russian":"Простое условное наклонение правильных глаголов на -ar образуется с окончаниями -arías, -aría, -aríamos, -aríais и -arían."},"В сегашно време глаголите се съгласуват с лицето и числото на подлога.":{"English":"In the present tense, verbs agree with the subject in person and number.","French":"Au présent, les verbes s’accordent avec le sujet en personne et en nombre.","Spanish":"En presente, los verbos concuerdan con el sujeto en persona y número.","Bulgarian":"В сегашно време глаголите се съгласуват с лицето и числото на подлога.","Russian":"В настоящем времени глаголы согласуются с подлежащим в лице и числе."},"Бъдеще време се образува с частицата „ще“ и формата на глагола.":{"English":"Bulgarian future tense is formed with the particle „ще“ and the verb form.","French":"Le futur bulgare se forme avec la particule « ще » et la forme du verbe.","Spanish":"El futuro búlgaro se forma con la partícula «ще» y la forma del verbo.","Bulgarian":"Бъдеще време се образува с частицата „ще“ и формата на глагола.","Russian":"Будущее время в болгарском языке образуется с частицей «ще» и формой глагола."},"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото.":{"English":"The Bulgarian imperfect describes an action that was continuing or repeated in the past.","French":"L’imparfait bulgare décrit une action qui se prolongeait ou se répétait dans le passé.","Spanish":"El imperfecto búlgaro describe una acción que continuaba o se repetía en el pasado.","Bulgarian":"Миналото несвършено време представя действие, което е продължавало или се е повтаряло в миналото.","Russian":"Болгарское прошедшее несовершенное время описывает действие, которое продолжалось или повторялось в прошлом."},"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие.":{"English":"The Bulgarian past perfect is formed with „бях/беше/бяхме/бяхте“ and a past active participle.","French":"Le plus-que-parfait bulgare se forme avec « бях/беше/бяхме/бяхте » et un participe actif passé.","Spanish":"El pluscuamperfecto búlgaro se forma con «бях/беше/бяхме/бяхте» y un participio activo pasado.","Bulgarian":"Миналото предварително време се образува с „бях/беше/бяхме/бяхте“ и минало деятелно причастие.","Russian":"Болгарское предпрошедшее время образуется с формами «бях/беше/бяхме/бяхте» и действительным причастием прошедшего времени."},"Миналото свършено време представя действието като завършено в миналото.":{"English":"The Bulgarian aorist presents an action as completed in the past.","French":"L’aoriste bulgare présente l’action comme achevée dans le passé.","Spanish":"El aoristo búlgaro presenta la acción como terminada en el pasado.","Bulgarian":"Миналото свършено време представя действието като завършено в миналото.","Russian":"Болгарский аорист представляет действие как завершённое в прошлом."},"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие.":{"English":"The Bulgarian conditional is formed with „бих, би, бихме, бихте“ and a past active participle.","French":"Le conditionnel bulgare se forme avec « бих, би, бихме, бихте » et un participe actif passé.","Spanish":"El condicional búlgaro se forma con «бих, би, бихме, бихте» y un participio activo pasado.","Bulgarian":"Условното наклонение се образува с формите „бих, би, бихме, бихте“ и минало деятелно причастие.","Russian":"Болгарское условное наклонение образуется с формами «бих, би, бихме, бихте» и действительным причастием прошедшего времени."},"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете.":{"English":"First-conjugation Russian verbs use the personal endings -ю, -ешь, -ет, -ем and -ете in the present tense.","French":"Les verbes russes de la première conjugaison utilisent au présent les terminaisons personnelles -ю, -ешь, -ет, -ем et -ете.","Spanish":"Los verbos rusos de la primera conjugación usan en presente las terminaciones personales -ю, -ешь, -ет, -ем y -ете.","Bulgarian":"Руските глаголи от първо спрежение използват в сегашно време личните окончания -ю, -ешь, -ет, -ем и -ете.","Russian":"У глаголов первого спряжения в настоящем времени используются личные окончания: -ю, -ешь, -ет, -ем и -ете."},"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом.":{"English":"The future of imperfective verbs is formed with «буду, будешь, будет, будем, будете» and the infinitive.","French":"Le futur des verbes imperfectifs se forme avec « буду, будешь, будет, будем, будете » et l’infinitif.","Spanish":"El futuro de los verbos imperfectivos se forma con «буду, будешь, будет, будем, будете» y el infinitivo.","Bulgarian":"Бъдещето време на глаголите от несвършен вид се образува с „буду, будешь, будет, будем, будете“ и инфинитив.","Russian":"Будущее время несовершенного вида образуется формами «буду, будешь, будет, будем, будете» и инфинитивом."},"Будущее время совершенного вида показывает действие, которое будет завершено. Формы глагола изменяются по лицам и числам.":{"English":"The future of perfective verbs describes an action that will be completed. The verb changes according to person and number.","French":"Le futur des verbes perfectifs décrit une action qui sera achevée. Le verbe varie selon la personne et le nombre.","Spanish":"El futuro de los verbos perfectivos expresa una acción que estará terminada. El verbo cambia según la persona y el número.","Bulgarian":"Бъдещето време на глаголите от свършен вид обозначава действие, което ще бъде завършено. Формите се променят според лицето и числото.","Russian":"Будущее время совершенного вида обозначает действие, которое будет завершено. Формы глагола изменяются по лицам и числам."},"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего.":{"English":"Perfective verbs in the past tense describe completed actions. The form agrees with the subject's gender and number.","French":"Les verbes perfectifs au passé décrivent une action achevée. La forme s’accorde avec le genre et le nombre du sujet.","Spanish":"Los verbos perfectivos en pasado expresan acciones terminadas. La forma concuerda con el género y el número del sujeto.","Bulgarian":"Глаголите от свършен вид в минало време обозначават завършено действие. Формата се съгласува с рода и числото на подлога.","Russian":"Глаголы совершенного вида в прошедшем времени показывают завершённое действие. Форма согласуется с родом и числом подлежащего."},"Условное наклонение образуется формой прошедшего времени и частицей «бы».":{"English":"The Russian conditional is formed with the past-tense form and the particle «бы».","French":"Le conditionnel russe se forme avec la forme du passé et la particule « бы ».","Spanish":"El condicional ruso se forma con la forma del pasado y la partícula «бы».","Bulgarian":"Руското условно наклонение се образува с форма за минало време и частицата „бы“.","Russian":"Условное наклонение образуется формой прошедшего времени и частицей «бы»."},"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли.":{"English":"The Russian past-tense form agrees with the subject's gender and number: -л, -ла, -ло, -ли.","French":"La forme passée russe s’accorde avec le genre et le nombre du sujet : -л, -ла, -ло, -ли.","Spanish":"La forma del pasado ruso concuerda con el género y el número del sujeto: -л, -ла, -ло, -ли.","Bulgarian":"Руската форма за минало време се съгласува с рода и числото на подлога: -л, -ла, -ло, -ли.","Russian":"Форма прошедшего времени согласуется с родом и числом подлежащего: -л, -ла, -ло, -ли."}};

const state = {
  grammarLanguage: "English",
  explanationLanguage: "English",
  level: "A1",
  questions: [],
  index: 0,
  score: 0,
  answers: [],
  answered: false
};

const FEEDBACK_TEXT = {"English":{"correct":"Correct! ","incorrect":"Not quite. Correct answer: ","resultGreat":"Great work! Keep building your grammar skills.","resultGood":"Good effort. Review the explanations and try again.","resultLow":"Every attempt is practice. Review the answers and keep learning.","reviewCorrect":"Correct","reviewWrong":"Review this answer","correctCount":"correct"},"French":{"correct":"Correct ! ","incorrect":"Pas tout à fait. Bonne réponse : ","resultGreat":"Excellent travail ! Continuez à développer vos compétences en grammaire.","resultGood":"Bon effort. Relisez les explications et réessayez.","resultLow":"Chaque tentative est un entraînement. Relisez les réponses et continuez à apprendre.","reviewCorrect":"Correct","reviewWrong":"À revoir","correctCount":"bonnes réponses"},"Spanish":{"correct":"¡Correcto! ","incorrect":"No exactamente. La respuesta correcta es: ","resultGreat":"¡Muy buen trabajo! Sigue mejorando tu gramática.","resultGood":"Buen esfuerzo. Repasa las explicaciones e inténtalo de nuevo.","resultLow":"Cada intento es una oportunidad para practicar. Repasa las respuestas y sigue aprendiendo.","reviewCorrect":"Correcto","reviewWrong":"Repasa esta respuesta","correctCount":"correctas"},"Bulgarian":{"correct":"Правилно! ","incorrect":"Не съвсем. Правилният отговор е: ","resultGreat":"Чудесна работа! Продължавай да развиваш граматичните си умения.","resultGood":"Добро усилие. Прегледай обясненията и опитай отново.","resultLow":"Всеки опит е упражнение. Прегледай отговорите и продължавай да учиш.","reviewCorrect":"Правилно","reviewWrong":"Прегледай този отговор","correctCount":"верни"},"Russian":{"correct":"Верно! ","incorrect":"Не совсем. Правильный ответ: ","resultGreat":"Отличная работа! Продолжайте развивать свои грамматические навыки.","resultGood":"Хорошая попытка. Повторите объяснения и попробуйте ещё раз.","resultLow":"Каждая попытка — это практика. Повторите ответы и продолжайте учиться.","reviewCorrect":"Верно","reviewWrong":"Повторите этот ответ","correctCount":"правильных ответов"}};

const $ = (id) => document.getElementById(id);
const screens = ["home-screen","setup-screen","game-screen","results-screen"];

function showScreen(id) {
  screens.forEach(screenId => {
    const el = $(screenId);
    el.hidden = screenId !== id;
    el.classList.toggle("active", screenId === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getPack(language = state.grammarLanguage, level = state.level) {
  return QUESTION_BANK?.[language]?.[language]?.[level] || [];
}

function getLocalizedExplanation(question) {
  const translations = EXPLANATION_TRANSLATIONS[question.explanation];
  return translations?.[state.explanationLanguage] || question.explanation;
}

function isValidQuestion(item) {
  return item && typeof item.q === "string" && item.q.trim() &&
    Array.isArray(item.options) && item.options.length === 4 &&
    item.options.every(option => typeof option === "string" && option.trim()) &&
    Number.isInteger(item.correct) && item.correct >= 0 && item.correct < 4 &&
    typeof item.explanation === "string" && item.explanation.trim();
}

function validatePack(pack) {
  if (!Array.isArray(pack) || pack.length !== QUESTIONS_PER_LEVEL) {
    return { valid: false, count: Array.isArray(pack) ? pack.length : 0, reason: "A complete pack must contain exactly 25 questions." };
  }
  if (!pack.every(isValidQuestion)) {
    return { valid: false, count: pack.length, reason: "One or more questions have an invalid structure." };
  }
  return { valid: true, count: pack.length, reason: "25/25 questions are ready." };
}

function updateAvailability() {
  const pack = getPack();
  const result = validatePack(pack);
  const status = $("database-status");
  const start = $("btn-start-quiz");
  const dict = UI_TEXT[state.siteLanguage] || UI_TEXT.English;
  start.disabled = !result.valid;
  status.className = "status " + (result.valid ? "ready" : "warning");
  status.textContent = result.valid
    ? dict.statusReady.replace("{lang}", state.grammarLanguage).replace("{level}", state.level).replace("{expLang}", state.explanationLanguage)
    : dict.statusMissing.replace("{lang}", state.grammarLanguage).replace("{level}", state.level).replace("{count}", result.count);
}

function fillLanguageSelects() {
  const grammar = $("question-lang");
  const explanation = $("explanation-lang");

  SUPPORTED_LANGUAGES.forEach(language => {
    grammar.add(new Option(language, language));
    explanation.add(new Option(language, language));
  });

  grammar.value = state.grammarLanguage;
  explanation.value = state.explanationLanguage;

  grammar.addEventListener("change", () => {
    state.grammarLanguage = grammar.value;
    updateAvailability();
  });

  explanation.addEventListener("change", () => {
    state.explanationLanguage = explanation.value;
  });
}

function setupLevels() {
  document.querySelectorAll(".level-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".level-btn").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      state.level = button.dataset.level;
      updateAvailability();
    });
  });
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  const pack = getPack();
  const validation = validatePack(pack);
  if (!validation.valid) {
    updateAvailability();
    return;
  }
  state.questions = shuffle(pack).map(question => {
    const options = shuffle(question.options.map((text, index) => ({
      text, correct: index === question.correct
    })));
    return { ...question, shuffledOptions: options };
  });
  state.index = 0;
  state.score = 0;
  state.answers = [];
  state.answered = false;
  $("quiz-meta").textContent = `${state.grammarLanguage} · ${state.level}`;
  showScreen("game-screen");
  renderQuestion();
}

function renderQuestion() {
  const question = state.questions[state.index];
  const total = state.questions.length;
  state.answered = false;
  const dict = UI_TEXT[state.siteLanguage] || UI_TEXT.English;
  $("question-counter").textContent = `${dict.questionLabel} ${state.index + 1} / ${total}`;
  $("progress-percentage").textContent = `${Math.round(state.index / total * 100)}%`;
  $("progress-fill").style.width = `${state.index / total * 100}%`;
  $("question-level").textContent = `${state.level} · ${dict.grammarPractice}`;
  $("question-text").textContent = question.q;
  $("feedback").hidden = true;
  $("feedback").textContent = "";
  $("btn-next").disabled = true;
  $("btn-next").textContent = state.index === total - 1 ? dict.seeResults : dict.nextQuestion;

  const options = $("answer-options");
  options.replaceChildren();
  question.shuffledOptions.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
    button.addEventListener("click", () => chooseAnswer(index));
    options.appendChild(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;
  const question = state.questions[state.index];
  const selected = question.shuffledOptions[selectedIndex];
  const correctIndex = question.shuffledOptions.findIndex(option => option.correct);
  const correct = selected.correct;
  if (correct) state.score++;
  state.answers.push({ question, selectedIndex, correct });

  [...$("answer-options").children].forEach((button, index) => {
    button.disabled = true;
    if (question.shuffledOptions[index].correct) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("incorrect");
  });

  const feedback = $("feedback");
  feedback.hidden = false;
  const copy = FEEDBACK_TEXT[state.explanationLanguage];
  const heading = document.createElement("strong");
  heading.textContent = correct
    ? copy.correct
    : `${copy.incorrect}${question.shuffledOptions[correctIndex].text}. `;
  feedback.append(heading, document.createTextNode(getLocalizedExplanation(question)));
  $("btn-next").disabled = false;
}

function nextQuestion() {
  if (!state.answered) return;
  if (state.index < state.questions.length - 1) {
    state.index++;
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  $("final-score").textContent = `${state.score}/${state.questions.length}`;
  const percent = Math.round(state.score / state.questions.length * 100);
  const copy = FEEDBACK_TEXT[state.explanationLanguage];
  $("result-message").textContent = percent >= 80
    ? copy.resultGreat
    : percent >= 50
      ? copy.resultGood
      : copy.resultLow;
  document.querySelector(".score-circle small").textContent = copy.correctCount;
  const list = $("review-list");
  list.replaceChildren();
  state.answers.forEach((answer, index) => {
    const item = document.createElement("article");
    item.className = `review-item ${answer.correct ? "good" : ""}`;
    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${answer.correct ? copy.reviewCorrect : copy.reviewWrong}`;
    const question = document.createElement("div");
    question.textContent = answer.question.q;
    const explanation = document.createElement("div");
    explanation.textContent = getLocalizedExplanation(answer.question);
    item.append(title, question, explanation);
    list.appendChild(item);
  });
  showScreen("results-screen");
}


/* ============================================================
   SITE UI LOCALIZATION & SETTINGS (LANGUAGE + NATURE THEME)
   ============================================================ */
const UI_TEXT = {
  English: {
    topNote: "LEARN · PRACTICE · MASTER",
    settingsBtn: "Settings",
    settingsTitle: "SETTINGS",
    siteLangLabel: "SITE LANGUAGE",
    themeLabel: "THEME / BACKGROUND",
    themeCosmos: "Cosmos",
    themeNature: "Nature",
    heroEyebrow: "YOUR LANGUAGE JOURNEY STARTS HERE",
    heroTitle: "Grammar is the<br><span>key to every language.</span>",
    heroLead: "Build confidence one question at a time. Practise grammar, understand the rules and track your progress across languages and CEFR levels.",
    playNow: "PLAY NOW",
    statLangs: "languages available",
    statLevels: "CEFR levels",
    statQuestions: "questions per test",
    cardTitle: "Think.<br>Choose.<br><em>Improve.</em>",
    cardCaption: "Every answer moves you forward.",
    feat1Title: "Choose a language",
    feat1Desc: "Pick the language whose grammar you want to practise.",
    feat2Title: "Select your level",
    feat2Desc: "Start from A1 or challenge yourself up to C2.",
    feat3Title: "Learn from answers",
    feat3Desc: "Read explanations after each question and review your result.",
    backHome: "← Home",
    setupEyebrow: "SET UP YOUR SESSION",
    setupTitle: "Choose your challenge.",
    setupDesc: "Choose the language you want to practise, the language for explanations, and your level.",
    grammarLangLabel: "GRAMMAR LANGUAGE",
    explanationLangLabel: "EXPLANATION LANGUAGE",
    chooseDifficulty: "Choose difficulty",
    cefrStandard: "CEFR STANDARD",
    lvlA1: "Beginner",
    lvlA2: "Elementary",
    lvlB1: "Intermediate",
    lvlB2: "Upper intermediate",
    lvlC1: "Advanced",
    lvlC2: "Proficiency",
    startQuiz: "START QUIZ",
    exitQuiz: "← Exit quiz",
    questionLabel: "Question",
    grammarPractice: "GRAMMAR PRACTICE",
    nextQuestion: "NEXT QUESTION →",
    seeResults: "SEE RESULTS →",
    sessionComplete: "SESSION COMPLETE",
    resultsTitle: "Your progress matters.",
    homeBtn: "HOME",
    tryAgain: "TRY AGAIN",
    footerTagline: "Learn a little. Improve every day.",
    statusReady: "{lang} · {level}: 25/25 questions are ready. Explanations: {expLang}.",
    statusMissing: "{lang} · {level}: {count}/25 questions. This language/level pack is not ready yet. Add 25 reviewed questions before starting."
  },
  Bulgarian: {
    topNote: "УЧИ · ПРАКТИКУВАЙ · УСЪВЪРШЕНСТВАЙ",
    settingsBtn: "Настройки",
    settingsTitle: "НАСТРОЙКИ",
    siteLangLabel: "ЕЗИК НА САЙТА",
    themeLabel: "ТЕМА / ФОН",
    themeCosmos: "Космос",
    themeNature: "Природа",
    heroEyebrow: "ТВОЕТО ЕЗИКОВО ПЪТЕШЕСТВИЕ ЗАПОЧВА ТУК",
    heroTitle: "Граматиката е<br><span>ключът към всеки език.</span>",
    heroLead: "Изграждай увереност въпрос по въпрос. Практикувай граматика, разбирай правилата и следи напредъка си по езици и нива по CEFR.",
    playNow: "ИГРАЙ СЕГА",
    statLangs: "налични езика",
    statLevels: "нива по CEFR",
    statQuestions: "въпроса в тест",
    cardTitle: "Мисли.<br>Избирай.<br><em>Напредвай.</em>",
    cardCaption: "Всеки отговор те води напред.",
    feat1Title: "Избери език",
    feat1Desc: "Избери езика, чиято граматика искаш да упражняваш.",
    feat2Title: "Избери ниво",
    feat2Desc: "Започни от A1 или се предизвикай до C2.",
    feat3Title: "Учи от отговорите",
    feat3Desc: "Чети обясненията след всеки въпрос и прегледай резултата си.",
    backHome: "← Начало",
    setupEyebrow: "НАСТРОЙ СЕСИЯТА СИ",
    setupTitle: "Избери своето предизвикателство.",
    setupDesc: "Избери езика за упражнение, езика на обясненията и своето ниво.",
    grammarLangLabel: "ЕЗИК НА ГРАМАТИКАТА",
    explanationLangLabel: "ЕЗИК НА ОБЯСНЕНИЯТА",
    chooseDifficulty: "Избери трудност",
    cefrStandard: "СТАНДАРТ CEFR",
    lvlA1: "Начинаещ",
    lvlA2: "Елементарно",
    lvlB1: "Средно",
    lvlB2: "Над средно",
    lvlC1: "Напреднало",
    lvlC2: "Владеене",
    startQuiz: "ЗАПОЧНИ ТЕСТА",
    exitQuiz: "← Изход от теста",
    questionLabel: "Въпрос",
    grammarPractice: "ГРАМАТИЧЕСКО УПРАЖНЕНИЕ",
    nextQuestion: "СЛЕДВАЩ ВЪПРОС →",
    seeResults: "ВИЖ РЕЗУЛТАТИТЕ →",
    sessionComplete: "СЕСИЯТА ПРИКЛЮЧИ",
    resultsTitle: "Твоят напредък има значение.",
    homeBtn: "НАЧАЛО",
    tryAgain: "ОПИТАЙ ОТНОВО",
    footerTagline: "Учи по малко. Напредвай всеки ден.",
    statusReady: "{lang} · {level}: 25/25 въпроса са готови. Обяснения: {expLang}.",
    statusMissing: "{lang} · {level}: {count}/25 въпроса. Този пакет все още не е готов."
  },
  French: {
    topNote: "APPRENDRE · PRATIQUER · MAÎTRISER",
    settingsBtn: "Paramètres",
    settingsTitle: "PARAMÈTRES",
    siteLangLabel: "LANGUE DU SITE",
    themeLabel: "THÈME / ARRIÈRE-PLAN",
    themeCosmos: "Cosmos",
    themeNature: "Nature",
    heroEyebrow: "VOTRE VOYAGE LINGUISTIQUE COMMENCE ICI",
    heroTitle: "La grammaire est la<br><span>clé de chaque langue.</span>",
    heroLead: "Gagnez en confiance question après question. Pratiquez la grammaire, comprenez les règles et suivez vos progrès par langue et niveau CECRL.",
    playNow: "JOUER",
    statLangs: "langues disponibles",
    statLevels: "niveaux CECRL",
    statQuestions: "questions par test",
    cardTitle: "Réfléchis.<br>Choisis.<br><em>Progresse.</em>",
    cardCaption: "Chaque réponse vous fait avancer.",
    feat1Title: "Choisissez une langue",
    feat1Desc: "Sélectionnez la langue dont vous voulez pratiquer la grammaire.",
    feat2Title: "Sélectionnez votre niveau",
    feat2Desc: "Commencez au niveau A1 ou relevez le défi jusqu'au C2.",
    feat3Title: "Apprenez des réponses",
    feat3Desc: "Lisez les explications après chaque question et consultez votre bilan.",
    backHome: "← Accueil",
    setupEyebrow: "CONFIGURER VOTRE SESSION",
    setupTitle: "Choisissez votre défi.",
    setupDesc: "Choisissez la langue à pratiquer, la langue des explications et votre niveau.",
    grammarLangLabel: "LANGUE DE GRAMMAIRE",
    explanationLangLabel: "LANGUE DES EXPLICATIONS",
    chooseDifficulty: "Choisir la difficulté",
    cefrStandard: "NORME CECRL",
    lvlA1: "Débutant",
    lvlA2: "Élémentaire",
    lvlB1: "Intermédiaire",
    lvlB2: "Intermédiaire sup.",
    lvlC1: "Avancé",
    lvlC2: "Maîtrise",
    startQuiz: "COMMENCER LE QUIZ",
    exitQuiz: "← Quitter le quiz",
    questionLabel: "Question",
    grammarPractice: "PRATIQUE DE GRAMMAIRE",
    nextQuestion: "QUESTION SUIVANTE →",
    seeResults: "VOIR LES RÉSULTATS →",
    sessionComplete: "SESSION TERMINÉE",
    resultsTitle: "Vos progrès comptent.",
    homeBtn: "ACCUEIL",
    tryAgain: "RÉESSAYER",
    footerTagline: "Apprenez un peu. Progressez chaque jour.",
    statusReady: "{lang} · {level} : 25/25 questions prêtes. Explications : {expLang}.",
    statusMissing: "{lang} · {level} : {count}/25 questions. Ce module n'est pas encore prêt."
  },
  Spanish: {
    topNote: "APRENDE · PRACTICA · DOMINA",
    settingsBtn: "Ajustes",
    settingsTitle: "AJUSTES",
    siteLangLabel: "IDIOMA DEL SITIO",
    themeLabel: "TEMA / FONDO",
    themeCosmos: "Cosmos",
    themeNature: "Naturaleza",
    heroEyebrow: "TU VIAJE LINGÜÍSTICO EMPIEZA AQUÍ",
    heroTitle: "La gramática es la<br><span>llave de cada idioma.</span>",
    heroLead: "Gana confianza pregunta a pregunta. Practica gramática, comprende las reglas y sigue tu progreso por idiomas y niveles MCER.",
    playNow: "JUGAR AHORA",
    statLangs: "idiomas disponibles",
    statLevels: "niveles MCER",
    statQuestions: "preguntas por test",
    cardTitle: "Piensa.<br>Elige.<br><em>Mejora.</em>",
    cardCaption: "Cada respuesta te hace avanzar.",
    feat1Title: "Elige un idioma",
    feat1Desc: "Selecciona el idioma cuya gramática quieres practicar.",
    feat2Title: "Selecciona tu nivel",
    feat2Desc: "Empieza en A1 o ponte a prueba hasta C2.",
    feat3Title: "Aprende de las respuestas",
    feat3Desc: "Lee las explicaciones tras cada pregunta y revisa tu resultado.",
    backHome: "← Inicio",
    setupEyebrow: "CONFIGURA TU SESIÓN",
    setupTitle: "Elige tu desafío.",
    setupDesc: "Elige el idioma que quieres practicar, el idioma de las explicaciones y tu nivel.",
    grammarLangLabel: "IDIOMA DE GRAMÁTICA",
    explanationLangLabel: "IDIOMA DE EXPLICACIONES",
    chooseDifficulty: "Elige dificultad",
    cefrStandard: "ESTÁNDAR MCER",
    lvlA1: "Principiante",
    lvlA2: "Elemental",
    lvlB1: "Intermedio",
    lvlB2: "Intermedio alto",
    lvlC1: "Avanzado",
    lvlC2: "Maestría",
    startQuiz: "EMPEZAR TEST",
    exitQuiz: "← Salir del test",
    questionLabel: "Pregunta",
    grammarPractice: "PRÁCTICA DE GRAMÁTICA",
    nextQuestion: "SIGUIENTE PREGUNTA →",
    seeResults: "VER RESULTADOS →",
    sessionComplete: "SESIÓN COMPLETADA",
    resultsTitle: "Tu progreso importa.",
    homeBtn: "INICIO",
    tryAgain: "INTENTAR DE NUEVO",
    footerTagline: "Aprende un poco. Mejora cada día.",
    statusReady: "{lang} · {level}: 25/25 preguntas listas. Explicaciones: {expLang}.",
    statusMissing: "{lang} · {level}: {count}/25 preguntas. Este paquete aún no está listo."
  },
  Russian: {
    topNote: "УЧИ · ПРАКТИКУЙ · СОВЕРШЕНСТВУЙ",
    settingsBtn: "Настройки",
    settingsTitle: "НАСТРОЙКИ",
    siteLangLabel: "ЯЗЫК САЙТА",
    themeLabel: "ТЕМА / ФОН",
    themeCosmos: "Космос",
    themeNature: "Природа",
    heroEyebrow: "ВАШЕ ЯЗЫКОВОЕ ПУТЕШЕСТВИЕ НАЧИНАЕТСЯ ЗДЕСЬ",
    heroTitle: "Грамматика — это<br><span>ключ к любому языку.</span>",
    heroLead: "Развивайте уверенность шаг за шагом. Практикуйте грамматику, изучайте правила и отслеживайте свой прогресс по языкам и уровням CEFR.",
    playNow: "НАЧАТЬ ИГРУ",
    statLangs: "доступных языка",
    statLevels: "уровней CEFR",
    statQuestions: "вопросов в тесте",
    cardTitle: "Думай.<br>Выбирай.<br><em>Улучшай.</em>",
    cardCaption: "Каждый ответ продвигает вас вперёд.",
    feat1Title: "Выберите язык",
    feat1Desc: "Выберите язык, грамматику которого хотите практиковать.",
    feat2Title: "Выберите уровень",
    feat2Desc: "Начните с A1 или проверьте себя до уровня C2.",
    feat3Title: "Учитесь на ответах",
    feat3Desc: "Читайте объяснения после каждого вопроса и проверяйте результаты.",
    backHome: "← На главную",
    setupEyebrow: "НАСТРОЙКА СЕССИИ",
    setupTitle: "Выберите своё испытание.",
    setupDesc: "Выберите изучаемый язык, язык объяснений и свой уровень.",
    grammarLangLabel: "ЯЗЫК ГРАММАТИКИ",
    explanationLangLabel: "ЯЗЫК ОБЪЯСНЕНИЙ",
    chooseDifficulty: "Выберите сложность",
    cefrStandard: "СТАНДАРТ CEFR",
    lvlA1: "Начальный",
    lvlA2: "Элементарный",
    lvlB1: "Средний",
    lvlB2: "Выше среднего",
    lvlC1: "Продвинутый",
    lvlC2: "Владение",
    startQuiz: "НАЧАТЬ ТЕСТ",
    exitQuiz: "← Выйти из теста",
    questionLabel: "Вопрос",
    grammarPractice: "ПРАКТИКА ГРАММАТИКИ",
    nextQuestion: "СЛЕДУЮЩИЙ ВОПРОС →",
    seeResults: "ПОСМОТРЕТЬ РЕЗУЛЬТАТЫ →",
    sessionComplete: "СЕССИЯ ЗАВЕРШЕНА",
    resultsTitle: "Ваш прогресс имеет значение.",
    homeBtn: "НА ГЛАВНУЮ",
    tryAgain: "ПОПРОБОВАТЬ СНОВА",
    footerTagline: "Учитесь понемногу. Становитесь лучше каждый день.",
    statusReady: "{lang} · {level}: 25/25 вопросов готовы. Объяснения: {expLang}.",
    statusMissing: "{lang} · {level}: {count}/25 вопросов. Этот пакет ещё не готов."
  }
};

const LANG_ISO_MAP = {
  English: "en",
  Bulgarian: "bg",
  French: "fr",
  Spanish: "es",
  Russian: "ru"
};

state.siteLanguage = "English";
state.theme = "cosmos";

function applySiteLanguage(lang) {
  if (!UI_TEXT[lang]) lang = "English";
  state.siteLanguage = lang;
  document.documentElement.lang = LANG_ISO_MAP[lang] || "en";
  const dict = UI_TEXT[lang];

  document.querySelectorAll("[data-ui]").forEach(el => {
    const key = el.getAttribute("data-ui");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-ui-html]").forEach(el => {
    const key = el.getAttribute("data-ui-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  // Sync explanation language with site language by default if user changes site language
  const expSelect = $("explanation-lang");
  if (expSelect && SUPPORTED_LANGUAGES.includes(lang)) {
    expSelect.value = lang;
    state.explanationLanguage = lang;
  }

  // Refresh dynamic labels if currently viewing setup or quiz
  updateAvailability();
  if (state.questions.length > 0 && !$("game-screen").hidden) {
    const total = state.questions.length;
    $("question-counter").textContent = `${dict.questionLabel} ${state.index + 1} / ${total}`;
    $("question-level").textContent = `${state.level} · ${dict.grammarPractice}`;
    $("btn-next").textContent = state.index === total - 1 ? dict.seeResults : dict.nextQuestion;
  }
}

function applyTheme(theme) {
  state.theme = theme === "nature" ? "nature" : "cosmos";
  document.body.classList.toggle("theme-nature", state.theme === "nature");
  document.querySelectorAll(".theme-choice").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === state.theme);
  });
}

function setupSettings() {
  const btn = $("btn-settings");
  const popover = $("settings-popover");
  const siteLangSelect = $("site-lang-select");
  const cosmosBtn = $("theme-btn-cosmos");
  const natureBtn = $("theme-btn-nature");

  if (!btn || !popover) return;

  // Load saved preferences
  let savedTheme = "cosmos";
  let savedSiteLang = "English";
  try {
    savedTheme = localStorage.getItem("gc_theme") || "cosmos";
    savedSiteLang = localStorage.getItem("gc_site_lang") || "English";
  } catch (e) {}

  if (siteLangSelect && UI_TEXT[savedSiteLang]) {
    siteLangSelect.value = savedSiteLang;
  }
  applyTheme(savedTheme);
  applySiteLanguage(savedSiteLang);

  // Toggle settings popover
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !popover.hidden;
    popover.hidden = isOpen;
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  popover.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  document.addEventListener("click", () => {
    if (!popover.hidden) {
      popover.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !popover.hidden) {
      popover.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
  });

  // Site language change
  if (siteLangSelect) {
    siteLangSelect.addEventListener("change", (e) => {
      const lang = e.target.value;
      applySiteLanguage(lang);
      try { localStorage.setItem("gc_site_lang", lang); } catch (err) {}
    });
  }

  // Theme selection
  if (cosmosBtn) {
    cosmosBtn.addEventListener("click", () => {
      applyTheme("cosmos");
      try { localStorage.setItem("gc_theme", "cosmos"); } catch (err) {}
    });
  }
  if (natureBtn) {
    natureBtn.addEventListener("click", () => {
      applyTheme("nature");
      try { localStorage.setItem("gc_theme", "nature"); } catch (err) {}
    });
  }
}

function init() {
  fillLanguageSelects();
  setupLevels();
  setupSettings();
  $("btn-play-now").addEventListener("click", () => showScreen("setup-screen"));
  $("btn-back-home").addEventListener("click", () => showScreen("home-screen"));
  $("btn-start-quiz").addEventListener("click", startQuiz);
  $("btn-next").addEventListener("click", nextQuestion);
  $("btn-quit").addEventListener("click", () => showScreen("setup-screen"));
  $("btn-results-home").addEventListener("click", () => showScreen("home-screen"));
  $("btn-retry").addEventListener("click", startQuiz);
  updateAvailability();
}

document.addEventListener("DOMContentLoaded", init);

/*
 HOW TO ADD A NEW VERIFIED PACK:
 QUESTION_BANK.Spanish = {
   Spanish: {
     A1: [ { q:"...", options:["...","...","...","..."], correct:0, explanation:"..." }, ...25 items... ],
     A2: [ ...exactly 25 reviewed questions... ]
   }
 };
 Keep grammar-language questions and explanations in the same language.
 The UI intentionally blocks packs with fewer or more than 25 questions.
*/
