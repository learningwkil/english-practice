# English Practice A1–B1 · Learning w' Kil

Página web gratuita para que los estudiantes practiquen inglés (niveles **A1, A2 y B1**) desde el celular o el computador. Usa los colores, las tipografías y el estilo de [learningwkil.com](https://learningwkil.com).

**Enlace para los estudiantes:** https://learningwkil.github.io/english-practice/

## Qué incluye

| Sección | Contenido |
|---|---|
| 👋 **Bienvenida** | Mensaje motivacional al abrir la página, con frase del día, saludo con el nombre del estudiante y racha de días |
| 📝 **Grammar** | 30 temas (12 de A1, 13 de A2 y 5 de B1) con explicación bilingüe, ejemplos con audio y ejercicios con corrección al instante |
| 🗂️ **Vocabulary** | 33 temas (18 de A1, 11 de A2 y 4 de B1) con tarjetas con imágenes y audio, lista y test (con preguntas de imágenes) |
| 📖 **Reading** | 12 lecturas con audio frase por frase, glosario y preguntas |
| 🎧 **Listening** | Dictados por nivel: el navegador lee la frase y el estudiante la escribe |
| 🔁 **Irregular verbs** | Tabla de 72 verbos con buscador, pronunciación y práctica |
| 🎯 **Level test** | Test opcional de 24 preguntas en 3 etapas (A1, A2, B1). Al final: nivel, resumen breve, por dónde empezar y la lista de temas para avanzar |
| 📊 **Progress** | Racha de días, respuestas correctas y resultados por tema, guardados en el dispositivo del estudiante. Incluye código de respaldo y botón para enviarte el resultado |

Cada estudiante elige **un solo nivel** (A1, A2 o B1) y toda la página se adapta a él. No hay opción "todos".

El audio tiene ajustes (botón 🔊 arriba a la derecha): acento británico o americano, velocidad, voz y reproducción automática en las tarjetas.

---

## Cómo añadir o cambiar contenido

Todo el contenido está en la carpeta **`data/`**. No hace falta tocar nada más.

| Archivo | Qué contiene |
|---|---|
| `data/grammar-a1.js`, `grammar-a2.js`, `grammar-b1.js` | Temas de gramática por nivel |
| `data/vocabulary-a1.js`, `vocabulary-a2.js`, `vocabulary-b1.js` | Temas de vocabulario por nivel |
| `data/images.js` | La imagen (emoji) de cada palabra de vocabulario |
| `data/reading-a1.js`, `reading-a2.js`, `reading-b1.js` | Lecturas por nivel |
| `data/listening.js` | Frases de dictado (A1, A2 y B1) |
| `data/verbs.js` | Verbos irregulares |
| `data/motivation.js` | Frases motivacionales (una distinta cada día) |
| `data/placement.js` | Las 24 preguntas del test de nivel |
| `data/config.js` | **Tu WhatsApp y tu correo**, para el botón "Enviar mi resultado" |

Para editar un archivo desde GitHub:

1. Abre el archivo y pulsa el lápiz ✏️ (**Edit this file**).
2. Copia una línea parecida a la que quieres añadir y cambia el texto.
3. Pulsa **Commit changes**. La página se actualiza sola en 1 o 2 minutos.

### Ejemplos

**Ejercicio de elegir una opción** (`answer` es la posición de la correcta: la primera es 0, la segunda 1…):

```js
{ type: "choice", q: "She ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explain: "Con she añadimos -s." },
```

**Ejercicio de escribir la respuesta** (puedes poner varias respuestas válidas):

```js
{ type: "gap", q: "I ___ (finish) my homework.", answer: ["have finished", "'ve finished"], explain: "Presente perfecto." },
```

**Palabra de vocabulario** (en `vocabulary-*.js`):

```js
{ en: "umbrella", es: "paraguas", ex: "Take an umbrella, it's raining." },
```

**Imagen de esa palabra** (en `images.js`, la palabra debe estar escrita igual):

```js
"umbrella": "☂️",
```

Si una palabra no tiene imagen, la tarjeta muestra el icono del tema.

**Frase de dictado:**

```js
"I'm going to visit my grandparents tomorrow.",
```

**Frase motivacional** (en `motivation.js`):

```js
{ en: "Practice makes progress.", es: "La práctica trae progreso." },
```

### Cuidado con estos detalles

- Cada línea termina con una **coma** `,`.
- Los textos van entre **comillas dobles** `"..."`. Si necesitas comillas dentro del texto, escríbelas así: `\"`.
- Si la página se queda en blanco después de un cambio, casi siempre falta una coma o unas comillas en la última línea que cambiaste.

Al corregir, no importan las mayúsculas ni los signos de puntuación, y las contracciones valen igual que la forma completa (`don't` = `do not`).

## Test de nivel y plan de estudio

- El test es **opcional**: el estudiante siempre puede elegir él mismo A1, A2 o B1. Aparece como una tarjeta en el inicio y en "Progress".
- Tiene 3 etapas de 8 preguntas. Solo se pasa a la siguiente si se acierta lo suficiente (6 de 8 en A1, 5 de 8 en A2 y B1). Cada pregunta tiene el botón "I don't know".
- Al terminar se muestra: el nivel, un resumen bilingüe por habilidad (gramática, vocabulario y lectura), **"Start here"** (el primer tema que debe estudiar), los temas para repasar (los que falló) y los temas para avanzar. Un tema cuenta como dominado cuando se saca 70 % o más en su práctica.
- Para cambiar las preguntas edita `data/placement.js`. Cada pregunta indica qué tema evalúa (`topic`), y así el plan sabe qué recomendar.

## Guardar el progreso y enviártelo

- **Código de respaldo:** en "Progress" (y al final del plan de estudio) el estudiante puede copiar su código o descargar un archivo, y recuperarlo en otro celular o computador. Al recuperar se conserva siempre la mejor nota.
- **Enviar a Kil:** botones de WhatsApp, correo, compartir y copiar texto con el resumen del estudiante. Para que lleguen directo a ti, escribe tu número (con código de país y solo números, por ejemplo `573001234567`) y tu correo en `data/config.js`. Si los dejas vacíos, el estudiante elige a quién enviarlo.
- La página no guarda nada en servidores: lo que el estudiante no te envíe, tú no lo ves.

## Otros archivos

- `css/styles.css`: colores y diseño. Los colores principales están al principio del archivo (`--brand`, `--brand-dark`, `--cream`).
- `js/app.js`: el funcionamiento de la página.
- `js/icons.js`: iconos [Lucide](https://lucide.dev) (licencia ISC), guardados en el proyecto.
- `assets/`: tu logo y el koala.

## Notas

- Las imágenes de las tarjetas son emojis de [Twemoji](https://github.com/twitter/twemoji) (licencia CC-BY 4.0), que se cargan desde internet. Si no hay conexión, se muestra el emoji del dispositivo.
- El audio usa las voces del propio navegador o celular, así que la calidad depende del dispositivo. Suele sonar mejor en Chrome, Edge y Safari.
- El progreso es de cada dispositivo: si un estudiante cambia de celular o borra los datos del navegador, empieza de cero. Tú no puedes ver sus resultados.
