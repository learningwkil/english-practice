/*
  IMÁGENES DE LAS TARJETAS / FLASHCARD IMAGES
  -------------------------------------------
  Cada palabra de vocabulario puede tener una imagen (un emoji).
  Formato:   "palabra en inglés": "😀",
  La palabra debe estar escrita EXACTAMENTE como en los archivos vocabulary-*.js.
  Si una palabra no aparece aquí, la tarjeta muestra el icono del tema.
*/
window.WORD_IMAGES = {
  /* ---- Greetings ---- */
  "hello": "👋", "goodbye": "👋", "good morning": "🌅", "good afternoon": "☀️", "good evening": "🌆",
  "good night": "🌙", "please": "🙏", "thank you": "🙏", "sorry": "😔", "excuse me": "🙋",
  "nice to meet you": "🤝", "how are you?": "🙂", "see you later": "👋", "welcome": "🤗",

  /* ---- Numbers ---- */
  "one": "1️⃣", "two": "2️⃣", "three": "3️⃣", "four": "4️⃣", "five": "5️⃣", "six": "6️⃣",
  "seven": "7️⃣", "eight": "8️⃣", "nine": "9️⃣", "ten": "🔟", "twenty": "🔢", "fifty": "🔢",
  "one hundred": "💯", "one thousand": "🔢",

  /* ---- Days, months, seasons ---- */
  "Monday": "📅", "Tuesday": "📅", "Wednesday": "📅", "Thursday": "📅", "Friday": "🎉",
  "Saturday": "🛋️", "Sunday": "☀️", "January": "❄️", "June": "☀️", "December": "🎄",
  "spring": "🌸", "summer": "🏖️", "autumn": "🍂", "winter": "⛄",

  /* ---- Family ---- */
  "mother": "👩", "father": "👨", "sister": "👧", "brother": "👦", "grandmother": "👵",
  "grandfather": "👴", "aunt": "👩", "uncle": "👨", "cousin": "🧒", "son": "👦", "daughter": "👧",
  "husband": "🤵", "wife": "👰", "baby": "👶",

  /* ---- Colours ---- */
  "red": "🔴", "blue": "🔵", "yellow": "🟡", "green": "🟢", "orange": "🟠", "purple": "🟣",
  "pink": "🌸", "black": "⚫", "white": "⚪", "brown": "🟤", "grey": "🌫️", "gold": "🥇",

  /* ---- Food and drink ---- */
  "bread": "🍞", "milk": "🥛", "water": "💧", "apple": "🍎", "banana": "🍌", "egg": "🥚",
  "cheese": "🧀", "rice": "🍚", "chicken": "🍗", "fish": "🐟", "salad": "🥗", "pizza": "🍕",
  "coffee": "☕", "tea": "🍵", "juice": "🧃", "ice cream": "🍦",

  /* ---- Animals ---- */
  "dog": "🐶", "cat": "🐱", "bird": "🐦", "horse": "🐴", "cow": "🐮", "pig": "🐷", "rabbit": "🐰",
  "monkey": "🐵", "elephant": "🐘", "lion": "🦁", "tiger": "🐯", "snake": "🐍", "mouse": "🐭",

  /* ---- Body ---- */
  "head": "🗣️", "eye": "👁️", "ear": "👂", "nose": "👃", "mouth": "👄", "hair": "💇", "arm": "💪",
  "hand": "✋", "finger": "☝️", "leg": "🦵", "foot": "🦶", "back": "🧍", "tooth": "🦷", "face": "🙂",

  /* ---- House ---- */
  "house": "🏠", "kitchen": "🍳", "bedroom": "🛏️", "bathroom": "🚿", "living room": "🛋️",
  "garden": "🌳", "door": "🚪", "window": "🪟", "table": "🍽️", "chair": "🪑", "bed": "🛏️",
  "sofa": "🛋️", "lamp": "💡", "television": "📺",

  /* ---- Daily routine ---- */
  "get up": "⏰", "have breakfast": "🥣", "brush my teeth": "🪥", "go to school": "🏫",
  "go to work": "💼", "have lunch": "🍽️", "do homework": "📝", "watch TV": "📺", "have dinner": "🍝",
  "take a shower": "🚿", "go to bed": "😴", "wake up": "⏰", "wash my face": "🧼", "start work": "💻",

  /* ---- Clothes ---- */
  "T-shirt": "👕", "shirt": "👔", "trousers": "👖", "jeans": "👖", "dress": "👗", "skirt": "👗",
  "jacket": "🧥", "coat": "🧥", "shoes": "👟", "socks": "🧦", "hat": "🧢", "scarf": "🧣",
  "sweater": "🧶", "glasses": "👓",

  /* ---- Jobs ---- */
  "teacher": "👩‍🏫", "doctor": "👩‍⚕️", "nurse": "🧑‍⚕️", "police officer": "👮", "firefighter": "🧑‍🚒",
  "driver": "🚌", "cook": "👨‍🍳", "farmer": "🧑‍🌾", "singer": "🎤", "student": "🧑‍🎓",
  "dentist": "🦷", "waiter": "🍽️", "pilot": "👨‍✈️", "artist": "🎨",

  /* ---- School ---- */
  "classroom": "🏫", "book": "📘", "notebook": "📓", "pen": "🖊️", "pencil": "✏️", "rubber": "🧽",
  "ruler": "📏", "bag": "🎒", "desk": "🪑", "board": "🧑‍🏫", "homework": "📝", "lesson": "📖",
  "test": "📝", "computer": "💻",

  /* ---- Town ---- */
  "school": "🏫", "hospital": "🏥", "supermarket": "🛒", "bank": "🏦", "park": "🌳", "library": "📚",
  "restaurant": "🍽️", "cinema": "🎬", "bus stop": "🚏", "station": "🚉", "shop": "🏪",
  "street": "🛣️", "post office": "📮", "church": "⛪",

  /* ---- Hobbies ---- */
  "football": "⚽", "basketball": "🏀", "tennis": "🎾", "swimming": "🏊", "running": "🏃",
  "cycling": "🚴", "reading": "📖", "painting": "🎨", "dancing": "💃", "singing": "🎤", "cooking": "🍳",
  "playing video games": "🎮", "listening to music": "🎧", "taking photos": "📷",

  /* ---- Weather ---- */
  "sunny": "☀️", "cloudy": "☁️", "rainy": "🌧️", "windy": "💨", "snowy": "🌨️", "hot": "🥵",
  "cold": "🥶", "warm": "🌤️", "cool": "🍃", "storm": "⛈️", "rain": "🌧️", "snow": "❄️",
  "umbrella": "☂️", "sun": "☀️",

  /* ---- Countries ---- */
  "Spain / Spanish": "🇪🇸", "Mexico / Mexican": "🇲🇽", "Colombia / Colombian": "🇨🇴",
  "Argentina / Argentinian": "🇦🇷", "Peru / Peruvian": "🇵🇪", "Brazil / Brazilian": "🇧🇷",
  "the USA / American": "🇺🇸", "England / English": "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "France / French": "🇫🇷", "Italy / Italian": "🇮🇹",
  "Germany / German": "🇩🇪", "China / Chinese": "🇨🇳", "Japan / Japanese": "🇯🇵", "Canada / Canadian": "🇨🇦",

  /* ---- Opposites ---- */
  "big / small": "🐘", "tall / short": "📏", "old / young": "👴", "new / old": "✨",
  "hot / cold": "🌡️", "fast / slow": "🐢", "happy / sad": "😊", "easy / difficult": "🧩",
  "good / bad": "👍", "long / short": "↔️", "clean / dirty": "🧼", "expensive / cheap": "💰",
  "full / empty": "🥛", "beautiful / ugly": "🌺",

  /* ---- Travel ---- */
  "luggage": "🧳", "passport": "🛂", "boarding pass": "🎫", "to book": "📅", "flight": "✈️",
  "delayed": "⏳", "return ticket": "🎟️", "sightseeing": "🗺️", "abroad": "🌍", "suitcase": "🧳",
  "to check in": "🛎️", "souvenir": "🎁", "trip": "🚐", "guidebook": "📕",

  /* ---- Work ---- */
  "salary": "💶", "boss": "🧑‍💼", "colleague": "🤝", "job interview": "🗣️", "to apply for": "📄",
  "full-time": "🕘", "part-time": "🕒", "to hire": "🤝", "to be fired": "📦", "experience": "⭐",
  "meeting": "👥", "deadline": "⏰", "to retire": "🏖️", "skills": "🛠️",

  /* ---- Health ---- */
  "headache": "🤕", "sore throat": "🤧", "cough": "😷", "fever / temperature": "🌡️",
  "to feel sick": "🤢", "prescription": "💊", "appointment": "📅", "to hurt": "🤕", "injury": "🩹",
  "healthy": "🥦", "to recover": "💪", "pill": "💊", "to sneeze": "🤧",

  /* ---- Food (A2) ---- */
  "to boil": "♨️", "to fry": "🍳", "to bake": "🥖", "recipe": "📖", "ingredients": "🥕", "spicy": "🌶️",
  "tasty": "😋", "raw": "🍣", "dessert": "🍰", "the bill": "🧾", "vegetarian": "🥗", "to order": "🧑‍🍳",
  "a slice of": "🍰",

  /* ---- Home (A2) ---- */
  "flat / apartment": "🏢", "neighbour": "🧑‍🤝‍🧑", "to rent": "🔑", "landlord": "🧑‍💼", "furniture": "🪑",
  "to do the washing-up": "🧽", "to tidy up": "🧹", "stairs": "🪜", "to move house": "📦", "shelf": "📚",
  "cosy": "🛋️",

  /* ---- Shopping ---- */
  "price": "🏷️", "cheap": "🏷️", "expensive": "💎", "sale": "🏷️", "discount": "💸", "to try on": "👗",
  "size": "📏", "receipt": "🧾", "cash": "💵", "credit card": "💳", "change": "🪙", "customer": "🛍️",
  "shopping centre": "🛍️", "to spend": "💸", "to save": "🐷",

  /* ---- Transport ---- */
  "bus": "🚌", "train": "🚆", "plane": "✈️", "taxi": "🚕", "bicycle": "🚲", "motorbike": "🏍️",
  "underground": "🚇", "ticket": "🎫", "timetable": "🗓️", "platform": "🚉", "airport": "🛫",
  "traffic": "🚦", "to miss": "😟", "to arrive": "🛬", "to leave": "🚪",

  /* ---- Directions ---- */
  "turn left": "⬅️", "turn right": "➡️", "go straight on": "⬆️", "corner": "↩️", "traffic lights": "🚦",
  "crossroads": "➕", "roundabout": "🔄", "bridge": "🌉", "opposite": "↔️", "next to": "🔛",
  "behind": "🔙", "near": "📍", "far": "🔭", "map": "🗺️",

  /* ---- Describing people ---- */
  "tall": "🦒", "short": "🧒",
  "slim": "🧍", "curly": "👩‍🦱", "straight": "💇", "blond": "👱", "bald": "👨‍🦲", "beard": "🧔",
  "friendly": "😊", "funny": "😂", "kind": "🤗", "clever": "🧠", "hard-working": "💪", "polite": "🙇",

  /* ---- Entertainment ---- */
  "film / movie": "🎬", "concert": "🎶", "band": "🎸", "show": "📺", "museum": "🏛️", "theatre": "🎭",
  "to go out": "🌃", "party": "🎉", "to relax": "😌", "board game": "🎲", "to take photos": "📷",
  "to chat": "💬", "boring": "🥱", "exciting": "🤩",

  /* ---- Education ---- */
  "subject": "📚", "history": "🏛️", "science": "🔬", "to learn": "🧠", "to study": "📖", "to pass": "✅",
  "to fail": "❌", "mark / grade": "💯", "exam": "📝", "university": "🎓", "degree": "🎓", "course": "📘",
  "to revise": "🔁", "to make a mistake": "🙈",

  /* ---- Technology ---- */
  "to download": "⬇️", "to upload": "⬆️", "password": "🔑", "to log in": "🔐", "screen": "🖥️",
  "to charge": "🔌", "battery": "🔋", "device": "📱", "to search for": "🔎", "settings": "⚙️",
  "to share": "🔗", "update": "🔄", "wireless": "📶",

  /* ---- Feelings ---- */
  "proud": "🥹", "upset": "😢", "embarrassed": "😳", "jealous": "😒", "relieved": "😮‍💨", "anxious": "😰",
  "confident": "😎", "shy": "🙈", "reliable": "🤝", "lazy": "🦥", "generous": "🎁", "bored / boring": "🥱",
  "excited": "🤩", "sensible": "🧠",

  /* ---- Environment ---- */
  "pollution": "🏭", "to recycle": "♻️", "rubbish / waste": "🗑️", "climate change": "🌡️",
  "renewable energy": "🌞", "to protect": "🛡️", "endangered species": "🐼", "flood": "🌊", "drought": "🏜️",
  "to waste": "🚰", "public transport": "🚌", "plastic bag": "🛍️",

  /* ---- Phrasal verbs ---- */
  "look for": "🔎", "look after": "🤲", "look forward to": "🤩", "find out": "💡", "give up": "🏳️",
  "turn on / turn off": "💡", "put on": "🧥", "take off": "🛫", "get on with": "🤝", "run out of": "🪫",
  "fill in": "📝", "pick up": "🚗", "grow up": "🌱", "carry on": "➡️"
};
