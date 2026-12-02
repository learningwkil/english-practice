/*
  VOCABULARIO / VOCABULARY — nivel A2
  -------------------------------------
  Cada tema tiene: id, level, title { en, es }, icon (un emoji)
    words -> { en: "palabra", es: "traducción", ex: "frase de ejemplo" }
  La imagen de cada palabra se pone en data/images.js (o con i: "🐶" en la propia palabra).
  Para añadir una palabra, copia una línea, cámbiala y deja la coma al final.
*/
window.VOCABULARY = (window.VOCABULARY || []).concat([
  {
    id: "travel", level: "A2", icon: "✈️",
    title: { en: "Travel and holidays", es: "Viajes y vacaciones" },
    words: [
      { en: "luggage", es: "equipaje", ex: "I can't find my luggage." },
      { en: "passport", es: "pasaporte", ex: "Don't forget your passport!" },
      { en: "boarding pass", es: "tarjeta de embarque", ex: "Please show your boarding pass." },
      { en: "to book", es: "reservar", ex: "We booked a hotel near the beach." },
      { en: "flight", es: "vuelo", ex: "Our flight was delayed for two hours." },
      { en: "delayed", es: "retrasado", ex: "The train is delayed." },
      { en: "return ticket", es: "billete de ida y vuelta", ex: "A return ticket to Oxford, please." },
      { en: "sightseeing", es: "hacer turismo", ex: "We went sightseeing in Rome." },
      { en: "abroad", es: "en el extranjero", ex: "Have you ever lived abroad?" },
      { en: "suitcase", es: "maleta", ex: "My suitcase is too heavy." },
      { en: "to check in", es: "registrarse / facturar", ex: "You can check in at 2 p.m." },
      { en: "souvenir", es: "recuerdo", ex: "I bought a souvenir for my mum." },
      { en: "trip", es: "viaje (corto)", ex: "We had a great trip to the mountains." },
      { en: "guidebook", es: "guía de viaje", ex: "The guidebook recommends this museum." }
    ]
  },
  {
    id: "work", level: "A2", icon: "💼",
    title: { en: "Work and jobs", es: "Trabajo y empleos" },
    words: [
      { en: "salary", es: "salario", ex: "The salary is good, but the hours are long." },
      { en: "boss", es: "jefe / jefa", ex: "My boss is very friendly." },
      { en: "colleague", es: "compañero de trabajo", ex: "I have lunch with my colleagues." },
      { en: "job interview", es: "entrevista de trabajo", ex: "I have a job interview tomorrow." },
      { en: "to apply for", es: "solicitar (un puesto)", ex: "She applied for a job at the bank." },
      { en: "full-time", es: "a tiempo completo", ex: "He works full-time." },
      { en: "part-time", es: "a tiempo parcial", ex: "I have a part-time job at a café." },
      { en: "to hire", es: "contratar", ex: "The company hired ten new people." },
      { en: "to be fired", es: "ser despedido", ex: "He was fired because he was always late." },
      { en: "experience", es: "experiencia", ex: "Do you have any experience?" },
      { en: "meeting", es: "reunión", ex: "The meeting starts at nine." },
      { en: "deadline", es: "fecha límite", ex: "The deadline is on Friday." },
      { en: "to retire", es: "jubilarse", ex: "My father retired last year." },
      { en: "skills", es: "habilidades", ex: "Good communication skills are important." }
    ]
  },
  {
    id: "health", level: "A2", icon: "🩺",
    title: { en: "Health and the body", es: "Salud y el cuerpo" },
    words: [
      { en: "headache", es: "dolor de cabeza", ex: "I have a terrible headache." },
      { en: "sore throat", es: "dolor de garganta", ex: "She has a sore throat and a cough." },
      { en: "cough", es: "tos", ex: "Take this medicine for your cough." },
      { en: "fever / temperature", es: "fiebre", ex: "The child has a high temperature." },
      { en: "to feel sick", es: "tener náuseas / sentirse mal", ex: "I feel sick after the boat trip." },
      { en: "prescription", es: "receta médica", ex: "The doctor gave me a prescription." },
      { en: "appointment", es: "cita", ex: "I have an appointment with the dentist." },
      { en: "to hurt", es: "doler / hacerse daño", ex: "My back hurts." },
      { en: "injury", es: "lesión", ex: "He can't play because of an injury." },
      { en: "healthy", es: "sano / saludable", ex: "She has a very healthy diet." },
      { en: "to recover", es: "recuperarse", ex: "He recovered quickly after the operation." },
      { en: "pill", es: "pastilla", ex: "Take two pills a day." },
      { en: "to sneeze", es: "estornudar", ex: "I sneeze a lot in spring." }
    ]
  },
  {
    id: "food", level: "A2", icon: "🍲",
    title: { en: "Food and cooking", es: "Comida y cocina" },
    words: [
      { en: "to boil", es: "hervir", ex: "Boil the pasta for ten minutes." },
      { en: "to fry", es: "freír", ex: "Fry the onions in a little oil." },
      { en: "to bake", es: "hornear", ex: "My grandmother bakes bread every Sunday." },
      { en: "recipe", es: "receta (de cocina)", ex: "Can you give me the recipe?" },
      { en: "ingredients", es: "ingredientes", ex: "What ingredients do we need?" },
      { en: "spicy", es: "picante", ex: "Mexican food is often spicy." },
      { en: "tasty", es: "sabroso", ex: "This soup is really tasty." },
      { en: "raw", es: "crudo", ex: "Sushi is made with raw fish." },
      { en: "dessert", es: "postre", ex: "What would you like for dessert?" },
      { en: "the bill", es: "la cuenta", ex: "Can we have the bill, please?" },
      { en: "vegetarian", es: "vegetariano", ex: "Do you have a vegetarian menu?" },
      { en: "to order", es: "pedir (en un restaurante)", ex: "Are you ready to order?" },
      { en: "a slice of", es: "una rebanada / trozo de", ex: "Would you like a slice of cake?" }
    ]
  },
  {
    id: "home", level: "A2", icon: "🏠",
    title: { en: "House and home", es: "La casa y el hogar" },
    words: [
      { en: "flat / apartment", es: "piso / apartamento", ex: "They live in a small flat in the city centre." },
      { en: "neighbour", es: "vecino", ex: "Our neighbours are very noisy." },
      { en: "to rent", es: "alquilar", ex: "We rent our house; we don't own it." },
      { en: "landlord", es: "casero / propietario", ex: "The landlord wants more money." },
      { en: "furniture", es: "muebles", ex: "We need to buy some new furniture." },
      { en: "to do the washing-up", es: "fregar los platos", ex: "It's your turn to do the washing-up." },
      { en: "to tidy up", es: "ordenar", ex: "Please tidy up your room." },
      { en: "stairs", es: "escaleras", ex: "The bathroom is up the stairs." },
      { en: "to move house", es: "mudarse", ex: "We moved house last summer." },
      { en: "garden", es: "jardín", ex: "The children are playing in the garden." },
      { en: "shelf", es: "estantería / balda", ex: "Put the books on the shelf." },
      { en: "cosy", es: "acogedor", ex: "It's a small but cosy room." }
    ]
  },
  {
    id: "shopping", level: "A2", icon: "🛍️",
    title: { en: "Shopping and money", es: "Compras y dinero" },
    words: [
      { en: "price", es: "precio", ex: "What's the price of this jacket?" },
      { en: "cheap", es: "barato", ex: "These shoes are very cheap." },
      { en: "expensive", es: "caro", ex: "That phone is too expensive." },
      { en: "sale", es: "rebajas / oferta", ex: "There is a big sale in January." },
      { en: "discount", es: "descuento", ex: "You get a 20% discount." },
      { en: "to try on", es: "probarse (ropa)", ex: "Can I try on this shirt?" },
      { en: "size", es: "talla / tamaño", ex: "What size are you?" },
      { en: "receipt", es: "recibo / ticket", ex: "Keep the receipt, please." },
      { en: "cash", es: "efectivo", ex: "Do you pay by cash or by card?" },
      { en: "credit card", es: "tarjeta de crédito", ex: "I pay with a credit card." },
      { en: "change", es: "cambio (monedas) / vuelto", ex: "Here is your change." },
      { en: "customer", es: "cliente", ex: "The customer wants a refund." },
      { en: "shopping centre", es: "centro comercial", ex: "We meet at the shopping centre." },
      { en: "to spend", es: "gastar", ex: "I spend too much money on clothes." },
      { en: "to save", es: "ahorrar", ex: "I save money every month." }
    ]
  },
  {
    id: "transport", level: "A2", icon: "🚌",
    title: { en: "Transport", es: "Transporte" },
    words: [
      { en: "bus", es: "autobús", ex: "I go to work by bus." },
      { en: "train", es: "tren", ex: "The train leaves at nine." },
      { en: "plane", es: "avión", ex: "We travel by plane." },
      { en: "taxi", es: "taxi", ex: "Let's take a taxi." },
      { en: "bicycle", es: "bicicleta", ex: "He rides a bicycle to school." },
      { en: "motorbike", es: "moto", ex: "My brother has a motorbike." },
      { en: "underground", es: "metro", ex: "I take the underground every day." },
      { en: "ticket", es: "billete / boleto", ex: "I need a ticket to Madrid." },
      { en: "timetable", es: "horario", ex: "Check the timetable on the wall." },
      { en: "platform", es: "andén", ex: "The train is on platform 3." },
      { en: "airport", es: "aeropuerto", ex: "The airport is far from here." },
      { en: "traffic", es: "tráfico", ex: "There is a lot of traffic today." },
      { en: "to miss", es: "perder (un transporte)", ex: "I missed the bus this morning." },
      { en: "to arrive", es: "llegar", ex: "The train arrives at six." },
      { en: "to leave", es: "salir / partir", ex: "The bus leaves in five minutes." }
    ]
  },
  {
    id: "directions", level: "A2", icon: "🧭",
    title: { en: "Directions", es: "Direcciones" },
    words: [
      { en: "turn left", es: "gira a la izquierda", ex: "Turn left at the bank." },
      { en: "turn right", es: "gira a la derecha", ex: "Turn right at the corner." },
      { en: "go straight on", es: "sigue recto", ex: "Go straight on for 200 metres." },
      { en: "corner", es: "esquina", ex: "The shop is on the corner." },
      { en: "traffic lights", es: "semáforo", ex: "Turn left at the traffic lights." },
      { en: "crossroads", es: "cruce", ex: "Turn right at the crossroads." },
      { en: "roundabout", es: "rotonda", ex: "Take the second exit at the roundabout." },
      { en: "bridge", es: "puente", ex: "Cross the bridge." },
      { en: "opposite", es: "enfrente de", ex: "The post office is opposite the park." },
      { en: "next to", es: "al lado de", ex: "The cafe is next to the bank." },
      { en: "behind", es: "detrás de", ex: "The garden is behind the house." },
      { en: "near", es: "cerca de", ex: "Is there a bank near here?" },
      { en: "far", es: "lejos", ex: "The station isn't far." },
      { en: "map", es: "mapa", ex: "Look at the map." }
    ]
  },
  {
    id: "describing-people", level: "A2", icon: "🧑",
    title: { en: "Describing people", es: "Describir personas" },
    words: [
      { en: "tall", es: "alto", ex: "My brother is very tall." },
      { en: "short", es: "bajo / corto", ex: "She is short with long hair." },
      { en: "slim", es: "delgado", ex: "He is tall and slim." },
      { en: "curly", es: "rizado", ex: "She has curly hair." },
      { en: "straight", es: "liso", ex: "He has straight black hair." },
      { en: "blond", es: "rubio", ex: "My cousin has blond hair." },
      { en: "bald", es: "calvo", ex: "My grandfather is bald." },
      { en: "beard", es: "barba", ex: "My dad has a beard." },
      { en: "friendly", es: "amable / simpático", ex: "My teacher is very friendly." },
      { en: "funny", es: "gracioso", ex: "He is a funny boy." },
      { en: "kind", es: "amable / bondadoso", ex: "She is kind to everyone." },
      { en: "clever", es: "listo / inteligente", ex: "My sister is very clever." },
      { en: "hard-working", es: "trabajador", ex: "He is a hard-working student." },
      { en: "polite", es: "educado / cortés", ex: "Be polite to your teacher." }
    ]
  },
  {
    id: "entertainment", level: "A2", icon: "🎬",
    title: { en: "Entertainment and free time", es: "Ocio y tiempo libre" },
    words: [
      { en: "film / movie", es: "película", ex: "What's your favourite film?" },
      { en: "concert", es: "concierto", ex: "We went to a concert on Saturday." },
      { en: "band", es: "grupo de música", ex: "My favourite band is playing tonight." },
      { en: "show", es: "espectáculo / programa", ex: "I like this TV show." },
      { en: "museum", es: "museo", ex: "We visited a museum on Sunday." },
      { en: "theatre", es: "teatro", ex: "She works in a theatre." },
      { en: "to go out", es: "salir (de fiesta)", ex: "I go out with my friends on Fridays." },
      { en: "party", es: "fiesta", ex: "We are having a party tonight." },
      { en: "to relax", es: "relajarse", ex: "I relax at home after work." },
      { en: "board game", es: "juego de mesa", ex: "We play board games on Sundays." },
      { en: "to take photos", es: "hacer fotos", ex: "She takes photos of everything." },
      { en: "to chat", es: "charlar / chatear", ex: "I chat with friends online." },
      { en: "boring", es: "aburrido", ex: "The film was boring." },
      { en: "exciting", es: "emocionante", ex: "The match was really exciting." }
    ]
  },
  {
    id: "education", level: "A2", icon: "📚",
    title: { en: "Education and studies", es: "Educación y estudios" },
    words: [
      { en: "subject", es: "asignatura", ex: "Maths is my favourite subject." },
      { en: "history", es: "historia", ex: "We study history on Mondays." },
      { en: "science", es: "ciencias", ex: "I like science lessons." },
      { en: "to learn", es: "aprender", ex: "I'm learning English." },
      { en: "to study", es: "estudiar", ex: "I study every evening." },
      { en: "to pass", es: "aprobar", ex: "I passed the exam!" },
      { en: "to fail", es: "suspender", ex: "He failed the test." },
      { en: "mark / grade", es: "nota", ex: "I got a good mark." },
      { en: "exam", es: "examen", ex: "The exam is next week." },
      { en: "university", es: "universidad", ex: "She studies at university." },
      { en: "degree", es: "título universitario", ex: "He has a degree in law." },
      { en: "course", es: "curso", ex: "I'm taking an English course." },
      { en: "to revise", es: "repasar", ex: "I revise before the exam." },
      { en: "to make a mistake", es: "cometer un error", ex: "Everyone makes mistakes." }
    ]
  }
]);
