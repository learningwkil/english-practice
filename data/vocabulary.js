/*
  VOCABULARIO / VOCABULARY
  ------------------------
  Cada tema tiene:
    id, level, title { en, es }, icon (un emoji)
    words -> lista de palabras: { en: "palabra", es: "traducción", ex: "frase de ejemplo" }

  Para añadir una palabra, copia una línea, cámbiala y deja la coma al final.
*/
window.VOCABULARY = [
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
    id: "technology", level: "B1", icon: "💻",
    title: { en: "Technology and the internet", es: "Tecnología e internet" },
    words: [
      { en: "to download", es: "descargar", ex: "You can download the app for free." },
      { en: "to upload", es: "subir (archivos)", ex: "I uploaded the photos to the cloud." },
      { en: "password", es: "contraseña", ex: "Never share your password." },
      { en: "to log in", es: "iniciar sesión", ex: "Log in with your email address." },
      { en: "screen", es: "pantalla", ex: "My phone screen is broken." },
      { en: "to charge", es: "cargar (batería)", ex: "I need to charge my phone." },
      { en: "battery", es: "batería", ex: "The battery is almost empty." },
      { en: "device", es: "dispositivo", ex: "You can use the app on any device." },
      { en: "to search for", es: "buscar", ex: "I searched for the information online." },
      { en: "settings", es: "ajustes / configuración", ex: "Change the language in the settings." },
      { en: "to save", es: "guardar", ex: "Don't forget to save your document." },
      { en: "to share", es: "compartir", ex: "She shared the video with her friends." },
      { en: "update", es: "actualización", ex: "There's a new update for your computer." },
      { en: "wireless", es: "inalámbrico", ex: "I bought wireless headphones." }
    ]
  },
  {
    id: "feelings", level: "B1", icon: "😊",
    title: { en: "Feelings and personality", es: "Sentimientos y personalidad" },
    words: [
      { en: "proud", es: "orgulloso", ex: "I'm very proud of you." },
      { en: "upset", es: "disgustado / molesto", ex: "She was upset because she failed the test." },
      { en: "embarrassed", es: "avergonzado", ex: "I was so embarrassed when I fell." },
      { en: "jealous", es: "celoso / envidioso", ex: "He's jealous of his brother's success." },
      { en: "relieved", es: "aliviado", ex: "I was relieved when the exam finished." },
      { en: "anxious", es: "ansioso / preocupado", ex: "She feels anxious before flights." },
      { en: "confident", es: "seguro de sí mismo", ex: "He's a confident speaker." },
      { en: "shy", es: "tímido", ex: "My son is very shy with new people." },
      { en: "reliable", es: "fiable / de confianza", ex: "She's a reliable friend." },
      { en: "lazy", es: "perezoso", ex: "Don't be lazy, do your homework!" },
      { en: "generous", es: "generoso", ex: "It was very generous of you to pay." },
      { en: "bored / boring", es: "aburrido (sentirse) / aburrido (ser)", ex: "I'm bored because the film is boring." },
      { en: "excited", es: "emocionado / ilusionado", ex: "We're excited about the trip." },
      { en: "sensible", es: "sensato (¡no 'sensible'!)", ex: "That's a sensible decision." }
    ]
  },
  {
    id: "environment", level: "B1", icon: "🌍",
    title: { en: "Environment and nature", es: "Medio ambiente y naturaleza" },
    words: [
      { en: "pollution", es: "contaminación", ex: "Air pollution is a problem in big cities." },
      { en: "to recycle", es: "reciclar", ex: "We recycle paper and plastic." },
      { en: "rubbish / waste", es: "basura / residuos", ex: "Don't throw rubbish on the street." },
      { en: "climate change", es: "cambio climático", ex: "Climate change affects everyone." },
      { en: "renewable energy", es: "energía renovable", ex: "Solar power is a renewable energy." },
      { en: "to protect", es: "proteger", ex: "We must protect the forests." },
      { en: "endangered species", es: "especie en peligro de extinción", ex: "The panda is an endangered species." },
      { en: "flood", es: "inundación", ex: "The flood destroyed many houses." },
      { en: "drought", es: "sequía", ex: "There was a long drought last summer." },
      { en: "to waste", es: "desperdiciar", ex: "Don't waste water." },
      { en: "public transport", es: "transporte público", ex: "Use public transport instead of your car." },
      { en: "plastic bag", es: "bolsa de plástico", ex: "Bring your own bag, not a plastic bag." }
    ]
  },
  {
    id: "phrasal-verbs", level: "B1", icon: "🔗",
    title: { en: "Common phrasal verbs", es: "Phrasal verbs comunes" },
    words: [
      { en: "get up", es: "levantarse", ex: "I get up at seven every day." },
      { en: "wake up", es: "despertarse", ex: "I woke up in the middle of the night." },
      { en: "look for", es: "buscar", ex: "I'm looking for my keys." },
      { en: "look after", es: "cuidar", ex: "Can you look after my cat this weekend?" },
      { en: "look forward to", es: "tener ganas de", ex: "I'm looking forward to the holidays." },
      { en: "find out", es: "averiguar / enterarse", ex: "I found out the truth yesterday." },
      { en: "give up", es: "dejar (un hábito) / rendirse", ex: "He gave up smoking last year." },
      { en: "turn on / turn off", es: "encender / apagar", ex: "Turn off the lights, please." },
      { en: "put on", es: "ponerse (ropa)", ex: "Put on your coat, it's cold." },
      { en: "take off", es: "quitarse (ropa) / despegar", ex: "The plane took off at six." },
      { en: "get on with", es: "llevarse bien con", ex: "I get on well with my sister." },
      { en: "run out of", es: "quedarse sin", ex: "We've run out of milk." },
      { en: "fill in", es: "rellenar (un formulario)", ex: "Please fill in this form." },
      { en: "pick up", es: "recoger", ex: "I'll pick you up at the station." },
      { en: "grow up", es: "crecer / criarse", ex: "I grew up in a small village." },
      { en: "carry on", es: "continuar", ex: "Carry on, you're doing well!" }
    ]
  }
];
