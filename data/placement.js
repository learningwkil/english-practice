/*
  TEST DE NIVEL / LEVEL TEST
  --------------------------
  Tres etapas: A1 → A2 → B1 (8 preguntas cada una). El estudiante pasa a la siguiente
  etapa solo si alcanza "pass" respuestas correctas.

  Cada pregunta tiene:
    skill  -> "grammar", "vocab" o "reading"
    topic  -> el id del tema de la página que evalúa (así el plan de estudio sabe qué recomendar)
              grammar → id de data/grammar-*.js · vocab → id de data/vocabulary-*.js · reading → id de data/reading-*.js
    q, options, answer (posición de la correcta, empezando en 0)
    text   -> (opcional) un texto que se muestra encima de la pregunta (para las de lectura)
*/
window.PLACEMENT = [
  {
    level: "A1",
    pass: 6,
    questions: [
      { skill: "grammar", topic: "verb-to-be", q: "My sister ___ twelve years old.", options: ["am", "is", "are"], answer: 1 },
      { skill: "grammar", topic: "present-simple-basic", q: "She ___ coffee every morning.", options: ["drink", "drinks", "is drink"], answer: 1 },
      { skill: "grammar", topic: "there-is-are", q: "___ two books on the table.", options: ["There is", "There are", "It is"], answer: 1 },
      { skill: "grammar", topic: "prepositions-place-time", q: "The bank is ___ the school and the post office.", options: ["between", "under", "at"], answer: 0 },
      { skill: "vocab", topic: "opposites", q: "What is the opposite of \"big\"?", options: ["small", "hot", "old"], answer: 0 },
      { skill: "vocab", topic: "family", q: "My mother's mother is my ___.", options: ["aunt", "grandmother", "cousin"], answer: 1 },
      { skill: "reading", topic: "a-day-in-my-life", text: "Tom lives in a small house with his family. He gets up at seven o'clock and goes to school by bus. He likes football and plays every Saturday.", q: "How does Tom go to school?", options: ["On foot", "By bus", "By car"], answer: 1 },
      { skill: "reading", topic: "a-day-in-my-life", text: "Tom lives in a small house with his family. He gets up at seven o'clock and goes to school by bus. He likes football and plays every Saturday.", q: "When does Tom play football?", options: ["Every Sunday", "Every day", "Every Saturday"], answer: 2 }
    ]
  },
  {
    level: "A2",
    pass: 5,
    questions: [
      { skill: "grammar", topic: "past-simple-continuous", q: "I ___ TV when the phone rang.", options: ["watched", "was watching", "watch"], answer: 1 },
      { skill: "grammar", topic: "present-perfect", q: "She has lived here ___ 2015.", options: ["for", "since", "ago"], answer: 1 },
      { skill: "grammar", topic: "comparatives-superlatives", q: "Mount Everest is ___ mountain in the world.", options: ["higher", "the highest", "more high"], answer: 1 },
      { skill: "grammar", topic: "future-forms", q: "We ___ to the cinema tonight. I've already bought the tickets.", options: ["are going", "will go", "went"], answer: 0 },
      { skill: "vocab", topic: "shopping", q: "You can pay with a ___ when you don't have cash.", options: ["credit card", "receipt", "discount"], answer: 0 },
      { skill: "vocab", topic: "transport", q: "The train leaves from ___ 3.", options: ["airport", "platform", "traffic"], answer: 1 },
      { skill: "reading", topic: "weekend-trip", text: "Last weekend, Maria visited her grandparents. She went by train because the bus was too slow. Her grandmother cooked soup and they watched an old film. Maria was tired when she got home, but she was very happy.", q: "Why did Maria take the train?", options: ["The bus was too slow", "It was cheaper", "She doesn't like buses"], answer: 0 },
      { skill: "reading", topic: "weekend-trip", text: "Last weekend, Maria visited her grandparents. She went by train because the bus was too slow. Her grandmother cooked soup and they watched an old film. Maria was tired when she got home, but she was very happy.", q: "How did Maria feel at the end of the day?", options: ["Sad and angry", "Tired but happy", "Bored"], answer: 1 }
    ]
  },
  {
    level: "B1",
    pass: 5,
    questions: [
      { skill: "grammar", topic: "conditionals", q: "If it ___ tomorrow, we will stay at home.", options: ["rains", "will rain", "rained"], answer: 0 },
      { skill: "grammar", topic: "passive", q: "This bridge ___ in 1900.", options: ["built", "was built", "is built"], answer: 1 },
      { skill: "grammar", topic: "used-to", q: "I ___ play the guitar when I was a child, but I stopped.", options: ["used to", "use to", "am used to"], answer: 0 },
      { skill: "grammar", topic: "relative-clauses", q: "The woman ___ lives next door is a doctor.", options: ["who", "which", "where"], answer: 0 },
      { skill: "vocab", topic: "environment", q: "Cars and factories cause air ___.", options: ["drought", "pollution", "recycling"], answer: 1 },
      { skill: "vocab", topic: "phrasal-verbs", q: "I'm really ___ the holidays. I can't wait!", options: ["looking for", "looking after", "looking forward to"], answer: 2 },
      { skill: "reading", topic: "social-media", text: "Many people think that working from home is easy, but it can be difficult. Without a fixed schedule, it is hard to separate work from free time, and some people feel lonely. However, experts say that a clear routine and regular breaks can help.", q: "What is one problem of working from home?", options: ["Salaries are lower", "It is hard to separate work from free time", "Computers are slow"], answer: 1 },
      { skill: "reading", topic: "social-media", text: "Many people think that working from home is easy, but it can be difficult. Without a fixed schedule, it is hard to separate work from free time, and some people feel lonely. However, experts say that a clear routine and regular breaks can help.", q: "What can help, according to experts?", options: ["Working more hours", "A clear routine and regular breaks", "Staying in bed longer"], answer: 1 }
    ]
  }
];
