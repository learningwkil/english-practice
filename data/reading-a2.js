/*
  LECTURAS / READING — nivel A2
  -------------------------------
  Cada lectura tiene:
    id, level, title, text (lista de párrafos),
    glossary  -> palabras difíciles: { en, es }
    questions -> preguntas de opción múltiple: { q, options, answer, explain }
                 (answer = posición de la opción correcta, empezando en 0)
*/
window.READING = (window.READING || []).concat([
  {
    id: "my-new-job", level: "A2",
    title: "My new job",
    text: [
      "Hi, I'm Laura. I'm 24 and I live in Manchester. Last month I started a new job at a small travel agency in the city centre. Before that, I worked in a supermarket for three years, but I didn't like it very much because the hours were long and I never had time for my friends.",
      "Now I work from Monday to Friday, from nine to five. I help customers to plan their holidays. I book flights and hotels, and I give them information about different countries. I love it because I can use my Spanish and French every day.",
      "My colleagues are very friendly. We usually have lunch together in a small café near the office. My boss, Mr Patel, is quite strict, but he is fair. Next month the company is going to send me to Barcelona for a training course. I'm really excited!"
    ],
    glossary: [
      { en: "travel agency", es: "agencia de viajes" },
      { en: "customers", es: "clientes" },
      { en: "strict", es: "estricto" },
      { en: "fair", es: "justo" },
      { en: "training course", es: "curso de formación" }
    ],
    questions: [
      { q: "Where does Laura work now?", options: ["In a supermarket", "In a travel agency", "In a café"], answer: 1, explain: "\"Last month I started a new job at a small travel agency.\"" },
      { q: "Why didn't she like her old job?", options: ["The salary was bad", "Her boss was strict", "The hours were long"], answer: 2, explain: "\"...because the hours were long and I never had time for my friends.\"" },
      { q: "Which languages does she use at work?", options: ["Spanish and French", "Spanish and Italian", "Only English"], answer: 0, explain: "\"I can use my Spanish and French every day.\"" },
      { q: "What is Mr Patel like?", options: ["Lazy and friendly", "Strict but fair", "Very funny"], answer: 1, explain: "\"My boss, Mr Patel, is quite strict, but he is fair.\"" },
      { q: "What is going to happen next month?", options: ["She is going on holiday", "She is changing jobs", "She is going to a training course in Barcelona"], answer: 2, explain: "\"Next month the company is going to send me to Barcelona for a training course.\"" }
    ]
  },
  {
    id: "weekend-trip", level: "A2",
    title: "A weekend in the mountains",
    text: [
      "Last weekend my family and I went to the mountains. We left home early on Saturday morning and drove for three hours. When we arrived, the weather was beautiful: it was sunny and warm.",
      "We stayed in a small wooden cabin next to a lake. On Saturday afternoon we went for a long walk and we saw some deer in the forest. My little brother wanted to swim in the lake, but the water was too cold!",
      "On Sunday it started to rain, so we stayed inside. We played board games, cooked a big lunch and read books next to the fire. In the evening we drove back home. I was tired, but it was one of the best weekends of the year."
    ],
    glossary: [
      { en: "wooden cabin", es: "cabaña de madera" },
      { en: "deer", es: "ciervo(s)" },
      { en: "board games", es: "juegos de mesa" },
      { en: "fire", es: "fuego / chimenea" }
    ],
    questions: [
      { q: "How did they travel to the mountains?", options: ["By train", "By car", "By bus"], answer: 1, explain: "\"We ... drove for three hours.\"" },
      { q: "What was the weather like on Saturday?", options: ["Rainy and cold", "Sunny and warm", "Windy"], answer: 1, explain: "\"It was sunny and warm.\"" },
      { q: "Why didn't the brother swim?", options: ["The water was too cold", "He was tired", "It was raining"], answer: 0, explain: "\"...but the water was too cold!\"" },
      { q: "What did they do on Sunday?", options: ["They walked in the forest", "They swam in the lake", "They stayed inside"], answer: 2, explain: "\"On Sunday it started to rain, so we stayed inside.\"" },
      { q: "How did the writer feel about the weekend?", options: ["It was boring", "It was one of the best of the year", "It was too long"], answer: 1, explain: "\"...it was one of the best weekends of the year.\"" }
    ]
  },
  {
    id: "city-or-country", level: "A2",
    title: "City or countryside?",
    text: [
      "Tom lives in London. He loves the city because there are always lots of things to do. There are cinemas, theatres, museums and restaurants from all over the world. He doesn't have a car because public transport is very good. But London is also expensive, noisy and crowded, and Tom's flat is very small.",
      "His cousin Emma lives in a village in Wales. Her house is bigger than Tom's flat and it has a big garden. The air is cleaner and life is quieter. However, there isn't much to do in the evenings, and she needs a car to go everywhere because there are only two buses a day.",
      "Tom and Emma often argue about which place is better. Maybe the answer is simple: it depends on the person!"
    ],
    glossary: [
      { en: "noisy", es: "ruidoso" },
      { en: "crowded", es: "abarrotado / lleno de gente" },
      { en: "however", es: "sin embargo" },
      { en: "to argue", es: "discutir" }
    ],
    questions: [
      { q: "Why doesn't Tom have a car?", options: ["It's too expensive", "Public transport is very good", "He can't drive"], answer: 1, explain: "\"He doesn't have a car because public transport is very good.\"" },
      { q: "Which is NOT a problem of London, according to the text?", options: ["It's expensive", "It's noisy", "It's boring"], answer: 2, explain: "El texto dice que siempre hay muchas cosas que hacer." },
      { q: "Emma's house is ___ Tom's flat.", options: ["smaller than", "bigger than", "as big as"], answer: 1, explain: "\"Her house is bigger than Tom's flat.\"" },
      { q: "Why does Emma need a car?", options: ["There are very few buses", "She works in London", "She likes driving"], answer: 0, explain: "\"...there are only two buses a day.\"" }
    ]
  },
  {
    id: "shopping-day", level: "A2",
    title: "A day at the shopping centre",
    text: [
      "On Saturday morning, Julia and her best friend Marta went to the new shopping centre in their town. It has more than a hundred shops, a cinema and a big food court. Julia wanted to buy a birthday present for her brother, and Marta needed some new trainers.",
      "First, they went to a sports shop. Marta tried on three pairs of trainers, but they were all too expensive. Then they found a sale in another shop and she bought a pair for only 25 euros. 'What a bargain!' she said.",
      "Julia looked for a present for a long time. In the end she decided to buy a football shirt. She paid by card and the shop assistant gave her a receipt. After shopping, the girls had lunch in the food court and saw a film. They were tired but very happy when they got home."
    ],
    glossary: [
      { en: "trainers", es: "zapatillas deportivas" },
      { en: "bargain", es: "ganga" },
      { en: "sale", es: "rebajas" },
      { en: "shop assistant", es: "dependiente" },
      { en: "receipt", es: "recibo" }
    ],
    questions: [
      { q: "Why did Julia go to the shopping centre?", options: ["To buy a present for her brother", "To buy trainers", "To see a film only"], answer: 0, explain: "\"Julia wanted to buy a birthday present for her brother.\"" },
      { q: "Why didn't Marta buy trainers in the first shop?", options: ["They were too big", "They were too expensive", "She didn't like the colour"], answer: 1, explain: "\"...they were all too expensive.\"" },
      { q: "How much did Marta pay for her trainers?", options: ["25 euros", "52 euros", "100 euros"], answer: 0, explain: "\"...she bought a pair for only 25 euros.\"" },
      { q: "What did Julia buy?", options: ["Trainers", "A football shirt", "A book"], answer: 1, explain: "\"...she decided to buy a football shirt.\"" },
      { q: "What did the girls do after shopping?", options: ["They went home", "They had lunch and saw a film", "They went to the park"], answer: 1, explain: "\"...the girls had lunch in the food court and saw a film.\"" }
    ]
  },
  {
    id: "email-to-a-friend", level: "A2",
    title: "An email to a friend",
    text: [
      "Hi Lucy,",
      "How are you? I'm writing to you from Edinburgh! I'm on holiday here with my parents. We arrived last Tuesday and we're staying in a small hotel near the castle.",
      "The weather isn't very good: it's cold and it rains every afternoon. But we're having a great time. Yesterday we visited the castle and we took lots of photos. Today we're going to a museum and tonight we're going to eat in a traditional Scottish restaurant. I'm going to try haggis!",
      "Next week I'm going to travel to London by train. I'm really looking forward to it. When are you coming to visit me? Write soon!",
      "Love, Carla"
    ],
    glossary: [
      { en: "castle", es: "castillo" },
      { en: "to take photos", es: "hacer fotos" },
      { en: "traditional", es: "tradicional" },
      { en: "to look forward to", es: "tener ganas de" }
    ],
    questions: [
      { q: "Where is Carla?", options: ["In London", "In Edinburgh", "At home"], answer: 1, explain: "\"I'm writing to you from Edinburgh!\"" },
      { q: "Who is she with?", options: ["Her friends", "Her parents", "Her teacher"], answer: 1, explain: "\"...with my parents.\"" },
      { q: "What is the weather like?", options: ["Hot and sunny", "Cold and rainy", "Snowy"], answer: 1, explain: "\"...it's cold and it rains every afternoon.\"" },
      { q: "What did she do yesterday?", options: ["She visited the castle", "She went to a museum", "She travelled to London"], answer: 0, explain: "\"Yesterday we visited the castle.\"" },
      { q: "How is she going to travel to London?", options: ["By plane", "By car", "By train"], answer: 2, explain: "\"I'm going to travel to London by train.\"" }
    ]
  }
]);
