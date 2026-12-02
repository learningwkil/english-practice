# English Practice A2–B1

Página web gratuita para que los estudiantes de inglés de nivel **A2–B1** practiquen por su cuenta, en el móvil o en el ordenador.

## Qué incluye

| Sección | Contenido |
|---|---|
| 📝 **Grammar** | 11 temas con explicación bilingüe, ejemplos con audio y ejercicios corregidos al instante |
| 🗂️ **Vocabulary** | 9 temas (incluye *phrasal verbs*) con tarjetas, lista con audio y test |
| 📖 **Reading** | 6 textos (3 de A2 y 3 de B1) con glosario, audio y preguntas |
| 🎧 **Listening** | Dictados: el navegador lee una frase y el estudiante la escribe |
| 🔁 **Irregular verbs** | Tabla de 72 verbos con buscador, pronunciación y práctica |
| 📊 **Progress** | Resultados de cada estudiante, guardados en su propio dispositivo |

No hace falta crear cuentas ni contraseñas. El progreso se guarda en el navegador de cada estudiante.

---

## 1. Publicar la página (solo la primera vez)

1. Entra en tu repositorio en GitHub: `https://github.com/learningwkil/english-practice`
2. Pulsa **Settings** (Configuración), arriba a la derecha.
3. En el menú de la izquierda, pulsa **Pages**.
4. En **Source**, elige **Deploy from a branch**.
5. En **Branch**, elige **main** y la carpeta **/ (root)**. Pulsa **Save**.
6. Espera uno o dos minutos y recarga la página. Aparecerá el enlace:

   **https://learningwkil.github.io/english-practice/**

Ese es el enlace que tienes que compartir con tus estudiantes.

## 2. Añadir o cambiar ejercicios

Todo el contenido está en la carpeta **`data/`**. No hace falta tocar nada más.

| Archivo | Qué contiene |
|---|---|
| `data/grammar.js` | Temas de gramática, explicaciones y ejercicios |
| `data/vocabulary.js` | Temas de vocabulario |
| `data/reading.js` | Textos de lectura y sus preguntas |
| `data/listening.js` | Frases para los dictados |
| `data/verbs.js` | Verbos irregulares |

Para editar un archivo desde GitHub:

1. Abre el archivo en GitHub y pulsa el icono del lápiz ✏️ (**Edit this file**).
2. Copia una línea parecida a la que quieres añadir y cambia el texto.
3. Pulsa **Commit changes** (Guardar cambios). La página se actualiza sola en uno o dos minutos.

### Ejemplos

**Ejercicio de elegir una opción** (`answer` es la posición de la opción correcta: la primera es 0, la segunda 1, la tercera 2):

```js
{ type: "choice", q: "She ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explain: "Con she añadimos -s." },
```

**Ejercicio de escribir la respuesta** (puedes poner varias respuestas válidas):

```js
{ type: "gap", q: "I ___ (finish) my homework.", answer: ["have finished", "'ve finished"], explain: "Presente perfecto." },
```

**Palabra de vocabulario:**

```js
{ en: "umbrella", es: "paraguas", ex: "Take an umbrella, it's raining." },
```

**Frase de dictado:**

```js
"I'm going to visit my grandparents tomorrow.",
```

### Cuidado con estos detalles

- Cada línea termina con una **coma** `,`.
- Los textos van entre **comillas dobles** `"..."`. Si necesitas comillas dentro del texto, escríbelas así: `\"`.
- Los apóstrofos (`don't`, `it's`) se pueden escribir sin problema.
- Si la página se queda en blanco después de un cambio, casi siempre falta una coma o unas comillas. Revisa la última línea que cambiaste.

Al corregir, no se tienen en cuenta las mayúsculas ni los signos de puntuación, y las contracciones valen igual que la forma completa (`don't` = `do not`).

## 3. Ver la página en tu ordenador

Descarga el repositorio (botón verde **Code → Download ZIP**), descomprímelo y abre `index.html` con doble clic.

## Notas

- El audio usa la voz del propio navegador. Funciona mejor en Chrome, Edge y Safari.
- El progreso es de cada dispositivo: si un estudiante cambia de móvil o borra los datos del navegador, empieza de cero.
