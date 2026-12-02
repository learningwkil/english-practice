/*
  LECTURAS / READING — nivel B1
  -------------------------------
  Cada lectura tiene:
    id, level, title, text (lista de párrafos),
    glossary  -> palabras difíciles: { en, es }
    questions -> preguntas de opción múltiple: { q, options, answer, explain }
                 (answer = posición de la opción correcta, empezando en 0)
*/
window.READING = (window.READING || []).concat([
  {
    id: "social-media", level: "B1",
    title: "Are we addicted to our phones?",
    text: [
      "According to recent studies, the average teenager spends more than seven hours a day looking at a screen. Many young people check their phones as soon as they wake up and it is often the last thing they look at before they go to sleep.",
      "Experts say that this can have negative effects. Using a phone late at night makes it harder to fall asleep, because the blue light from the screen tells our brain that it is still daytime. Some studies have also shown that spending too much time on social media can make people feel anxious or lonely, especially when they compare their lives with the 'perfect' lives they see online.",
      "However, technology is not all bad. Social media helps people to stay in touch with friends and family who live far away, and the internet gives us access to an enormous amount of information. The key, experts say, is balance. They recommend simple rules, such as not using phones during meals, turning off notifications, and leaving the phone outside the bedroom at night.",
      "Lucy, a 16-year-old student from Bristol, decided to try a 'digital detox' for one week. \"The first two days were really difficult,\" she says. \"I kept reaching for my phone. But by the end of the week I was sleeping better and I had read a whole book. Now I only use social media for one hour a day.\""
    ],
    glossary: [
      { en: "average", es: "medio / promedio" },
      { en: "to fall asleep", es: "quedarse dormido" },
      { en: "lonely", es: "solo / solitario" },
      { en: "to stay in touch", es: "mantener el contacto" },
      { en: "balance", es: "equilibrio" },
      { en: "to reach for", es: "alargar la mano para coger" }
    ],
    questions: [
      { q: "How long does the average teenager spend looking at a screen?", options: ["About four hours a day", "More than seven hours a day", "One hour a day"], answer: 1, explain: "\"...more than seven hours a day looking at a screen.\"" },
      { q: "Why is it difficult to sleep after using a phone?", options: ["Because of the noise", "Because the blue light confuses the brain", "Because people feel lonely"], answer: 1, explain: "\"...the blue light from the screen tells our brain that it is still daytime.\"" },
      { q: "According to the text, what is a positive side of social media?", options: ["It helps you sleep", "It helps you stay in touch with people far away", "It makes you feel perfect"], answer: 1, explain: "\"Social media helps people to stay in touch with friends and family who live far away.\"" },
      { q: "Which rule is NOT mentioned by the experts?", options: ["No phones during meals", "Turn off notifications", "Delete all social media apps"], answer: 2, explain: "Los expertos hablan de equilibrio, no de borrar las aplicaciones." },
      { q: "How did Lucy feel at the beginning of her detox?", options: ["It was easy", "It was really difficult", "She was bored"], answer: 1, explain: "\"The first two days were really difficult.\"" },
      { q: "What is the main idea of the text?", options: ["Phones should be banned for teenagers", "Technology is useful but we need balance", "Reading books is better than using phones"], answer: 1, explain: "\"The key, experts say, is balance.\"" }
    ]
  },
  {
    id: "volunteering", level: "B1",
    title: "Why I became a volunteer",
    text: [
      "Two years ago, I was working in an office and I felt that something was missing in my life. I had a good salary and a nice flat, but I wasn't happy. One day, a friend told me about a local organisation that helps elderly people who live alone. They were looking for volunteers to visit them once a week.",
      "I wasn't sure at first. I didn't think I had enough time, and I was worried that I wouldn't know what to say. But I decided to give it a try. My first visit was to Margaret, an 87-year-old woman who had been a teacher. She told me amazing stories about her life, and by the end of the afternoon we were laughing like old friends.",
      "Since then, I have visited Margaret every Thursday. Sometimes we go for a short walk in the park, sometimes we just have tea and chat. I have learnt so much from her, and she says that my visits are the best part of her week.",
      "If you are thinking about volunteering, my advice is simple: do it! You don't need special skills, just a little time and an open mind. You will probably get more than you give."
    ],
    glossary: [
      { en: "missing", es: "que falta" },
      { en: "elderly people", es: "personas mayores" },
      { en: "to give it a try", es: "intentarlo / probarlo" },
      { en: "to chat", es: "charlar" },
      { en: "an open mind", es: "una mente abierta" }
    ],
    questions: [
      { q: "Why did the writer start volunteering?", options: ["Because he/she lost the job", "Because something was missing in his/her life", "Because Margaret asked for help"], answer: 1, explain: "\"I felt that something was missing in my life.\"" },
      { q: "What was the writer worried about at first?", options: ["Not knowing what to say", "Margaret's health", "The cost"], answer: 0, explain: "\"I was worried that I wouldn't know what to say.\"" },
      { q: "What was Margaret's job?", options: ["A nurse", "A teacher", "A writer"], answer: 1, explain: "\"...who had been a teacher.\"" },
      { q: "How often does the writer visit Margaret?", options: ["Every day", "Once a month", "Every Thursday"], answer: 2, explain: "\"I have visited Margaret every Thursday.\"" },
      { q: "According to the writer, what do you need to be a volunteer?", options: ["Special skills", "A little time and an open mind", "A lot of money"], answer: 1, explain: "\"You don't need special skills, just a little time and an open mind.\"" }
    ]
  },
  {
    id: "fast-fashion", level: "B1",
    title: "The hidden cost of cheap clothes",
    text: [
      "Today we buy more clothes than ever before. Shops change their collections every few weeks, and prices are so low that many people buy a T-shirt, wear it two or three times and then throw it away. This is called 'fast fashion'.",
      "But cheap clothes have a high cost for the planet. The fashion industry produces around 10% of the world's carbon emissions, and it uses huge amounts of water: making a single pair of jeans can need more than 7,000 litres. Most clothes are made with plastic-based materials like polyester, which can take hundreds of years to break down.",
      "There are also human costs. Many clothes are made in factories where workers are paid very little and work long hours in dangerous conditions.",
      "So what can we do? Experts suggest buying fewer but better-quality clothes, repairing things instead of throwing them away, and buying second-hand. Swapping clothes with friends is another fun and free option. As one designer said: \"The most sustainable piece of clothing is the one that is already in your wardrobe.\""
    ],
    glossary: [
      { en: "carbon emissions", es: "emisiones de carbono" },
      { en: "to break down", es: "descomponerse" },
      { en: "second-hand", es: "de segunda mano" },
      { en: "to swap", es: "intercambiar" },
      { en: "wardrobe", es: "armario / vestuario" }
    ],
    questions: [
      { q: "What is 'fast fashion'?", options: ["Clothes for sport", "Buying cheap clothes and throwing them away quickly", "Clothes that are made by hand"], answer: 1, explain: "El primer párrafo lo define." },
      { q: "How much water can a pair of jeans need?", options: ["70 litres", "700 litres", "More than 7,000 litres"], answer: 2, explain: "\"...can need more than 7,000 litres.\"" },
      { q: "What is the problem with polyester?", options: ["It is expensive", "It takes a very long time to break down", "It is uncomfortable"], answer: 1, explain: "\"...can take hundreds of years to break down.\"" },
      { q: "Which is NOT a suggestion in the text?", options: ["Repair your clothes", "Buy second-hand", "Buy a new outfit every month"], answer: 2, explain: "Comprar ropa nueva cada mes es lo contrario de lo que se recomienda." },
      { q: "What does the designer's quote mean?", options: ["Old clothes are ugly", "The best option is to use the clothes you already have", "You should buy a new wardrobe"], answer: 1, explain: "La prenda más sostenible es la que ya tienes." }
    ]
  },
]);
