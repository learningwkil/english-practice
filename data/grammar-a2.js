/*
  GRAMÁTICA / GRAMMAR — nivel A2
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
    id: "adverbs-manner",
    level: "A2",
    title: { en: "Adjectives and adverbs", es: "Adjetivos y adverbios de modo" },
    theory: [
      {
        title: { en: "Form", es: "Formación" },
        text: {
          en: "An adjective describes a noun (a quick answer). An adverb describes a verb (She answers quickly). Most adverbs: adjective + -ly (slow → slowly, careful → carefully). Consonant + y → ily (easy → easily). Irregular: good → well. Same form: fast, hard, late, early.",
          es: "Un adjetivo describe un nombre (a quick answer). Un adverbio describe un verbo (She answers quickly). La mayoría: adjetivo + -ly (slow → slowly, careful → carefully). Consonante + y → ily (easy → easily). Irregular: good → well. Igual que el adjetivo: fast, hard, late, early."
        },
        examples: ["He is a careful driver. He drives carefully.", "She is a good singer. She sings well.", "It's a fast car. It goes fast.", "I work hard."]
      }
    ],
    exercises: [
      { type: "choice", q: "She speaks English very ___.", options: ["good", "well", "goodly"], answer: 1, explain: "Adverbio de good: well." },
      { type: "choice", q: "He is a ___ driver.", options: ["careful", "carefully", "care"], answer: 0, explain: "Describe un nombre (driver): adjetivo careful." },
      { type: "gap", q: "They ran ___. (quick)", answer: ["quickly"], explain: "Adverbio: quick + ly = quickly." },
      { type: "gap", q: "Drive ___! (careful)", answer: ["carefully"], explain: "Adverbio de modo: carefully." },
      { type: "gap", q: "He is a fast runner. He runs ___.", answer: ["fast"], explain: "Fast tiene la misma forma como adjetivo y adverbio." },
      { type: "gap", q: "The test was easy. I did it ___. (easy)", answer: ["easily"], explain: "Consonante + y → ily: easily." },
      { type: "choice", q: "She works very ___. She never stops.", options: ["hard", "hardly", "harder"], answer: 0, explain: "Hard es adverbio (trabaja mucho). Hardly significa 'casi nunca'." },
      { type: "choice", q: "The children are playing ___.", options: ["happy", "happily", "happyly"], answer: 1, explain: "Happy → happily." }
    ]
  },
  {
    id: "too-enough",
    level: "A2",
    title: { en: "Too, enough, too much / many", es: "Too, enough, too much / many" },
    theory: [
      {
        title: { en: "Meaning and position", es: "Significado y posición" },
        text: {
          en: "too + adjective = more than we want (too hot). adjective + enough = as much as we need (old enough). enough + noun (enough money). too much + uncountable, too many + countable.",
          es: "too + adjetivo = más de lo deseado (too hot, demasiado caliente). adjetivo + enough = suficiente (old enough). enough + nombre (enough money). too much + incontable, too many + contable."
        },
        examples: ["It's too cold to swim.", "She isn't old enough to drive.", "We haven't got enough chairs.", "There are too many people."]
      }
    ],
    exercises: [
      { type: "choice", q: "It's ___ cold to swim today.", options: ["too", "enough", "very much"], answer: 0, explain: "Demasiado frío: too cold." },
      { type: "gap", q: "She isn't ___ to drive. She's only 15. (old)", answer: ["old enough"], explain: "adjetivo + enough: old enough." },
      { type: "choice", q: "There are ___ people in the room. I can't move.", options: ["too much", "too many", "enough"], answer: 1, explain: "People es contable: too many." },
      { type: "gap", q: "We haven't got ___ money to buy a car.", answer: ["enough"], explain: "enough + nombre: enough money." },
      { type: "choice", q: "This soup is ___ salty. I can't eat it.", options: ["too", "enough", "many"], answer: 0, explain: "Demasiado salada: too salty." },
      { type: "gap", q: "He's tall ___ to play basketball.", answer: ["enough"], explain: "adjetivo + enough: tall enough." },
      { type: "choice", q: "I drank ___ coffee. Now I can't sleep.", options: ["too many", "too much", "enough"], answer: 1, explain: "Coffee es incontable: too much." },
      { type: "choice", q: "The suitcase is ___ heavy. I can't lift it.", options: ["too", "enough", "much"], answer: 0, explain: "Demasiado pesada: too heavy." }
    ]
  },
  {
    id: "verb-patterns",
    level: "A2",
    title: { en: "Verb + -ing or to + verb", es: "Verbo + -ing o to + verbo" },
    theory: [
      {
        title: { en: "Verb + -ing", es: "Verbo + -ing" },
        text: {
          en: "After like, love, enjoy, hate, don't mind, finish, stop and practise we normally use the -ing form.",
          es: "Después de like, love, enjoy, hate, don't mind, finish, stop y practise normalmente usamos la forma -ing."
        },
        examples: ["I enjoy listening to music.", "She loves swimming.", "We finished doing our homework."]
      },
      {
        title: { en: "Verb + to + base verb", es: "Verbo + to + verbo base" },
        text: {
          en: "After want, need, hope, decide, plan, learn, would like and promise we use to + base verb.",
          es: "Después de want, need, hope, decide, plan, learn, would like y promise usamos to + verbo base."
        },
        examples: ["I want to learn English.", "He decided to buy a car.", "I'd like to have a coffee.", "They hope to travel to Japan."]
      }
    ],
    exercises: [
      { type: "choice", q: "I enjoy ___ to music.", options: ["listening", "to listen", "listen"], answer: 0, explain: "enjoy + -ing: listening." },
      { type: "choice", q: "She wants ___ a doctor.", options: ["being", "to be", "be"], answer: 1, explain: "want + to + verbo: to be." },
      { type: "choice", q: "He decided ___ a new car.", options: ["buying", "to buy", "buy"], answer: 1, explain: "decide + to + verbo: to buy." },
      { type: "gap", q: "We finished ___ (do) our homework.", answer: ["doing"], explain: "finish + -ing: doing." },
      { type: "gap", q: "I hope ___ (see) you soon.", answer: ["to see"], explain: "hope + to + verbo: to see." },
      { type: "gap", q: "My dad enjoys ___ (cook).", answer: ["cooking"], explain: "enjoy + -ing: cooking." },
      { type: "choice", q: "I'd like ___ a coffee, please.", options: ["having", "to have", "have"], answer: 1, explain: "would like + to + verbo: to have." },
      { type: "choice", q: "She hates ___ in the rain.", options: ["walking", "to walked", "walk"], answer: 0, explain: "hate + -ing: walking." }
    ]
  },
  {
    id: "linkers",
    level: "A2",
    title: { en: "Linking words: and, but, or, because, so, although", es: "Conectores: and, but, or, because, so, although" },
    theory: [
      {
        title: { en: "Which linker?", es: "¿Qué conector usar?" },
        text: {
          en: "and = adds information. but = contrast. or = choice. because = reason (answers 'why?'). so = result. although = contrast ('even if'). before / after / when = time.",
          es: "and = suma información. but = contraste. or = elección. because = causa (responde a 'why?'). so = consecuencia. although = contraste ('aunque'). before / after / when = tiempo."
        },
        examples: ["I was tired, so I went to bed early.", "I went to bed early because I was tired.", "I like tea but I don't like coffee.", "Although it was raining, we went out."]
      }
    ],
    exercises: [
      { type: "choice", q: "I was tired, ___ I went to bed early.", options: ["so", "because", "but"], answer: 0, explain: "Estaba cansado (causa) → fui a la cama (consecuencia): so." },
      { type: "choice", q: "I went to bed early ___ I was tired.", options: ["so", "because", "or"], answer: 1, explain: "Explica la razón: because." },
      { type: "gap", q: "I like tea ___ I don't like coffee.", answer: ["but"], explain: "Contraste: but." },
      { type: "gap", q: "Do you want tea ___ coffee?", answer: ["or"], explain: "Elección: or." },
      { type: "gap", q: "___ it was raining, we went out. (Aunque...)", answer: ["Although"], explain: "Contraste: Although." },
      { type: "choice", q: "Wash your hands ___ you eat.", options: ["before", "because", "so"], answer: 0, explain: "Antes de comer: before." },
      { type: "choice", q: "She was happy ___ she passed the exam.", options: ["because", "so", "but"], answer: 0, explain: "Razón de su felicidad: because." },
      { type: "gap", q: "He studied hard, ___ he passed the test. (consecuencia)", answer: ["so"], explain: "Consecuencia: so." }
    ]
  },
  {
    id: "indefinite-pronouns",
    level: "A2",
    title: { en: "Something, anything, nothing, everyone...", es: "Something, anything, nothing, everyone..." },
    theory: [
      {
        title: { en: "Words with some-, any-, no-, every-", es: "Palabras con some-, any-, no-, every-" },
        text: {
          en: "some- in positive sentences and offers (something, someone, somewhere). any- in negatives and questions (anything, anyone, anywhere). no- = nothing, no one, nowhere (the verb is positive!). every- = all (everything, everyone, everywhere).",
          es: "some- en afirmativas y ofrecimientos (something, someone, somewhere). any- en negativas y preguntas (anything, anyone, anywhere). no- = nothing, no one, nowhere (¡el verbo va en afirmativo!). every- = todo (everything, everyone, everywhere)."
        },
        examples: ["I want something to eat.", "I can't find my keys anywhere.", "There is nothing in the fridge.", "Everyone likes pizza."]
      }
    ],
    exercises: [
      { type: "choice", q: "I'm hungry. I want ___ to eat.", options: ["something", "anything", "nothing"], answer: 0, explain: "Frase afirmativa: something." },
      { type: "gap", q: "I can't find my keys ___.", answer: ["anywhere"], explain: "Negación: anywhere." },
      { type: "choice", q: "There isn't ___ in the fridge.", options: ["anything", "something", "everything"], answer: 0, explain: "Con isn't (negativo): anything." },
      { type: "gap", q: "___ knows the answer. It's easy! (todos)", answer: ["Everyone", "Everybody"], explain: "Todas las personas: everyone." },
      { type: "gap", q: "I didn't see ___ at the party.", answer: ["anyone", "anybody"], explain: "Negación: anyone." },
      { type: "choice", q: "Would you like ___ to drink?", options: ["something", "anything", "nothing"], answer: 0, explain: "Ofrecimiento: something." },
      { type: "choice", q: "She said ___. She was silent.", options: ["nothing", "anything", "something"], answer: 0, explain: "Estaba en silencio: nothing." },
      { type: "gap", q: "He lives ___ in Spain, I think. (en algún sitio)", answer: ["somewhere"], explain: "Afirmativa: somewhere." }
    ]
  },
  {
    id: "suggestions-requests",
    level: "A2",
    title: { en: "Suggestions, offers and requests", es: "Sugerencias, ofrecimientos y peticiones" },
    theory: [
      {
        title: { en: "Useful expressions", es: "Expresiones útiles" },
        text: {
          en: "Suggestions: Let's + verb · Shall we + verb? · Why don't we + verb? · How about + -ing? Offers: Would you like...? · Can I help you? · I'll... Requests: Can / Could you...? · Could I have...? · I'd like... ('Could' is more polite than 'can').",
          es: "Sugerencias: Let's + verbo · Shall we + verbo? · Why don't we + verbo? · How about + -ing? Ofrecimientos: Would you like...? · Can I help you? · I'll... Peticiones: Can / Could you...? · Could I have...? · I'd like... ('Could' es más educado que 'can')."
        },
        examples: ["Let's go to the cinema.", "Shall we have lunch?", "How about going for a walk?", "Could I have the menu, please?", "Would you like some tea?"]
      }
    ],
    exercises: [
      { type: "choice", q: "___ you like some tea?", options: ["Would", "Do", "Are"], answer: 0, explain: "Ofrecimiento: Would you like...?" },
      { type: "choice", q: "___ we go to the cinema tonight?", options: ["Shall", "Do", "Would"], answer: 0, explain: "Sugerencia: Shall we...?" },
      { type: "choice", q: "Let's ___ a pizza.", options: ["order", "ordering", "to order"], answer: 0, explain: "Let's + verbo base: order." },
      { type: "gap", q: "___ about going for a walk?", answer: ["How"], explain: "How about + -ing." },
      { type: "choice", q: "___ I have the menu, please?", options: ["Could", "Would", "Shall"], answer: 0, explain: "Petición educada: Could I...?" },
      { type: "gap", q: "Why ___ we visit the museum? (negativo, corto)", answer: ["don't"], explain: "Why don't we + verbo: sugerencia." },
      { type: "gap", q: "I'd ___ a table for two, please. (me gustaría)", answer: ["like"], explain: "I'd like = I would like." },
      { type: "choice", q: "___ you open the window, please? It's hot.", options: ["Could", "Would like", "Let's"], answer: 0, explain: "Petición educada: Could you...?" }
    ]
  },
  {
    id: "possessive-pronouns",
    level: "A2",
    title: { en: "Possessive pronouns and whose", es: "Pronombres posesivos y whose" },
    theory: [
      {
        title: { en: "mine, yours, his, hers, ours, theirs", es: "mine, yours, his, hers, ours, theirs" },
        text: {
          en: "A possessive pronoun replaces 'possessive adjective + noun': This is my book = This book is mine. We do not use a noun after it. Whose...? asks about the owner: Whose bag is this? — It's Tom's. / It's his.",
          es: "Un pronombre posesivo sustituye a 'adjetivo posesivo + nombre': This is my book = This book is mine. No lleva nombre detrás. Whose...? pregunta por el dueño: Whose bag is this? — It's Tom's. / It's his."
        },
        examples: ["That phone is mine.", "Is this pen yours?", "These shoes are hers.", "The house on the corner is ours.", "Whose coat is this?"]
      }
    ],
    exercises: [
      { type: "gap", q: "This book is ___. (it's my book)", answer: ["mine"], explain: "Pronombre posesivo de I: mine." },
      { type: "gap", q: "Whose bag is this? It's ___. (it's her bag)", answer: ["hers"], explain: "Pronombre posesivo de she: hers." },
      { type: "choice", q: "These shoes aren't ___. They're my sister's.", options: ["my", "mine", "me"], answer: 1, explain: "Sin nombre después: mine." },
      { type: "choice", q: "Is this pen ___?", options: ["your", "yours", "you"], answer: 1, explain: "Sin nombre después: yours." },
      { type: "choice", q: "___ phone is this?", options: ["Who", "Whose", "Who's"], answer: 1, explain: "Whose pregunta por el dueño." },
      { type: "gap", q: "The house on the corner is ___. (it's our house)", answer: ["ours"], explain: "Pronombre posesivo de we: ours." },
      { type: "choice", q: "Those aren't our keys. They're ___.", options: ["their", "theirs", "them"], answer: 1, explain: "Sin nombre después: theirs." },
      { type: "gap", q: "He's got a new bike. That bike is ___. (his)", answer: ["his"], explain: "Pronombre posesivo de he: his." }
    ]
  }
]);
