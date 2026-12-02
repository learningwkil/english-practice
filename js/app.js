/* English Practice A1–B1 · Learning w' Kil — lógica de la página.
   No hace falta tocar este archivo para añadir contenido: edita los archivos de la carpeta data/. */
(function () {
  "use strict";

  var GRAMMAR = window.GRAMMAR || [];
  var VOCAB = window.VOCABULARY || [];
  var READING = window.READING || [];
  var LISTENING = window.LISTENING || { A1: [], A2: [], B1: [] };
  var VERBS = window.IRREGULAR_VERBS || [];
  var QUOTES = window.MOTIVATION || [];
  var WORD_IMAGES = window.WORD_IMAGES || {};
  var ICONS = window.ICONS || {};
  var SITE_URL = "https://learningwkil.com";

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
  function setTitle(t) { document.title = t ? t + " · English Practice · Learning w' Kil" : "English Practice A1–B1 · Learning w' Kil"; }

  /* Iconos (Lucide, guardados en js/icons.js) */
  function ic(name, cls) {
    return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }
  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-ic]").forEach(function (el) {
      var tpl = document.createElement("template");
      tpl.innerHTML = ic(el.getAttribute("data-ic"), el.getAttribute("data-cls") || "");
      el.replaceWith(tpl.content);
    });
  }
  function backLink(href, label) {
    return '<a class="back" href="' + href + '">' + ic("arrow-left") + " " + esc(label) + "</a>";
  }
  function pageHead(o) {
    return '<header class="page-head">' + (o.badge ? badge(o.badge) : "") +
      (o.eyebrow ? '<span class="eyebrow">' + esc(o.eyebrow) + "</span>" : "") +
      "<h1>" + (o.html || esc(o.title)) + "</h1>" + (o.es ? es(o.es) : "") + "</header>";
  }
  function layout(kind) { main.className = kind === "home" ? "" : "container"; }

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
    p.stats = p.stats || {};
    p.stats.days = p.stats.days || [];
    p.stats.correct = p.stats.correct || 0;
    p.name = p.name || "";
    p.test = p.test || null;
    return p;
  }
  function saveProgress() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* ignorar */ }
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function dayKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function markPractice(correct) {
    var t = dayKey(new Date());
    if (progress.stats.days.indexOf(t) === -1) {
      progress.stats.days.push(t);
      if (progress.stats.days.length > 400) progress.stats.days.shift();
    }
    progress.stats.correct += correct || 0;
    saveProgress();
  }
  function streak() {
    var set = {};
    progress.stats.days.forEach(function (d) { set[d] = 1; });
    var d = new Date(), n = 0;
    if (!set[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (set[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function recordScore(section, id, score, total) {
    var prev = progress[section][id];
    var pct = total ? Math.round(score / total * 100) : 0;
    var date = dayKey(new Date());
    if (!prev || pct > prev.best) progress[section][id] = { best: pct, score: score, total: total, date: date };
    else prev.date = date;
    markPractice(score);
  }
  function bestBadge(section, id) {
    var p = progress[section][id];
    return p ? '<span class="badge done">' + ic("circle-check") + p.best + "%</span>" : "";
  }
  function listeningTotal() {
    return Object.keys(LISTENING).reduce(function (n, k) { return n + LISTENING[k].length; }, 0);
  }

  /* ---------- Audio (voz del navegador) ---------- */
  var AUDIO_KEY = "english-practice-audio-v1";
  var audio = { accent: "auto", rate: 0.95, voiceURI: "", auto: true };
  try {
    var savedAudio = JSON.parse(window.localStorage.getItem(AUDIO_KEY) || "null");
    if (savedAudio) { for (var ak in savedAudio) { if (Object.prototype.hasOwnProperty.call(audio, ak)) audio[ak] = savedAudio[ak]; } }
  } catch (e) { /* ignorar */ }
  function saveAudio() { try { window.localStorage.setItem(AUDIO_KEY, JSON.stringify(audio)); } catch (e) { /* ignorar */ } }

  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  var voicesCache = [];
  var voicesListeners = [];
  function loadVoices() {
    if (!canSpeak) return;
    var all = [];
    try { all = window.speechSynthesis.getVoices() || []; } catch (e) { /* */ }
    voicesCache = all.filter(function (v) { return /^en/i.test(String(v.lang).replace("_", "-")); });
    voicesListeners.forEach(function (fn) { fn(); });
  }
  if (canSpeak) {
    loadVoices();
    try { window.speechSynthesis.addEventListener("voiceschanged", loadVoices); } catch (e) { window.speechSynthesis.onvoiceschanged = loadVoices; }
  }
  function voiceLang(v) { return String(v.lang).replace("_", "-"); }
  // Puntúa las voces: prefiere las "naturales", las del acento elegido y evita las robóticas.
  function voiceScore(v) {
    var lang = voiceLang(v), n = String(v.name).toLowerCase(), s = 0;
    var want = audio.accent === "us" ? "en-US" : audio.accent === "gb" ? "en-GB" : "";
    if (want) { if (lang === want) s += 60; else if (lang.indexOf("en-") === 0) s += 5; }
    else if (lang === "en-GB" || lang === "en-US") s += 25;
    if (/natural|neural|online/.test(n)) s += 45;
    if (/premium|enhanced|siri/.test(n)) s += 35;
    if (/google/.test(n)) s += 28;
    if (/samantha|daniel|karen|moira|serena|oliver|kate|libby|sonia|aria|jenny|guy|ryan|alex|ava|allison/.test(n)) s += 15;
    if (/espeak|compact|novelty|bad news|bubbles|cellos|jester|organ|whisper|zarvox|trinoids|boing|bells|albert|fred|junior|ralph|kathy|agnes|bahh|superstar/.test(n)) s -= 60;
    return s;
  }
  function pickVoice() {
    if (!canSpeak) return null;
    if (audio.voiceURI) {
      var f = voicesCache.filter(function (v) { return v.voiceURI === audio.voiceURI; })[0];
      if (f) return f;
    }
    var list = voicesCache.slice().sort(function (a, b) { return voiceScore(b) - voiceScore(a); });
    return list[0] || null;
  }

  // Trocea el texto en frases (los navegadores cortan los textos largos).
  function splitSentences(text) {
    var clean = String(text).replace(/\s+/g, " ").trim();
    var parts = clean.match(/[^.!?…]+[.!?…]+["')\]]*|[^.!?…]+$/g) || [clean];
    var out = [];
    parts.forEach(function (p) {
      p = p.trim();
      if (!p) return;
      if (p.length <= 180) { out.push(p); return; }
      var cur = "";
      (p.match(/[^,;:]+[,;:]?\s*/g) || [p]).forEach(function (piece) {
        if ((cur + piece).length > 160 && cur) { out.push(cur.trim()); cur = piece; } else cur += piece;
      });
      if (cur.trim()) out.push(cur.trim());
    });
    return out;
  }

  var speakToken = 0;
  var noVoiceWarned = false;
  function stopSpeaking() {
    speakToken++;
    if (canSpeak) { try { window.speechSynthesis.cancel(); } catch (e) { /* */ } }
    document.querySelectorAll(".is-playing").forEach(function (b) { b.classList.remove("is-playing"); });
  }
  /* speak(texto o lista de frases, { rate, onChunk(i), onEnd() }) */
  function speak(text, opts) {
    opts = opts || {};
    if (!canSpeak) {
      if (!noVoiceWarned) {
        noVoiceWarned = true;
        alert("Your browser can't read text aloud. Try Chrome, Edge or Safari.\nTu navegador no puede leer en voz alta. Prueba Chrome, Edge o Safari.");
      }
      return;
    }
    stopSpeaking();
    var token = speakToken;
    var chunks = Array.isArray(text) ? text : splitSentences(text);
    var voice = pickVoice();
    var rate = opts.rate || audio.rate;
    var i = 0;
    function next() {
      if (token !== speakToken) return;
      if (i >= chunks.length) { if (opts.onEnd) opts.onEnd(); return; }
      var idx = i++;
      var u = new SpeechSynthesisUtterance(chunks[idx]);
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      else u.lang = audio.accent === "us" ? "en-US" : "en-GB";
      u.rate = rate;
      u.onstart = function () { if (token === speakToken && opts.onChunk) opts.onChunk(idx); };
      u.onend = function () { next(); };
      u.onerror = function (ev) { if (ev && (ev.error === "interrupted" || ev.error === "canceled")) return; next(); };
      try { window.speechSynthesis.speak(u); } catch (e) { /* */ }
    }
    next();
  }
  function speakBtn(text, label) {
    return '<button type="button" class="icon-btn" data-speak="' + esc(text) + '" aria-label="' + esc(label || "Listen / Escuchar") + '" title="Listen / Escuchar">' + ic("volume-2") + "</button>";
  }
  function slowBtn(text) {
    return '<button type="button" class="icon-btn" data-speak="' + esc(text) + '" data-rate="0.62" aria-label="Listen slowly / Escuchar despacio" title="Slowly / Despacio">🐢</button>';
  }
  // Un solo manejador para todos los botones de audio
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-speak]") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var rate = parseFloat(b.getAttribute("data-rate")) || 0;
    speak(b.getAttribute("data-speak"), {
      rate: rate || undefined,
      onChunk: function () { b.classList.add("is-playing"); },
      onEnd: function () { b.classList.remove("is-playing"); }
    });
  });

  /* Panel de ajustes de audio (botón de la barra superior) */
  function initAudioPanel() {
    var btn = document.getElementById("audio-btn");
    if (!btn) return;
    var panel = document.createElement("div");
    panel.id = "audio-panel";
    panel.className = "audio-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Audio settings / Ajustes de audio");
    panel.innerHTML =
      '<div class="audio-head"><strong>' + ic("volume-2") + ' Audio</strong><button type="button" class="icon-btn" data-act="close" aria-label="Close / Cerrar">' + ic("x") + "</button></div>" +
      '<div class="audio-row"><span class="audio-label">Accent / Acento</span><div class="seg" data-group="accent">' +
      '<button type="button" data-val="auto">Auto</button><button type="button" data-val="gb">🇬🇧 British</button><button type="button" data-val="us">🇺🇸 American</button></div></div>' +
      '<div class="audio-row"><span class="audio-label">Speed / Velocidad</span><div class="seg" data-group="rate">' +
      '<button type="button" data-val="0.7">🐢 Slow</button><button type="button" data-val="0.95">Normal</button><button type="button" data-val="1.15">🐇 Fast</button></div></div>' +
      '<div class="audio-row"><label class="audio-label" for="voice-sel">Voice / Voz</label><select id="voice-sel"></select></div>' +
      '<label class="audio-check"><input type="checkbox" id="auto-chk"> <span>Auto-play on flashcards<br><small class="es-inline">Reproducir solo en las tarjetas</small></span></label>' +
      '<div class="btn-row" style="margin-top:12px"><button type="button" class="btn sm" data-act="test">' + ic("play") + ' Test / Probar</button></div>' +
      '<p class="hint" id="voice-hint"></p>';
    document.body.appendChild(panel);

    var sel = panel.querySelector("#voice-sel");
    var hint = panel.querySelector("#voice-hint");
    function fillVoices() {
      var opts = '<option value="">Best available / La mejor disponible</option>';
      voicesCache.slice().sort(function (a, b) { return voiceScore(b) - voiceScore(a); }).forEach(function (v) {
        opts += '<option value="' + esc(v.voiceURI) + '">' + esc(v.name) + " (" + esc(voiceLang(v)) + ")</option>";
      });
      sel.innerHTML = opts;
      sel.value = audio.voiceURI || "";
      if (sel.value !== (audio.voiceURI || "")) sel.value = "";
      var cur = pickVoice();
      hint.textContent = !canSpeak ? "Your browser can't read text aloud. / Tu navegador no puede leer en voz alta."
        : cur ? "Using / Usando: " + cur.name + " (" + voiceLang(cur) + ")"
        : "No English voice found on this device. / No hay voz en inglés en este dispositivo.";
    }
    function paint() {
      panel.querySelectorAll(".seg").forEach(function (g) {
        var key = g.getAttribute("data-group");
        g.querySelectorAll("button").forEach(function (b) {
          b.setAttribute("aria-pressed", String(String(audio[key]) === b.getAttribute("data-val")));
        });
      });
      panel.querySelector("#auto-chk").checked = !!audio.auto;
    }
    voicesListeners.push(fillVoices);
    fillVoices(); paint();

    panel.addEventListener("click", function (e) {
      var seg = e.target.closest(".seg button");
      if (seg) {
        var key = seg.parentNode.getAttribute("data-group");
        audio[key] = key === "rate" ? parseFloat(seg.getAttribute("data-val")) : seg.getAttribute("data-val");
        if (key === "accent") audio.voiceURI = "";
        saveAudio(); paint(); fillVoices();
        return;
      }
      var act = e.target.closest("[data-act]");
      if (!act) return;
      if (act.getAttribute("data-act") === "close") close();
      if (act.getAttribute("data-act") === "test") speak("Hello! This is how I sound. Let's practise English together.");
    });
    sel.addEventListener("change", function () { audio.voiceURI = sel.value; saveAudio(); fillVoices(); });
    panel.querySelector("#auto-chk").addEventListener("change", function (e) { audio.auto = e.target.checked; saveAudio(); });

    function open() { panel.hidden = false; btn.setAttribute("aria-expanded", "true"); }
    function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () { if (panel.hidden) open(); else close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Imágenes (emojis de Twemoji, con respaldo al emoji del sistema) ---------- */
  function twemojiSrc(emoji) {
    var cps = Array.from(emoji).map(function (ch) { return ch.codePointAt(0).toString(16); });
    if (emoji.indexOf("‍") < 0) cps = cps.filter(function (c) { return c !== "fe0f"; });
    return "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/" + cps.join("-") + ".svg";
  }
  function pic(emoji, cls) {
    return '<span class="pic ' + (cls || "") + '" aria-hidden="true"><img src="' + twemojiSrc(emoji) + '" alt="" loading="lazy" decoding="async" data-e="' +
      esc(emoji) + '" onerror="this.replaceWith(document.createTextNode(this.getAttribute(\'data-e\')))"></span>';
  }
  function realImage(w) { return w.i || WORD_IMAGES[w.en] || ""; }
  function wordImage(w, topic) { return realImage(w) || topic.icon || "📘"; }

  /* ---------- Confeti de celebración ---------- */
  function confetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var wrap = document.createElement("div");
    wrap.className = "confetti";
    wrap.setAttribute("aria-hidden", "true");
    var colors = ["#4d7133", "#6a9a47", "#f59e0b", "#0d9488", "#ea580c", "#2a3322"];
    var html = "";
    for (var i = 0; i < 46; i++) {
      html += '<i style="left:' + Math.round(Math.random() * 100) + "%;background:" + colors[i % colors.length] +
        ";animation-delay:" + (Math.random() * 0.7).toFixed(2) + "s;transform:rotate(" + Math.round(Math.random() * 360) + 'deg)"></i>';
    }
    wrap.innerHTML = html;
    document.body.appendChild(wrap);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 3600);
  }

  /* ---------- Cuestionario reutilizable ---------- */
  /* questions: [{ type: "choice"|"gap", q, options, answer, explain, img }]
     opts: { onFinish(score, total), retry(), backHref, backLabel } */
  function runQuiz(container, questions, opts) {
    var i = 0, score = 0, mistakes = [];
    var answered = false;

    function render() {
      answered = false;
      var q = questions[i];
      var pct = Math.round(i / questions.length * 100);
      var html = '<div class="card quiz" aria-live="polite">' +
        '<div class="quiz-count"><span>Question ' + (i + 1) + " / " + questions.length + '</span><span>' + ic("circle-check") + " " + score + "</span></div>" +
        '<div class="progressbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div>' +
        (q.img ? '<div class="q-pic">' + pic(q.img, "big") + "</div>" : "") +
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
        (ok ? ic("circle-check") + " Correct! / ¡Correcto!" : ic("circle-x") + " Not quite. / No es correcto. The answer is / La respuesta es: <strong>" + esc(correctText) + "</strong>") +
        (q.explain ? '<div class="explain" lang="es">' + ic("lightbulb") + " " + esc(q.explain) + "</div>" : "") +
        "</div>" +
        '<div class="btn-row"><button class="btn" data-act="next">' + (i + 1 < questions.length ? "Next / Siguiente" : "See results / Ver resultados") + " " + ic("arrow-right") + "</button></div>";
      fb.innerHTML = html;
      var nb = fb.querySelector('[data-act="next"]');
      nb.addEventListener("click", next);
      if (q.type !== "gap") nb.focus();
      if (ok) score++; else mistakes.push({ q: q.q, correct: correctText });
      container.querySelector(".quiz-count span:last-child").innerHTML = ic("circle-check") + " " + score;
    }

    function checkChoice(k) {
      if (answered) return;
      answered = true;
      var q = questions[i];
      container.querySelectorAll(".option").forEach(function (b, idx) {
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
      var icon = pct >= 90 ? "trophy" : pct >= 70 ? "party-popper" : pct >= 50 ? "thumbs-up" : "rocket";
      var msg = pct >= 90 ? ["Excellent!", "¡Excelente! Eres increíble."] : pct >= 70 ? ["Very good!", "¡Muy bien! Sigue así."] : pct >= 50 ? ["Good job. Keep practising!", "Bien hecho. ¡Sigue practicando!"] : ["Don't give up! Read the explanations and try again.", "¡No te rindas! Repasa las explicaciones e inténtalo otra vez."];
      var html = '<div class="card result"><div class="trophy">' + ic(icon) + "</div>" +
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
        '<button class="btn" data-act="retry">' + ic("rotate-ccw") + " Try again / Repetir</button>" +
        (opts.backHref ? '<a class="btn secondary" href="' + opts.backHref + '">' + esc(opts.backLabel || "Back / Volver") + "</a>" : "") +
        "</div></div>";
      container.innerHTML = html;
      if (opts.onFinish) opts.onFinish(score, total);
      if (pct >= 80) confetti();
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
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) return;
      var k = -1;
      if (e.key >= "1" && e.key <= "9") k = parseInt(e.key, 10) - 1;
      else if (/^[a-dA-D]$/.test(e.key)) k = e.key.toLowerCase().charCodeAt(0) - 97;
      if (k >= 0 && k < q.options.length) checkChoice(k);
    }
    document.addEventListener("keydown", onKey);

    render();
  }

  /* ---------- Niveles (A1 / A2 / B1) ---------- */
  var LEVELS = [
    { id: "A1", en: "Beginner", es: "Principiante" },
    { id: "A2", en: "Elementary", es: "Básico" },
    { id: "B1", en: "Intermediate", es: "Intermedio" }
  ];
  var LEVEL_KEY = "english-practice-level-v1";
  var levelFilter = "A1";
  try {
    var savedLevel = window.localStorage.getItem(LEVEL_KEY);
    if (savedLevel === "A1" || savedLevel === "A2" || savedLevel === "B1") levelFilter = savedLevel;
  } catch (e) { /* ignorar */ }
  function setLevel(lv) {
    levelFilter = lv;
    try { window.localStorage.setItem(LEVEL_KEY, lv); } catch (e) { /* ignorar */ }
  }
  function filterBar(items) {
    return '<div class="filters" role="group" aria-label="Level / Nivel">' + LEVELS.map(function (l) {
      var n = items.filter(function (x) { return x.level === l.id; }).length;
      return '<button type="button" class="chip" data-level="' + l.id + '" aria-pressed="' + (levelFilter === l.id) + '">' +
        "<strong>" + l.id + '</strong> <span class="chip-name">' + l.en + ' <span class="es-inline">/ ' + l.es + '</span></span> <span class="count">' + n + "</span></button>";
    }).join("") + "</div>";
  }
  function bindFilter(rerender) {
    main.querySelectorAll("[data-level]").forEach(function (b) {
      b.addEventListener("click", function () { setLevel(b.getAttribute("data-level")); rerender(); });
    });
  }
  function byLevel(items) { return items.filter(function (x) { return x.level === levelFilter; }); }
  // Cuántos temas de un nivel ha completado el estudiante
  function levelStats(lv) {
    var done = 0, total = 0;
    [["grammar", GRAMMAR], ["vocab", VOCAB], ["reading", READING]].forEach(function (pair) {
      pair[1].forEach(function (it) {
        if (it.level !== lv) return;
        total++;
        if (progress[pair[0]][it.id]) done++;
      });
    });
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
  }

  /* ---------- Inicio ---------- */
  function dailyQuote() {
    if (!QUOTES.length) return { en: "Don't forget to smile!", es: "¡No olvides sonreír!" };
    var d = new Date();
    var n = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 0)) / 86400000);
    return QUOTES[n % QUOTES.length];
  }
  function skillCards() {
    var lv = levelFilter;
    function n(list) { return list.filter(function (x) { return x.level === lv; }).length; }
    var cards = [
      { href: "#/grammar", icon: "spell-check", color: "green", en: "Grammar", es: "Gramática", d: "Clear rules, examples with audio and exercises with instant correction.", de: "Reglas claras, ejemplos con audio y ejercicios con corrección al instante.", meta: n(GRAMMAR) + " topics · " + lv },
      { href: "#/vocabulary", icon: "languages", color: "teal", en: "Vocabulary", es: "Vocabulario", d: "Flashcards with pictures and sound, plus quizzes by topic.", de: "Tarjetas con imágenes y sonido, y tests por temas.", meta: n(VOCAB) + " topics · " + lv },
      { href: "#/reading", icon: "book-open", color: "orange", en: "Reading", es: "Lectura", d: "Short texts you can listen to, with questions to check understanding.", de: "Textos cortos que puedes escuchar, con preguntas de comprensión.", meta: n(READING) + " texts · " + lv },
      { href: "#/listening", icon: "headphones", color: "amber", en: "Listening", es: "Escucha y dictado", d: "Listen to a sentence and write what you hear.", de: "Escucha una frase y escribe lo que oyes.", meta: (LISTENING[lv] || []).length + " sentences · " + lv },
      { href: "#/verbs", icon: "repeat", color: "brand", en: "Irregular verbs", es: "Verbos irregulares", d: "Search the table, hear the pronunciation and practise.", de: "Busca en la tabla, escucha la pronunciación y practica.", meta: VERBS.length + " verbs" },
      { href: "#/progress", icon: "trending-up", color: "slate", en: "My progress", es: "Mi progreso", d: "See your scores, your streak and what to practise next.", de: "Mira tus resultados, tu racha y qué practicar después.", meta: "Saved on this device" }
    ];
    return cards.map(function (c) {
      return '<a class="feature" href="' + c.href + '"><span class="ic-box ' + c.color + '">' + ic(c.icon) + "</span>" +
        "<h3>" + c.en + ' <span class="es-inline">/ ' + c.es + "</span></h3>" +
        "<p>" + esc(c.d) + "</p>" + es(c.de) +
        '<span class="meta">' + esc(c.meta) + '</span><span class="go">Open / Abrir ' + ic("arrow-right") + "</span></a>";
    }).join("");
  }
  function levelCards() {
    var info = {
      A1: { d: "Para empezar desde cero.", can: ["Introduce myself and my family", "Understand simple words and phrases", "Ask and answer basic questions"] },
      A2: { d: "Para hablar de tu día a día.", can: ["Talk about my routine and past events", "Understand short texts and conversations", "Shop, travel and ask for directions"] },
      B1: { d: "Para ganar independencia.", can: ["Give opinions and explain plans", "Understand the main ideas of clear texts", "Deal with most situations when travelling"] }
    };
    return LEVELS.map(function (l) {
      var st = levelStats(l.id);
      return '<button type="button" class="level-card" data-pick="' + l.id + '" aria-pressed="' + (levelFilter === l.id) + '">' +
        '<div class="level-top"><span class="level-code">' + l.id + "</span>" + (levelFilter === l.id ? '<span class="badge ' + l.id + '">' + ic("circle-check") + " Selected</span>" : "") + "</div>" +
        "<h3>" + l.en + ' <span class="es-inline">/ ' + l.es + "</span></h3>" + es(info[l.id].d) +
        "<ul>" + info[l.id].can.map(function (c) { return "<li>" + ic("circle-check") + "<span>" + esc(c) + "</span></li>"; }).join("") + "</ul>" +
        '<div class="mini-bar"><div style="width:' + st.pct + '%"></div></div>' +
        '<span class="lvl-prog">' + st.done + " / " + st.total + " topics completed · temas completados</span></button>";
    }).join("");
  }
  function pageHome() {
    layout("home");
    setTitle("");
    var q = dailyQuote();
    var done = levelStats("A1").done + levelStats("A2").done + levelStats("B1").done;
    var sk = streak();
    var who = progress.name ? esc(progress.name) : "";

    var html = '<section class="hero"><div class="hero-inner">' +
      '<div class="hero-copy">' +
      '<span class="pill">' + ic("circle-check") + (who ? "Hello, " + who + "!" : "Free practice · Práctica gratis") + "</span>" +
      "<h1>Every day you practise, <em>you speak a little better.</em></h1>" +
      '<p class="hero-lead">Grammar, vocabulary, reading and listening in one place. Learn at your own pace, with explanations in English and Spanish.</p>' +
      es("Gramática, vocabulario, lectura y escucha en un solo lugar. Aprende a tu ritmo, con explicaciones en inglés y español.") +
      '<div class="hero-cta"><button type="button" class="btn" data-scroll="levels">Start / Empezar ' + ic("arrow-right") + "</button>" +
      '<button type="button" class="btn secondary" data-scroll="how">How it works / Cómo funciona</button></div>' +
      '<p class="hero-note">No account needed · Works on your phone · 100% free<br><span class="es-inline">Sin cuenta · Funciona en tu celular · 100% gratis</span></p>' +
      "</div>" +
      '<div class="hero-card"><div class="hero-card-inner">' +
      '<div class="hero-avatar"><img src="assets/logo-512.jpg" alt="Kil, your teacher / tu profesor" width="168" height="168"></div>' +
      '<div class="hero-quote">"Don\'t forget to smile"</div>' +
      '<div class="stat-pills">' +
      '<span class="stat-pill">' + ic("flame", "fire") + (sk ? sk + "-day streak" : "Start your streak") + "</span>" +
      '<span class="stat-pill">' + ic("star", "star") + progress.stats.correct + " correct answers</span>" +
      '<span class="stat-pill">' + ic("target", "tgt") + done + " topics done</span>" +
      '<span class="stat-pill">' + ic("trophy", "trophy") + "Levels A1 · A2 · B1</span>" +
      "</div></div></div>" +
      "</div></section>";

    html += '<div class="quote-band"><div class="quote-band-inner"><span class="ic-box sm">' + ic("sparkles") + "</span><div>" +
      "<q>" + esc(q.en) + '</q><span class="es" lang="es">' + esc(q.es) + "</span></div></div></div>";

    html += '<section class="section" id="levels"><div class="section-inner"><div class="section-head">' +
      '<span class="eyebrow">Step 1 · Paso 1</span><h2>Choose your level</h2>' + es("Elige tu nivel. Toda la página se adapta a él. Puedes cambiarlo cuando quieras.") + "</div>" +
      '<div class="grid three" id="level-grid">' + levelCards() + "</div>" + testBanner() + "</div></section>";

    html += '<section class="section cream"><div class="section-inner"><div class="section-head">' +
      '<span class="eyebrow">Step 2 · Paso 2</span><h2>What do you want to practise today?</h2>' + es("¿Qué quieres practicar hoy?") + "</div>" +
      '<div class="grid three" id="skill-grid">' + skillCards() + "</div></div></section>";

    html += '<section class="section" id="how"><div class="section-inner"><div class="section-head">' +
      '<img class="mascot" src="assets/koala.svg" alt="" width="72" height="72">' +
      '<span class="eyebrow">How it works · Cómo funciona</span><h2>Practising is very simple</h2>' + es("Practicar es muy sencillo") + "</div>" +
      '<div class="steps">' +
      howStep(1, "target", "c1", "Pick your level", "Elige tu nivel", "Start with A1, A2 or B1. Not sure? Try A2 and see how it feels.", "Empieza con A1, A2 o B1. ¿No estás seguro? Prueba A2.") +
      howStep(2, "book-open", "c2", "Learn the rule", "Aprende la regla", "Read the short explanation and listen to the examples.", "Lee la explicación corta y escucha los ejemplos.") +
      howStep(3, "repeat", "c3", "Practise", "Practica", "Do exercises and get the answer instantly, with a clear explanation.", "Haz ejercicios y recibe la respuesta al momento, con explicación.") +
      howStep(4, "trending-up", "c4", "See your progress", "Mira tu progreso", "Repeat to beat your best score and keep your daily streak.", "Repite para superar tu mejor nota y mantener tu racha diaria.") +
      "</div></div></section>";

    html += '<section class="section dark"><div class="section-inner"><div class="section-head">' +
      '<span class="eyebrow">Study tips · Consejos</span><h2>How to learn faster</h2>' + es("Cómo aprender más rápido") + "</div>" +
      '<div class="grid">' +
      tip("c1", "clock", "10 minutes every day", "10 minutos cada día", "A little every day is better than two hours once a week.", "Un poco cada día es mejor que dos horas una vez por semana.") +
      tip("c2", "mic", "Say it out loud", "Dilo en voz alta", "Press the speaker, listen, and repeat each word and sentence.", "Pulsa el altavoz, escucha y repite cada palabra y frase.") +
      tip("c3", "lightbulb", "Learn from mistakes", "Aprende de tus errores", "Mistakes are normal! Read the explanation and try again.", "¡Los errores son normales! Lee la explicación e inténtalo otra vez.") +
      tip("c4", "rotate-ccw", "Review often", "Repasa a menudo", "Repeat the quizzes until you beat your best score.", "Repite los tests hasta superar tu mejor nota.") +
      "</div></div></section>";

    html += '<div class="cta-wrap"><div class="cta"><h2>Ready to speak English with confidence?</h2>' +
      '<p>Practise here every day, and talk with your teacher in live, personalised classes.<br><span class="es-inline" style="color:#b9c9ad">Practica aquí cada día y habla con tu profesor en clases en vivo y personalizadas.</span></p>' +
      '<div class="btn-row"><a class="btn light" href="' + SITE_URL + '" target="_blank" rel="noopener">Agenda tu primera clase gratis ' + ic("arrow-right") + "</a></div></div></div>";

    main.innerHTML = html;

    function howStep(n, icon, c, en, esT, d, de) {
      return '<div class="step"><span class="step-num">' + n + "</span>" + ic(icon, c) + "<h3>" + en + ' <span class="es-inline">/ ' + esT + "</span></h3><p>" + esc(d) + "</p>" + es(de) + "</div>";
    }
    function tip(c, icon, en, esT, d, de) {
      return '<div class="tip"><div class="tip-head"><span class="ic-box sm ' + c + '">' + ic(icon) + "</span><h3>" + en + ' <span class="es-inline">/ ' + esT + "</span></h3></div><p>" + esc(d) + "</p>" + es(de) + "</div>";
    }

    main.querySelectorAll("[data-scroll]").forEach(function (b) {
      b.addEventListener("click", function () {
        var el = document.getElementById(b.getAttribute("data-scroll"));
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    function bindPick(b) {
      b.addEventListener("click", function () {
        setLevel(b.getAttribute("data-pick"));
        document.getElementById("level-grid").innerHTML = levelCards();
        document.getElementById("skill-grid").innerHTML = skillCards();
        document.querySelectorAll("#level-grid [data-pick]").forEach(bindPick);
        var grid = document.getElementById("skill-grid");
        if (grid) grid.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
    document.querySelectorAll("#level-grid [data-pick]").forEach(bindPick);
  }

  /* ---------- Gramática ---------- */
  function pageGrammarList() {
    layout("page");
    setTitle("Grammar");
    var html = pageHead({ eyebrow: "Grammar · Gramática", title: "Grammar", es: "Elige tu nivel y un tema. Primero lee la explicación y después haz los ejercicios." }) + filterBar(GRAMMAR) + '<div class="grid three">';
    byLevel(GRAMMAR).forEach(function (t) {
      html += '<a class="tile" href="#/grammar/' + esc(t.id) + '"><div class="tile-top"><span class="ic-box sm green">' + ic("spell-check") + '</span><span class="right">' + bestBadge("grammar", t.id) + "</span></div>" +
        "<h3>" + esc(t.title.en) + "</h3>" + es(t.title.es) +
        '<div class="meta">' + t.exercises.length + " exercises / ejercicios</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageGrammarList);
  }
  function pageGrammarTopic(id) {
    var t = GRAMMAR.filter(function (x) { return x.id === id; })[0];
    if (!t) return notFound();
    layout("page");
    setTitle(t.title.en);
    var html = backLink("#/grammar", "Grammar / Gramática") +
      pageHead({ badge: t.level, title: t.title.en, es: t.title.es }) +
      '<details class="theory" open><summary><span>' + ic("book-open") + ' Explanation <span class="es-inline">/ Explicación</span></span>' + ic("chevron-down", "chev") + '</summary><div class="theory-body">';
    t.theory.forEach(function (r) {
      html += '<div class="rule"><h3>' + esc(r.title.en) + ' <span class="es-inline">/ ' + esc(r.title.es) + "</span></h3>" +
        "<p>" + esc(r.text.en) + '</p><p class="es" lang="es">' + esc(r.text.es) + "</p>";
      if (r.examples && r.examples.length) {
        html += '<ul class="examples">' + r.examples.map(function (ex) {
          return "<li><span>" + esc(ex) + "</span>" + speakBtn(ex.replace(/\(.*?\)/g, "")) + "</li>";
        }).join("") + "</ul>";
      }
      html += "</div>";
    });
    html += "</div></details>" +
      '<h2 id="practice">' + ic("pencil-line") + ' Practice <span class="es-inline">/ Práctica</span></h2><div id="quiz"></div>';
    main.innerHTML = html;

    function start() {
      runQuiz(document.getElementById("quiz"), shuffle(t.exercises), {
        onFinish: function (s, n) { recordScore("grammar", t.id, s, n); },
        retry: start,
        backHref: "#/grammar", backLabel: "Other topics / Otros temas"
      });
    }
    start();
  }

  /* ---------- Vocabulario ---------- */
  function pageVocabList() {
    layout("page");
    setTitle("Vocabulary");
    var html = pageHead({ eyebrow: "Vocabulary · Vocabulario", title: "Vocabulary", es: "Elige tu nivel, aprende palabras con tarjetas con imágenes y haz el test." }) + filterBar(VOCAB) + '<div class="grid three">';
    byLevel(VOCAB).forEach(function (t) {
      html += '<a class="tile" href="#/vocabulary/' + esc(t.id) + '"><div class="tile-top"><span class="tile-icon" aria-hidden="true">' + pic(t.icon, "mini") + '</span><span class="right">' + bestBadge("vocab", t.id) + "</span></div>" +
        "<h3>" + esc(t.title.en) + "</h3>" + es(t.title.es) +
        '<div class="meta">' + t.words.length + " words / palabras</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageVocabList);
  }
  function pageVocabTopic(id, mode) {
    var t = VOCAB.filter(function (x) { return x.id === id; })[0];
    if (!t) return notFound();
    layout("page");
    mode = mode || "cards";
    setTitle(t.title.en);
    var tabs = [["cards", "layers", "Flashcards"], ["list", "list-checks", "List / Lista"], ["quiz", "puzzle", "Quiz / Test"]];
    var html = backLink("#/vocabulary", "Vocabulary / Vocabulario") +
      pageHead({ badge: t.level, html: pic(t.icon, "mini") + " " + esc(t.title.en), es: t.title.es }) +
      '<div class="tabs" role="tablist">' + tabs.map(function (tb) {
        return '<button type="button" role="tab" aria-selected="' + (mode === tb[0]) + '" data-mode="' + tb[0] + '">' + ic(tb[1]) + " " + tb[2] + "</button>";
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
    function render(autoplay) {
      var w = words[i];
      var img = wordImage(w, t);
      body.innerHTML =
        '<p class="notice" style="text-align:center">Tap the card to see the translation. / Toca la tarjeta para ver la traducción.</p><div style="height:14px"></div>' +
        '<button type="button" class="flashcard" aria-label="Flip card / Girar tarjeta"><div class="flashcard-inner">' +
        '<div class="face front">' + pic(img, "card-pic") + '<div class="word">' + esc(w.en) + '</div><div class="tap">tap / toca</div></div>' +
        '<div class="face back" lang="es">' + pic(img, "card-pic small") + '<div class="word">' + esc(w.es) + '</div><div class="ex" lang="en">"' + esc(w.ex) + '"</div></div>' +
        "</div></button>" +
        '<div class="card-controls">' +
        '<button type="button" class="icon-btn" data-act="prev" aria-label="Previous / Anterior">' + ic("arrow-left") + "</button>" +
        '<span class="card-counter">' + (i + 1) + " / " + words.length + "</span>" +
        '<button type="button" class="icon-btn" data-act="next" aria-label="Next / Siguiente">' + ic("arrow-right") + "</button>" +
        speakBtn(w.en, "Listen to the word / Escuchar la palabra") +
        slowBtn(w.en) +
        '<button type="button" class="icon-btn" data-speak="' + esc(w.ex) + '" aria-label="Listen to the example / Escuchar el ejemplo" title="Example / Ejemplo">' + ic("message-circle") + "</button>" +
        '<button type="button" class="icon-btn" data-act="shuffle" aria-label="Shuffle / Mezclar" title="Shuffle / Mezclar">' + ic("shuffle") + "</button>" +
        "</div>" +
        '<label class="audio-check center"><input type="checkbox" id="fc-auto"' + (audio.auto ? " checked" : "") + '> <span>Auto-play audio / Reproducir audio automáticamente</span></label>' +
        '<div class="btn-row" style="justify-content:center"><a class="btn" href="#/vocabulary/' + esc(t.id) + '/quiz">Ready? Take the quiz / ¿Listo? Haz el test ' + ic("arrow-right") + "</a></div>";
      var card = body.querySelector(".flashcard");
      card.addEventListener("click", function () {
        card.classList.toggle("flipped");
        if (audio.auto) speak(card.classList.contains("flipped") ? w.ex : w.en);
      });
      body.querySelector('[data-act="prev"]').addEventListener("click", function () { i = (i - 1 + words.length) % words.length; render(true); });
      body.querySelector('[data-act="next"]').addEventListener("click", function () { i = (i + 1) % words.length; render(true); });
      body.querySelector('[data-act="shuffle"]').addEventListener("click", function () { words = shuffle(words); i = 0; render(true); });
      body.querySelector("#fc-auto").addEventListener("change", function (e) {
        audio.auto = e.target.checked; saveAudio();
        var chk = document.getElementById("auto-chk"); if (chk) chk.checked = audio.auto;
      });
      if (autoplay && audio.auto) speak(w.en);
    }
    function onKey(e) {
      if (!document.body.contains(body) || !body.querySelector(".flashcard")) { document.removeEventListener("keydown", onKey); return; }
      if (e.key === "ArrowRight") { i = (i + 1) % words.length; render(true); }
      else if (e.key === "ArrowLeft") { i = (i - 1 + words.length) % words.length; render(true); }
    }
    document.addEventListener("keydown", onKey);
    render(false);
  }
  function vocabList(body, t) {
    var html = '<div class="card table-wrap"><table class="wordlist"><thead><tr><th></th><th>English</th><th>Español</th><th></th></tr></thead><tbody>';
    t.words.forEach(function (w) {
      html += '<tr><td class="pic-cell">' + pic(wordImage(w, t), "mini") + '</td><td class="en">' + esc(w.en) + '<div class="ex">' + esc(w.ex) + '</div></td><td lang="es">' + esc(w.es) + "</td><td>" + speakBtn(w.en + ". " + w.ex) + "</td></tr>";
    });
    body.innerHTML = html + "</tbody></table></div>";
  }
  function vocabQuiz(body, t) {
    // Una imagen solo se usa en el test si ninguna otra palabra del tema tiene la misma imagen.
    function uniqueImage(w) {
      var im = realImage(w);
      if (!im) return "";
      var n = t.words.filter(function (x) { return realImage(x) === im; }).length;
      return n === 1 ? im : "";
    }
    function build() {
      var picked = shuffle(t.words).slice(0, Math.min(10, t.words.length));
      return picked.map(function (w, n) {
        var img = uniqueImage(w);
        var kind = (n % 3 === 2 && img) ? "pic" : (n % 2 === 0 ? "toEs" : "toEn");
        var others = shuffle(t.words.filter(function (x) { return x !== w; })).slice(0, 3);
        var opts = shuffle([w].concat(others));
        var q = {
          type: "choice",
          options: opts.map(function (o) { return kind === "toEs" ? o.es : o.en; }),
          answer: opts.indexOf(w),
          explain: w.en + " = " + w.es + ". Example: " + w.ex
        };
        if (kind === "pic") { q.q = "What is this? / ¿Qué es esto?"; q.img = img; }
        else if (kind === "toEs") q.q = "What does \"" + w.en + "\" mean? / ¿Qué significa?";
        else q.q = "How do you say \"" + w.es + "\" in English? / ¿Cómo se dice en inglés?";
        return q;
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

  /* ---------- Lectura ---------- */
  function pageReadingList() {
    layout("page");
    setTitle("Reading");
    var html = pageHead({ eyebrow: "Reading · Lectura", title: "Reading", es: "Elige tu nivel, lee el texto con calma y responde a las preguntas. Puedes escucharlo." }) + filterBar(READING) + '<div class="grid three">';
    byLevel(READING).forEach(function (r) {
      html += '<a class="tile" href="#/reading/' + esc(r.id) + '"><div class="tile-top"><span class="ic-box sm orange">' + ic("book-open") + '</span><span class="right">' + bestBadge("reading", r.id) + "</span></div>" +
        "<h3>" + esc(r.title) + "</h3>" +
        "<p>" + esc(r.text[0].slice(0, 100)) + "…</p>" +
        '<div class="meta">' + r.questions.length + " questions / preguntas</div></a>";
    });
    main.innerHTML = html + "</div>";
    bindFilter(pageReadingList);
  }
  function pageReadingText(id) {
    var r = READING.filter(function (x) { return x.id === id; })[0];
    if (!r) return notFound();
    layout("page");
    setTitle(r.title);
    var sentences = [];
    var paras = r.text.map(function (p) {
      return "<p>" + splitSentences(p).map(function (sent) {
        var n = sentences.length;
        sentences.push(sent);
        return '<span class="sent" data-s="' + n + '" tabindex="0" role="button" title="Listen from here / Escuchar desde aquí">' + esc(sent) + "</span>";
      }).join(" ") + "</p>";
    }).join("");
    var html = backLink("#/reading", "Reading / Lectura") +
      pageHead({ badge: r.level, title: r.title }) +
      '<div class="card reading-text"><div class="btn-row" style="margin:0 0 12px">' +
      '<button type="button" class="btn sm" data-act="read">' + ic("volume-2") + " Listen / Escuchar</button>" +
      '<button type="button" class="btn secondary sm" data-act="slow">🐢 Slowly / Despacio</button>' +
      '<button type="button" class="btn secondary sm" data-act="stop">' + ic("square") + " Stop / Parar</button></div>" +
      '<p class="hint" style="margin-top:0">Tip: tap any sentence to listen from there. / Consejo: toca una frase para escuchar desde ahí.</p>' +
      paras + "</div>";
    if (r.glossary && r.glossary.length) {
      html += '<div class="card"><h3>' + ic("search") + ' Useful words <span class="es-inline">/ Palabras útiles</span></h3><div class="glossary">' +
        r.glossary.map(function (g) { return "<span><b>" + esc(g.en) + '</b> = <span lang="es">' + esc(g.es) + "</span></span>"; }).join("") + "</div></div>";
    }
    html += '<h2>' + ic("circle-help") + ' Questions <span class="es-inline">/ Preguntas</span></h2><p class="muted">You can scroll up to read the text again. / Puedes subir para volver a leer el texto.</p><div id="quiz"></div>';
    main.innerHTML = html;

    function mark(idx) {
      main.querySelectorAll(".sent.now").forEach(function (el) { el.classList.remove("now"); });
      if (idx < 0) return;
      var el = main.querySelector('.sent[data-s="' + idx + '"]');
      if (!el) return;
      el.classList.add("now");
      var rect = el.getBoundingClientRect();
      if (rect.top < 90 || rect.bottom > window.innerHeight - 100) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    function play(from, rate) {
      speak(sentences.slice(from), { rate: rate, onChunk: function (k) { mark(from + k); }, onEnd: function () { mark(-1); } });
    }
    main.querySelector('[data-act="read"]').addEventListener("click", function () { play(0); });
    main.querySelector('[data-act="slow"]').addEventListener("click", function () { play(0, 0.65); });
    main.querySelector('[data-act="stop"]').addEventListener("click", function () { stopSpeaking(); mark(-1); });
    main.querySelectorAll(".sent").forEach(function (el) {
      var go = function () { play(parseInt(el.getAttribute("data-s"), 10)); };
      el.addEventListener("click", go);
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    function start() {
      runQuiz(document.getElementById("quiz"), r.questions.map(function (q) { return Object.assign({ type: "choice" }, q); }), {
        onFinish: function (s, n) { recordScore("reading", r.id, s, n); },
        retry: start,
        backHref: "#/reading", backLabel: "Other texts / Otros textos"
      });
    }
    start();
  }

  /* ---------- Escucha ---------- */
  function pageListeningHome() {
    layout("page");
    setTitle("Listening");
    var html = pageHead({ eyebrow: "Listening · Escucha", title: "Listening & dictation", es: "Pulsa el botón, escucha la frase y escríbela. Puedes escucharla las veces que quieras." });
    if (!canSpeak) html += '<p class="notice">Your browser can\'t read text aloud. Try Chrome, Edge or Safari. / Tu navegador no puede leer en voz alta. Prueba Chrome, Edge o Safari.</p><div style="height:14px"></div>';
    html += '<div class="grid three">';
    LEVELS.forEach(function (l) {
      var lv = l.id;
      var done = (progress.listening[lv] || []).length;
      html += '<a class="tile" href="#/listening/' + lv + '"><div class="tile-top"><span class="ic-box sm amber">' + ic("headphones") + '</span><span class="right">' + badge(lv) + (done ? '<span class="badge done">' + ic("circle-check") + done + "</span>" : "") + "</span></div>" +
        "<h3>Level " + lv + " · " + l.en + "</h3>" + es("Frases de nivel " + lv) +
        '<div class="meta">' + (LISTENING[lv] || []).length + " sentences / frases</div></a>";
    });
    main.innerHTML = html + "</div>";
  }
  function pageListening(level) {
    var list = LISTENING[level];
    if (!list) return notFound();
    layout("page");
    setTitle("Listening " + level);
    var order = shuffle(list.map(function (_, k) { return k; }));
    var pos = 0, totalPct = 0, count = 0;
    main.innerHTML = backLink("#/listening", "Listening / Escucha") +
      pageHead({ badge: level, title: "Dictation " + level, es: "Dictado: escucha y escribe exactamente lo que oyes." }) +
      '<div id="listen"></div>';
    var box = document.getElementById("listen");

    function render() {
      var idx = order[pos];
      var sentence = list[idx];
      var pct = Math.round(pos / order.length * 100);
      box.innerHTML = '<div class="card listen-box">' +
        '<div class="quiz-count"><span>Sentence ' + (pos + 1) + " / " + order.length + "</span><span></span></div>" +
        '<div class="progressbar"><div style="width:' + pct + '%"></div></div>' +
        '<button type="button" class="big-play" data-act="play" aria-label="Play / Reproducir">' + ic("play") + "</button>" +
        '<div class="btn-row" style="justify-content:center;margin-top:0"><button type="button" class="btn secondary sm" data-act="slow">🐢 Slow / Lento</button></div>' +
        '<label for="dict" class="es-inline" style="display:block;margin:18px 0 6px;text-align:left">Write what you hear / Escribe lo que oyes</label>' +
        '<input id="dict" class="answer-input" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false">' +
        '<div class="btn-row"><button type="button" class="btn" data-act="check">Check / Comprobar</button>' +
        '<button type="button" class="btn secondary" data-act="skip">Show answer / Ver respuesta</button></div>' +
        '<div class="fb" aria-live="polite"></div></div>';
      var input = box.querySelector("#dict");
      var checked = false;
      box.querySelector('[data-act="play"]').addEventListener("click", function () { speak(sentence, { rate: 0.9 }); input.focus(); });
      box.querySelector('[data-act="slow"]').addEventListener("click", function () { speak(sentence, { rate: 0.6 }); input.focus(); });
      box.querySelector('[data-act="check"]').addEventListener("click", function () { if (!checked) { checked = true; check(input.value); } });
      box.querySelector('[data-act="skip"]').addEventListener("click", function () { if (!checked) { checked = true; check(""); } });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); if (!checked) { checked = true; check(input.value); } else nextSentence(); }
      });
      setTimeout(function () { speak(sentence, { rate: 0.9 }); }, 300);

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
          if (arr.indexOf(idx) === -1) arr.push(idx);
          markPractice(1);
        } else markPractice(0);
        input.readOnly = true;
        input.classList.add(pc >= 90 ? "correct" : "wrong");
        var fb = box.querySelector(".fb");
        fb.innerHTML = '<div class="feedback ' + (pc >= 90 ? "ok" : "bad") + '">' +
          (pc === 100 ? ic("circle-check") + " Perfect! / ¡Perfecto!" : pc >= 90 ? ic("circle-check") + " Very good! / ¡Muy bien! (" + pc + "%)" : "You got " + pc + "% of the words. / Has acertado el " + pc + "% de las palabras.") +
          '<div class="explain">Correct sentence / Frase correcta:</div><div class="diff">' + diff + "</div></div>" +
          '<div class="btn-row"><button type="button" class="btn" data-act="next">' + (pos + 1 < order.length ? "Next / Siguiente" : "Finish / Terminar") + " " + ic("arrow-right") + "</button>" +
          '<button type="button" class="btn secondary" data-speak="' + esc(sentence) + '">' + ic("volume-2") + " Listen again / Escuchar otra vez</button></div>";
        fb.querySelector('[data-act="next"]').addEventListener("click", nextSentence);
      }
    }
    function nextSentence() {
      pos++;
      if (pos < order.length) { render(); return; }
      var avg = count ? Math.round(totalPct / count) : 0;
      box.innerHTML = '<div class="card result"><div class="trophy">' + ic("headphones") + '</div><div class="score">' + avg + "%</div>" +
        "<h2>Average accuracy</h2>" + es("Precisión media") +
        '<div class="btn-row" style="justify-content:center"><button type="button" class="btn" data-act="again">' + ic("rotate-ccw") + ' Try again / Repetir</button>' +
        '<a class="btn secondary" href="#/listening">Back / Volver</a></div></div>';
      if (avg >= 80) confetti();
      box.querySelector('[data-act="again"]').addEventListener("click", function () { pageListening(level); });
    }
    render();
  }

  /* ---------- Verbos irregulares ---------- */
  function pageVerbs(mode) {
    layout("page");
    setTitle("Irregular verbs");
    mode = mode || "table";
    var html = pageHead({ eyebrow: "Irregular verbs · Verbos irregulares", title: "Irregular verbs", es: "Consulta la tabla, escucha la pronunciación y practica." }) +
      '<div class="tabs" role="tablist">' +
      '<button type="button" role="tab" data-mode="table" aria-selected="' + (mode === "table") + '">' + ic("list-checks") + " Table / Tabla</button>" +
      '<button type="button" role="tab" data-mode="practice" aria-selected="' + (mode === "practice") + '">' + ic("pencil-line") + " Practice / Práctica</button></div>" +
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
      '<div class="card table-wrap" style="padding:8px 14px"><table class="verbs-table"><thead><tr><th>Base</th><th>Past simple</th><th>Past participle</th><th>Español</th><th></th></tr></thead><tbody></tbody></table></div>';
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
        '<div class="quiz-count"><span>Verb ' + (i + 1) + " / " + set.length + "</span><span>" + ic("circle-check") + " " + score + "</span></div>" +
        '<div class="progressbar"><div style="width:' + pct + '%"></div></div>' +
        '<p class="question" style="display:flex;align-items:center;gap:10px;margin-bottom:2px">' + esc(v[0]) + " " + speakBtn(v[0]) + "</p>" + es(v[3]) +
        '<div class="verb-inputs" style="margin-top:14px">' +
        '<div><label for="vp">Past simple</label><input id="vp" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        '<div><label for="vpp">Past participle</label><input id="vpp" class="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
        "</div>" +
        '<div class="btn-row"><button type="button" class="btn" data-act="check">Check / Comprobar</button></div><div class="fb" aria-live="polite"></div></div>';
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
        fb.innerHTML = '<div class="feedback ' + (ok ? "ok" : "bad") + '">' + (ok ? ic("circle-check") + " Correct! / ¡Correcto!" : ic("circle-x") + " The answer is / La respuesta es:") +
          '<div class="explain"><strong>' + esc(v[0]) + " – " + esc(v[1]) + " – " + esc(v[2]) + "</strong></div></div>" +
          '<div class="btn-row"><button type="button" class="btn" data-act="next">' + (i + 1 < set.length ? "Next / Siguiente" : "See results / Ver resultados") + " " + ic("arrow-right") + "</button>" +
          speakBtn(v[0] + ", " + v[1].replace(/\//g, ", ") + ", " + v[2].replace(/\//g, ", ")) + "</div>";
        fb.querySelector('[data-act="next"]').addEventListener("click", next);
        body.querySelector(".quiz-count span:last-child").innerHTML = ic("circle-check") + " " + score;
      }
    }
    function next() {
      i++;
      if (i < set.length) { render(); return; }
      var pct = Math.round(score / set.length * 100);
      if (!progress.verbs.best || pct > progress.verbs.best) progress.verbs.best = pct;
      progress.verbs.rounds = (progress.verbs.rounds || 0) + 1;
      markPractice(score);
      var html = '<div class="card result"><div class="trophy">' + ic(pct >= 80 ? "trophy" : "rocket") + '</div><div class="score">' + score + " / " + set.length + "</div>" +
        "<h2>" + (pct >= 80 ? "Great job!" : "Keep practising!") + "</h2>" + es(pct >= 80 ? "¡Muy bien hecho!" : "¡Sigue practicando!");
      if (mistakes.length) {
        html += '<div class="review"><h3>Review / Repasa</h3><ul>' + mistakes.map(function (v) {
          return "<li><strong>" + esc(v[0] + " – " + v[1] + " – " + v[2]) + '</strong> <span class="es-inline">(' + esc(v[3]) + ")</span></li>";
        }).join("") + "</ul></div>";
      }
      html += '<div class="btn-row" style="justify-content:center"><button type="button" class="btn" data-act="again">' + ic("rotate-ccw") + ' 10 more verbs / 10 verbos más</button>' +
        '<a class="btn secondary" href="#/verbs/table">See the table / Ver la tabla</a></div></div>';
      body.innerHTML = html;
      if (pct >= 80) confetti();
      body.querySelector('[data-act="again"]').addEventListener("click", function () { verbsPractice(body); });
    }
    render();
  }

  /* ---------- Mi progreso ---------- */
  function pageProgress() {
    layout("page");
    setTitle("My progress");
    var g = Object.keys(progress.grammar).length;
    var v = Object.keys(progress.vocab).length;
    var r = Object.keys(progress.reading).length;
    var l = LEVELS.reduce(function (n, lv) { return n + (progress.listening[lv.id] || []).length; }, 0);
    var sk = streak();
    var html = pageHead({ eyebrow: "My progress · Mi progreso", title: progress.name ? progress.name + "'s progress" : "My progress", es: "Tus mejores resultados. Se guardan solo en este dispositivo y navegador." }) +
      '<div class="stat-row">' +
      stat(sk, "Day streak", "Racha de días") +
      stat(progress.stats.correct, "Correct answers", "Respuestas correctas") +
      stat(g + v + r, "Topics completed", "Temas completados") +
      stat(l + "/" + listeningTotal(), "Dictations ≥ 90%", "Dictados ≥ 90%") +
      "</div>";
    html += '<div class="grid three" style="margin-bottom:18px">' + LEVELS.map(function (lv) {
      var st = levelStats(lv.id);
      return '<div class="card" style="margin:0">' + badge(lv.id) + "<h3 style=\"margin-top:8px\">" + lv.en + ' <span class="es-inline">/ ' + lv.es + "</span></h3>" +
        '<div class="mini-bar" style="width:100%"><div style="width:' + st.pct + '%"></div></div><p class="muted" style="margin:6px 0 0;font-size:.9rem">' + st.done + " / " + st.total + " topics · " + st.pct + "%</p></div>";
    }).join("") + "</div>";
    html += '<div class="card"><h3>' + ic("target") + ' Level test <span class="es-inline">/ Test de nivel</span></h3>' +
      (progress.test ? "<p>Your last result: <strong>" + levelOf(progress.test) + "</strong> · " + progress.test.correct + "/" + progress.test.total + " (" + esc(progress.test.date) + ")</p>" + '<div class="btn-row" style="margin-top:0"><a class="btn sm" href="#/plan">My study plan / Mi plan</a><a class="btn secondary sm" href="#/test">Retake / Repetir</a></div>'
        : "<p>Find your level and get a study plan.</p>" + es("Descubre tu nivel y recibe un plan de estudio.") + '<div class="btn-row" style="margin-top:0"><a class="btn sm" href="#/test">Take the test / Hacer el test</a></div>') + "</div>";
    html += section("spell-check", "Grammar / Gramática", GRAMMAR.map(function (t) { return [t.title.en, "grammar", t.id, "#/grammar/" + t.id, t.level]; }));
    html += section("languages", "Vocabulary / Vocabulario", VOCAB.map(function (t) { return [t.title.en, "vocab", t.id, "#/vocabulary/" + t.id + "/quiz", t.level]; }));
    html += section("book-open", "Reading / Lectura", READING.map(function (t) { return [t.title, "reading", t.id, "#/reading/" + t.id, t.level]; }));
    html += '<div class="card"><h3>' + ic("repeat") + ' Irregular verbs / Verbos irregulares</h3><p>' +
      (progress.verbs.rounds ? "Best score / Mejor resultado: <strong>" + progress.verbs.best + "%</strong> · Rounds / Rondas: " + progress.verbs.rounds : '<span class="muted">Not started yet / Aún no has empezado</span>') + "</p></div>";
    html += shareCards();
    html += '<div class="card"><h3>' + ic("circle-x") + ' Reset / Borrar</h3><p class="muted">Delete all your progress on this device. / Borra todo tu progreso en este dispositivo.</p>' +
      '<button type="button" class="btn secondary sm" data-act="reset">Reset progress / Borrar progreso</button></div>';
    main.innerHTML = html;
    bindShare(main);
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
    function section(icon, title, items) {
      return '<div class="card"><h3>' + ic(icon) + " " + esc(title) + '</h3><ul class="prog-list">' + items.map(function (it) {
        var p = progress[it[1]][it[2]];
        return '<li><span><a href="' + it[3] + '">' + esc(it[0]) + "</a> " + badge(it[4]) + "</span>" +
          (p ? '<span style="display:flex;align-items:center;gap:8px"><span class="mini-bar"><div style="width:' + p.best + '%"></div></span><strong>' + p.best + "%</strong></span>"
             : '<span class="muted">—</span>') + "</li>";
      }).join("") + "</ul></div>";
    }
  }

  /* ---------- Test de nivel, plan de estudio, respaldo y envío ---------- */
  var PLACEMENT = window.PLACEMENT || [];
  var CONFIG = window.SITE_CONFIG || {};
  var LEVEL_TEXT = {
    A1: { en: "You understand and use familiar everyday words and very basic phrases.", es: "Entiendes y usas palabras de uso diario y frases muy básicas." },
    A2: { en: "You can talk about routines, the past and plans with simple sentences.", es: "Puedes hablar de rutinas, del pasado y de planes con frases sencillas." },
    B1: { en: "You can deal with most situations and give opinions, reasons and plans.", es: "Puedes desenvolverte en la mayoría de situaciones y dar opiniones, razones y planes." }
  };
  var SKILLS = {
    grammar: { icon: "spell-check", en: "Grammar", es: "gramática", key: "grammar", route: "#/grammar/" },
    vocab: { icon: "languages", en: "Vocabulary", es: "vocabulario", key: "vocab", route: "#/vocabulary/" },
    reading: { icon: "book-open", en: "Reading", es: "lectura", key: "reading", route: "#/reading/" }
  };
  function lookup(skill, id) {
    var list = skill === "grammar" ? GRAMMAR : skill === "vocab" ? VOCAB : READING;
    var it = list.filter(function (x) { return x.id === id; })[0];
    if (!it) return null;
    return {
      skill: skill, id: id, level: it.level,
      title: skill === "reading" ? it.title : it.title.en,
      es: skill === "reading" ? "" : it.title.es,
      href: SKILLS[skill].route + id
    };
  }
  function topicsOfLevel(lv) {
    var out = [];
    [["grammar", GRAMMAR], ["vocab", VOCAB], ["reading", READING]].forEach(function (p) {
      p[1].forEach(function (it) {
        if (it.level !== lv) return;
        var l = lookup(p[0], it.id);
        if (l) out.push(l);
      });
    });
    return out;
  }
  function mastered(item) {
    var p = progress[SKILLS[item.skill].key][item.id];
    return !!p && p.best >= 70;
  }
  // El nivel mostrado y el nivel que debe estudiar para avanzar
  function levelOf(t) { return t.passed.length >= 3 ? "B1" : t.passed.length === 2 ? "A2" : "A1"; }
  function focusLevel(t) { return t.passed.length === 0 ? "A1" : t.passed.length === 1 ? "A2" : "B1"; }
  function buildPath(t) {
    var seen = {}, review = [], advance = [];
    t.missed.forEach(function (m) {
      var it = lookup(m.skill, m.id);
      if (it && !seen[m.skill + m.id]) { seen[m.skill + m.id] = 1; review.push(it); }
    });
    topicsOfLevel(focusLevel(t)).forEach(function (it) {
      if (!seen[it.skill + it.id]) { seen[it.skill + it.id] = 1; advance.push(it); }
    });
    return { review: review, advance: advance };
  }
  function skillList(keys, lang) {
    return keys.map(function (k) { return lang === "es" ? SKILLS[k].es : SKILLS[k].en.toLowerCase(); }).join(lang === "es" ? " y " : " and ");
  }
  function summaryText(t) {
    var strong = [], weak = [];
    Object.keys(t.skills).forEach(function (k) {
      var c = t.skills[k];
      if (!c[1]) return;
      var r = c[0] / c[1];
      if (r >= 0.75) strong.push(k); else if (r < 0.5) weak.push(k);
    });
    var en = "You answered " + t.correct + " of " + t.total + " questions correctly.";
    var esT = "Contestaste bien " + t.correct + " de " + t.total + " preguntas.";
    if (strong.length) { en += " You are strong in " + skillList(strong, "en") + "."; esT += " Vas muy bien en " + skillList(strong, "es") + "."; }
    if (weak.length) { en += " You should improve " + skillList(weak, "en") + "."; esT += " Debes reforzar " + skillList(weak, "es") + "."; }
    if (t.passed.length === 0) { en += " You are at the very beginning, and that is great: start with A1, one step at a time."; esT += " Estás empezando, ¡y eso es genial! Comienza por A1, paso a paso."; }
    else if (t.passed.length >= 3) { en += " You passed all the stages. Keep reinforcing B1 to speak with more confidence."; esT += " Superaste todas las etapas. Sigue reforzando B1 para hablar con más confianza."; }
    return { en: en, es: esT };
  }

  function testBanner() {
    var t = progress.test;
    if (!t) {
      return '<div class="test-banner"><span class="ic-box brand">' + ic("target") + '</span><div class="txt"><h3>Not sure which level to choose? <span class="es-inline">/ ¿No sabes qué nivel elegir?</span></h3>' +
        "<p>Take the free level test (about 8 minutes) and get a study plan. It is optional: you can always pick any level yourself.</p>" +
        es("Haz el test de nivel gratis (unos 8 minutos) y recibe un plan de estudio. Es opcional: siempre puedes elegir tú el nivel que quieras.") + "</div>" +
        '<a class="btn" href="#/test">Take the test / Hacer el test ' + ic("arrow-right") + "</a></div>";
    }
    return '<div class="test-banner"><span class="ic-box brand">' + ic("trophy") + '</span><div class="txt"><h3>Your last test: level ' + levelOf(t) + ' <span class="es-inline">/ Tu último test: nivel ' + levelOf(t) + "</span></h3>" +
      "<p>See your summary and what to study next, or take the test again.</p>" + es("Mira tu resumen y qué estudiar ahora, o repite el test.") + "</div>" +
      '<div class="btn-row" style="margin:0"><a class="btn" href="#/plan">My study plan / Mi plan</a><a class="btn secondary" href="#/test">Retake / Repetir</a></div></div>';
  }

  /* --- Test --- */
  function pageTest() {
    layout("page");
    setTitle("Level test");
    var last = progress.test;
    var html = pageHead({ eyebrow: "Level test · Test de nivel", title: "Find your level", es: "Descubre tu nivel y recibe un resumen y un plan de estudio personalizado." }) +
      '<div class="card"><div class="grid three" style="gap:14px">' +
      testPoint("target", "brand", "24 questions, 3 stages", "24 preguntas, 3 etapas", "A1, A2 and B1. You only continue if you do well, so you never answer questions that are too hard.", "A1, A2 y B1. Solo continúas si vas bien, así nunca contestas preguntas demasiado difíciles.") +
      testPoint("lightbulb", "amber", "Be honest", "Sé sincero", "No dictionary or translator. If you are not sure, press “I don't know”. It is OK!", "Sin diccionario ni traductor. Si no estás seguro, pulsa “No lo sé”. ¡Está bien!") +
      testPoint("trending-up", "green", "Your result", "Tu resultado", "Your level, a short summary and exactly what to study first.", "Tu nivel, un resumen breve y qué estudiar primero.") +
      "</div>" +
      '<div class="btn-row"><button type="button" class="btn" id="test-start">Start the test / Empezar ' + ic("arrow-right") + "</button>" +
      (last ? '<a class="btn secondary" href="#/plan">See my last result / Ver mi último resultado</a>' : "") +
      '<a class="btn secondary" href="#/">Not now / Ahora no</a></div>' +
      '<p class="hint">You can leave at any time and choose any level yourself. / Puedes salir cuando quieras y elegir tú el nivel que prefieras.</p></div>' +
      '<div id="test-box"></div>';
    main.innerHTML = html;
    function testPoint(icon, color, en, esT, d, de) {
      return '<div><span class="ic-box sm ' + color + '">' + ic(icon) + '</span><h3 style="margin-top:10px">' + en + ' <span class="es-inline">/ ' + esT + "</span></h3><p class=\"muted\" style=\"margin:0\">" + esc(d) + "</p>" + es(de) + "</div>";
    }
    document.getElementById("test-start").addEventListener("click", function () {
      main.innerHTML = '<div id="test-box"></div>';
      runTest(document.getElementById("test-box"));
      window.scrollTo(0, 0);
    });
  }

  function runTest(box) {
    var si = 0, qi = 0, stageCorrect = 0;
    var answers = [], passed = [], scores = {};
    var totalQ = PLACEMENT.reduce(function (n, s) { return n + s.questions.length; }, 0);
    var shuffled = null;

    function render() {
      var st = PLACEMENT[si];
      var q = st.questions[qi];
      shuffled = shuffle(q.options.map(function (o, i) { return { o: o, i: i }; }));
      var pct = Math.round(answers.length / totalQ * 100);
      var html = '<div class="card" aria-live="polite">' +
        '<div class="quiz-count"><span>' + badge(st.level) + " Stage " + st.level + " · Question " + (qi + 1) + " / " + st.questions.length + '</span><button type="button" class="back" style="margin:0" data-act="exit">' + ic("x") + " Exit / Salir</button></div>" +
        '<div class="progressbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div style="width:' + pct + '%"></div></div>' +
        (q.text ? '<div class="passage">' + esc(q.text) + "</div>" : "") +
        '<p class="question">' + blanks(q.q) + "</p>" +
        '<div class="options">' + shuffled.map(function (s, k) {
          return '<button type="button" class="option" data-k="' + k + '"><span class="key">' + String.fromCharCode(65 + k) + "</span><span>" + esc(s.o) + "</span></button>";
        }).join("") + "</div>" +
        '<button type="button" class="btn secondary dont-know" data-act="idk">' + ic("circle-help") + " I don't know / No lo sé</button></div>";
      box.innerHTML = html;
      box.querySelectorAll(".option").forEach(function (b) {
        b.addEventListener("click", function () { answer(parseInt(b.getAttribute("data-k"), 10)); });
      });
      box.querySelector('[data-act="idk"]').addEventListener("click", function () { answer(-1); });
      box.querySelector('[data-act="exit"]').addEventListener("click", function () {
        if (confirm("Leave the test? Your answers will not be saved. / ¿Salir del test? No se guardarán tus respuestas.")) { document.removeEventListener("keydown", onKey); location.hash = "#/"; }
      });
    }

    function answer(k) {
      var st = PLACEMENT[si];
      var q = st.questions[qi];
      var ok = k >= 0 && shuffled[k].i === q.answer;
      answers.push({ skill: q.skill, topic: q.topic, ok: ok });
      if (ok) stageCorrect++;
      qi++;
      if (qi < st.questions.length) { render(); return; }
      scores[st.level] = stageCorrect;
      var pass = stageCorrect >= st.pass;
      if (pass) passed.push(st.level);
      if (pass && si + 1 < PLACEMENT.length) { transition(st.level, stageCorrect, st.questions.length); return; }
      finish();
    }

    function transition(level, score, total) {
      var next = PLACEMENT[si + 1].level;
      box.innerHTML = '<div class="card result"><div class="trophy">' + ic("party-popper") + "</div>" +
        "<h2>Stage " + level + " completed: " + score + " / " + total + "</h2>" + es("Etapa " + level + " completada: " + score + " de " + total) +
        "<p style=\"margin-top:10px\">Great job! Let's try stage " + next + ".</p>" + es("¡Muy bien! Vamos con la etapa " + next + ".") +
        '<div class="btn-row" style="justify-content:center"><button type="button" class="btn" data-act="go">Continue / Continuar ' + ic("arrow-right") + "</button></div></div>";
      box.querySelector('[data-act="go"]').addEventListener("click", function () { si++; qi = 0; stageCorrect = 0; render(); window.scrollTo(0, 0); });
    }

    function finish() {
      document.removeEventListener("keydown", onKey);
      var skills = { grammar: [0, 0], vocab: [0, 0], reading: [0, 0] };
      var missed = [], seen = {};
      var correct = 0;
      answers.forEach(function (a) {
        skills[a.skill][1]++;
        if (a.ok) { skills[a.skill][0]++; correct++; }
        else if (!seen[a.skill + a.topic]) { seen[a.skill + a.topic] = 1; missed.push({ skill: a.skill, id: a.topic }); }
      });
      progress.test = { date: dayKey(new Date()), passed: passed, scores: scores, correct: correct, total: answers.length, skills: skills, missed: missed };
      setLevel(focusLevel(progress.test));
      markPractice(0);
      if (passed.length) confetti();
      location.hash = "#/plan";
    }

    function onKey(e) {
      if (!document.body.contains(box)) { document.removeEventListener("keydown", onKey); return; }
      var opts = box.querySelectorAll(".option");
      if (!opts.length) return;
      var k = -1;
      if (e.key >= "1" && e.key <= "9") k = parseInt(e.key, 10) - 1;
      else if (/^[a-dA-D]$/.test(e.key)) k = e.key.toLowerCase().charCodeAt(0) - 97;
      if (k >= 0 && k < opts.length) answer(k);
    }
    document.addEventListener("keydown", onKey);
    render();
  }

  /* --- Plan de estudio (resultado del test) --- */
  function pagePlan() {
    layout("page");
    setTitle("My study plan");
    var t = progress.test;
    if (!t) {
      main.innerHTML = pageHead({ eyebrow: "Study plan · Plan de estudio", title: "My study plan", es: "Todavía no has hecho el test de nivel." }) +
        '<div class="card"><p>Take the level test to get your level, a short summary and a personalised study plan.</p>' + es("Haz el test de nivel para recibir tu nivel, un resumen breve y un plan de estudio personalizado.") +
        '<div class="btn-row"><a class="btn" href="#/test">Take the test / Hacer el test ' + ic("arrow-right") + '</a><a class="btn secondary" href="#/">Choose my level myself / Elegir yo mi nivel</a></div></div>';
      return;
    }
    var lv = levelOf(t), focus = focusLevel(t);
    var sum = summaryText(t);
    var path = buildPath(t);
    var start = path.review.concat(path.advance).filter(function (it) { return !mastered(it); })[0] || null;

    var html = pageHead({ eyebrow: "Study plan · Plan de estudio", title: "Your level: " + lv, es: "Resultado del test del " + t.date + ". Puedes repetirlo cuando quieras." });

    html += '<div class="card level-hero"><div class="level-big">' + lv + "</div>" +
      (t.passed.length === 0 ? '<span class="badge A1">Starting / Empezando</span>' : badge(lv)) +
      "<p style=\"margin-top:12px\">" + esc(LEVEL_TEXT[lv].en) + "</p>" + es(LEVEL_TEXT[lv].es) +
      '<div class="stage-chips" style="margin-top:12px">' + PLACEMENT.map(function (s) {
        var sc = t.scores[s.level];
        if (sc === undefined) return '<span class="badge">' + s.level + " · —</span>";
        return '<span class="badge ' + (t.passed.indexOf(s.level) >= 0 ? "done" : "review") + '">' + s.level + " · " + sc + "/" + s.questions.length + "</span>";
      }).join("") + "</div></div>";

    html += '<div class="card"><h3>' + ic("sparkles") + ' Short summary <span class="es-inline">/ Resumen breve</span></h3><p>' + esc(sum.en) + "</p>" + es(sum.es) +
      Object.keys(SKILLS).map(function (k) {
        var c = t.skills[k];
        if (!c || !c[1]) return "";
        var r = Math.round(c[0] / c[1] * 100);
        return '<div class="skill-row"><span>' + ic(SKILLS[k].icon) + " " + SKILLS[k].en + '</span><span class="skill-bar' + (r < 50 ? " weak" : "") + '"><div style="width:' + r + '%"></div></span><strong>' + c[0] + "/" + c[1] + "</strong></div>";
      }).join("") + "</div>";

    if (start) {
      html += '<div class="start-card"><span class="eyebrow">Start here · Empieza aquí</span><h2>' + esc(start.title) + "</h2>" +
        (start.es ? '<p class="es" lang="es" style="color:#cbd8c0">' + esc(start.es) + "</p>" : "") +
        '<p style="color:#d6e2cc">' + badge(start.level) + " " + esc(SKILLS[start.skill].en) + " · " + (path.review.indexOf(start) >= 0 ? "Review it first, you missed it in the test. / Repásalo primero: fallaste en el test." : "This is the next step to move forward. / Este es el siguiente paso para avanzar.") + "</p>" +
        '<div class="btn-row"><a class="btn light" href="' + start.href + '">Start / Empezar ' + ic("arrow-right") + "</a></div></div><div style=\"height:18px\"></div>";
    } else {
      html += '<div class="card"><h3>' + ic("trophy") + " You have mastered everything in your plan! / ¡Dominas todo tu plan!</h3><p>Retake the test or explore another level.</p>" + es("Repite el test o explora otro nivel.") + "</div>";
    }

    function list(items, label, esLabel, cls, count) {
      if (!items.length) return "";
      var shown = items.slice(0, count || items.length);
      return '<div class="card"><h3>' + label + ' <span class="es-inline">/ ' + esLabel + '</span></h3><ol class="path">' + shown.map(function (it, n) {
        var p = progress[SKILLS[it.skill].key][it.id];
        var done = mastered(it);
        return '<li class="' + (done ? "done" : "") + '"><span class="num">' + (done ? ic("circle-check") : n + 1) + '</span><a href="' + it.href + '">' + esc(it.title) +
          "<small>" + esc(SKILLS[it.skill].en) + " · " + it.level + (it.es ? " · " + esc(it.es) : "") + "</small></a>" +
          (p ? '<span class="badge ' + (done ? "done" : "review") + '">' + p.best + "%</span>" : '<span class="badge ' + cls + '">' + (cls === "review" ? "Review" : "Next") + "</span>") + "</li>";
      }).join("") + "</ol>" + (items.length > shown.length ? '<p class="hint">+ ' + (items.length - shown.length) + " more topics in level " + focus + ". / más temas en el nivel " + focus + ".</p>" : "") + "</div>";
    }
    html += list(path.review, ic("rotate-ccw") + " Review first", "Repasa primero", "review");
    html += list(path.advance, ic("trending-up") + " To move forward: level " + focus, "Para avanzar: nivel " + focus, "advance", 12);

    html += '<div class="card"><h3>' + ic("map") + ' Study freely <span class="es-inline">/ Estudia libremente</span></h3>' +
      "<p>This plan is only a guide. You can study any level you want.</p>" + es("Este plan es solo una guía. Puedes estudiar el nivel que quieras.") +
      '<div class="btn-row"><a class="btn secondary sm" href="#/">Choose another level / Elegir otro nivel</a><a class="btn secondary sm" href="#/test">' + ic("rotate-ccw") + " Retake the test / Repetir el test</a></div></div>";

    html += shareCards();
    main.innerHTML = html;
    bindShare(main);
  }

  /* --- Respaldo del progreso y envío al profesor --- */
  function toB64(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function fromB64(b64) {
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function exportCode() { return "EP1-" + toB64(JSON.stringify({ v: 1, progress: progress, level: levelFilter })); }
  function safeKey(k) { return k !== "__proto__" && k !== "constructor" && k !== "prototype"; }
  function num(n, max) { n = Number(n); return isFinite(n) ? Math.max(0, Math.min(max, n)) : 0; }
  // Une el progreso importado con el actual, conservando siempre la mejor nota
  function mergeProgress(src) {
    ["grammar", "vocab", "reading"].forEach(function (sec) {
      var from = src[sec];
      if (!from || typeof from !== "object") return;
      Object.keys(from).forEach(function (id) {
        if (!safeKey(id) || !from[id] || typeof from[id] !== "object") return;
        var best = num(from[id].best, 100);
        var cur = progress[sec][id];
        if (!cur || best > cur.best) {
          progress[sec][id] = { best: best, score: num(from[id].score, 1000), total: num(from[id].total, 1000), date: String(from[id].date || "").slice(0, 10) };
        }
      });
    });
    if (src.listening && typeof src.listening === "object") {
      Object.keys(src.listening).forEach(function (lv) {
        if (!safeKey(lv) || !Array.isArray(src.listening[lv])) return;
        var cur = progress.listening[lv] = progress.listening[lv] || [];
        src.listening[lv].forEach(function (n) { n = parseInt(n, 10); if (isFinite(n) && cur.indexOf(n) === -1) cur.push(n); });
      });
    }
    if (src.verbs && typeof src.verbs === "object") {
      progress.verbs.best = Math.max(progress.verbs.best || 0, num(src.verbs.best, 100));
      progress.verbs.rounds = Math.max(progress.verbs.rounds || 0, num(src.verbs.rounds, 100000));
    }
    if (src.stats && typeof src.stats === "object") {
      (Array.isArray(src.stats.days) ? src.stats.days : []).forEach(function (d) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d) && progress.stats.days.indexOf(d) === -1) progress.stats.days.push(d);
      });
      progress.stats.days.sort();
      progress.stats.correct = Math.max(progress.stats.correct, num(src.stats.correct, 1000000));
    }
    if (!progress.name && typeof src.name === "string") progress.name = src.name.slice(0, 24);
    var t = src.test;
    if (t && typeof t === "object" && Array.isArray(t.passed) && Array.isArray(t.missed) && t.skills && t.scores) {
      if (!progress.test || String(t.date) > String(progress.test.date)) {
        progress.test = {
          date: String(t.date).slice(0, 10),
          passed: t.passed.filter(function (x) { return x === "A1" || x === "A2" || x === "B1"; }),
          scores: { A1: num(t.scores.A1, 8), A2: num(t.scores.A2, 8), B1: num(t.scores.B1, 8) },
          correct: num(t.correct, 24), total: num(t.total, 24),
          skills: {
            grammar: [num(t.skills.grammar && t.skills.grammar[0], 24), num(t.skills.grammar && t.skills.grammar[1], 24)],
            vocab: [num(t.skills.vocab && t.skills.vocab[0], 24), num(t.skills.vocab && t.skills.vocab[1], 24)],
            reading: [num(t.skills.reading && t.skills.reading[0], 24), num(t.skills.reading && t.skills.reading[1], 24)]
          },
          missed: t.missed.filter(function (m) { return m && SKILLS[m.skill] && typeof m.id === "string" && lookup(m.skill, m.id); }).map(function (m) { return { skill: m.skill, id: m.id }; })
        };
        // Etapas que no se hicieron se muestran sin nota
        ["A1", "A2", "B1"].forEach(function (lv) { if (!t.scores || t.scores[lv] === undefined) delete progress.test.scores[lv]; });
      }
    }
    saveProgress();
  }
  function importData(text) {
    var d;
    try {
      text = String(text).trim();
      d = JSON.parse(text.indexOf("EP1-") === 0 ? fromB64(text.slice(4).replace(/\s+/g, "")) : text);
    } catch (e) { return false; }
    if (!d || typeof d !== "object" || !d.progress || typeof d.progress !== "object") return false;
    mergeProgress(d.progress);
    if (d.level === "A1" || d.level === "A2" || d.level === "B1") setLevel(d.level);
    return true;
  }
  function reportText() {
    var t = progress.test;
    var done = levelStats("A1").done + levelStats("A2").done + levelStats("B1").done;
    var lines = ["English Practice A1–B1 · Learning w' Kil", "Student / Estudiante: " + (progress.name || "—")];
    if (t) {
      lines.push("Level test / Test de nivel (" + t.date + "): " + levelOf(t) + (t.passed.length === 0 ? " (starting / empezando)" : "") + " · " + t.correct + "/" + t.total);
      var miss = t.missed.map(function (m) { var l = lookup(m.skill, m.id); return l ? l.title : ""; }).filter(Boolean);
      if (miss.length) lines.push("To review / Por repasar: " + miss.join(", "));
    } else lines.push("Level test / Test de nivel: not taken yet / aún no lo hace");
    lines.push("Topics completed / Temas completados: " + done);
    lines.push("Correct answers / Respuestas correctas: " + progress.stats.correct + " · Streak / Racha: " + streak());
    return lines.join("\n");
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function shareCards() {
    var wa = "https://wa.me/" + String(CONFIG.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(reportText());
    var mail = "mailto:" + (CONFIG.email || "") + "?subject=" + encodeURIComponent("English Practice · " + (progress.name || "my progress")) + "&body=" + encodeURIComponent(reportText());
    var teacher = esc(CONFIG.teacherName || "Kil");
    return '<div class="card" id="send-card"><h3>' + ic("message-circle") + " Send my result to " + teacher + ' <span class="es-inline">/ Enviar mi resultado a ' + teacher + "</span></h3>" +
      "<p>Share your level and progress with your teacher so he can help you better.</p>" + es("Comparte tu nivel y tu progreso con tu profesor para que pueda ayudarte mejor.") +
      '<div class="btn-row"><a class="btn sm" href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="btn secondary sm" href="' + mail + '">Email</a>' +
      (navigator.share ? '<button type="button" class="btn secondary sm" data-act="share">' + ic("arrow-right") + " Share / Compartir</button>" : "") +
      '<button type="button" class="btn secondary sm" data-act="copy-report">Copy text / Copiar texto</button></div>' +
      '<p class="hint" id="share-msg" aria-live="polite"></p></div>' +
      '<div class="card" id="backup-card"><h3>' + ic("bookmark") + ' Save your progress <span class="es-inline">/ Guarda tu progreso</span></h3>' +
      "<p>Your progress is saved on this device. To continue on another phone or computer, copy your code or download the file, and restore it there.</p>" +
      es("Tu progreso se guarda en este dispositivo. Para seguir en otro celular o computador, copia tu código o descarga el archivo y recupéralo allí.") +
      '<div class="btn-row"><button type="button" class="btn sm" data-act="copy-code">Copy my code / Copiar mi código</button>' +
      '<button type="button" class="btn secondary sm" data-act="download">Download file / Descargar archivo</button></div>' +
      '<p class="hint" id="backup-msg" aria-live="polite"></p>' +
      '<details class="restore"><summary>Restore my progress / Recuperar mi progreso</summary>' +
      '<label for="code-in" class="es-inline" style="display:block;margin:10px 0 6px">Paste your code / Pega tu código</label>' +
      '<textarea id="code-in" class="code-area" placeholder="EP1-..." spellcheck="false" autocomplete="off"></textarea>' +
      '<div class="btn-row"><button type="button" class="btn sm" data-act="restore">Restore / Recuperar</button>' +
      '<label class="btn secondary sm" for="file-in" style="cursor:pointer">Load file / Cargar archivo</label>' +
      '<input type="file" id="file-in" accept=".json,.txt,application/json,text/plain" hidden></div>' +
      '<p class="hint" id="restore-msg" aria-live="polite"></p></details></div>';
  }
  function bindShare(root) {
    var msg = root.querySelector("#share-msg");
    var rmsg = root.querySelector("#restore-msg");
    var bmsg = root.querySelector("#backup-msg");
    function say(el, text) { if (el) el.textContent = text; }
    root.querySelectorAll("[data-act]").forEach(function (b) {
      var act = b.getAttribute("data-act");
      if (act === "copy-report") b.addEventListener("click", function () {
        copyText(reportText()).then(function () { say(msg, "Copied! / ¡Copiado!"); }, function () { say(msg, "Could not copy. / No se pudo copiar."); });
      });
      if (act === "share") b.addEventListener("click", function () {
        navigator.share({ title: "English Practice", text: reportText() }).catch(function () { /* cancelado */ });
      });
      if (act === "copy-code") b.addEventListener("click", function () {
        copyText(exportCode()).then(function () { say(bmsg, "Code copied. Save it somewhere safe. / Código copiado. Guárdalo en un lugar seguro."); }, function () { say(bmsg, "Could not copy. Use “Download file”. / No se pudo copiar. Usa “Descargar archivo”."); });
      });
      if (act === "download") b.addEventListener("click", function () {
        var blob = new Blob([exportCode()], { type: "text/plain" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "english-practice-progress.txt";
        document.body.appendChild(a); a.click();
        say(bmsg, "File downloaded. / Archivo descargado.");
        setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
      });
      if (act === "restore") b.addEventListener("click", function () {
        var ok = importData(root.querySelector("#code-in").value);
        say(rmsg, ok ? "Progress restored! / ¡Progreso recuperado!" : "That code is not valid. / Ese código no es válido.");
        if (ok) setTimeout(function () { route(); }, 700);
      });
    });
    var file = root.querySelector("#file-in");
    if (file) file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var ok = importData(reader.result);
        say(rmsg, ok ? "Progress restored! / ¡Progreso recuperado!" : "That file is not valid. / Ese archivo no es válido.");
        if (ok) setTimeout(function () { route(); }, 700);
      };
      reader.readAsText(f);
    });
  }

  function notFound() {
    layout("page");
    setTitle("Not found");
    main.innerHTML = '<div class="card"><h2>Page not found</h2>' + es("Página no encontrada") +
      '<div class="btn-row"><a class="btn" href="#/">Go home / Ir al inicio</a></div></div>';
  }

  /* ---------- Pantalla de bienvenida (mensaje motivacional) ---------- */
  var WELCOME_KEY = "english-practice-welcome-v1";
  function showSplash() {
    var seen = false;
    try { seen = window.sessionStorage.getItem(WELCOME_KEY) === "1"; } catch (e) { /* ignorar */ }
    if (seen) return;
    var q = dailyQuote();
    var sk = streak();
    var name = progress.name;
    var el = document.createElement("div");
    el.className = "splash";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "splash-title");
    el.innerHTML = '<div class="splash-inner">' +
      '<div class="splash-koala"><img src="assets/koala.svg" alt="" width="150" height="150"></div>' +
      '<span class="eyebrow">' + (name ? "Welcome back · Bienvenido de nuevo" : "Welcome · Bienvenido/a") + "</span>" +
      '<h1 id="splash-title">' + (name ? "Hello, " + esc(name) + "!" : "Hello!") + "<em>Today you take one more step.</em></h1>" +
      '<p class="sub">Practise a little every day and you will see amazing results.' +
      '<span class="es">¡Hoy das un paso más! Practica un poco cada día y verás resultados increíbles.</span></p>' +
      '<div class="quote">“' + esc(q.en) + '”<span class="es" lang="es">' + esc(q.es) + "</span></div>" +
      (name ? "" : '<div class="splash-name"><input id="splash-name" type="text" maxlength="24" autocomplete="given-name" placeholder="Your name · Tu nombre (optional)" aria-label="Your name / Tu nombre"></div>') +
      '<button type="button" class="btn" id="splash-go">' + "Let's start! / ¡Comencemos! " + ic("arrow-right") + "</button>" +
      '<div class="splash-chips">' + (sk ? "<span>" + ic("flame") + sk + "-day streak / racha</span>" : "") +
      "<span>" + ic("spell-check") + " Grammar</span><span>" + ic("languages") + " Vocabulary</span><span>" + ic("book-open") + " Reading</span><span>" + ic("headphones") + " Listening</span></div>" +
      '<button type="button" class="skip" id="splash-skip">Skip / Saltar</button></div>';
    document.body.appendChild(el);
    document.body.classList.add("splash-open");
    var go = el.querySelector("#splash-go");
    go.focus();

    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      var inp = el.querySelector("#splash-name");
      if (inp && inp.value.trim()) { progress.name = inp.value.trim().slice(0, 24); saveProgress(); }
      try { window.sessionStorage.setItem(WELCOME_KEY, "1"); } catch (e) { /* ignorar */ }
      el.classList.add("leaving");
      document.body.classList.remove("splash-open");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 500);
      if (progress.name && (location.hash === "" || location.hash === "#/" || location.hash === "#")) pageHome();
      confetti();
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    go.addEventListener("click", close);
    el.querySelector("#splash-skip").addEventListener("click", close);
    var nameInput = el.querySelector("#splash-name");
    if (nameInput) nameInput.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); close(); } });
  }

  /* ---------- Router ---------- */
  function route() {
    stopSpeaking();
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
      case "test": pageTest(); break;
      case "plan": pagePlan(); break;
      default: notFound();
    }
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === section);
      if (a.getAttribute("data-nav") === section) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  hydrateIcons(document);
  initAudioPanel();
  route();
  showSplash();
})();
