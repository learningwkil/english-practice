/*
  GRAMÁTICA / GRAMMAR
  -------------------
  Cada tema tiene:
    id        -> identificador sin espacios (se usa en la dirección web)
    level     -> "A2" o "B1"
    title     -> { en: "...", es: "..." }
    theory    -> lista de apartados con explicación bilingüe y ejemplos
    exercises -> lista de ejercicios:
        { type: "choice", q: "frase con ___", options: ["a", "b", "c"], answer: 0, explain: "..." }
            (answer = posición de la opción correcta, empezando en 0)
        { type: "gap", q: "frase con ___", answer: ["respuesta", "otra respuesta válida"], explain: "..." }
            (se aceptan todas las respuestas de la lista; no importan mayúsculas)

  Para añadir un ejercicio, copia una línea parecida, cámbiala y no olvides la coma al final.
*/
window.GRAMMAR = [
  {
    id: "present-simple-continuous",
    level: "A2",
    title: { en: "Present simple vs. present continuous", es: "Presente simple vs. presente continuo" },
    theory: [
      {
        title: { en: "Present simple", es: "Presente simple" },
        text: {
          en: "Use it for habits, routines, facts and things that are always true. Add -s / -es with he, she, it. Negatives and questions use do / does.",
          es: "Se usa para hábitos, rutinas, hechos y cosas que siempre son verdad. Con he, she, it se añade -s / -es. Las negaciones y preguntas usan do / does."
        },
        examples: ["She works in a hospital.", "I don't eat meat.", "Does he play football on Sundays?", "Water boils at 100 degrees."]
      },
      {
        title: { en: "Present continuous", es: "Presente continuo" },
        text: {
          en: "Use it for actions happening now or around now, temporary situations and future plans. Form: am / is / are + verb-ing.",
          es: "Se usa para acciones que pasan ahora o en esta época, situaciones temporales y planes futuros. Forma: am / is / are + verbo-ing."
        },
        examples: ["I'm studying for an exam right now.", "They're living with their parents this month.", "Is it raining?", "We're meeting Tom tomorrow."]
      },
      {
        title: { en: "Key words and stative verbs", es: "Palabras clave y verbos de estado" },
        text: {
          en: "Present simple: always, usually, often, sometimes, never, every day. Present continuous: now, right now, at the moment, today, this week. Verbs like know, like, love, want, need, understand, believe normally do NOT use the continuous form.",
          es: "Presente simple: always, usually, often, sometimes, never, every day. Presente continuo: now, right now, at the moment, today, this week. Verbos como know, like, love, want, need, understand, believe normalmente NO se usan en continuo."
        },
        examples: ["I know the answer. (NOT I'm knowing)", "She wants a coffee. (NOT she's wanting)"]
      }
    ],
    exercises: [
      { type: "choice", q: "My brother ___ in a bank.", options: ["work", "works", "is work"], answer: 1, explain: "Con he/she/it en presente simple añadimos -s: works." },
      { type: "choice", q: "Look! The children ___ in the garden.", options: ["play", "plays", "are playing"], answer: 2, explain: "\"Look!\" indica que la acción ocurre ahora: presente continuo." },
      { type: "choice", q: "I ___ coffee. I prefer tea.", options: ["don't like", "am not liking", "doesn't like"], answer: 0, explain: "\"Like\" es un verbo de estado y con I usamos don't." },
      { type: "choice", q: "___ she usually walk to work?", options: ["Is", "Does", "Do"], answer: 1, explain: "Hábito (usually) + she → Does." },
      { type: "gap", q: "Be quiet, please. The baby ___ (sleep).", answer: ["is sleeping", "'s sleeping"], explain: "Acción en este momento: is sleeping." },
      { type: "gap", q: "We ___ (go) to the gym every Monday.", answer: ["go"], explain: "Rutina (every Monday) con we: go." },
      { type: "gap", q: "Paul ___ (not / understand) this exercise.", answer: ["doesn't understand", "does not understand"], explain: "\"Understand\" es verbo de estado; negación con he: doesn't understand." },
      { type: "choice", q: "What ___ at the moment?", options: ["do you do", "are you doing", "you are doing"], answer: 1, explain: "\"At the moment\" → presente continuo: What are you doing?" },
      { type: "choice", q: "This week I ___ from home because the office is closed.", options: ["work", "am working", "works"], answer: 1, explain: "Situación temporal (this week): presente continuo." },
      { type: "choice", q: "The sun ___ in the east.", options: ["rises", "is rising", "rise"], answer: 0, explain: "Es un hecho que siempre es verdad: presente simple." }
    ]
  },
  {
    id: "past-simple-continuous",
    level: "A2",
    title: { en: "Past simple vs. past continuous", es: "Pasado simple vs. pasado continuo" },
    theory: [
      {
        title: { en: "Past simple", es: "Pasado simple" },
        text: {
          en: "Use it for finished actions in the past. Regular verbs add -ed; irregular verbs have their own form (go → went). Negatives and questions use did + base verb.",
          es: "Se usa para acciones terminadas en el pasado. Los verbos regulares añaden -ed; los irregulares tienen su propia forma (go → went). Negaciones y preguntas usan did + verbo en forma base."
        },
        examples: ["I visited my grandmother yesterday.", "We went to London in 2019.", "She didn't call me.", "Did you see the match?"]
      },
      {
        title: { en: "Past continuous", es: "Pasado continuo" },
        text: {
          en: "Use it for an action in progress at a moment in the past, or for background actions. Form: was / were + verb-ing.",
          es: "Se usa para una acción en progreso en un momento del pasado, o para describir el fondo de una historia. Forma: was / were + verbo-ing."
        },
        examples: ["At 8 o'clock I was having dinner.", "It was raining and people were running."]
      },
      {
        title: { en: "Together: when / while", es: "Juntos: when / while" },
        text: {
          en: "A long action (past continuous) is interrupted by a short action (past simple). Use 'when' before the short action and 'while' before the long action.",
          es: "Una acción larga (pasado continuo) es interrumpida por una acción corta (pasado simple). Usa 'when' antes de la acción corta y 'while' antes de la larga."
        },
        examples: ["I was cooking when the phone rang.", "While we were walking, we saw an accident."]
      }
    ],
    exercises: [
      { type: "gap", q: "Yesterday I ___ (buy) a new jacket.", answer: ["bought"], explain: "Buy es irregular: bought." },
      { type: "gap", q: "They ___ (not / go) to the party last night.", answer: ["didn't go", "did not go"], explain: "Negación en pasado: didn't + verbo base." },
      { type: "choice", q: "I ___ TV when you called me.", options: ["watched", "was watching", "were watching"], answer: 1, explain: "Acción larga interrumpida: was watching (I → was)." },
      { type: "choice", q: "While she was driving, her phone ___.", options: ["rang", "was ringing", "rings"], answer: 0, explain: "Acción corta que interrumpe: pasado simple, rang." },
      { type: "choice", q: "___ you enjoy the film?", options: ["Were", "Did", "Do"], answer: 1, explain: "Pregunta en pasado simple: Did + sujeto + verbo base." },
      { type: "gap", q: "At 10 p.m. we ___ (sleep).", answer: ["were sleeping"], explain: "Acción en progreso en un momento concreto: were sleeping." },
      { type: "gap", q: "She ___ (study) Spanish for three years when she was a student.", answer: ["studied"], explain: "Acción terminada: studied (y → ied)." },
      { type: "choice", q: "What ___ you doing at 7 o'clock yesterday?", options: ["was", "were", "did"], answer: 1, explain: "You → were: What were you doing?" },
      { type: "choice", q: "The sun was shining and the birds ___.", options: ["sang", "were singing", "was singing"], answer: 1, explain: "Descripción de fondo: pasado continuo; birds (plural) → were." },
      { type: "gap", q: "I ___ (see) Maria at the supermarket this morning.", answer: ["saw"], explain: "See es irregular: saw." }
    ]
  },
  {
    id: "present-perfect",
    level: "A2",
    title: { en: "Present perfect", es: "Presente perfecto" },
    theory: [
      {
        title: { en: "Form", es: "Forma" },
        text: {
          en: "have / has + past participle (worked, seen, been, done...).",
          es: "have / has + participio pasado (worked, seen, been, done...)."
        },
        examples: ["I have finished my homework.", "She has lost her keys.", "Have you ever been to Paris?"]
      },
      {
        title: { en: "Uses", es: "Usos" },
        text: {
          en: "1) Life experiences, without saying when (ever / never). 2) Recent actions with a result now (just, already, yet). 3) Situations that started in the past and continue now (for / since).",
          es: "1) Experiencias de vida, sin decir cuándo (ever / never). 2) Acciones recientes con un resultado ahora (just, already, yet). 3) Situaciones que empezaron en el pasado y siguen ahora (for / since)."
        },
        examples: ["I've never eaten sushi.", "He's just arrived.", "Have you finished yet?", "We've lived here for ten years.", "She's worked here since 2020."]
      },
      {
        title: { en: "Present perfect or past simple?", es: "¿Presente perfecto o pasado simple?" },
        text: {
          en: "If you say WHEN (yesterday, last week, in 2015, ago), use the past simple. 'For' = a period of time (for two years). 'Since' = a starting point (since Monday).",
          es: "Si dices CUÁNDO (yesterday, last week, in 2015, ago), usa el pasado simple. 'For' = un periodo de tiempo (for two years). 'Since' = un punto de inicio (since Monday)."
        },
        examples: ["I've been to Rome. I went there in 2018.", "I've known her for five years / since 2021."]
      }
    ],
    exercises: [
      { type: "choice", q: "___ you ever ___ to Mexico?", options: ["Did / go", "Have / been", "Has / been"], answer: 1, explain: "Experiencia de vida con ever: Have you ever been...?" },
      { type: "choice", q: "I've lived in this city ___ 2015.", options: ["for", "since", "ago"], answer: 1, explain: "2015 es un punto de inicio: since." },
      { type: "choice", q: "She has worked here ___ six months.", options: ["for", "since", "yet"], answer: 0, explain: "Six months es un periodo: for." },
      { type: "gap", q: "I can't find my phone. I ___ (lose) it.", answer: ["have lost", "'ve lost"], explain: "Resultado ahora: have lost." },
      { type: "gap", q: "He ___ (just / finish) his exam.", answer: ["has just finished", "'s just finished"], explain: "Just va entre has y el participio: has just finished." },
      { type: "choice", q: "We ___ that film last weekend.", options: ["have seen", "saw", "has seen"], answer: 1, explain: "\"Last weekend\" dice cuándo: pasado simple." },
      { type: "choice", q: "Have you done your homework ___?", options: ["already", "yet", "just"], answer: 1, explain: "Yet se usa en preguntas y negaciones, al final de la frase." },
      { type: "gap", q: "They ___ (never / eat) Indian food.", answer: ["have never eaten", "'ve never eaten"], explain: "Experiencia: have never eaten (eat → eaten)." },
      { type: "gap", q: "My sister ___ (already / buy) the tickets.", answer: ["has already bought", "'s already bought"], explain: "Already va entre has y el participio: has already bought." },
      { type: "choice", q: "How long ___ you known your best friend?", options: ["do", "did", "have"], answer: 2, explain: "Situación que continúa: How long have you known...?" }
    ]
  },
  {
    id: "future-forms",
    level: "A2",
    title: { en: "Future: will, going to, present continuous", es: "Futuro: will, going to, presente continuo" },
    theory: [
      {
        title: { en: "will", es: "will" },
        text: {
          en: "Decisions made at the moment of speaking, predictions based on opinion, promises and offers.",
          es: "Decisiones tomadas en el momento de hablar, predicciones basadas en opinión, promesas y ofrecimientos."
        },
        examples: ["It's cold. I'll close the window.", "I think it will rain tomorrow.", "I'll help you with your bags."]
      },
      {
        title: { en: "be going to", es: "be going to" },
        text: {
          en: "Plans and intentions decided before speaking, and predictions based on what we can see now.",
          es: "Planes e intenciones decididos antes de hablar, y predicciones basadas en lo que vemos ahora."
        },
        examples: ["I'm going to study medicine.", "Look at those clouds! It's going to rain."]
      },
      {
        title: { en: "Present continuous for arrangements", es: "Presente continuo para citas y planes fijos" },
        text: {
          en: "Fixed arrangements with a time and place, often with other people.",
          es: "Planes fijos con hora y lugar, normalmente con otras personas."
        },
        examples: ["I'm seeing the dentist on Friday.", "We're flying to Madrid tomorrow morning."]
      }
    ],
    exercises: [
      { type: "choice", q: "\"The phone is ringing.\" \"OK, I ___ answer it.\"", options: ["will", "am going to", "am"], answer: 0, explain: "Decisión en el momento: will." },
      { type: "choice", q: "Be careful! You ___ fall!", options: ["will", "are going to", "fall"], answer: 1, explain: "Predicción basada en lo que vemos: going to." },
      { type: "choice", q: "I ___ my grandparents next Sunday. It's all arranged.", options: ["visit", "will visit", "am visiting"], answer: 2, explain: "Plan fijo y organizado: presente continuo." },
      { type: "gap", q: "Next year I ___ (going to / learn) to drive. (usa going to)", answer: ["am going to learn", "'m going to learn"], explain: "Intención: I am going to learn." },
      { type: "choice", q: "I promise I ___ tell anyone.", options: ["won't", "am not going", "don't"], answer: 0, explain: "Promesa: will / won't." },
      { type: "choice", q: "In 2050 people probably ___ on the Moon.", options: ["are living", "will live", "live"], answer: 1, explain: "Predicción basada en opinión: will." },
      { type: "gap", q: "She has bought paint. She ___ (going to / paint) her room. (usa going to)", answer: ["is going to paint", "'s going to paint"], explain: "Plan decidido antes: is going to paint." },
      { type: "choice", q: "\"I'm hungry.\" \"I ___ make you a sandwich.\"", options: ["am making", "'ll", "am going to"], answer: 1, explain: "Ofrecimiento en el momento: I'll." }
    ]
  },
  {
    id: "comparatives-superlatives",
    level: "A2",
    title: { en: "Comparatives and superlatives", es: "Comparativos y superlativos" },
    theory: [
      {
        title: { en: "Short adjectives", es: "Adjetivos cortos" },
        text: {
          en: "One syllable: add -er / -est (tall → taller → the tallest). Ending in -y: change to -ier / -iest (happy → happier → the happiest). One vowel + one consonant: double the consonant (big → bigger → the biggest).",
          es: "Una sílaba: añade -er / -est (tall → taller → the tallest). Terminados en -y: cambian a -ier / -iest (happy → happier → the happiest). Una vocal + una consonante: se dobla la consonante (big → bigger → the biggest)."
        },
        examples: ["My brother is taller than me.", "This is the biggest room in the house."]
      },
      {
        title: { en: "Long adjectives", es: "Adjetivos largos" },
        text: {
          en: "Two or more syllables (not ending in -y): more / the most (expensive → more expensive → the most expensive).",
          es: "Dos o más sílabas (que no terminan en -y): more / the most (expensive → more expensive → the most expensive)."
        },
        examples: ["Gold is more expensive than silver.", "It's the most beautiful beach in Spain."]
      },
      {
        title: { en: "Irregular and other structures", es: "Irregulares y otras estructuras" },
        text: {
          en: "good → better → the best; bad → worse → the worst; far → further → the furthest. Equality: as ... as. Negative: not as ... as.",
          es: "good → better → the best; bad → worse → the worst; far → further → the furthest. Igualdad: as ... as. Negativo: not as ... as."
        },
        examples: ["Today is better than yesterday.", "She's as tall as her mother.", "This film isn't as good as the book."]
      }
    ],
    exercises: [
      { type: "gap", q: "A car is ___ (fast) than a bicycle.", answer: ["faster"], explain: "Adjetivo corto: faster." },
      { type: "gap", q: "Mount Everest is ___ (high) mountain in the world.", answer: ["the highest"], explain: "Superlativo: the highest." },
      { type: "choice", q: "This exercise is ___ than the last one.", options: ["more easy", "easier", "easyer"], answer: 1, explain: "Easy termina en -y: easier." },
      { type: "choice", q: "It's ___ film I've ever seen.", options: ["the worst", "the baddest", "worse"], answer: 0, explain: "Bad es irregular: worse / the worst." },
      { type: "gap", q: "Learning Chinese is ___ (difficult) than learning English.", answer: ["more difficult"], explain: "Adjetivo largo: more difficult." },
      { type: "choice", q: "My house is ___ big ___ yours.", options: ["as / than", "as / as", "more / as"], answer: 1, explain: "Igualdad: as big as." },
      { type: "gap", q: "Summer is ___ (hot) than spring.", answer: ["hotter"], explain: "Hot: vocal + consonante → se dobla: hotter." },
      { type: "choice", q: "She is ___ student in the class.", options: ["the better", "the best", "best"], answer: 1, explain: "Good → the best." },
      { type: "gap", q: "This is ___ (interesting) book on the list.", answer: ["the most interesting"], explain: "Superlativo de adjetivo largo: the most interesting." }
    ]
  },
  {
    id: "quantifiers",
    level: "A2",
    title: { en: "Some, any, much, many, a few, a little", es: "Some, any, much, many, a few, a little" },
    theory: [
      {
        title: { en: "Countable and uncountable", es: "Contables e incontables" },
        text: {
          en: "Countable nouns have a plural (apples, chairs). Uncountable nouns have no plural (water, money, information, bread).",
          es: "Los sustantivos contables tienen plural (apples, chairs). Los incontables no tienen plural (water, money, information, bread)."
        },
        examples: ["two apples", "some water (NOT two waters)"]
      },
      {
        title: { en: "some / any", es: "some / any" },
        text: {
          en: "some: positive sentences and offers/requests. any: negatives and questions.",
          es: "some: frases afirmativas y ofrecimientos/peticiones. any: negaciones y preguntas."
        },
        examples: ["There are some eggs.", "Would you like some tea?", "We don't have any milk.", "Are there any questions?"]
      },
      {
        title: { en: "much / many / a lot of / a few / a little", es: "much / many / a lot of / a few / a little" },
        text: {
          en: "many + countable, much + uncountable (mainly in questions and negatives). a lot of: both. a few + countable, a little + uncountable (= a small quantity).",
          es: "many + contable, much + incontable (sobre todo en preguntas y negaciones). a lot of: ambos. a few + contable, a little + incontable (= una cantidad pequeña)."
        },
        examples: ["How many brothers have you got?", "I don't have much time.", "She has a lot of friends.", "I've got a few ideas.", "Add a little salt."]
      }
    ],
    exercises: [
      { type: "choice", q: "There isn't ___ sugar in my coffee.", options: ["some", "any", "many"], answer: 1, explain: "Negación: any." },
      { type: "choice", q: "How ___ people came to the party?", options: ["much", "many", "little"], answer: 1, explain: "People es contable: many." },
      { type: "choice", q: "How ___ money do you need?", options: ["much", "many", "few"], answer: 0, explain: "Money es incontable: much." },
      { type: "choice", q: "Would you like ___ cake?", options: ["any", "some", "many"], answer: 1, explain: "Ofrecimiento: some." },
      { type: "choice", q: "I have ___ friends in London, maybe three or four.", options: ["a few", "a little", "much"], answer: 0, explain: "Friends es contable y es poca cantidad: a few." },
      { type: "choice", q: "Can I have ___ milk in my tea, please?", options: ["a few", "a little", "many"], answer: 1, explain: "Milk es incontable: a little." },
      { type: "gap", q: "Are there ___ shops near here?", answer: ["any"], explain: "Pregunta: any." },
      { type: "choice", q: "She drinks ___ water every day.", options: ["a lot of", "many", "a few"], answer: 0, explain: "Frase afirmativa con incontable: a lot of." }
    ]
  },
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
  }
];
