/*
  LECTURAS / READING — nivel A1
  -----------------------------
  Cada lectura tiene: id, level, title, text (lista de párrafos),
    glossary  -> palabras difíciles: { en, es }
    questions -> { q, options, answer, explain }  (answer = posición de la correcta, empezando en 0)
*/
window.READING = (window.READING || []).concat([
  {
    id: "hello-im-sam", level: "A1",
    title: "Hello, I'm Sam",
    text: [
      "Hello! My name is Sam. I'm twelve years old. I'm from Canada, but now I live in Spain. I'm a student at a big school in Madrid.",
      "I've got a brother and a sister. My brother is fifteen and my sister is seven. My father is a doctor and my mother is a teacher.",
      "I like football and music. I play football on Saturdays with my friends. I can play the guitar too. What about you?"
    ],
    glossary: [
      { en: "student", es: "estudiante" },
      { en: "brother / sister", es: "hermano / hermana" },
      { en: "friends", es: "amigos" },
      { en: "guitar", es: "guitarra" }
    ],
    questions: [
      { q: "How old is Sam?", options: ["Seven", "Twelve", "Fifteen"], answer: 1, explain: "\"I'm twelve years old.\"" },
      { q: "Where is Sam from?", options: ["Spain", "Canada", "Madrid"], answer: 1, explain: "\"I'm from Canada.\"" },
      { q: "What is Sam's father?", options: ["A teacher", "A student", "A doctor"], answer: 2, explain: "\"My father is a doctor.\"" },
      { q: "When does Sam play football?", options: ["On Saturdays", "On Sundays", "Every day"], answer: 0, explain: "\"I play football on Saturdays.\"" },
      { q: "What instrument can Sam play?", options: ["The piano", "The guitar", "The drums"], answer: 1, explain: "\"I can play the guitar too.\"" }
    ]
  },
  {
    id: "my-family-house", level: "A1",
    title: "My house and my family",
    text: [
      "I live in a small house with my family. There are five people in my family: my mum, my dad, my two brothers and me. We have a dog too. His name is Max.",
      "Our house has two floors. Downstairs there is a kitchen, a living room and a small garden. Upstairs there are three bedrooms and a bathroom. My bedroom is blue and it has a big window.",
      "In the evening we eat dinner together in the kitchen. After dinner, we watch TV in the living room. I love my family and my home!"
    ],
    glossary: [
      { en: "floor", es: "piso / planta" },
      { en: "downstairs", es: "abajo / en la planta baja" },
      { en: "upstairs", es: "arriba / en la planta de arriba" },
      { en: "together", es: "juntos" }
    ],
    questions: [
      { q: "How many people are there in the family?", options: ["Three", "Four", "Five"], answer: 2, explain: "\"There are five people in my family.\"" },
      { q: "What is the dog's name?", options: ["Max", "Sam", "Rex"], answer: 0, explain: "\"His name is Max.\"" },
      { q: "Where is the kitchen?", options: ["Upstairs", "Downstairs", "In the garden"], answer: 1, explain: "\"Downstairs there is a kitchen, a living room...\"" },
      { q: "What colour is the writer's bedroom?", options: ["Green", "Red", "Blue"], answer: 2, explain: "\"My bedroom is blue.\"" },
      { q: "What do they do after dinner?", options: ["They watch TV", "They play football", "They go to bed"], answer: 0, explain: "\"After dinner, we watch TV in the living room.\"" }
    ]
  },
  {
    id: "a-day-in-my-life", level: "A1",
    title: "A day in my life",
    text: [
      "I get up at seven o'clock every day. I take a shower and I have breakfast with my family. I usually eat bread with cheese and I drink milk.",
      "I go to school by bus at eight. My classes start at half past eight. I study English, maths, science and music. I have lunch at school at one o'clock.",
      "After school I do my homework and then I play with my friends in the park. I have dinner at eight and I go to bed at ten. I love my day!"
    ],
    glossary: [
      { en: "every day", es: "todos los días" },
      { en: "by bus", es: "en autobús" },
      { en: "half past eight", es: "las ocho y media" },
      { en: "homework", es: "deberes / tarea" }
    ],
    questions: [
      { q: "What time does the writer get up?", options: ["At six", "At seven", "At eight"], answer: 1, explain: "\"I get up at seven o'clock.\"" },
      { q: "How does he/she go to school?", options: ["By bus", "On foot", "By car"], answer: 0, explain: "\"I go to school by bus.\"" },
      { q: "Where does the writer have lunch?", options: ["At home", "At school", "In the park"], answer: 1, explain: "\"I have lunch at school at one o'clock.\"" },
      { q: "What does the writer do after school?", options: ["Goes to bed", "Plays video games", "Does homework and plays in the park"], answer: 2, explain: "\"I do my homework and then I play with my friends in the park.\"" },
      { q: "What time does the writer go to bed?", options: ["At ten", "At eight", "At nine"], answer: 0, explain: "\"I go to bed at ten.\"" }
    ]
  },
  {
    id: "the-weather-today", level: "A1",
    title: "What's the weather like?",
    text: [
      "Today is Monday. It's a sunny and warm day in Lima. The sky is blue and there are no clouds. People are walking in the park and children are playing.",
      "In my country the weather is different in every region. It is hot and sunny on the coast, and it is cold in the mountains. In the jungle it is hot and it rains a lot.",
      "My favourite season is summer because I can go to the beach with my friends. What is your favourite season?"
    ],
    glossary: [
      { en: "sky", es: "cielo" },
      { en: "clouds", es: "nubes" },
      { en: "coast", es: "costa" },
      { en: "jungle", es: "selva" },
      { en: "different", es: "diferente" }
    ],
    questions: [
      { q: "What's the weather like today?", options: ["Sunny and warm", "Rainy and cold", "Cloudy"], answer: 0, explain: "\"It's a sunny and warm day.\"" },
      { q: "Where is it cold?", options: ["On the coast", "In the mountains", "In the jungle"], answer: 1, explain: "\"It is cold in the mountains.\"" },
      { q: "What is the weather like in the jungle?", options: ["Cold and dry", "Hot and rainy", "Snowy"], answer: 1, explain: "\"In the jungle it is hot and it rains a lot.\"" },
      { q: "What is the writer's favourite season?", options: ["Winter", "Spring", "Summer"], answer: 2, explain: "\"My favourite season is summer.\"" }
    ]
  }
]);
