/*
  VOCABULARIO / VOCABULARY — nivel B1
  -------------------------------------
  Cada tema tiene: id, level, title { en, es }, icon (un emoji)
    words -> { en: "palabra", es: "traducción", ex: "frase de ejemplo" }
  La imagen de cada palabra se pone en data/images.js (o con i: "🐶" en la propia palabra).
  Para añadir una palabra, copia una línea, cámbiala y deja la coma al final.
*/
window.VOCABULARY = (window.VOCABULARY || []).concat([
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
  },
]);
