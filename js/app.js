/* English Practice A2–B1 — lógica de la página.
   No hace falta tocar este archivo para añadir contenido: edita los archivos de la carpeta data/. */
(function () {
  "use strict";

  var GRAMMAR = window.GRAMMAR || [];
  var VOCAB = window.VOCABULARY || [];
  var READING = window.READING || [];
  var LISTENING = window.LISTENING || { A2: [], B1: [] };
  var VERBS = window.IRREGULAR_VERBS || [];

  var main = document.getElementById("main");

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function es(text) { return '<span class="es" lang="es">' + esc(text) + "</span>"; }
  function badge(level) { return '<span class="badge ' + esc(level) + '">' + esc(level) + "</span>"; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function blanks(q) { return esc(q).replace(/_{3,}/g, '<span class="blank" aria-label="blank"></span>'); }
  function setTitle(t) { document.title = t ? t + " · English Practice A2–B1" : "English Practice A2–B1"; }
  function backLink(href, label) {
    return '<a class="back" href="' + href + '">← ' + esc(label) + "</a>";
  }

  // Normaliza respuestas: minúsculas, apóstrofos, contracciones y signos de puntuación.
  function normalize(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").trim();
    s = s.replace(/\bwon't\b/g, "will not").replace(/\bcan't\b/g, "can not").replace(/\bcannot\b/g, "can not")
      .replace(/\bshan't\b/g, "shall not").replace(/n't\b/g, " not")
      .replace(/'m\b/g, " am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have")
      .replace(/'ll\b/g, " will").replace(/'d\b/g, " would").replace(/'s\b/g, " is");
    s = s.replace(/[.,!?;:"()¿¡]/g, " ").replace(/\s+/g, " ").trim();
    return s;
  }
  function matches(input, answers) {
    var n = normalize(input);
    if (!n) return false;
    for (var i = 0; i < answers.length; i++) {
      if (normalize(answers[i]) === n) return true;
    }
    return false;
  }

  /* ---------- Progreso (se guarda en el navegador del estudiante) ---------- */
  var STORE_KEY = "english-practice-progress-v1";
  var progress = loadProgress();
  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      var p = raw ? JSON.parse(raw) : null;
      if (p && typeof p === "object") return fillProgress(p);
    } catch (e) { /* almacenamiento no disponible */ }
    return fillProgress({});
  }
  function fillProgress(p) {
    p.grammar = p.grammar || {};
    p.reading = p.reading || {};
    p.vocab = p.vocab || {};
    p.listening = p.listening || {};
    p.verbs = p.verbs || {};
    return p;
  }
  function saveProgress() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* ignorar */ }
  }
  function recordScore(section, id, score, total) {
    var prev = progress[section][id];
    var pct = total ? Math.round(score / total * 100) : 0;
    if (!prev || pct > prev.best) {
      progress[section][id] = { best: pct, score: score, total: total, date: new Date().toISOString().slice(0, 10) };
    } else {
      prev.date = new Date().toISOString().slice(0, 10);
    }
    saveProgress();
  }
  function bestBadge(section, id) {
    var p = progress[section][id];
    if (!p) return "";
    return '<span class="badge done">✓ ' + p.best + "%</span>";
  }

  /* ---------- Voz (síntesis de voz del navegador) ---------- */
  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function pickVoice() {
    if (!canSpeak) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var prefs = ["en-GB", "en-US", "en"];
    for (var i = 0; i < prefs.length; i++) {
      for (var j = 0; j < voices.length; j++) {
        if (voices[j].lang && voices[j].lang.replace("_", "-").indexOf(prefs[i]) === 0) return voices[j];
      }
    }
    return null;
  }
  if (canSpeak) { try { window.speechSynthesis.getVoices(); } catch (e) { /* */ } }
  function speak(text, rate) {
    if (!canSpeak) {
      alert("Your browser can't read text aloud. Try Chrome, Edge or Safari.\nTu navegador no puede leer en voz alta. Prueba Chrome, Edge o Safari.");
      return;
    }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-GB";
    u.rate = rate || 0.95;
    window.speechSynthesis.speak(u);
  }
  function speakBtn(text, label) {
    return '<button type="button" class="icon-btn" data-speak="' + esc(text) + '" aria-label="' + esc(label || "Listen / Escuchar") + '" title="Listen / Escuchar">🔊</button>';
  }
  // Un solo manejador para todos los botones 🔊
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-speak]") : null;
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.getAttribute("data-speak")); }
  });

  /* ---------- Cuestionario reutilizable ---------- */
  /* questions: [{ type: "choice"|"gap", q, options, answer, explain }]
     opts: { onFinish(score, total), retry(), backHref, backLabel } */
  function runQuiz(container, questions, opts) {
    var i = 0, score = 0, mistakes = [];
    var answered = false;

    function render() {
      answered = false;
      var q = questions[i];
      var pct = Math.round(i / questions.length * 100);
      var html = '<div class="card quiz" aria-live="polite">' +
        '<div class="quiz-count"><span>Question ' + (i + 1) + " / " + questions.length + '</span><span>✓ ' + score + "</span></div>" +
        '<div class="progressbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div>' +
        '<p class="question">' + blanks(q.q) + "</p>";
      if (q.type === "gap") {
        html += '<label for="gap-input" class="es-inline" style="display:block;margin-bottom:6px">Write your answer / Escribe tu respuesta</label>' +
          '<input id="gap-input" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false">' +
          '<div class="btn-row"><button class="btn" data-act="check">Check / Comprobar</button></div>' +
          '<p class="hint">Tip: press Enter to check. / Consejo: pulsa Enter para comprobar.</p>';
      } else {
        html += '<div class="options">';
        q.options.forEach(function (opt, k) {
          html += '<button class="option" data-opt="' + k + '"><span class="key">' + String.fromCharCode(65 + k) + "</span><span>" + esc(opt) + "</span></button>";
        });
        html += "</div>";
      }
      html += '<div class="fb"></div></div>';
      container.innerHTML = html;

      if (q.type === "gap") {
        var input = container.querySelector("#gap-input");
        input.focus();
        input.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); if (!answered) checkGap(); else next(); }
        });
        container.querySelector('[data-act="check"]').addEventListener("click", checkGap);
      } else {
        container.querySelectorAll(".option").forEach(function (btn) {
          btn.addEventListener("click", function () { checkChoice(parseInt(btn.getAttribute("data-opt"), 10)); });
        });
      }
    }

    function feedback(ok, correctText) {
      var q = questions[i];
      var fb = container.querySelector(".fb");
      var html = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' +
        (ok ? "✅ Correct! / ¡Correcto!" : "❌ Not quite. / No es correcto. The answer is / La respuesta es: <strong>" + esc(correctText) + "</strong>") +
        (q.explain ? '<div class="explain" lang="es">💡 ' + esc(q.explain) + "</div>" : "") +
        "</div>" +
        '<div class="btn-row"><button class="btn" data-act="next">' + (i + 1 < questions.length ? "Next / Siguiente →" : "See results / Ver resultados") + "</button></div>";
      fb.innerHTML = html;
      var nb = fb.querySelector('[data-act="next"]');
      nb.addEventListener("click", next);
      if (q.type !== "gap") nb.focus();
      if (ok) score++; else mistakes.push({ q: q.q, correct: correctText });
      container.querySelector(".quiz-count span:last-child").textContent = "✓ " + score;
    }

    function checkChoice(k) {
      if (answered) return;
      answered = true;
      var q = questions[i];
      var btns = container.querySelectorAll(".option");
      btns.forEach(function (b, idx) {
        b.disabled = true;
        if (idx === q.answer) b.classList.add("correct");
        else if (idx === k) b.classList.add("wrong");
      });
      feedback(k === q.answer, q.options[q.answer]);
    }

    function checkGap() {
      var q = questions[i];
      var input = container.querySelector("#gap-input");
      if (!input.value.trim()) { input.focus(); return; }
      answered = true;
      var ok = matches(input.value, q.answer);
      input.classList.add(ok ? "correct" : "wrong");
      input.readOnly = true;
      container.querySelector('[data-act="check"]').disabled = true;
      feedback(ok, q.answer[0]);
    }

    function next() {
      i++;
      if (i < questions.length) { render(); return; }
      finish();
    }

    function finish() {
      var total = questions.length;
      var pct = Math.round(score / total * 100);
      var emoji = pct >= 90 ? "🏆" : pct >= 70 ? "🎉" : pct >= 50 ? "👍" : "💪";
      var msg = pct >= 90 ? ["Excellent!", "¡Excelente!"] : pct >= 70 ? ["Very good!", "¡Muy bien!"] : pct >= 50 ? ["Good job. Keep practising!", "Bien. ¡Sigue practicando!"] : ["Don't give up! Read the explanation and try again.", "¡No te rindas! Repasa la explicación e inténtalo otra vez."];
      var html = '<div class="card result"><div class="emoji" aria-hidden="true">' + emoji + "</div>" +
        '<div class="score">' + score + " / " + total + "</div>" +
        "<h2>" + msg[0] + "</h2>" + es(msg[1]);
      if (mistakes.length) {
        html += '<div class="review"><h3>Review your mistakes <span class="es-inline">/ Repasa tus errores</span></h3><ul>';
        mistakes.forEach(function (m) {
          html += "<li>" + esc(m.q) + " → <strong>" + esc(m.correct) + "</strong></li>";
        });
        html += "</ul></div>";
      }
      html += '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn" data-act="retry">↻ Try again / Repetir</button>' +
        (opts.backHref ? '<a class="btn secondary" href="' + opts.backHref + '">' + esc(opts.backLabel || "Back / Volver") + "</a>" : "") +
        "</div></div>";
      container.innerHTML = html;
      if (opts.onFinish) opts.onFinish(score, total);
      container.querySelector('[data-act="retry"]').addEventListener("click", function () {
        if (opts.retry) opts.retry(); else { i = 0; score = 0; mistakes = []; render(); }
      });
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Teclas 1-4 / A-D para elegir opción
    function onKey(e) {
      if (!document.body.contains(container)) { document.removeEventListener("keydown", onKey); return; }
      var q = questions[i];
      if (!q || q.type === "gap" || answered) return;
      if (e.target && e.target.tagName === "INPUT") return;
      var k = -1;
      if (e.key >= "1" && e.key <= "9") k = parseInt(e.key, 10) - 1;
      else if (/^[a-dA-D]$/.test(e.key)) k = e.key.toLowerCase().charCodeAt(0) - 97;
      if (k >= 0 && k < q.options.length) checkChoice(k);
    }
    document.addEventListener("keydown", onKey);

    render();
  }

  /* ---------- Páginas ---------- */
  function pageHome() {
    setTitle("");
    var gDone = Object.keys(progress.grammar).length;
    var rDone = Object.keys(progress.reading).length;
    var vDone = Object.keys(progress.vocab).length;
    var html = '<section class="hero">' +
      "<h1>Welcome! 👋</h1>" + es("¡Bienvenido/a!") +
      '<p style="margin-top:10px">Practise your English at level A2–B1: grammar, vocabulary, reading, listening and irregular verbs.</p>' +
      es("Practica tu inglés de nivel A2–B1: gramática, vocabulario, lectura, escucha y verbos irregulares.") +
      "</section>";

    html += '<h2>How to use this page <span class="es-inline">/ Cómo usar esta página</span></h2>' +
      '<div class="steps">' +
      step(1, "Choose a section below.", "Elige una sección de abajo.") +
      step(2, "Read the explanation, then do the exercises. You get the answer instantly.", "Lee la explicación y haz los ejercicios. Verás la respuesta al momento.") +
      step(3, "Repeat to improve your score. Your progress is saved on this device.", "Repite para mejorar tu nota. Tu progreso se guarda en este dispositivo.") +
      "</div>";

    html += '<h2>Sections <span class="es-inline">/ Secciones</span></h2><div class="grid three">' +
      tile("#/grammar", "📝", "Grammar", "Gramática", "Rules + exercises with instant correction.", "Reglas y ejercicios con corrección al instante.", gDone + " / " + GRAMMAR.length + " topics") +
      tile("#/vocabulary", "🗂️", "Vocabulary", "Vocabulario", "Flashcards and quizzes by topic.", "Tarjetas y tests por temas.", vDone + " / " + VOCAB.length + " topics") +
      tile("#/reading", "📖", "Reading", "Lectura", "Short texts with comprehension questions.", "Textos cortos con preguntas de comprensión.", rDone + " / " + READING.length + " texts") +
      tile("#/listening", "🎧", "Listening", "Escucha y dictado", "Listen to a sentence and write it.", "Escucha una frase y escríbela.", (LISTENING.A2.length + LISTENING.B1.length) + " sentences") +
      tile("#/verbs", "🔁", "Irregular verbs", "Verbos irregulares", "Table, pronunciation and practice.", "Tabla, pronunciación y práctica.", VERBS.length + " verbs") +
      tile("#/progress", "📊", "My progress", "Mi progreso", "See your scores.", "Mira tus resultados.", "") +
      "</div>";
    main.innerHTML = html;

    function step(n, en, esText) {
      return '<div class="card step" style="margin:0"><span class="step-num">' + n + "</span><div>" + esc(en) + es(esText) + "</div></div>";
    }
  }
  function tile(href, icon, en, esTitle, desc, descEs, meta) {
    return '<a class="tile" href="' + href + '"><div class="tile-top"><span class="tile-icon" aria-hidden="true">' + icon + "</span></div>" +
      "<h3>" + esc(en) + "</h3>" + es(esTitle) +
      "<div>" + esc(desc) + es(descEs) + "</div>" +
      (meta ? '<div class="meta">' + esc(meta) + "</div>" : "") + "</a>";
  }

  // Filtro por nivel compartido (A2 / B1 / todos)
  var levelFilter = "all";
  function filterBar() {
    var opts = [["all", "All / Todos"], ["A2", "A2"], ["B1", "B1"]];
    return '<div class="filters" role="group" aria-label="Level / Nivel">' + opts.map(function (o) {
      return '<button class="chip" data-level="' + o[0] + '" aria-pressed="' + (levelFilter === o[0]) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  }
  function bindFilter(rerender) {
    main.querySelectorAll("[data-level]").forEach(function (b) {
      b.addEventListener("click", function () { levelFilter = b.getAttribute("data-level"); rerender(); });
    });
  }
  function byLevel(items) { return items.filter(function (x) { return levelFilter === "all" || x.level === levelFilter; }); }

  /* --- Gramática --- */
  function pageGrammarList() {
    setTitle("Grammar");
    var html = '<div class="page-head"><h1>📝 Grammar</h1>' + es("Gramática: elige un tema. Primero lee la explicación y después haz los ejercicios.") + "</div>" + filterBar() + '<div class="grid">';
    byLevel(GRAMMAR).forEach(function (t) {
      html += '<a class="tile" href="#/grammar/' + esc(t.id) + '"><div class="tile-top">' + badge(t.level) + bestBadge("grammar", t.id) + "</div>" +
        "<h3>" + esc(t.title.en) + "</h3>" + es(t.title.es) +
        '<div class="meta">' + t.exercises.length + " exercises / ejercicios</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageGrammarList);
  }
  function pageGrammarTopic(id) {
    var t = GRAMMAR.filter(function (x) { return x.id === id; })[0];
    if (!t) return notFound();
    setTitle(t.title.en);
    var html = backLink("#/grammar", "Grammar / Gramática") +
      '<div class="page-head">' + badge(t.level) + "<h1 style=\"margin-top:6px\">" + esc(t.title.en) + "</h1>" + es(t.title.es) + "</div>" +
      '<details class="theory" open><summary>📚 Explanation <span class="es-inline">/ Explicación</span></summary><div class="theory-body">';
    t.theory.forEach(function (r) {
      html += '<div class="rule"><h3>' + esc(r.title.en) + ' <span class="es-inline">/ ' + esc(r.title.es) + "</span></h3>" +
        "<p>" + esc(r.text.en) + "</p><p class=\"es\" lang=\"es\">" + esc(r.text.es) + "</p>";
      if (r.examples && r.examples.length) {
        html += '<ul class="examples">' + r.examples.map(function (ex) {
          return "<li><span>" + esc(ex) + "</span>" + speakBtn(ex.replace(/\(.*?\)/g, "")) + "</li>";
        }).join("") + "</ul>";
      }
      html += "</div>";
    });
    html += "</div></details>" +
      '<h2 id="practice">✏️ Practice <span class="es-inline">/ Práctica</span></h2><div id="quiz"></div>';
    main.innerHTML = html;

    function start() {
      runQuiz(document.getElementById("quiz"), shuffle(t.exercises), {
        onFinish: function (s, n) { recordScore("grammar", t.id, s, n); },
        retry: start,
        backHref: "#/grammar", backLabel: "Other topics / Otros temas"
      });
    }
    start();
    // Cerrar la explicación al empezar a responder no es necesario; el estudiante decide.
  }

  /* --- Vocabulario --- */
  function pageVocabList() {
    setTitle("Vocabulary");
    var html = '<div class="page-head"><h1>🗂️ Vocabulary</h1>' + es("Vocabulario: aprende palabras con tarjetas y comprueba lo que sabes con un test.") + "</div>" + filterBar() + '<div class="grid three">';
    byLevel(VOCAB).forEach(function (t) {
      html += '<a class="tile" href="#/vocabulary/' + esc(t.id) + '"><div class="tile-top"><span class="tile-icon" aria-hidden="true">' + t.icon + "</span><span>" + badge(t.level) + " " + bestBadge("vocab", t.id) + "</span></div>" +
        "<h3>" + esc(t.title.en) + "</h3>" + es(t.title.es) +
        '<div class="meta">' + t.words.length + " words / palabras</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageVocabList);
  }
  function pageVocabTopic(id, mode) {
    var t = VOCAB.filter(function (x) { return x.id === id; })[0];
    if (!t) return notFound();
    mode = mode || "cards";
    setTitle(t.title.en);
    var tabs = [["cards", "🃏 Flashcards"], ["list", "📋 List / Lista"], ["quiz", "✅ Quiz / Test"]];
    var html = backLink("#/vocabulary", "Vocabulary / Vocabulario") +
      '<div class="page-head">' + badge(t.level) + '<h1 style="margin-top:6px">' + t.icon + " " + esc(t.title.en) + "</h1>" + es(t.title.es) + "</div>" +
      '<div class="tabs" role="tablist">' + tabs.map(function (tb) {
        return '<button role="tab" aria-selected="' + (mode === tb[0]) + '" data-mode="' + tb[0] + '">' + tb[1] + "</button>";
      }).join("") + '</div><div id="vocab-body"></div>';
    main.innerHTML = html;
    main.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/vocabulary/" + t.id + "/" + b.getAttribute("data-mode"); });
    });
    var body = document.getElementById("vocab-body");
    if (mode === "list") vocabList(body, t);
    else if (mode === "quiz") vocabQuiz(body, t);
    else vocabCards(body, t);
  }
  function vocabCards(body, t) {
    var words = t.words.slice();
    var i = 0;
    function render() {
      var w = words[i];
      body.innerHTML =
        '<p class="notice" style="text-align:center">Tap the card to see the translation. / Toca la tarjeta para ver la traducción.</p>' +
        '<button class="flashcard" aria-label="Flip card / Girar tarjeta"><div class="flashcard-inner">' +
        '<div class="face front"><div class="word">' + esc(w.en) + '</div><div class="tap">👆 tap / toca</div></div>' +
        '<div class="face back" lang="es"><div class="word">' + esc(w.es) + '</div><div class="ex" lang="en">"' + esc(w.ex) + '"</div></div>' +
        "</div></button>" +
        '<div class="card-controls">' +
        '<button class="icon-btn" data-act="prev" aria-label="Previous / Anterior">←</button>' +
        '<span class="card-counter">' + (i + 1) + " / " + words.length + "</span>" +
        '<button class="icon-btn" data-act="next" aria-label="Next / Siguiente">→</button>' +
        speakBtn(w.en + ". " + w.ex) +
        '<button class="icon-btn" data-act="shuffle" aria-label="Shuffle / Mezclar" title="Shuffle / Mezclar">🔀</button>' +
        "</div>" +
        '<div class="btn-row" style="justify-content:center"><a class="btn" href="#/vocabulary/' + esc(t.id) + '/quiz">Ready? Take the quiz / ¿Listo? Haz el test →</a></div>';
      var card = body.querySelector(".flashcard");
      card.addEventListener("click", function () { card.classList.toggle("flipped"); });
      body.querySelector('[data-act="prev"]').addEventListener("click", function () { i = (i - 1 + words.length) % words.length; render(); });
      body.querySelector('[data-act="next"]').addEventListener("click", function () { i = (i + 1) % words.length; render(); });
      body.querySelector('[data-act="shuffle"]').addEventListener("click", function () { words = shuffle(words); i = 0; render(); });
    }
    function onKey(e) {
      if (!document.body.contains(body) || !body.querySelector(".flashcard")) { document.removeEventListener("keydown", onKey); return; }
      if (e.key === "ArrowRight") { i = (i + 1) % words.length; render(); }
      else if (e.key === "ArrowLeft") { i = (i - 1 + words.length) % words.length; render(); }
    }
    document.addEventListener("keydown", onKey);
    render();
  }
  function vocabList(body, t) {
    var html = '<div class="card table-wrap"><table class="wordlist"><thead><tr><th>English</th><th>Español</th><th></th></tr></thead><tbody>';
    t.words.forEach(function (w) {
      html += '<tr><td class="en">' + esc(w.en) + '<div class="ex">' + esc(w.ex) + '</div></td><td lang="es">' + esc(w.es) + "</td><td>" + speakBtn(w.en + ". " + w.ex) + "</td></tr>";
    });
    body.innerHTML = html + "</tbody></table></div>";
  }
  function vocabQuiz(body, t) {
    function build() {
      var picked = shuffle(t.words).slice(0, Math.min(10, t.words.length));
      return picked.map(function (w, n) {
        var toSpanish = n % 2 === 0;
        var others = shuffle(t.words.filter(function (x) { return x !== w; })).slice(0, 3);
        var opts = shuffle([w].concat(others));
        return {
          type: "choice",
          q: toSpanish ? "What does \"" + w.en + "\" mean? / ¿Qué significa?" : "How do you say \"" + w.es + "\" in English? / ¿Cómo se dice en inglés?",
          options: opts.map(function (o) { return toSpanish ? o.es : o.en; }),
          answer: opts.indexOf(w),
          explain: w.en + " = " + w.es + ". Example: " + w.ex
        };
      });
    }
    function start() {
      runQuiz(body, build(), {
        onFinish: function (s, n) { recordScore("vocab", t.id, s, n); },
        retry: start,
        backHref: "#/vocabulary/" + t.id + "/cards", backLabel: "Study again / Estudiar otra vez"
      });
    }
    start();
  }

  /* --- Lectura --- */
  function pageReadingList() {
    setTitle("Reading");
    var html = '<div class="page-head"><h1>📖 Reading</h1>' + es("Lectura: lee el texto con calma, consulta las palabras difíciles y responde a las preguntas.") + "</div>" + filterBar() + '<div class="grid">';
    byLevel(READING).forEach(function (r) {
      html += '<a class="tile" href="#/reading/' + esc(r.id) + '"><div class="tile-top">' + badge(r.level) + bestBadge("reading", r.id) + "</div>" +
        "<h3>" + esc(r.title) + "</h3>" +
        '<div class="muted">' + esc(r.text[0].slice(0, 110)) + "…</div>" +
        '<div class="meta">' + r.questions.length + " questions / preguntas</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageReadingList);
  }
  function pageReadingText(id) {
    var r = READING.filter(function (x) { return x.id === id; })[0];
    if (!r) return notFound();
    setTitle(r.title);
    var full = r.text.join(" ");
    var html = backLink("#/reading", "Reading / Lectura") +
      '<div class="page-head">' + badge(r.level) + '<h1 style="margin-top:6px">' + esc(r.title) + "</h1></div>" +
      '<div class="card reading-text"><div class="btn-row" style="margin:0 0 12px">' +
      '<button class="btn secondary" data-act="read">🔊 Listen to the text / Escuchar el texto</button>' +
      '<button class="btn secondary" data-act="stop">⏹ Stop / Parar</button></div>' +
      r.text.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
    if (r.glossary && r.glossary.length) {
      html += '<div class="card"><h3>🔎 Useful words <span class="es-inline">/ Palabras útiles</span></h3><div class="glossary">' +
        r.glossary.map(function (g) { return "<span><b>" + esc(g.en) + '</b> = <span lang="es">' + esc(g.es) + "</span></span>"; }).join("") + "</div></div>";
    }
    html += '<h2>❓ Questions <span class="es-inline">/ Preguntas</span></h2><p class="muted">You can scroll up to read the text again. / Puedes subir para volver a leer el texto.</p><div id="quiz"></div>';
    main.innerHTML = html;
    main.querySelector('[data-act="read"]').addEventListener("click", function () { speak(full, 0.9); });
    main.querySelector('[data-act="stop"]').addEventListener("click", function () { if (canSpeak) window.speechSynthesis.cancel(); });
    function start() {
      runQuiz(document.getElementById("quiz"), r.questions.map(function (q) { return Object.assign({ type: "choice" }, q); }), {
        onFinish: function (s, n) { recordScore("reading", r.id, s, n); },
        retry: start,
        backHref: "#/reading", backLabel: "Other texts / Otros textos"
      });
    }
    start();
  }

  /* --- Escucha --- */
  function pageListeningHome() {
    setTitle("Listening");
    var html = '<div class="page-head"><h1>🎧 Listening & dictation</h1>' + es("Escucha y dictado: pulsa el botón, escucha la frase y escríbela. Puedes escucharla las veces que quieras.") + "</div>";
    if (!canSpeak) html += '<p class="notice">⚠️ Your browser can\'t read text aloud. Try Chrome, Edge or Safari. / Tu navegador no puede leer en voz alta. Prueba Chrome, Edge o Safari.</p>';
    html += '<div class="grid">';
    ["A2", "B1"].forEach(function (lv) {
      var done = (progress.listening[lv] || []).length;
      html += '<a class="tile" href="#/listening/' + lv + '"><div class="tile-top">' + badge(lv) + (done ? '<span class="badge done">✓ ' + done + "</span>" : "") + "</div>" +
        "<h3>Level " + lv + " sentences</h3>" + es("Frases de nivel " + lv) +
        '<div class="meta">' + LISTENING[lv].length + " sentences / frases</div></a>";
    });
    main.innerHTML = html + "</div>";
  }
  function pageListening(level) {
    var list = LISTENING[level];
    if (!list) return notFound();
    setTitle("Listening " + level);
    var order = shuffle(list.map(function (_, k) { return k; }));
    var pos = 0, totalPct = 0, count = 0;
    main.innerHTML = backLink("#/listening", "Listening / Escucha") +
      '<div class="page-head">' + badge(level) + '<h1 style="margin-top:6px">🎧 Dictation ' + level + "</h1>" + es("Dictado: escucha y escribe exactamente lo que oyes.") + "</div>" +
      '<div id="listen"></div>';
    var box = document.getElementById("listen");

    function render() {
      var idx = order[pos];
      var sentence = list[idx];
      var pct = Math.round(pos / order.length * 100);
      box.innerHTML = '<div class="card listen-box">' +
        '<div class="quiz-count"><span>Sentence ' + (pos + 1) + " / " + order.length + "</span><span></span></div>" +
        '<div class="progressbar"><div style="width:' + pct + '%"></div></div>' +
        '<button class="big-play" data-act="play" aria-label="Play / Reproducir">▶</button>' +
        '<div class="btn-row" style="justify-content:center;margin-top:0"><button class="btn secondary" data-act="slow">🐢 Slow / Lento</button></div>' +
        '<label for="dict" class="es-inline" style="display:block;margin:16px 0 6px;text-align:left">Write what you hear / Escribe lo que oyes</label>' +
        '<input id="dict" class="answer-input" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false">' +
        '<div class="btn-row"><button class="btn" data-act="check">Check / Comprobar</button>' +
        '<button class="btn secondary" data-act="skip">Show answer / Ver respuesta</button></div>' +
        '<div class="fb" aria-live="polite"></div></div>';
      var input = box.querySelector("#dict");
      var checked = false;
      box.querySelector('[data-act="play"]').addEventListener("click", function () { speak(sentence, 0.9); input.focus(); });
      box.querySelector('[data-act="slow"]').addEventListener("click", function () { speak(sentence, 0.6); input.focus(); });
      box.querySelector('[data-act="check"]').addEventListener("click", function () { if (!checked) { checked = true; check(input.value); } });
      box.querySelector('[data-act="skip"]').addEventListener("click", function () { if (!checked) { checked = true; check(""); } });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); if (!checked) { checked = true; check(input.value); } else nextSentence(); }
      });
      setTimeout(function () { speak(sentence, 0.9); }, 300);

      function check(value) {
        var target = sentence.split(/\s+/);
        var userWords = normalize(value).split(" ").filter(Boolean);
        var pool = {};
        userWords.forEach(function (w) { pool[w] = (pool[w] || 0) + 1; });
        var ok = 0, totalWords = 0;
        var diff = target.map(function (word) {
          var parts = normalize(word).split(" ").filter(Boolean);
          if (!parts.length) return esc(word);
          var good = parts.every(function (p) { return pool[p] > 0; });
          parts.forEach(function (p) { totalWords++; if (pool[p] > 0) { pool[p]--; ok++; } });
          return '<span class="w ' + (good ? "ok" : "miss") + '">' + esc(word) + "</span>";
        }).join(" ");
        var pc = totalWords ? Math.round(ok / totalWords * 100) : 0;
        totalPct += pc; count++;
        if (pc >= 90) {
          var arr = progress.listening[level] = progress.listening[level] || [];
          if (arr.indexOf(idx) === -1) { arr.push(idx); saveProgress(); }
        }
        input.readOnly = true;
        input.classList.add(pc >= 90 ? "correct" : "wrong");
        var fb = box.querySelector(".fb");
        fb.innerHTML = '<div class="feedback ' + (pc >= 90 ? "ok" : "bad") + '">' +
          (pc === 100 ? "✅ Perfect! / ¡Perfecto!" : pc >= 90 ? "✅ Very good! / ¡Muy bien! (" + pc + "%)" : "You got " + pc + "% of the words. / Has acertado el " + pc + "% de las palabras.") +
          '<div class="explain">Correct sentence / Frase correcta:</div><div class="diff">' + diff + "</div></div>" +
          '<div class="btn-row"><button class="btn" data-act="next">' + (pos + 1 < order.length ? "Next / Siguiente →" : "Finish / Terminar") + "</button>" +
          '<button class="btn secondary" data-speak="' + esc(sentence) + '">🔊 Listen again / Escuchar otra vez</button></div>';
        fb.querySelector('[data-act="next"]').addEventListener("click", nextSentence);
      }
    }
    function nextSentence() {
      pos++;
      if (pos < order.length) { render(); return; }
      var avg = count ? Math.round(totalPct / count) : 0;
      box.innerHTML = '<div class="card result"><div class="emoji">🎧</div><div class="score">' + avg + "%</div>" +
        "<h2>Average accuracy</h2>" + es("Precisión media") +
        '<div class="btn-row" style="justify-content:center"><button class="btn" data-act="again">↻ Try again / Repetir</button>' +
        '<a class="btn secondary" href="#/listening">Back / Volver</a></div></div>';
      box.querySelector('[data-act="again"]').addEventListener("click", function () { pageListening(level); });
    }
    render();
  }

  /* --- Verbos irregulares --- */
  function pageVerbs(mode) {
    setTitle("Irregular verbs");
    mode = mode || "table";
    var html = '<div class="page-head"><h1>🔁 Irregular verbs</h1>' + es("Verbos irregulares: consulta la tabla, escucha la pronunciación y practica.") + "</div>" +
      '<div class="tabs" role="tablist">' +
      '<button role="tab" data-mode="table" aria-selected="' + (mode === "table") + '">📋 Table / Tabla</button>' +
      '<button role="tab" data-mode="practice" aria-selected="' + (mode === "practice") + '">✏️ Practice / Práctica</button></div>' +
      '<div id="verbs-body"></div>';
    main.innerHTML = html;
    main.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/verbs/" + b.getAttribute("data-mode"); });
    });
    var body = document.getElementById("verbs-body");
    if (mode === "practice") verbsPractice(body); else verbsTable(body);
  }
  function verbsTable(body) {
    body.innerHTML = '<label for="vsearch" class="es-inline">Search / Buscar</label>' +
      '<input id="vsearch" class="search" type="search" placeholder="e.g. go, comer…" autocomplete="off">' +
      '<div class="card table-wrap" style="padding:8px 12px"><table class="verbs-table"><thead><tr><th>Base</th><th>Past simple</th><th>Past participle</th><th>Español</th><th></th></tr></thead><tbody></tbody></table></div>';
    var tbody = body.querySelector("tbody");
    function render(filter) {
      var f = (filter || "").toLowerCase().trim();
      var rows = VERBS.filter(function (v) { return !f || v.join(" ").toLowerCase().indexOf(f) !== -1; });
      tbody.innerHTML = rows.length ? rows.map(function (v) {
        return "<tr><td>" + esc(v[0]) + "</td><td>" + esc(v[1]) + "</td><td>" + esc(v[2]) + '</td><td lang="es">' + esc(v[3]) + "</td><td>" +
          speakBtn(v[0] + ", " + v[1].replace(/\//g, ", ") + ", " + v[2].replace(/\//g, ", ")) + "</td></tr>";
      }).join("") : '<tr><td colspan="5" class="muted">No results / Sin resultados</td></tr>';
    }
    body.querySelector("#vsearch").addEventListener("input", function (e) { render(e.target.value); });
    render("");
  }
  function verbsPractice(body) {
    var set = shuffle(VERBS).slice(0, 10);
    var i = 0, score = 0, mistakes = [];
    function accept(input, form) {
      var n = normalize(input).replace(/\s*\/\s*/g, " ");
      var options = form.split("/").map(normalize);
      return options.indexOf(n) !== -1 || n === options.join(" ");
    }
    function render() {
      var v = set[i];
      var pct = Math.round(i / set.length * 100);
      body.innerHTML = '<div class="card">' +
        '<div class="quiz-count"><span>Verb ' + (i + 1) + " / " + set.length + "</span><span>✓ " + score + "</span></div>" +
        '<div class="progressbar"><div style="width:' + pct + '%"></div></div>' +
        '<p class="question" style="display:flex;align-items:center;gap:10px">' + esc(v[0]) + " " + speakBtn(v[0]) + "</p>" + es(v[3]) +
        '<div class="verb-inputs" style="margin-top:14px">' +
        '<div><label for="vp">Past simple</label><input id="vp" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div><label for="vpp">Past participle</label><input id="vpp" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        "</div>" +
        '<div class="btn-row"><button class="btn" data-act="check">Check / Comprobar</button></div><div class="fb" aria-live="polite"></div></div>';
      var a = body.querySelector("#vp"), b = body.querySelector("#vpp");
      var done = false;
      a.focus();
      a.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (done) next(); else b.focus(); } });
      b.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); if (done) next(); else check(); } });
      body.querySelector('[data-act="check"]').addEventListener("click", check);
      function check() {
        if (done) return;
        if (!a.value.trim() && !b.value.trim()) { a.focus(); return; }
        done = true;
        var okA = accept(a.value, v[1]), okB = accept(b.value, v[2]);
        a.classList.add(okA ? "correct" : "wrong"); b.classList.add(okB ? "correct" : "wrong");
        a.readOnly = b.readOnly = true;
        body.querySelector('[data-act="check"]').disabled = true;
        var ok = okA && okB;
        if (ok) score++; else mistakes.push(v);
        var fb = body.querySelector(".fb");
        fb.innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? "✅ Correct! / ¡Correcto!" : "❌ The answer is / La respuesta es:") +
          '<div class="explain"><strong>' + esc(v[0]) + " – " + esc(v[1]) + " – " + esc(v[2]) + "</strong></div></div>" +
          '<div class="btn-row"><button class="btn" data-act="next">' + (i + 1 < set.length ? "Next / Siguiente →" : "See results / Ver resultados") + "</button>" +
          speakBtn(v[0] + ", " + v[1].replace(/\//g, ", ") + ", " + v[2].replace(/\//g, ", ")) + "</div>";
        fb.querySelector('[data-act="next"]').addEventListener("click", next);
        body.querySelector(".quiz-count span:last-child").textContent = "✓ " + score;
      }
    }
    function next() {
      i++;
      if (i < set.length) { render(); return; }
      var pct = Math.round(score / set.length * 100);
      if (!progress.verbs.best || pct > progress.verbs.best) progress.verbs.best = pct;
      progress.verbs.rounds = (progress.verbs.rounds || 0) + 1;
      saveProgress();
      var html = '<div class="card result"><div class="emoji">' + (pct >= 80 ? "🏆" : "💪") + '</div><div class="score">' + score + " / " + set.length + "</div>" +
        "<h2>" + (pct >= 80 ? "Great job!" : "Keep practising!") + "</h2>" + es(pct >= 80 ? "¡Muy bien hecho!" : "¡Sigue practicando!");
      if (mistakes.length) {
        html += '<div class="review"><h3>Review / Repasa</h3><ul>' + mistakes.map(function (v) {
          return "<li><strong>" + esc(v[0] + " – " + v[1] + " – " + v[2]) + '</strong> <span class="es-inline">(' + esc(v[3]) + ")</span></li>";
        }).join("") + "</ul></div>";
      }
      html += '<div class="btn-row" style="justify-content:center"><button class="btn" data-act="again">↻ 10 more verbs / 10 verbos más</button>' +
        '<a class="btn secondary" href="#/verbs/table">See the table / Ver la tabla</a></div></div>';
      body.innerHTML = html;
      body.querySelector('[data-act="again"]').addEventListener("click", function () { verbsPractice(body); });
    }
    render();
  }

  /* --- Progreso --- */
  function pageProgress() {
    setTitle("My progress");
    var g = Object.keys(progress.grammar).length;
    var v = Object.keys(progress.vocab).length;
    var r = Object.keys(progress.reading).length;
    var l = (progress.listening.A2 || []).length + (progress.listening.B1 || []).length;
    var html = '<div class="page-head"><h1>📊 My progress</h1>' + es("Mi progreso: tus mejores resultados. Se guardan solo en este dispositivo y navegador.") + "</div>" +
      '<div class="stat-row">' +
      stat(g + "/" + GRAMMAR.length, "Grammar topics", "Temas de gramática") +
      stat(v + "/" + VOCAB.length, "Vocabulary topics", "Temas de vocabulario") +
      stat(r + "/" + READING.length, "Reading texts", "Lecturas") +
      stat(l + "/" + (LISTENING.A2.length + LISTENING.B1.length), "Dictations ≥ 90%", "Dictados ≥ 90%") +
      "</div>";
    html += section("📝 Grammar / Gramática", GRAMMAR.map(function (t) { return [t.title.en, "grammar", t.id, "#/grammar/" + t.id]; }));
    html += section("🗂️ Vocabulary / Vocabulario", VOCAB.map(function (t) { return [t.title.en, "vocab", t.id, "#/vocabulary/" + t.id + "/quiz"]; }));
    html += section("📖 Reading / Lectura", READING.map(function (t) { return [t.title, "reading", t.id, "#/reading/" + t.id]; }));
    html += '<div class="card"><h3>🔁 Irregular verbs / Verbos irregulares</h3><p>' +
      (progress.verbs.rounds ? "Best score / Mejor resultado: <strong>" + progress.verbs.best + "%</strong> · Rounds / Rondas: " + progress.verbs.rounds : '<span class="muted">Not started yet / Aún no has empezado</span>') + "</p></div>";
    html += '<div class="card"><h3>🗑️ Reset / Borrar</h3><p class="muted">Delete all your progress on this device. / Borra todo tu progreso en este dispositivo.</p>' +
      '<button class="btn secondary" data-act="reset">Reset progress / Borrar progreso</button></div>';
    main.innerHTML = html;
    main.querySelector('[data-act="reset"]').addEventListener("click", function () {
      if (confirm("Delete all progress? / ¿Borrar todo el progreso?")) {
        progress = fillProgress({});
        saveProgress();
        pageProgress();
      }
    });
    function stat(num, en, esText) {
      return '<div class="stat"><div class="num">' + esc(num) + '</div><div class="label">' + esc(en) + es(esText) + "</div></div>";
    }
    function section(title, items) {
      return '<div class="card"><h3>' + esc(title) + '</h3><ul class="prog-list">' + items.map(function (it) {
        var p = progress[it[1]][it[2]];
        return '<li><a href="' + it[3] + '">' + esc(it[0]) + "</a>" +
          (p ? '<span style="display:flex;align-items:center;gap:8px"><span class="mini-bar"><div style="width:' + p.best + '%"></div></span><strong>' + p.best + "%</strong></span>"
             : '<span class="muted">—</span>') + "</li>";
      }).join("") + "</ul></div>";
    }
  }

  function notFound() {
    setTitle("Not found");
    main.innerHTML = '<div class="card"><h2>Page not found</h2>' + es("Página no encontrada") +
      '<div class="btn-row"><a class="btn" href="#/">Go home / Ir al inicio</a></div></div>';
  }

  /* ---------- Router ---------- */
  function route() {
    if (canSpeak) { try { window.speechSynthesis.cancel(); } catch (e) { /* */ } }
    var parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
    var section = parts[0] || "home";
    switch (section) {
      case "home": pageHome(); break;
      case "grammar": parts[1] ? pageGrammarTopic(parts[1]) : pageGrammarList(); break;
      case "vocabulary": parts[1] ? pageVocabTopic(parts[1], parts[2]) : pageVocabList(); break;
      case "reading": parts[1] ? pageReadingText(parts[1]) : pageReadingList(); break;
      case "listening": parts[1] ? pageListening(parts[1]) : pageListeningHome(); break;
      case "verbs": pageVerbs(parts[1]); break;
      case "progress": pageProgress(); break;
      default: notFound();
    }
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === section);
      if (a.getAttribute("data-nav") === section) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
