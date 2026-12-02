/*
  GRAMÁTICA / GRAMMAR — nivel A1
  ------------------------------
  Mismo formato que en grammar-a2.js:
    { type: "choice", q: "frase con ___", options: ["a", "b", "c"], answer: 0, explain: "..." }
    { type: "gap", q: "frase con ___", answer: ["respuesta", "otra válida"], explain: "..." }
  (answer en "choice" = posición de la opción correcta, empezando en 0)
*/
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "verb-to-be",
    level: "A1",
    title: { en: "Verb to be: am, is, are", es: "El verbo to be: am, is, are" },
    theory: [
      {
        title: { en: "Affirmative", es: "Afirmativo" },
        text: {
          en: "I am (I'm) · you are (you're) · he / she / it is (he's, she's, it's) · we are (we're) · you are · they are (they're). We use 'to be' for name, age, job, nationality, feelings and places.",
          es: "I am (I'm) · you are (you're) · he / she / it is · we are · you are · they are. Usamos 'to be' para nombre, edad, trabajo, nacionalidad, sentimientos y lugares (en español: ser / estar / tener)."
        },
        examples: ["I'm Ana. I'm 12 years old.", "She is a teacher.", "We are from Peru.", "They're happy."]
      },
      {
        title: { en: "Negative and questions", es: "Negativo y preguntas" },
        text: {
          en: "Negative: add 'not' (I'm not, he isn't, they aren't). Questions: change the order (Are you tired?). Short answers: Yes, I am. / No, he isn't.",
          es: "Negativo: se añade 'not' (I'm not, he isn't, they aren't). Preguntas: se cambia el orden (Are you tired?). Respuestas cortas: Yes, I am. / No, he isn't."
        },
        examples: ["He isn't a doctor.", "Are you from Spain? — No, I'm not.", "Where is the bus station?", "Is she your sister? — Yes, she is."]
      }
    ],
    exercises: [
      { type: "choice", q: "I ___ a student.", options: ["am", "is", "are"], answer: 0, explain: "Con I siempre usamos am." },
      { type: "choice", q: "She ___ from Colombia.", options: ["am", "is", "are"], answer: 1, explain: "Con he / she / it usamos is." },
      { type: "choice", q: "They ___ my friends.", options: ["is", "am", "are"], answer: 2, explain: "Con they usamos are." },
      { type: "gap", q: "___ your name Tom? (empieza la pregunta)", answer: ["Is"], explain: "Your name es singular (it): Is your name Tom?" },
      { type: "choice", q: "He ___ a doctor. He's a teacher.", options: ["isn't", "aren't", "am not"], answer: 0, explain: "Negativo con he: isn't." },
      { type: "gap", q: "We ___ at home. (negativo, forma corta)", answer: ["aren't", "are not"], explain: "Negativo con we: aren't / are not." },
      { type: "choice", q: "___ they from Spain?", options: ["Is", "Are", "Am"], answer: 1, explain: "Pregunta con they: Are they...?" },
      { type: "gap", q: "My brother ___ 15 years old.", answer: ["is"], explain: "My brother = he → is." },
      { type: "gap", q: "I ___ hungry. (forma completa o corta)", answer: ["am", "'m"], explain: "I am / I'm hungry." },
      { type: "choice", q: "Where ___ you from?", options: ["is", "are", "am"], answer: 1, explain: "Con you usamos are: Where are you from?" }
    ]
  },
  {
    id: "articles-plurals",
    level: "A1",
    title: { en: "Articles (a, an, the) and plurals", es: "Artículos (a, an, the) y plurales" },
    theory: [
      {
        title: { en: "a, an, the", es: "a, an, the" },
        text: {
          en: "Use 'a' before a consonant SOUND (a book, a university) and 'an' before a vowel SOUND (an apple, an hour). Use 'the' when we know which thing (the sun, the book on the table). No article for general plurals (I like dogs).",
          es: "Usa 'a' ante un SONIDO de consonante (a book, a university) y 'an' ante un SONIDO de vocal (an apple, an hour). Usa 'the' cuando sabemos de qué cosa hablamos (the sun). Sin artículo para plurales en general (I like dogs)."
        },
        examples: ["I have an orange and a banana.", "She is an engineer.", "Close the door, please.", "Cats are nice."]
      },
      {
        title: { en: "Plurals", es: "Plurales" },
        text: {
          en: "Most nouns: + s (book → books). After s, x, ch, sh: + es (bus → buses, watch → watches). Consonant + y: y → ies (city → cities). Irregular: man → men, woman → women, child → children, person → people, foot → feet.",
          es: "La mayoría: + s (book → books). Tras s, x, ch, sh: + es (bus → buses, watch → watches). Consonante + y: y → ies (city → cities). Irregulares: man → men, woman → women, child → children, person → people, foot → feet."
        },
        examples: ["one box → two boxes", "one baby → two babies", "one child → three children"]
      }
    ],
    exercises: [
      { type: "choice", q: "I have ___ apple.", options: ["a", "an", "the"], answer: 1, explain: "Apple empieza con sonido de vocal: an apple." },
      { type: "choice", q: "She is ___ teacher.", options: ["a", "an", "the"], answer: 0, explain: "Teacher empieza con sonido de consonante: a teacher." },
      { type: "choice", q: "Look at ___ moon! It's beautiful.", options: ["a", "an", "the"], answer: 2, explain: "Solo hay una luna, todos sabemos cuál: the moon." },
      { type: "choice", q: "We waited for ___ hour.", options: ["a", "an", "the"], answer: 1, explain: "Hour empieza con h muda: sonido de vocal → an hour." },
      { type: "choice", q: "He studies at ___ university.", options: ["a", "an", "the"], answer: 0, explain: "University empieza con sonido /yu/ (consonante): a university." },
      { type: "gap", q: "One box, two ___.", answer: ["boxes"], explain: "Tras x añadimos -es: boxes." },
      { type: "gap", q: "One city, two ___.", answer: ["cities"], explain: "Consonante + y → ies: cities." },
      { type: "gap", q: "One child, three ___.", answer: ["children"], explain: "Plural irregular: children." },
      { type: "gap", q: "One watch, two ___.", answer: ["watches"], explain: "Tras ch añadimos -es: watches." },
      { type: "choice", q: "Two ___ are in the garden.", options: ["man", "men", "mans"], answer: 1, explain: "Plural irregular de man: men." }
    ]
  },
  {
    id: "pronouns-possessives",
    level: "A1",
    title: { en: "Pronouns and possessives", es: "Pronombres y posesivos" },
    theory: [
      {
        title: { en: "Subject and object pronouns", es: "Pronombres sujeto y objeto" },
        text: {
          en: "Subject (before the verb): I, you, he, she, it, we, they. Object (after the verb): me, you, him, her, it, us, them.",
          es: "Sujeto (antes del verbo): I, you, he, she, it, we, they. Objeto (después del verbo): me, you, him, her, it, us, them."
        },
        examples: ["She likes me.", "I love them.", "Can you help us?", "He knows her."]
      },
      {
        title: { en: "Possessive adjectives and 's", es: "Adjetivos posesivos y 's" },
        text: {
          en: "my, your, his, her, its, our, their + noun. For one owner we can add 's: Tom's bag, my mother's car.",
          es: "my, your, his, her, its, our, their + nombre. Con un dueño añadimos 's: Tom's bag, my mother's car (el bolso de Tom, el coche de mi madre)."
        },
        examples: ["This is my book.", "Her name is Laura.", "They love their dog.", "That is Tom's bag."]
      }
    ],
    exercises: [
      { type: "choice", q: "Anna is my sister. ___ lives in Madrid.", options: ["She", "Her", "He"], answer: 0, explain: "Sujeto femenino: She." },
      { type: "gap", q: "Can you help ___? (I)", answer: ["me"], explain: "Pronombre objeto de I: me." },
      { type: "choice", q: "This is Tom. ___ bag is blue.", options: ["He", "His", "Him"], answer: 1, explain: "Posesivo de Tom (chico): his bag." },
      { type: "gap", q: "We love ___ teacher. (we)", answer: ["our"], explain: "Posesivo de we: our." },
      { type: "choice", q: "I like Maria. I often talk to ___.", options: ["she", "her", "hers"], answer: 1, explain: "Pronombre objeto de she: her." },
      { type: "gap", q: "The dogs are hungry. Give ___ some food. (they)", answer: ["them"], explain: "Pronombre objeto de they: them." },
      { type: "choice", q: "That is ___ car.", options: ["Tom", "Toms", "Tom's"], answer: 2, explain: "El coche de Tom: Tom's car." },
      { type: "gap", q: "They live with ___ grandparents. (they)", answer: ["their"], explain: "Posesivo de they: their." },
      { type: "choice", q: "Where is ___ phone, Sara?", options: ["you", "your", "yours"], answer: 1, explain: "Posesivo de you + nombre: your phone." }
    ]
  },
  {
    id: "this-that",
    level: "A1",
    title: { en: "This, that, these, those", es: "This, that, these, those" },
    theory: [
      {
        title: { en: "Near and far", es: "Cerca y lejos" },
        text: {
          en: "this (singular) / these (plural) = near me. that (singular) / those (plural) = far from me.",
          es: "this (singular) / these (plural) = cerca de mí. that (singular) / those (plural) = lejos de mí."
        },
        examples: ["This is my phone. (in my hand)", "These are my shoes.", "That is my school. (over there)", "Those are my friends. (over there)"]
      }
    ],
    exercises: [
      { type: "choice", q: "___ is my book. (in my hand)", options: ["This", "That", "Those"], answer: 0, explain: "Singular y cerca: this." },
      { type: "choice", q: "___ are my shoes. (here, near me)", options: ["This", "These", "Those"], answer: 1, explain: "Plural y cerca: these." },
      { type: "choice", q: "Look at ___ mountain over there!", options: ["this", "these", "that"], answer: 2, explain: "Singular y lejos: that." },
      { type: "choice", q: "___ are my friends over there.", options: ["Those", "These", "That"], answer: 0, explain: "Plural y lejos: those." },
      { type: "gap", q: "How much are ___ jeans? (in my hand)", answer: ["these"], explain: "Plural y cerca: these." },
      { type: "gap", q: "Is ___ your bag on the chair over there?", answer: ["that"], explain: "Singular y lejos: that." },
      { type: "choice", q: "___ car is expensive. (the car in front of me)", options: ["This", "These", "Those"], answer: 0, explain: "Singular y cerca: this." },
      { type: "choice", q: "Who are ___ people over there?", options: ["that", "this", "those"], answer: 2, explain: "People es plural y están lejos: those." }
    ]
  },
  {
    id: "there-is-are",
    level: "A1",
    title: { en: "There is / There are", es: "There is / There are (hay)" },
    theory: [
      {
        title: { en: "Affirmative, negative, questions", es: "Afirmativo, negativo y preguntas" },
        text: {
          en: "There is + singular / uncountable (There is a park.). There are + plural (There are two bedrooms.). Negative: there isn't / there aren't (+ any). Questions: Is there...? Are there...? Short answers: Yes, there is. / No, there aren't.",
          es: "There is + singular o incontable (There is a park). There are + plural (There are two bedrooms). Negativo: there isn't / there aren't (+ any). Preguntas: Is there...? Are there...? Respuestas cortas: Yes, there is. / No, there aren't."
        },
        examples: ["There is a bank near here.", "There are three chairs in the kitchen.", "There isn't any milk.", "Are there any shops? — Yes, there are."]
      }
    ],
    exercises: [
      { type: "choice", q: "___ a park near my house.", options: ["There is", "There are", "It are"], answer: 0, explain: "Singular: There is." },
      { type: "choice", q: "___ two bedrooms in the flat.", options: ["There is", "There are", "There be"], answer: 1, explain: "Plural: There are." },
      { type: "gap", q: "___ there a bank here? (empieza la pregunta)", answer: ["Is"], explain: "Pregunta singular: Is there a bank here?" },
      { type: "choice", q: "There ___ any milk in the fridge.", options: ["isn't", "aren't", "not"], answer: 0, explain: "Milk es incontable (singular): there isn't any milk." },
      { type: "choice", q: "\"Are there any shops?\" \"Yes, ___.\"", options: ["there is", "there are", "they are"], answer: 1, explain: "Respuesta corta: Yes, there are." },
      { type: "choice", q: "There ___ a lot of people at the party.", options: ["is", "are", "have"], answer: 1, explain: "People es plural: there are." },
      { type: "gap", q: "There ___ any apples. (negativo, forma corta)", answer: ["aren't", "are not"], explain: "Plural negativo: there aren't any apples." },
      { type: "choice", q: "___ there a cinema in your town?", options: ["Is", "Are", "Has"], answer: 0, explain: "Singular: Is there...?" }
    ]
  },
  {
    id: "have-got",
    level: "A1",
    title: { en: "Have got", es: "Have got (tener)" },
    theory: [
      {
        title: { en: "Form", es: "Forma" },
        text: {
          en: "I / you / we / they have got ('ve got). He / she / it has got ('s got). Negative: haven't got / hasn't got. Questions: Have you got...? Has she got...? We use it for possessions, family, appearance and illnesses.",
          es: "I / you / we / they have got ('ve got). He / she / it has got ('s got). Negativo: haven't got / hasn't got. Preguntas: Have you got...? Has she got...? Se usa para posesiones, familia, aspecto físico y enfermedades."
        },
        examples: ["I've got two brothers.", "She has got long hair.", "He hasn't got a car.", "Have you got a pen? — Yes, I have."]
      }
    ],
    exercises: [
      { type: "choice", q: "She ___ got a dog.", options: ["have", "has", "is"], answer: 1, explain: "Con she usamos has got." },
      { type: "choice", q: "I ___ got two brothers.", options: ["have", "has", "am"], answer: 0, explain: "Con I usamos have got." },
      { type: "choice", q: "___ you got a pen?", options: ["Have", "Has", "Do"], answer: 0, explain: "Pregunta con you: Have you got...?" },
      { type: "choice", q: "He ___ got a car.", options: ["hasn't", "haven't", "doesn't"], answer: 0, explain: "Negativo con he: hasn't got." },
      { type: "gap", q: "We ___ got a big garden. (afirmativo)", answer: ["have", "'ve"], explain: "Con we: have got / 've got." },
      { type: "choice", q: "\"Has she got a sister?\" \"No, ___.\"", options: ["she hasn't", "she doesn't", "she isn't"], answer: 0, explain: "Respuesta corta: No, she hasn't." },
      { type: "gap", q: "They ___ got any money. (negativo, forma corta)", answer: ["haven't", "have not"], explain: "Negativo con they: haven't got." },
      { type: "gap", q: "My cat ___ got green eyes.", answer: ["has", "'s"], explain: "My cat = it → has got." }
    ]
  },
  {
    id: "present-simple-basic",
    level: "A1",
    title: { en: "Present simple", es: "Presente simple" },
    theory: [
      {
        title: { en: "Affirmative", es: "Afirmativo" },
        text: {
          en: "We use the present simple for habits, routines and facts. With he / she / it add -s (works), -es after s, sh, ch, x, o (watches, goes) and y → ies (study → studies).",
          es: "Usamos el presente simple para hábitos, rutinas y hechos. Con he / she / it se añade -s (works), -es tras s, sh, ch, x, o (watches, goes) y y → ies (study → studies)."
        },
        examples: ["I get up at seven.", "She works in a bank.", "He watches TV in the evening.", "My sister studies English."]
      },
      {
        title: { en: "Negative and questions", es: "Negativo y preguntas" },
        text: {
          en: "Negative: don't / doesn't + base verb (He doesn't like fish). Questions: Do / Does + subject + base verb (Does she speak French?). After doesn't / does the verb has NO -s.",
          es: "Negativo: don't / doesn't + verbo base (He doesn't like fish). Preguntas: Do / Does + sujeto + verbo base (Does she speak French?). Después de doesn't / does el verbo NO lleva -s."
        },
        examples: ["I don't like coffee.", "He doesn't live here.", "Do you work on Saturdays?", "Does she speak French? — Yes, she does."]
      }
    ],
    exercises: [
      { type: "choice", q: "He ___ football on Saturdays.", options: ["play", "plays", "playing"], answer: 1, explain: "Con he añadimos -s: plays." },
      { type: "choice", q: "I ___ like fish.", options: ["don't", "doesn't", "not"], answer: 0, explain: "Con I usamos don't." },
      { type: "choice", q: "___ she speak French?", options: ["Do", "Does", "Is"], answer: 1, explain: "Con she usamos Does." },
      { type: "gap", q: "My mum ___ (watch) TV every night.", answer: ["watches"], explain: "Tras ch añadimos -es: watches." },
      { type: "gap", q: "They ___ (not / live) in London. (forma corta)", answer: ["don't live", "do not live"], explain: "Negativo con they: don't live." },
      { type: "choice", q: "\"Do you work here?\" \"Yes, I ___.\"", options: ["do", "am", "work"], answer: 0, explain: "Respuesta corta: Yes, I do." },
      { type: "gap", q: "She ___ (study) English at school.", answer: ["studies"], explain: "Consonante + y → ies: studies." },
      { type: "choice", q: "He doesn't ___ coffee.", options: ["drink", "drinks", "drinking"], answer: 0, explain: "Después de doesn't, verbo base sin -s." },
      { type: "gap", q: "She ___ (go) to school by bus.", answer: ["goes"], explain: "Go termina en o: goes." }
    ]
  },
  {
    id: "frequency-questions",
    level: "A1",
    title: { en: "Adverbs of frequency and question words", es: "Adverbios de frecuencia y palabras interrogativas" },
    theory: [
      {
        title: { en: "How often?", es: "¿Con qué frecuencia?" },
        text: {
          en: "always (100%) · usually · often · sometimes · hardly ever · never (0%). They go BEFORE the main verb but AFTER 'be': I often play tennis. She is always late.",
          es: "always (100%) · usually · often · sometimes · hardly ever · never (0%). Van ANTES del verbo principal pero DESPUÉS del verbo 'be': I often play tennis. She is always late."
        },
        examples: ["I always have breakfast.", "He never eats meat.", "We are sometimes tired.", "They usually walk to school."]
      },
      {
        title: { en: "Question words", es: "Palabras interrogativas" },
        text: {
          en: "What (qué) · Where (dónde) · When (cuándo) · Who (quién) · Why (por qué) · How (cómo) · How old (qué edad) · How many (cuántos) · How much (cuánto) · Which (cuál).",
          es: "What (qué) · Where (dónde) · When (cuándo) · Who (quién) · Why (por qué) · How (cómo) · How old (qué edad) · How many (cuántos) · How much (cuánto) · Which (cuál)."
        },
        examples: ["Where do you live?", "What time is it?", "How old are you?", "Why are you sad?"]
      }
    ],
    exercises: [
      { type: "choice", q: "Which sentence is correct? / ¿Qué frase es correcta?", options: ["I go often to school.", "I often go to school.", "I go to often school."], answer: 1, explain: "El adverbio de frecuencia va antes del verbo: I often go." },
      { type: "choice", q: "She ___ eats meat. She's vegetarian.", options: ["always", "never", "usually"], answer: 1, explain: "Es vegetariana: nunca come carne (never)." },
      { type: "choice", q: "Which sentence is correct? / ¿Qué frase es correcta?", options: ["She always is late.", "She is always late.", "Always she is late."], answer: 1, explain: "Después del verbo be: She is always late." },
      { type: "gap", q: "___ do you live? — In Lima.", answer: ["Where"], explain: "Preguntamos por un lugar: Where." },
      { type: "gap", q: "___ is your birthday? — In May.", answer: ["When"], explain: "Preguntamos por un momento: When." },
      { type: "gap", q: "___ is that man? — He's my uncle.", answer: ["Who"], explain: "Preguntamos por una persona: Who." },
      { type: "gap", q: "___ old are you? — I'm 20.", answer: ["How"], explain: "How old are you? = ¿Cuántos años tienes?" },
      { type: "choice", q: "___ do you study English? — Because I need it for work.", options: ["Why", "When", "What"], answer: 0, explain: "La respuesta empieza con Because: Why." },
      { type: "gap", q: "___ brothers have you got? — Two.", answer: ["How many"], explain: "Contamos personas: How many." }
    ]
  },
  {
    id: "can-imperatives",
    level: "A1",
    title: { en: "Can / can't and imperatives", es: "Can / can't e imperativos" },
    theory: [
      {
        title: { en: "Can and can't", es: "Can y can't" },
        text: {
          en: "can + base verb = ability or permission (I can swim). Negative: can't / cannot. Questions: Can you...? It never changes: he can (NOT he cans).",
          es: "can + verbo base = habilidad o permiso (I can swim). Negativo: can't / cannot. Preguntas: Can you...? No cambia nunca: he can (NO he cans)."
        },
        examples: ["I can swim very well.", "She can't drive.", "Can you help me, please?", "Can I open the window?"]
      },
      {
        title: { en: "Imperatives", es: "Imperativos" },
        text: {
          en: "To give orders or instructions use the base verb: Open the door! Negative: Don't + verb (Don't run!). With 'please' it is more polite. 'Let's' = shall we (Let's go!).",
          es: "Para dar órdenes o instrucciones usamos el verbo base: Open the door! Negativo: Don't + verbo (Don't run!). Con 'please' es más educado. 'Let's' = vamos a (Let's go!)."
        },
        examples: ["Sit down, please.", "Don't talk in the library.", "Listen and repeat.", "Let's play football!"]
      }
    ],
    exercises: [
      { type: "choice", q: "I ___ swim very well.", options: ["can", "cans", "can to"], answer: 0, explain: "can + verbo base, sin -s ni to." },
      { type: "choice", q: "Can he ___ French?", options: ["speak", "speaks", "speaking"], answer: 0, explain: "Después de can va el verbo base: speak." },
      { type: "choice", q: "___ you help me, please?", options: ["Can", "Do", "Are"], answer: 0, explain: "Pedir ayuda: Can you...?" },
      { type: "choice", q: "___ talk in the library!", options: ["Don't", "Not", "No"], answer: 0, explain: "Imperativo negativo: Don't + verbo." },
      { type: "choice", q: "Birds ___ fly.", options: ["can", "cans", "are"], answer: 0, explain: "Can para habilidad: Birds can fly." },
      { type: "gap", q: "___ your books, please. (open)", answer: ["Open"], explain: "Imperativo: Open your books." },
      { type: "gap", q: "She ___ speak Chinese. (negativo, forma corta)", answer: ["can't", "cannot"], explain: "Negativo de can: can't / cannot." },
      { type: "gap", q: "___ go to the beach! (propuesta: vamos)", answer: ["Let's", "Lets"], explain: "Para proponer: Let's + verbo." }
    ]
  },
  {
    id: "prepositions-place-time",
    level: "A1",
    title: { en: "Prepositions of place and time", es: "Preposiciones de lugar y tiempo" },
    theory: [
      {
        title: { en: "in, on, at (time)", es: "in, on, at (tiempo)" },
        text: {
          en: "in = months, years, seasons, parts of the day (in May, in 2020, in summer, in the morning). on = days and dates (on Monday, on 5th June). at = clock times and some fixed phrases (at 8 o'clock, at night, at the weekend).",
          es: "in = meses, años, estaciones, partes del día (in May, in 2020, in summer, in the morning). on = días y fechas (on Monday, on 5th June). at = horas y expresiones fijas (at 8 o'clock, at night, at the weekend)."
        },
        examples: ["My birthday is in May.", "The class is on Tuesday.", "The film starts at nine.", "I never study at night."]
      },
      {
        title: { en: "Place", es: "Lugar" },
        text: {
          en: "in = inside (in the box, in Madrid). on = on a surface (on the table). at = a point (at school, at home). under, next to, between, behind, in front of, opposite.",
          es: "in = dentro (in the box, in Madrid). on = sobre una superficie (on the table). at = un punto (at school, at home). under (debajo), next to (al lado de), between (entre), behind (detrás), in front of (delante), opposite (enfrente)."
        },
        examples: ["The cat is under the table.", "The bank is next to the school.", "She is at home.", "The book is on the shelf."]
      }
    ],
    exercises: [
      { type: "choice", q: "I was born ___ May.", options: ["in", "on", "at"], answer: 0, explain: "Meses: in May." },
      { type: "choice", q: "The meeting is ___ Monday.", options: ["in", "on", "at"], answer: 1, explain: "Días: on Monday." },
      { type: "choice", q: "The film starts ___ 8 o'clock.", options: ["in", "on", "at"], answer: 2, explain: "Horas: at 8 o'clock." },
      { type: "gap", q: "The cat is ___ the table. (debajo)", answer: ["under"], explain: "Debajo de: under." },
      { type: "choice", q: "The book is ___ the shelf.", options: ["on", "in", "at"], answer: 0, explain: "Sobre una superficie: on." },
      { type: "gap", q: "She lives ___ Madrid.", answer: ["in"], explain: "Ciudades: in." },
      { type: "gap", q: "I never study ___ night.", answer: ["at"], explain: "Expresión fija: at night." },
      { type: "choice", q: "The bank is ___ the supermarket and the school.", options: ["between", "behind", "under"], answer: 0, explain: "Entre dos cosas: between." },
      { type: "choice", q: "We have a party ___ my birthday.", options: ["in", "on", "at"], answer: 1, explain: "Un día concreto: on my birthday." }
    ]
  },
  {
    id: "present-continuous-basic",
    level: "A1",
    title: { en: "Present continuous", es: "Presente continuo" },
    theory: [
      {
        title: { en: "Form and use", es: "Forma y uso" },
        text: {
          en: "am / is / are + verb-ing. We use it for actions happening NOW. Spelling: run → running, make → making, sit → sitting. Negative: I'm not working. Questions: Are you working?",
          es: "am / is / are + verbo-ing. Se usa para acciones que ocurren AHORA. Ortografía: run → running, make → making, sit → sitting. Negativo: I'm not working. Preguntas: Are you working?"
        },
        examples: ["She is reading a book.", "I'm not watching TV.", "What are you doing?", "Is it raining?"]
      }
    ],
    exercises: [
      { type: "choice", q: "She ___ a book now.", options: ["reads", "is reading", "read"], answer: 1, explain: "\"Now\" → presente continuo: is reading." },
      { type: "gap", q: "I ___ (not / watch) TV. (forma completa o corta)", answer: ["am not watching", "'m not watching", "m not watching"], explain: "Negativo: I'm not watching." },
      { type: "choice", q: "What ___ you doing?", options: ["are", "is", "do"], answer: 0, explain: "Con you: are. What are you doing?" },
      { type: "gap", q: "They ___ (play) football.", answer: ["are playing", "'re playing"], explain: "They are playing." },
      { type: "choice", q: "___ it raining?", options: ["Is", "Are", "Does"], answer: 0, explain: "Con it: Is it raining?" },
      { type: "gap", q: "He ___ (run) in the park.", answer: ["is running", "'s running"], explain: "Run → running (doblamos la n)." },
      { type: "gap", q: "We ___ (make) dinner.", answer: ["are making", "'re making"], explain: "Make → making (quitamos la e)." },
      { type: "choice", q: "Look! The baby ___.", options: ["sleeps", "is sleeping", "sleeping"], answer: 1, explain: "\"Look!\" indica ahora: is sleeping." }
    ]
  },
  {
    id: "past-simple-basic",
    level: "A1",
    title: { en: "Past simple: was / were and regular verbs", es: "Pasado simple: was / were y verbos regulares" },
    theory: [
      {
        title: { en: "Was / were", es: "Was / were" },
        text: {
          en: "Past of 'be': I / he / she / it was · you / we / they were. Negative: wasn't / weren't. Questions: Was she...? Were you...?",
          es: "Pasado de 'be': I / he / she / it was · you / we / they were. Negativo: wasn't / weren't. Preguntas: Was she...? Were you...?"
        },
        examples: ["I was at home yesterday.", "They were in Paris last year.", "Was he tired? — No, he wasn't."]
      },
      {
        title: { en: "Regular verbs", es: "Verbos regulares" },
        text: {
          en: "Add -ed (play → played). Verbs ending in -e: add -d (like → liked). Consonant + y: y → ied (study → studied). Negative: didn't + base verb. Questions: Did + subject + base verb. A few common irregular verbs: go → went, have → had, see → saw.",
          es: "Se añade -ed (play → played). Si acaba en -e: solo -d (like → liked). Consonante + y: y → ied (study → studied). Negativo: didn't + verbo base. Preguntas: Did + sujeto + verbo base. Algunos irregulares comunes: go → went, have → had, see → saw."
        },
        examples: ["I watched a film last night.", "She didn't like the food.", "Did you play tennis yesterday?", "We went to the beach."]
      }
    ],
    exercises: [
      { type: "choice", q: "I ___ at home yesterday.", options: ["was", "were", "am"], answer: 0, explain: "Con I: was." },
      { type: "choice", q: "They ___ in Paris last year.", options: ["was", "were", "are"], answer: 1, explain: "Con they: were." },
      { type: "gap", q: "She ___ (watch) a film last night.", answer: ["watched"], explain: "Verbo regular: watched." },
      { type: "gap", q: "He ___ (not / like) the food. (forma corta)", answer: ["didn't like", "did not like"], explain: "didn't + verbo base." },
      { type: "choice", q: "___ you play tennis yesterday?", options: ["Did", "Do", "Were"], answer: 0, explain: "Pregunta en pasado simple: Did you...?" },
      { type: "gap", q: "We ___ (go) to the beach last summer.", answer: ["went"], explain: "Go es irregular: went." },
      { type: "gap", q: "Yesterday I ___ (study) for the exam.", answer: ["studied"], explain: "Consonante + y → ied: studied." },
      { type: "choice", q: "She didn't ___ the bus.", options: ["take", "took", "taken"], answer: 0, explain: "Después de didn't, verbo base: take." },
      { type: "choice", q: "___ she at school on Monday?", options: ["Was", "Were", "Did"], answer: 0, explain: "Pregunta con be en pasado y she: Was she...?" }
    ]
  }
]);
