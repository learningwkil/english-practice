/*
  VOCABULARIO / VOCABULARY — nivel A1
  -----------------------------------
  Cada tema tiene: id, level, title { en, es }, icon (un emoji)
    words -> { en: "palabra", es: "traducción", ex: "frase de ejemplo" }
  La imagen de cada palabra se pone en data/images.js (o con i: "🐶" en la propia palabra).
*/
window.VOCABULARY = (window.VOCABULARY || []).concat([
  {
    id: "greetings", level: "A1", icon: "👋",
    title: { en: "Greetings and introductions", es: "Saludos y presentaciones" },
    words: [
      { en: "hello", es: "hola", ex: "Hello! My name is Sara." },
      { en: "goodbye", es: "adiós", ex: "Goodbye! See you tomorrow." },
      { en: "good morning", es: "buenos días", ex: "Good morning, teacher!" },
      { en: "good afternoon", es: "buenas tardes", ex: "Good afternoon, Mr Smith." },
      { en: "good evening", es: "buenas tardes / noches (al llegar)", ex: "Good evening, everyone." },
      { en: "good night", es: "buenas noches (al despedirse)", ex: "Good night, mum!" },
      { en: "please", es: "por favor", ex: "Can I have some water, please?" },
      { en: "thank you", es: "gracias", ex: "Thank you very much!" },
      { en: "sorry", es: "perdón / lo siento", ex: "Sorry, I'm late." },
      { en: "excuse me", es: "disculpe / perdone", ex: "Excuse me, where is the station?" },
      { en: "nice to meet you", es: "encantado de conocerte", ex: "Hi, I'm Tom. Nice to meet you!" },
      { en: "how are you?", es: "¿cómo estás?", ex: "Hi! How are you? — I'm fine, thanks." },
      { en: "see you later", es: "hasta luego", ex: "Bye! See you later." },
      { en: "welcome", es: "bienvenido", ex: "Welcome to our school!" }
    ]
  },
  {
    id: "numbers", level: "A1", icon: "🔢",
    title: { en: "Numbers", es: "Números" },
    words: [
      { en: "one", es: "uno (1)", ex: "I have one brother." },
      { en: "two", es: "dos (2)", ex: "There are two cats." },
      { en: "three", es: "tres (3)", ex: "She is three years old." },
      { en: "four", es: "cuatro (4)", ex: "I have four books." },
      { en: "five", es: "cinco (5)", ex: "Give me five minutes." },
      { en: "six", es: "seis (6)", ex: "School starts at six." },
      { en: "seven", es: "siete (7)", ex: "There are seven days in a week." },
      { en: "eight", es: "ocho (8)", ex: "It's eight o'clock." },
      { en: "nine", es: "nueve (9)", ex: "I get up at nine on Sundays." },
      { en: "ten", es: "diez (10)", ex: "I have ten fingers." },
      { en: "twenty", es: "veinte (20)", ex: "My brother is twenty." },
      { en: "fifty", es: "cincuenta (50)", ex: "The book costs fifty pesos." },
      { en: "one hundred", es: "cien (100)", ex: "There are one hundred students." },
      { en: "one thousand", es: "mil (1,000)", ex: "A thousand people came." }
    ]
  },
  {
    id: "days-months", level: "A1", icon: "📅",
    title: { en: "Days, months and seasons", es: "Días, meses y estaciones" },
    words: [
      { en: "Monday", es: "lunes", ex: "I have English on Monday." },
      { en: "Tuesday", es: "martes", ex: "On Tuesday I play football." },
      { en: "Wednesday", es: "miércoles", ex: "Wednesday is my favourite day." },
      { en: "Thursday", es: "jueves", ex: "We have a test on Thursday." },
      { en: "Friday", es: "viernes", ex: "Friday is the last school day." },
      { en: "Saturday", es: "sábado", ex: "I sleep late on Saturday." },
      { en: "Sunday", es: "domingo", ex: "On Sunday we visit my grandma." },
      { en: "January", es: "enero", ex: "My birthday is in January." },
      { en: "June", es: "junio", ex: "School finishes in June." },
      { en: "December", es: "diciembre", ex: "Christmas is in December." },
      { en: "spring", es: "primavera", ex: "Flowers grow in spring." },
      { en: "summer", es: "verano", ex: "We go to the beach in summer." },
      { en: "autumn", es: "otoño", ex: "The leaves fall in autumn." },
      { en: "winter", es: "invierno", ex: "It snows in winter." }
    ]
  },
  {
    id: "family", level: "A1", icon: "👨‍👩‍👧‍👦",
    title: { en: "Family", es: "La familia" },
    words: [
      { en: "mother", es: "madre", ex: "My mother is a nurse." },
      { en: "father", es: "padre", ex: "My father works in a bank." },
      { en: "sister", es: "hermana", ex: "I have one sister." },
      { en: "brother", es: "hermano", ex: "My brother is ten." },
      { en: "grandmother", es: "abuela", ex: "My grandmother makes great cakes." },
      { en: "grandfather", es: "abuelo", ex: "My grandfather is 80." },
      { en: "aunt", es: "tía", ex: "My aunt lives in Spain." },
      { en: "uncle", es: "tío", ex: "My uncle has a big car." },
      { en: "cousin", es: "primo / prima", ex: "My cousin is my best friend." },
      { en: "son", es: "hijo", ex: "They have one son." },
      { en: "daughter", es: "hija", ex: "Their daughter is a doctor." },
      { en: "husband", es: "marido / esposo", ex: "Her husband is a chef." },
      { en: "wife", es: "esposa", ex: "His wife is very kind." },
      { en: "baby", es: "bebé", ex: "The baby is sleeping." }
    ]
  },
  {
    id: "colours", level: "A1", icon: "🎨",
    title: { en: "Colours", es: "Colores" },
    words: [
      { en: "red", es: "rojo", ex: "The apple is red." },
      { en: "blue", es: "azul", ex: "The sky is blue." },
      { en: "yellow", es: "amarillo", ex: "The sun is yellow." },
      { en: "green", es: "verde", ex: "The grass is green." },
      { en: "orange", es: "naranja", ex: "I have an orange T-shirt." },
      { en: "purple", es: "morado", ex: "She likes purple flowers." },
      { en: "pink", es: "rosa", ex: "My bag is pink." },
      { en: "black", es: "negro", ex: "The cat is black." },
      { en: "white", es: "blanco", ex: "Snow is white." },
      { en: "brown", es: "marrón", ex: "My dog is brown." },
      { en: "grey", es: "gris", ex: "The sky is grey today." },
      { en: "gold", es: "dorado", ex: "She has a gold ring." }
    ]
  },
  {
    id: "food-drink", level: "A1", icon: "🍎",
    title: { en: "Food and drink", es: "Comida y bebida" },
    words: [
      { en: "bread", es: "pan", ex: "I eat bread for breakfast." },
      { en: "milk", es: "leche", ex: "Do you want some milk?" },
      { en: "water", es: "agua", ex: "I drink water every day." },
      { en: "apple", es: "manzana", ex: "An apple a day is good for you." },
      { en: "banana", es: "plátano / banana", ex: "Monkeys love bananas." },
      { en: "egg", es: "huevo", ex: "I have an egg for breakfast." },
      { en: "cheese", es: "queso", ex: "I like cheese sandwiches." },
      { en: "rice", es: "arroz", ex: "We eat rice with chicken." },
      { en: "chicken", es: "pollo", ex: "Chicken and chips, please." },
      { en: "fish", es: "pescado", ex: "My father cooks fish on Fridays." },
      { en: "salad", es: "ensalada", ex: "I'd like a salad, please." },
      { en: "pizza", es: "pizza", ex: "Pizza is my favourite food." },
      { en: "coffee", es: "café", ex: "My mum drinks coffee in the morning." },
      { en: "tea", es: "té", ex: "Would you like a cup of tea?" },
      { en: "juice", es: "zumo / jugo", ex: "I have orange juice for breakfast." },
      { en: "ice cream", es: "helado", ex: "Children love ice cream." }
    ]
  },
  {
    id: "animals", level: "A1", icon: "🐶",
    title: { en: "Animals", es: "Animales" },
    words: [
      { en: "dog", es: "perro", ex: "My dog is very friendly." },
      { en: "cat", es: "gato", ex: "The cat is on the sofa." },
      { en: "bird", es: "pájaro", ex: "A bird is singing in the tree." },
      { en: "fish", es: "pez", ex: "We have two fish at home." },
      { en: "horse", es: "caballo", ex: "She can ride a horse." },
      { en: "cow", es: "vaca", ex: "The cow gives us milk." },
      { en: "pig", es: "cerdo", ex: "The pig is on the farm." },
      { en: "rabbit", es: "conejo", ex: "A rabbit eats carrots." },
      { en: "monkey", es: "mono", ex: "The monkey likes bananas." },
      { en: "elephant", es: "elefante", ex: "An elephant is very big." },
      { en: "lion", es: "león", ex: "The lion is the king of animals." },
      { en: "tiger", es: "tigre", ex: "Tigers live in Asia." },
      { en: "snake", es: "serpiente", ex: "Some snakes are dangerous." },
      { en: "mouse", es: "ratón", ex: "The cat chases the mouse." }
    ]
  },
  {
    id: "body", level: "A1", icon: "🧍",
    title: { en: "The body", es: "El cuerpo" },
    words: [
      { en: "head", es: "cabeza", ex: "I have a pain in my head." },
      { en: "eye", es: "ojo", ex: "She has blue eyes." },
      { en: "ear", es: "oreja / oído", ex: "I hear with my ears." },
      { en: "nose", es: "nariz", ex: "He has a big nose." },
      { en: "mouth", es: "boca", ex: "Open your mouth, please." },
      { en: "hair", es: "pelo", ex: "She has long black hair." },
      { en: "arm", es: "brazo", ex: "He broke his arm." },
      { en: "hand", es: "mano", ex: "Wash your hands!" },
      { en: "finger", es: "dedo (de la mano)", ex: "I have ten fingers." },
      { en: "leg", es: "pierna", ex: "My leg hurts." },
      { en: "foot", es: "pie", ex: "My foot is cold." },
      { en: "back", es: "espalda", ex: "My back hurts." },
      { en: "tooth", es: "diente", ex: "Brush your teeth twice a day." },
      { en: "face", es: "cara", ex: "She has a happy face." }
    ]
  },
  {
    id: "house-rooms", level: "A1", icon: "🏠",
    title: { en: "House and rooms", es: "La casa y las habitaciones" },
    words: [
      { en: "house", es: "casa", ex: "We live in a big house." },
      { en: "kitchen", es: "cocina", ex: "Mum is in the kitchen." },
      { en: "bedroom", es: "dormitorio", ex: "My bedroom is small." },
      { en: "bathroom", es: "baño", ex: "The bathroom is upstairs." },
      { en: "living room", es: "sala / salón", ex: "We watch TV in the living room." },
      { en: "garden", es: "jardín", ex: "The children play in the garden." },
      { en: "door", es: "puerta", ex: "Close the door, please." },
      { en: "window", es: "ventana", ex: "Open the window, it's hot." },
      { en: "table", es: "mesa", ex: "The book is on the table." },
      { en: "chair", es: "silla", ex: "Sit on the chair." },
      { en: "bed", es: "cama", ex: "I go to bed at ten." },
      { en: "sofa", es: "sofá", ex: "The cat is on the sofa." },
      { en: "lamp", es: "lámpara", ex: "Turn on the lamp." },
      { en: "television", es: "televisión", ex: "The television is new." }
    ]
  },
  {
    id: "daily-routine", level: "A1", icon: "⏰",
    title: { en: "Daily routine", es: "Rutina diaria" },
    words: [
      { en: "get up", es: "levantarse", ex: "I get up at seven." },
      { en: "have breakfast", es: "desayunar", ex: "We have breakfast at eight." },
      { en: "brush my teeth", es: "cepillarme los dientes", ex: "I brush my teeth after dinner." },
      { en: "go to school", es: "ir al colegio", ex: "I go to school by bus." },
      { en: "go to work", es: "ir al trabajo", ex: "My dad goes to work at nine." },
      { en: "have lunch", es: "almorzar", ex: "We have lunch at one o'clock." },
      { en: "do homework", es: "hacer los deberes", ex: "I do my homework in the afternoon." },
      { en: "watch TV", es: "ver la tele", ex: "We watch TV in the evening." },
      { en: "have dinner", es: "cenar", ex: "We have dinner at eight." },
      { en: "take a shower", es: "ducharse", ex: "I take a shower every morning." },
      { en: "go to bed", es: "irse a la cama", ex: "I go to bed at ten o'clock." },
      { en: "wake up", es: "despertarse", ex: "I wake up at six." },
      { en: "wash my face", es: "lavarme la cara", ex: "I wash my face in the morning." },
      { en: "start work", es: "empezar a trabajar", ex: "She starts work at eight." }
    ]
  },
  {
    id: "clothes", level: "A1", icon: "👕",
    title: { en: "Clothes", es: "La ropa" },
    words: [
      { en: "T-shirt", es: "camiseta", ex: "I'm wearing a red T-shirt." },
      { en: "shirt", es: "camisa", ex: "He wears a white shirt." },
      { en: "trousers", es: "pantalones", ex: "My trousers are black." },
      { en: "jeans", es: "vaqueros / jeans", ex: "I like blue jeans." },
      { en: "dress", es: "vestido", ex: "She has a beautiful dress." },
      { en: "skirt", es: "falda", ex: "Her skirt is short." },
      { en: "jacket", es: "chaqueta", ex: "Take your jacket, it's cold." },
      { en: "coat", es: "abrigo", ex: "Put on your coat." },
      { en: "shoes", es: "zapatos", ex: "My shoes are new." },
      { en: "socks", es: "calcetines", ex: "I need clean socks." },
      { en: "hat", es: "sombrero / gorro", ex: "He wears a hat in winter." },
      { en: "scarf", es: "bufanda", ex: "Wear a scarf in winter." },
      { en: "sweater", es: "suéter / jersey", ex: "This sweater is warm." },
      { en: "glasses", es: "gafas", ex: "He wears glasses to read." }
    ]
  },
  {
    id: "jobs", level: "A1", icon: "🧑‍⚕️",
    title: { en: "Jobs", es: "Trabajos" },
    words: [
      { en: "teacher", es: "profesor / profesora", ex: "My mother is a teacher." },
      { en: "doctor", es: "médico / médica", ex: "The doctor is very kind." },
      { en: "nurse", es: "enfermero / enfermera", ex: "A nurse works in a hospital." },
      { en: "police officer", es: "policía", ex: "The police officer helps people." },
      { en: "firefighter", es: "bombero", ex: "Firefighters are brave." },
      { en: "driver", es: "conductor", ex: "My uncle is a bus driver." },
      { en: "cook", es: "cocinero", ex: "The cook makes great soup." },
      { en: "farmer", es: "granjero / agricultor", ex: "The farmer has many cows." },
      { en: "singer", es: "cantante", ex: "She is a famous singer." },
      { en: "student", es: "estudiante", ex: "I'm a student." },
      { en: "dentist", es: "dentista", ex: "I go to the dentist twice a year." },
      { en: "waiter", es: "camarero", ex: "The waiter brings the menu." },
      { en: "pilot", es: "piloto", ex: "The pilot flies the plane." },
      { en: "artist", es: "artista", ex: "He is a good artist." }
    ]
  },
  {
    id: "school", level: "A1", icon: "🎒",
    title: { en: "School", es: "El colegio" },
    words: [
      { en: "classroom", es: "aula / salón de clase", ex: "The classroom is big." },
      { en: "book", es: "libro", ex: "Open your books, please." },
      { en: "notebook", es: "cuaderno", ex: "I write in my notebook." },
      { en: "pen", es: "bolígrafo", ex: "Can I borrow your pen?" },
      { en: "pencil", es: "lápiz", ex: "Use a pencil, not a pen." },
      { en: "rubber", es: "goma de borrar", ex: "I need a rubber." },
      { en: "ruler", es: "regla", ex: "Draw a line with a ruler." },
      { en: "bag", es: "mochila / bolso", ex: "My bag is heavy." },
      { en: "desk", es: "pupitre / escritorio", ex: "Sit at your desk." },
      { en: "board", es: "pizarra", ex: "Look at the board." },
      { en: "homework", es: "deberes / tarea", ex: "I do my homework at five." },
      { en: "lesson", es: "clase / lección", ex: "The English lesson is at ten." },
      { en: "test", es: "examen / prueba", ex: "We have a test on Friday." },
      { en: "computer", es: "computadora / ordenador", ex: "We use computers in class." }
    ]
  },
  {
    id: "town-places", level: "A1", icon: "🏙️",
    title: { en: "Places in town", es: "Lugares de la ciudad" },
    words: [
      { en: "school", es: "colegio / escuela", ex: "The school is near my house." },
      { en: "hospital", es: "hospital", ex: "My mum works at the hospital." },
      { en: "supermarket", es: "supermercado", ex: "We buy food at the supermarket." },
      { en: "bank", es: "banco", ex: "The bank opens at nine." },
      { en: "park", es: "parque", ex: "We play in the park." },
      { en: "library", es: "biblioteca", ex: "I read books in the library." },
      { en: "restaurant", es: "restaurante", ex: "We eat at a restaurant on Sundays." },
      { en: "cinema", es: "cine", ex: "Let's go to the cinema." },
      { en: "bus stop", es: "parada de autobús", ex: "I wait at the bus stop." },
      { en: "station", es: "estación", ex: "The train station is big." },
      { en: "shop", es: "tienda", ex: "This shop sells shoes." },
      { en: "street", es: "calle", ex: "I live on this street." },
      { en: "post office", es: "oficina de correos", ex: "I send letters at the post office." },
      { en: "church", es: "iglesia", ex: "The church is very old." }
    ]
  },
  {
    id: "hobbies", level: "A1", icon: "⚽",
    title: { en: "Hobbies and sports", es: "Pasatiempos y deportes" },
    words: [
      { en: "football", es: "fútbol", ex: "I play football on Saturdays." },
      { en: "basketball", es: "baloncesto", ex: "He plays basketball at school." },
      { en: "tennis", es: "tenis", ex: "She plays tennis very well." },
      { en: "swimming", es: "natación", ex: "I go swimming every week." },
      { en: "running", es: "correr", ex: "He likes running in the park." },
      { en: "cycling", es: "ciclismo", ex: "Cycling is good exercise." },
      { en: "reading", es: "leer / lectura", ex: "Reading is my hobby." },
      { en: "painting", es: "pintar / pintura", ex: "She loves painting." },
      { en: "dancing", es: "bailar", ex: "My sister likes dancing." },
      { en: "singing", es: "cantar", ex: "We enjoy singing together." },
      { en: "cooking", es: "cocinar", ex: "My dad loves cooking." },
      { en: "playing video games", es: "jugar a videojuegos", ex: "He likes playing video games." },
      { en: "listening to music", es: "escuchar música", ex: "I like listening to music." },
      { en: "taking photos", es: "hacer fotos", ex: "She enjoys taking photos." }
    ]
  },
  {
    id: "weather", level: "A1", icon: "⛅",
    title: { en: "Weather", es: "El tiempo" },
    words: [
      { en: "sunny", es: "soleado", ex: "It's sunny today." },
      { en: "cloudy", es: "nublado", ex: "It's cloudy this morning." },
      { en: "rainy", es: "lluvioso", ex: "It's rainy in autumn." },
      { en: "windy", es: "ventoso", ex: "It's very windy today." },
      { en: "snowy", es: "con nieve", ex: "It's snowy in the mountains." },
      { en: "hot", es: "caliente / calor", ex: "It's hot in summer." },
      { en: "cold", es: "frío", ex: "It's cold in winter." },
      { en: "warm", es: "templado / cálido", ex: "It's warm in spring." },
      { en: "cool", es: "fresco", ex: "It's cool in the evening." },
      { en: "storm", es: "tormenta", ex: "There is a storm tonight." },
      { en: "rain", es: "lluvia", ex: "I don't like the rain." },
      { en: "snow", es: "nieve", ex: "Children love snow." },
      { en: "umbrella", es: "paraguas", ex: "Take an umbrella, it's raining." },
      { en: "sun", es: "sol", ex: "The sun is bright." }
    ]
  },
  {
    id: "countries", level: "A1", icon: "🌎",
    title: { en: "Countries and nationalities", es: "Países y nacionalidades" },
    words: [
      { en: "Spain / Spanish", es: "España / español", ex: "He's from Spain. He's Spanish." },
      { en: "Mexico / Mexican", es: "México / mexicano", ex: "She's from Mexico. She's Mexican." },
      { en: "Colombia / Colombian", es: "Colombia / colombiano", ex: "My friend is Colombian." },
      { en: "Argentina / Argentinian", es: "Argentina / argentino", ex: "He's Argentinian." },
      { en: "Peru / Peruvian", es: "Perú / peruano", ex: "We are Peruvian." },
      { en: "Brazil / Brazilian", es: "Brasil / brasileño", ex: "Neymar is Brazilian." },
      { en: "the USA / American", es: "EE. UU. / estadounidense", ex: "She's American." },
      { en: "England / English", es: "Inglaterra / inglés", ex: "He's from England. He's English." },
      { en: "France / French", es: "Francia / francés", ex: "She speaks French." },
      { en: "Italy / Italian", es: "Italia / italiano", ex: "I love Italian food." },
      { en: "Germany / German", es: "Alemania / alemán", ex: "He's from Germany." },
      { en: "China / Chinese", es: "China / chino", ex: "She's Chinese." },
      { en: "Japan / Japanese", es: "Japón / japonés", ex: "Sushi is Japanese food." },
      { en: "Canada / Canadian", es: "Canadá / canadiense", ex: "My teacher is Canadian." }
    ]
  },
  {
    id: "opposites", level: "A1", icon: "↔️",
    title: { en: "Basic adjectives (opposites)", es: "Adjetivos básicos (opuestos)" },
    words: [
      { en: "big / small", es: "grande / pequeño", ex: "The elephant is big. The mouse is small." },
      { en: "tall / short", es: "alto / bajo", ex: "My dad is tall. I'm short." },
      { en: "old / young", es: "viejo / joven", ex: "My grandma is old. My sister is young." },
      { en: "new / old", es: "nuevo / viejo", ex: "I have a new phone." },
      { en: "hot / cold", es: "caliente / frío", ex: "The tea is hot. The ice cream is cold." },
      { en: "fast / slow", es: "rápido / lento", ex: "A car is fast. A snail is slow." },
      { en: "happy / sad", es: "feliz / triste", ex: "I'm happy today. He's sad." },
      { en: "easy / difficult", es: "fácil / difícil", ex: "English is easy for me." },
      { en: "good / bad", es: "bueno / malo", ex: "She is a good student." },
      { en: "long / short", es: "largo / corto", ex: "She has long hair." },
      { en: "clean / dirty", es: "limpio / sucio", ex: "My room is clean." },
      { en: "expensive / cheap", es: "caro / barato", ex: "This bag is expensive." },
      { en: "full / empty", es: "lleno / vacío", ex: "The glass is full." },
      { en: "beautiful / ugly", es: "bonito / feo", ex: "What a beautiful day!" }
    ]
  }
]);
