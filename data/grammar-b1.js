/*
  GRAMÁTICA / GRAMMAR — nivel B1
  --------------------------------
  Cada tema tiene:
    id        -> identificador sin espacios (se usa en la dirección web)
    level     -> "A1", "A2" o "B1"
    title     -> { en: "...", es: "..." }
    theory    -> lista de apartados con explicación bilingüe y ejemplos
    exercises -> lista de ejercicios:
        { type: "choice", q: "frase con ___", options: ["a", "b", "c"], answer: 0, explain: "..." }
            (answer = posición de la opción correcta, empezando en 0)
        { type: "gap", q: "frase con ___", answer: ["respuesta", "otra respuesta válida"], explain: "..." }
            (se aceptan todas las respuestas de la lista; no importan mayúsculas)

  Para añadir un ejercicio, copia una línea parecida, cámbiala y no olvides la coma al final.
*/
window.GRAMMAR = (window.GRAMMAR || []).concat([
  {
    id: "modals",
    level: "B1",
    title: { en: "Modal verbs: can, must, have to, should, might", es: "Verbos modales: can, must, have to, should, might" },
    theory: [
      {
        title: { en: "How modals work", es: "Cómo funcionan los modales" },
        text: {
          en: "Modal + base verb, without 'to' and without -s (She can swim, NOT she cans to swim). 'Have to' is different: it changes (has to, had to) and uses do in questions.",
          es: "Modal + verbo base, sin 'to' y sin -s (She can swim, NO she cans to swim). 'Have to' es diferente: cambia (has to, had to) y usa do en preguntas."
        },
        examples: ["He can speak three languages.", "Do you have to wear a uniform?"]
      },
      {
        title: { en: "Meanings", es: "Significados" },
        text: {
          en: "can / can't: ability, permission. must: strong obligation (often from the speaker). have to: obligation from rules. mustn't: prohibition. don't have to: not necessary. should / shouldn't: advice. might / may: possibility.",
          es: "can / can't: habilidad, permiso. must: obligación fuerte (a menudo del que habla). have to: obligación por normas. mustn't: prohibición. don't have to: no es necesario. should / shouldn't: consejo. might / may: posibilidad."
        },
        examples: ["You must see this film!", "I have to work on Saturdays.", "You mustn't smoke here.", "You don't have to come if you're tired.", "You should see a doctor.", "It might snow tonight."]
      }
    ],
    exercises: [
      { type: "choice", q: "You ___ use your phone during the exam. It's forbidden.", options: ["don't have to", "mustn't", "shouldn't to"], answer: 1, explain: "Prohibición: mustn't." },
      { type: "choice", q: "Tomorrow is Sunday, so I ___ get up early.", options: ["mustn't", "don't have to", "can't"], answer: 1, explain: "No es necesario: don't have to." },
      { type: "choice", q: "You look tired. You ___ go to bed early.", options: ["should", "might", "can"], answer: 0, explain: "Consejo: should." },
      { type: "choice", q: "Take an umbrella. It ___ rain later.", options: ["must", "might", "should to"], answer: 1, explain: "Posibilidad: might." },
      { type: "choice", q: "She ___ play the piano very well.", options: ["cans", "can", "can to"], answer: 1, explain: "Los modales no llevan -s ni to: can play." },
      { type: "gap", q: "In my job I ___ (have to) wear a suit every day. (sujeto: I)", answer: ["have to"], explain: "Obligación por norma: have to." },
      { type: "gap", q: "My father ___ (have to) work last weekend. (pasado)", answer: ["had to"], explain: "Pasado de have to: had to." },
      { type: "choice", q: "___ I open the window? It's very hot.", options: ["Can", "Must", "Have"], answer: 0, explain: "Pedir permiso: Can I...?" },
      { type: "choice", q: "You ___ eat so much sugar. It's bad for you.", options: ["shouldn't", "don't have to", "might not"], answer: 0, explain: "Consejo negativo: shouldn't." }
    ]
  },
  {
    id: "conditionals",
    level: "B1",
    title: { en: "Conditionals: zero, first and second", es: "Condicionales: cero, primero y segundo" },
    theory: [
      {
        title: { en: "Zero conditional", es: "Condicional cero" },
        text: {
          en: "General truths and facts. If + present simple, present simple.",
          es: "Verdades generales y hechos. If + presente simple, presente simple."
        },
        examples: ["If you heat ice, it melts.", "If I drink coffee at night, I can't sleep."]
      },
      {
        title: { en: "First conditional", es: "Primer condicional" },
        text: {
          en: "Real or possible situations in the future. If + present simple, will + base verb. Never use 'will' after 'if'.",
          es: "Situaciones reales o posibles en el futuro. If + presente simple, will + verbo base. Nunca uses 'will' después de 'if'."
        },
        examples: ["If it rains tomorrow, we'll stay at home.", "If you study, you'll pass the exam."]
      },
      {
        title: { en: "Second conditional", es: "Segundo condicional" },
        text: {
          en: "Imaginary or unlikely situations in the present or future. If + past simple, would + base verb. With 'be' we often use 'were' for all persons.",
          es: "Situaciones imaginarias o poco probables en el presente o futuro. If + pasado simple, would + verbo base. Con 'be' solemos usar 'were' para todas las personas."
        },
        examples: ["If I won the lottery, I would travel around the world.", "If I were you, I'd talk to her."]
      }
    ],
    exercises: [
      { type: "choice", q: "If you mix red and blue, you ___ purple.", options: ["get", "will get", "would get"], answer: 0, explain: "Hecho general: condicional cero." },
      { type: "choice", q: "If it ___ sunny tomorrow, we'll go to the beach.", options: ["will be", "is", "was"], answer: 1, explain: "Después de if no se usa will: is." },
      { type: "gap", q: "If you don't hurry, you ___ (miss) the bus. (usa will)", answer: ["will miss", "'ll miss"], explain: "Primer condicional: will miss." },
      { type: "choice", q: "If I ___ a lot of money, I would buy a big house.", options: ["have", "had", "will have"], answer: 1, explain: "Situación imaginaria: if + pasado simple." },
      { type: "gap", q: "If I were you, I ___ (accept) the job. (usa would)", answer: ["would accept", "'d accept"], explain: "Consejo con segundo condicional: would accept." },
      { type: "choice", q: "What would you do if you ___ a famous actor?", options: ["are", "were", "will be"], answer: 1, explain: "Segundo condicional con be: were." },
      { type: "choice", q: "If she calls me, I ___ you.", options: ["tell", "would tell", "will tell"], answer: 2, explain: "Posibilidad real: will tell." },
      { type: "gap", q: "If I ___ (know) the answer, I would tell you. (pasado)", answer: ["knew"], explain: "Segundo condicional: knew." },
      { type: "choice", q: "If you don't water plants, they ___.", options: ["die", "would die", "died"], answer: 0, explain: "Verdad general: condicional cero." }
    ]
  },
  {
    id: "passive",
    level: "B1",
    title: { en: "The passive voice", es: "La voz pasiva" },
    theory: [
      {
        title: { en: "Form", es: "Forma" },
        text: {
          en: "be (in the correct tense) + past participle. We use 'by' to say who does the action, only if it is important.",
          es: "be (en el tiempo correcto) + participio pasado. Usamos 'by' para decir quién hace la acción, solo si es importante."
        },
        examples: ["English is spoken all over the world.", "The Mona Lisa was painted by Leonardo da Vinci.", "The house has been sold."]
      },
      {
        title: { en: "When do we use it?", es: "¿Cuándo se usa?" },
        text: {
          en: "When the action is more important than who does it, or when we don't know who did it.",
          es: "Cuando la acción es más importante que quién la hace, o cuando no sabemos quién la hizo."
        },
        examples: ["My bike was stolen yesterday.", "Cars are made in this factory."]
      },
      {
        title: { en: "Tenses", es: "Tiempos" },
        text: {
          en: "Present: is/are + participle. Past: was/were + participle. Present perfect: has/have been + participle. Future: will be + participle.",
          es: "Presente: is/are + participio. Pasado: was/were + participio. Presente perfecto: has/have been + participio. Futuro: will be + participio."
        },
        examples: ["The rooms are cleaned every day.", "The bridge was built in 1900.", "The results will be published tomorrow."]
      }
    ],
    exercises: [
      { type: "choice", q: "Spanish ___ in many countries.", options: ["speaks", "is spoken", "is speaking"], answer: 1, explain: "Pasiva en presente: is spoken." },
      { type: "choice", q: "This book ___ by J.K. Rowling.", options: ["was written", "wrote", "was wrote"], answer: 0, explain: "Pasiva en pasado: was written." },
      { type: "gap", q: "The letters ___ (deliver) every morning. (presente pasiva)", answer: ["are delivered"], explain: "Letters es plural: are delivered." },
      { type: "gap", q: "My car ___ (steal) last night. (pasado pasiva)", answer: ["was stolen"], explain: "Steal → stolen: was stolen." },
      { type: "choice", q: "The new hospital ___ next year.", options: ["will build", "will be built", "is built"], answer: 1, explain: "Futuro pasivo: will be built." },
      { type: "choice", q: "The windows ___ cleaned yet.", options: ["haven't been", "hasn't been", "weren't"], answer: 0, explain: "Presente perfecto pasivo con plural: haven't been." },
      { type: "gap", q: "Coffee ___ (grow) in Colombia. (presente pasiva)", answer: ["is grown"], explain: "Grow → grown: is grown." },
      { type: "choice", q: "America ___ by Europeans in 1492.", options: ["discovered", "was discovered", "is discovered"], answer: 1, explain: "Pasiva en pasado: was discovered." }
    ]
  },
  {
    id: "used-to",
    level: "B1",
    title: { en: "Used to", es: "Used to (solía)" },
    theory: [
      {
        title: { en: "Meaning and form", es: "Significado y forma" },
        text: {
          en: "Use 'used to' + base verb for past habits or states that are not true now. Negative: didn't use to. Question: Did you use to...?",
          es: "Usa 'used to' + verbo base para hábitos o estados del pasado que ya no son verdad. Negativo: didn't use to. Pregunta: Did you use to...?"
        },
        examples: ["I used to play football when I was a child.", "She didn't use to like vegetables.", "Did you use to live in Madrid?"]
      },
      {
        title: { en: "Be careful", es: "Cuidado" },
        text: {
          en: "Used to only exists in the past. For present habits, use the present simple with 'usually'.",
          es: "Used to solo existe en pasado. Para hábitos presentes, usa el presente simple con 'usually'."
        },
        examples: ["I usually get up at 7. (NOT I use to get up)"]
      }
    ],
    exercises: [
      { type: "choice", q: "When I was young, I ___ climb trees.", options: ["use to", "used to", "was used"], answer: 1, explain: "Hábito pasado: used to." },
      { type: "choice", q: "He ___ wear glasses, but now he does.", options: ["didn't use to", "didn't used to", "not used to"], answer: 0, explain: "Negativo: didn't use to (sin -d)." },
      { type: "choice", q: "___ you use to have long hair?", options: ["Do", "Did", "Were"], answer: 1, explain: "Pregunta: Did you use to...?" },
      { type: "gap", q: "There ___ (used to / be) a cinema here, but now it's a supermarket.", answer: ["used to be"], explain: "Estado pasado: used to be." },
      { type: "choice", q: "Now I ___ go to the gym three times a week.", options: ["used to", "usually", "use to"], answer: 1, explain: "Hábito presente: usually + presente simple." },
      { type: "gap", q: "My grandparents ___ (used to / live) on a farm.", answer: ["used to live"], explain: "Situación pasada: used to live." }
    ]
  },
  {
    id: "relative-clauses",
    level: "B1",
    title: { en: "Relative clauses: who, which, that, where", es: "Oraciones de relativo: who, which, that, where" },
    theory: [
      {
        title: { en: "Relative pronouns", es: "Pronombres relativos" },
        text: {
          en: "who: for people. which: for things and animals. that: for people or things (informal). where: for places. whose: for possession.",
          es: "who: para personas. which: para cosas y animales. that: para personas o cosas (informal). where: para lugares. whose: para posesión."
        },
        examples: ["The woman who lives next door is a doctor.", "This is the book which I told you about.", "That's the restaurant where we had our first date.", "He's the man whose car was stolen."]
      }
    ],
    exercises: [
      { type: "choice", q: "A teacher is a person ___ helps people learn.", options: ["which", "who", "where"], answer: 1, explain: "Persona: who." },
      { type: "choice", q: "This is the phone ___ I bought yesterday.", options: ["who", "which", "where"], answer: 1, explain: "Cosa: which." },
      { type: "choice", q: "That's the hotel ___ we stayed last summer.", options: ["where", "which", "who"], answer: 0, explain: "Lugar: where." },
      { type: "choice", q: "I have a friend ___ brother is a famous singer.", options: ["who", "whose", "which"], answer: 1, explain: "Posesión: whose." },
      { type: "gap", q: "The film ___ we watched last night was boring. (cosa)", answer: ["which", "that"], explain: "Cosa: which o that." },
      { type: "gap", q: "Do you know the boy ___ is talking to Anna? (persona)", answer: ["who", "that"], explain: "Persona: who o that." }
    ]
  },
]);
