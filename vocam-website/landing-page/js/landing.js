(function () {
  const STORES = {
    play: "https://play.google.com/store/apps/details?id=app.vocam.mobile.dev",
    playHero: "https://play.google.com/store/apps/details?id=app.vocam.mobile.dev&referrer=utm_source%3Dvocam_website%26utm_medium%3Dwebsite%26utm_campaign%3Dandroid_launch",
    playMid: "https://play.google.com/store/apps/details?id=app.vocam.mobile.dev&referrer=utm_source%3Dvocam_website%26utm_medium%3Dwebsite%26utm_campaign%3Dandroid_launch_midpage",
    iosLive: false,
    iosUrl: "https://apps.apple.com/app/id6847349758"
  };

  const LANGS = window.VOCAM_LANGS;
  const WORDS = window.VOCAM_WORDS;
  const SCENES = window.VOCAM_SCENES;
  const SAVE_KEY = "vocam-web-vocab";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    lang: "zh",
    scene: "bedroom",
    selected: null,
    scanned: false,
    saved: loadSaved(),
    quiz: null,
    flashIndex: 0,
    flipped: false
  };

  const audioPlayer = new Audio();
  let speechOk = "speechSynthesis" in window;

  function loadSaved() {
    try {
      const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  function persistSaved() {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state.saved));
  }

  function langMeta(id) {
    return LANGS.find((item) => item.id === id) || LANGS[0];
  }

  function entry(wordId) {
    return WORDS[wordId];
  }

  function translation(wordId, lang) {
    return entry(wordId).t[lang || state.lang];
  }

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function setStoreLinks() {
    $all("[data-play='hero']").forEach((el) => { el.href = STORES.playHero; });
    $all("[data-play='mid']").forEach((el) => { el.href = STORES.playMid; });
    $all("[data-play]").forEach((el) => {
      if (!el.getAttribute("href") || el.getAttribute("href") === "#") el.href = STORES.play;
    });
    $all("[data-ios]").forEach((el) => {
      if (STORES.iosLive) {
        el.href = STORES.iosUrl;
        el.textContent = "Download on the App Store";
        el.removeAttribute("aria-disabled");
      } else {
        el.href = "#ios";
        el.textContent = "Coming soon to the App Store";
      }
    });
    const note = $("#ios-store-note");
    if (note) {
      note.textContent = STORES.iosLive
        ? "Vocam is now on the App Store."
        : "The iPhone app is coming soon to the App Store.";
    }
  }

  function stopAudio() {
    audioPlayer.pause();
    audioPlayer.removeAttribute("src");
    if (speechOk) window.speechSynthesis.cancel();
  }

  function speakFallback(text, langId) {
    if (!speechOk) return false;
    const utter = new SpeechSynthesisUtterance(text);
    const wanted = langMeta(langId).speech.toLowerCase();
    const voices = window.speechSynthesis.getVoices() || [];
    const match = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(wanted.slice(0, 2)));
    if (!match && langId === "is") return false;
    if (match) utter.voice = match;
    utter.lang = langMeta(langId).speech;
    window.speechSynthesis.speak(utter);
    return true;
  }

  function playClip(file, fallbackText, langId) {
    stopAudio();
    const status = $("#audio-status");
    if (file) {
      audioPlayer.src = "media/audio/" + file;
      const playPromise = audioPlayer.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {
          if (!speakFallback(fallbackText, langId) && status) {
            status.textContent = langId === "is"
              ? "This browser has no Icelandic voice. The Vocam app can still play Icelandic audio."
              : "Audio could not play in this browser.";
          }
        });
      }
      if (status) status.textContent = "";
      return;
    }
    if (!speakFallback(fallbackText, langId) && status) {
      status.textContent = langId === "is"
        ? "No Icelandic clip is available for this word, and this browser has no Icelandic voice."
        : "Pronunciation is unavailable in this browser.";
    }
  }

  function renderLangs() {
    const box = $("#lang-pills");
    box.innerHTML = LANGS.map((lang) => (
      '<button class="lang" type="button" data-lang="' + lang.id + '" aria-pressed="' + (state.lang === lang.id) + '">' +
      lang.name + "</button>"
    )).join("");
  }

  function renderScenes() {
    $all("[data-scene]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.scene === state.scene));
    });
    const scene = SCENES[state.scene];
    const img = $("#scene-image");
    img.src = scene.image;
    img.alt = scene.alt;
    const stage = $("#scene-stage");
    stage.classList.toggle("is-scanned", state.scanned);
    const layer = $("#hotspot-layer");
    layer.innerHTML = scene.objects.map((obj) => {
      const tr = translation(obj.id);
      const label = state.scanned ? tr.word : obj.label;
      return (
        '<button class="hotspot' + (state.selected === obj.id ? " is-on" : "") + '" type="button" data-word="' + obj.id + '"' +
        ' style="left:' + obj.x + "%;top:" + obj.y + "%;width:" + obj.w + "%;height:" + obj.h + '%"' +
        ' aria-label="' + obj.label + ", " + tr.word + '">' +
        "<span>" + label + "</span></button>"
      );
    }).join("");
    const beam = $("#scan-beam");
    if (beam) beam.hidden = reduceMotion || state.scanned;
  }

  function renderWord() {
    const empty = $("#word-empty");
    const detail = $("#word-detail");
    if (!state.selected) {
      empty.hidden = false;
      detail.hidden = true;
      return;
    }
    empty.hidden = true;
    detail.hidden = false;
    const word = entry(state.selected);
    const tr = translation(state.selected);
    const lang = langMeta(state.lang);
    $("#word-lang").textContent = lang.name;
    $("#word-main").textContent = tr.word;
    $("#word-reading").textContent = tr.reading ? tr.reading : "";
    $("#word-en").textContent = word.en;
    const exampleBox = $("#word-example");
    const example = word.example && word.example[state.lang];
    if (example) {
      exampleBox.hidden = false;
      $("#example-text").textContent = example.text;
      $("#example-reading").textContent = example.reading || "";
      $("#example-en").textContent = example.en;
    } else {
      exampleBox.hidden = true;
    }
    const saved = state.saved.some((item) => item.id === state.selected && item.lang === state.lang);
    $("#save-word").textContent = saved ? "Saved" : "Save word";
    $("#save-word").disabled = saved;
  }

  function renderSaved() {
    const list = $("#saved-list");
    const count = $("#saved-count");
    count.textContent = String(state.saved.length);
    if (!state.saved.length) {
      list.innerHTML = '<p class="scene-help">Saved words stay on this device. Tap an object, then save it.</p>';
      renderFlash();
      return;
    }
    list.innerHTML = state.saved.map((item, index) => {
      const word = entry(item.id);
      const tr = word.t[item.lang];
      return (
        '<div class="saved-item"><div><strong>' + tr.word + "</strong><div>" +
        word.en + " · " + langMeta(item.lang).name +
        '</div></div><div><button class="icon-btn" type="button" data-hear-saved="' + index + '">Listen</button> ' +
        '<button class="icon-btn" type="button" data-remove-saved="' + index + '">Remove</button></div></div>'
      );
    }).join("");
    renderFlash();
  }

  function renderFlash() {
    const card = $("#flash-card");
    if (!state.saved.length) {
      card.innerHTML = "<div><small>Flashcards</small><p>Save a few words to flip through them here.</p></div>";
      return;
    }
    if (state.flashIndex >= state.saved.length) state.flashIndex = 0;
    const item = state.saved[state.flashIndex];
    const word = entry(item.id);
    const tr = word.t[item.lang];
    card.innerHTML = state.flipped
      ? "<div><small>" + langMeta(item.lang).name + "</small><p>" + tr.word + "</p><small>" + (tr.reading || word.en) + "</small></div>"
      : "<div><small>English</small><p>" + word.en + "</p><small>Tap to flip</small></div>";
  }

  function sceneWordIds() {
    return SCENES[state.scene].objects.map((obj) => obj.id);
  }

  function startQuiz() {
    const pool = sceneWordIds();
    const picks = pool.slice().sort(() => Math.random() - 0.5).slice(0, 5);
    state.quiz = { picks: picks, index: 0, score: 0, locked: false, mode: "choice" };
    renderQuiz();
  }

  function currentQuizWord() {
    return state.quiz.picks[state.quiz.index];
  }

  function renderQuiz() {
    const box = $("#quiz-body");
    if (!state.quiz) {
      box.innerHTML = '<p>Try five quick questions from this scene. You can listen, then choose the matching word.</p><button class="btn btn-mint" type="button" id="start-quiz">Start mini quiz</button>';
      return;
    }
    if (state.quiz.index >= state.quiz.picks.length) {
      box.innerHTML = "<p><strong>" + state.quiz.score + " / " + state.quiz.picks.length + "</strong> correct.</p><button class=\"btn btn-mint\" type=\"button\" id=\"start-quiz\">Try another round</button>";
      return;
    }
    const wordId = currentQuizWord();
    const word = entry(wordId);
    const tr = translation(wordId);
    const options = [wordId].concat(sceneWordIds().filter((id) => id !== wordId).sort(() => Math.random() - 0.5).slice(0, 3));
    options.sort(() => Math.random() - 0.5);
    const listenMode = state.quiz.index % 2 === 1;
    box.innerHTML =
      '<div class="quiz-meta"><span>Question ' + (state.quiz.index + 1) + " of " + state.quiz.picks.length +
      "</span><span>" + langMeta(state.lang).name + "</span></div>" +
      "<h3>" + (listenMode ? "Listen and choose the English word" : "What is \"" + word.en + "\" in " + langMeta(state.lang).name + "?") + "</h3>" +
      (listenMode ? '<button class="btn btn-ghost" type="button" id="quiz-listen">Play pronunciation</button>' : "<p class=\"word-main\">" + tr.word + "</p>") +
      '<div class="quiz-options">' + options.map((id) => {
        const label = listenMode ? entry(id).en : translation(id).word;
        return '<button type="button" data-quiz-answer="' + id + '">' + label + "</button>";
      }).join("") + "</div>";
  }

  function lookupTyped(value) {
    const q = value.trim().toLowerCase();
    if (!q) return null;
    return Object.keys(WORDS).find((id) => {
      const word = WORDS[id];
      if (word.en === q) return true;
      return LANGS.some((lang) => {
        const tr = word.t[lang.id];
        return tr.word.toLowerCase() === q || (tr.reading && tr.reading.toLowerCase() === q);
      });
    }) || null;
  }

  function selectWord(wordId, sceneHint) {
    if (sceneHint && SCENES[sceneHint]) state.scene = sceneHint;
    state.selected = wordId;
    state.scanned = true;
    renderScenes();
    renderWord();
    const tr = translation(wordId);
    $("#live-word").textContent = entry(wordId).en + " is " + tr.word + " in " + langMeta(state.lang).name;
  }

  function bind() {
    $("#menu-btn").addEventListener("click", function () {
      const open = $("#nav-links").classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    });
    $("#nav-links").addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        $("#nav-links").classList.remove("open");
        $("#menu-btn").setAttribute("aria-expanded", "false");
      }
    });

    $("#lang-pills").addEventListener("click", function (event) {
      const btn = event.target.closest("[data-lang]");
      if (!btn) return;
      state.lang = btn.dataset.lang;
      renderLangs();
      renderScenes();
      renderWord();
      if (state.quiz) renderQuiz();
    });

    $all("[data-scene]").forEach((btn) => {
      btn.addEventListener("click", function () {
        state.scene = btn.dataset.scene;
        state.selected = null;
        state.scanned = false;
        renderScenes();
        renderWord();
      });
    });

    $("#scan-btn").addEventListener("click", function () {
      state.scanned = true;
      renderScenes();
    });

    $("#hotspot-layer").addEventListener("click", function (event) {
      const btn = event.target.closest("[data-word]");
      if (!btn) return;
      selectWord(btn.dataset.word);
    });

    $("#hear-word").addEventListener("click", function () {
      if (!state.selected) return;
      const tr = translation(state.selected);
      playClip(tr.audio, tr.word, state.lang);
    });

    $("#hear-example").addEventListener("click", function () {
      const word = entry(state.selected);
      const example = word && word.example && word.example[state.lang];
      if (!example) return;
      playClip(example.audio, example.text, state.lang);
    });

    $("#save-word").addEventListener("click", function () {
      if (!state.selected) return;
      if (state.saved.some((item) => item.id === state.selected && item.lang === state.lang)) return;
      state.saved.push({ id: state.selected, lang: state.lang });
      persistSaved();
      renderWord();
      renderSaved();
    });

    $("#saved-list").addEventListener("click", function (event) {
      const hear = event.target.closest("[data-hear-saved]");
      const remove = event.target.closest("[data-remove-saved]");
      if (hear) {
        const item = state.saved[Number(hear.dataset.hearSaved)];
        const tr = entry(item.id).t[item.lang];
        playClip(tr.audio, tr.word, item.lang);
      }
      if (remove) {
        state.saved.splice(Number(remove.dataset.removeSaved), 1);
        persistSaved();
        renderSaved();
        renderWord();
      }
    });

    $("#type-form").addEventListener("submit", function (event) {
      event.preventDefault();
      const found = lookupTyped($("#type-word").value);
      const status = $("#type-status");
      if (!found) {
        status.textContent = "Try a scene word such as wardrobe, lamp, cup, or 衣柜.";
        return;
      }
      status.textContent = "";
      const inKitchen = SCENES.kitchen.objects.some((obj) => obj.id === found);
      const inBedroom = SCENES.bedroom.objects.some((obj) => obj.id === found);
      selectWord(found, inBedroom ? "bedroom" : inKitchen ? "kitchen" : state.scene);
    });

    $("#flash-card").addEventListener("click", function () {
      if (!state.saved.length) return;
      state.flipped = !state.flipped;
      renderFlash();
    });
    $("#flash-next").addEventListener("click", function () {
      if (!state.saved.length) return;
      state.flashIndex = (state.flashIndex + 1) % state.saved.length;
      state.flipped = false;
      renderFlash();
    });
    $("#flash-hear").addEventListener("click", function () {
      if (!state.saved.length) return;
      const item = state.saved[state.flashIndex];
      const tr = entry(item.id).t[item.lang];
      playClip(tr.audio, tr.word, item.lang);
    });

    $("#quiz-body").addEventListener("click", function (event) {
      if (event.target.id === "start-quiz") startQuiz();
      if (event.target.id === "quiz-listen" && state.quiz) {
        const tr = translation(currentQuizWord());
        playClip(tr.audio, tr.word, state.lang);
      }
      const answer = event.target.closest("[data-quiz-answer]");
      if (!answer || !state.quiz || state.quiz.locked) return;
      state.quiz.locked = true;
      const correct = currentQuizWord();
      $all("[data-quiz-answer]").forEach((btn) => {
        if (btn.dataset.quizAnswer === correct) btn.classList.add("correct");
      });
      if (answer.dataset.quizAnswer === correct) state.quiz.score += 1;
      else answer.classList.add("wrong");
      window.setTimeout(function () {
        state.quiz.index += 1;
        state.quiz.locked = false;
        renderQuiz();
      }, reduceMotion ? 200 : 800);
    });

    $("#promo-play").addEventListener("click", function () {
      const video = $("#promo-video");
      const poster = $("#promo-poster");
      poster.hidden = true;
      video.hidden = false;
      video.play();
      this.hidden = true;
    });

    const form = $("#ios-form");
    const waitStatus = $("#wait-status");
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const button = form.querySelector("button");
      const label = button.textContent;
      button.disabled = true;
      button.textContent = "Sending...";
      waitStatus.textContent = "";
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("bad");
        form.reset();
        waitStatus.textContent = "You are on the iOS waitlist. Thank you!";
      } catch (_) {
        waitStatus.textContent = "Something went wrong. Please try again.";
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  }

  function setupMedia() {
    const videos = $all("video[data-loop]");
    if (reduceMotion) {
      videos.forEach((video) => {
        video.removeAttribute("autoplay");
        video.pause();
      });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      videos.forEach((video) => {
        if (video.dataset.src) video.src = video.dataset.src;
        video.play().catch(function () {});
      });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (item) {
        const video = item.target;
        if (item.isIntersecting) {
          if (video.dataset.src && !video.src) video.src = video.dataset.src;
          video.play().catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });
    videos.forEach((video) => io.observe(video));
  }

  setStoreLinks();
  renderLangs();
  renderScenes();
  renderWord();
  renderSaved();
  renderQuiz();
  bind();
  setupMedia();
})();
