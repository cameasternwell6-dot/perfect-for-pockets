(function () {
  const ANSWERS = ["BEACH", "SHACK", "PAGES", "CLUES", "HINTS", "SOLVE", "BOOKS", "PRINT", "COVER", "SHELF", "MUSIC", "DISCO", "TRACK", "VINYL", "CHORD", "LYRIC", "BEATS", "REMIX", "NOTES", "GRIDS", "PAPER", "READS", "STORY", "WAVES", "CORAL", "GRAIN", "SWIRL", "OCEAN", "BRAIN", "GUESS", "LOGIC", "QUEST", "SCORE", "MATCH", "LIGHT", "DREAM", "SMILE", "HAPPY", "POEMS", "SKATE", "RADIO", "TEMPO", "ALBUM", "SONGS", "TUNES", "HOOKS", "RIFFS", "INKED", "WRITE", "DRAWN"];
  const EXTRA = ["ABOUT", "ABOVE", "ADMIT", "AFTER", "AGAIN", "AGENT", "AGREE", "AHEAD", "ALARM", "ALERT", "ALIVE", "ALLOW", "ALONE", "ALONG", "ANGEL", "ANGER", "ANGLE", "ANGRY", "APPLE", "ARENA", "AUDIO", "AVOID", "AWARD", "AWARE", "BEACH", "BEGIN", "BEING", "BELOW", "BLACK", "BLAME", "BLOCK", "BLOOD", "BOARD", "BRAIN", "BRAND", "BREAD", "BREAK", "BRING", "BROWN", "BUILD", "CARRY", "CATCH", "CAUSE", "CHAIN", "CHAIR", "CHASE", "CHEAP", "CHECK", "CHEST", "CHILD", "CHOIR", "CLAIM", "CLASS", "CLEAN", "CLEAR", "CLICK", "CLOCK", "CLOSE", "CLOUD", "COACH", "COAST", "COUNT", "COURT", "COVER", "CRAFT", "CRASH", "CREAM", "CRIME", "CROSS", "CROWD", "CROWN", "DANCE", "DEATH", "DREAM", "DRESS", "DRINK", "DRIVE", "EARLY", "EARTH", "EIGHT", "EMPTY", "ENJOY", "ENTER", "EQUAL", "ERROR", "EVENT", "EVERY", "EXACT", "EXIST", "EXTRA", "FAITH", "FALSE", "FAULT", "FIELD", "FIGHT", "FINAL", "FIRST", "FLASH", "FLOOR", "FOCUS", "FORCE", "FOUND", "FRAME", "FRESH", "FRONT", "FRUIT", "FUNNY", "GIANT", "GIVEN", "GLASS", "GOING", "GRACE", "GRADE", "GRAND", "GRANT", "GRASS", "GREAT", "GREEN", "GROUP", "GUARD", "GUESS", "GUEST", "GUIDE", "HAPPY", "HEART", "HEAVY", "HORSE", "HOTEL", "HOUSE", "HUMAN", "IDEAL", "IMAGE", "INDEX", "INNER", "INPUT", "ISSUE", "JOINT", "JUDGE", "KNOWN", "LABEL", "LARGE", "LASER", "LATER", "LAUGH", "LAYER", "LEARN", "LEAST", "LEAVE", "LEGAL", "LEVEL", "LIGHT", "LIMIT", "LOCAL", "LOGIC", "LUCKY", "LUNCH", "MAGIC", "MAJOR", "MARCH", "MATCH", "MAYBE", "MEDIA", "METAL", "MIGHT", "MINOR", "MIXED", "MODEL", "MONEY", "MONTH", "MORAL", "MOTOR", "MOUNT", "MOUSE", "MOUTH", "MOVIE", "MUSIC", "NEVER", "NIGHT", "NOISE", "NORTH", "NOVEL", "NURSE", "OCEAN", "OFFER", "OFTEN", "ORDER", "OTHER", "PAINT", "PANEL", "PAPER", "PARTY", "PEACE", "PHONE", "PHOTO", "PIECE", "PILOT", "PITCH", "PLACE", "PLAIN", "PLANE", "PLANT", "PLATE", "POINT", "POUND", "POWER", "PRESS", "PRICE", "PRIDE", "PRIME", "PRINT", "PRIZE", "PROOF", "PROUD", "PROVE", "QUEEN", "QUICK", "QUIET", "QUITE", "RADIO", "RAISE", "RANGE", "RAPID", "REACH", "READY", "RIGHT", "RIVER", "ROUGH", "ROUND", "ROUTE", "ROYAL", "SCALE", "SCENE", "SCOPE", "SCORE", "SENSE", "SERVE", "SEVEN", "SHAPE", "SHARE", "SHARP", "SHEET", "SHELF", "SHELL", "SHIFT", "SHINE", "SHIRT", "SHOCK", "SHORT", "SIGHT", "SINCE", "SKILL", "SLEEP", "SLIDE", "SMALL", "SMART", "SMILE", "SMOKE", "SOLID", "SOLVE", "SORRY", "SOUND", "SOUTH", "SPACE", "SPARE", "SPEAK", "SPEED", "SPEND", "SPENT", "SPLIT", "SPORT", "STAGE", "STAND", "START", "STATE", "STEAM", "STEEL", "STICK", "STILL", "STOCK", "STONE", "STORE", "STORM", "STORY", "STUDY", "STUFF", "STYLE", "SUGAR", "SWEET", "TABLE", "TASTE", "TEACH", "THANK", "THEME", "THERE", "THESE", "THICK", "THING", "THINK", "THIRD", "THOSE", "THREE", "THROW", "TIGHT", "TIMES", "TITLE", "TODAY", "TOPIC", "TOTAL", "TOUCH", "TOUGH", "TOWER", "TRACK", "TRADE", "TRAIN", "TREAT", "TREND", "TRIAL", "TRUCK", "TRULY", "TRUST", "TRUTH", "UNDER", "UNION", "UNTIL", "UPPER", "UPSET", "USUAL", "VALID", "VALUE", "VIDEO", "VISIT", "VITAL", "VOICE", "WASTE", "WATCH", "WATER", "WHEEL", "WHERE", "WHICH", "WHILE", "WHITE", "WHOLE", "WOMAN", "WOMEN", "WORLD", "WORRY", "WORSE", "WORST", "WORTH", "WOULD", "WRITE", "WRONG", "WROTE", "YIELD", "YOUNG", "YOUTH", "SHACK", "PAGES", "CLUES", "HINTS", "BOOKS", "DISCO", "VINYL", "CHORD", "LYRIC", "BEATS", "REMIX", "NOTES", "GRIDS", "READS", "WAVES", "CORAL", "GRAIN", "SWIRL", "QUEST", "POEMS", "SKATE", "TEMPO", "ALBUM", "SONGS", "TUNES", "HOOKS", "RIFFS", "INKED", "DRAWN", "DISCS", "CURVE", "LEASE", "ERASE", "THEME"];
  const ALLOWED = new Set(ANSWERS.concat(EXTRA));

  const CROSSWORDS = [
    {
      title: "Pocket Beats",
      rows: ["BEATS", "EIGHT", "AGREE", "THEME", "STEEL"],
      across: { 1: "Pulses in a song", 6: "One more than seven", 7: "Say yes", 8: "The tune a book can carry", 9: "Strong grey metal" },
      down: { 1: "Pulses in a song", 2: "One more than seven", 3: "Say yes", 4: "The tune a book can carry", 5: "Strong grey metal" }
    },
    {
      title: "Shelf Mix",
      rows: ["DISCS", "INPUT", "SPARE", "CURVE", "STEEL"],
      across: { 1: "Records on a shelf", 6: "What you type in", 7: "An extra copy", 8: "A bend in the line", 9: "Strong grey metal" },
      down: { 1: "Records on a shelf", 2: "What you type in", 3: "An extra copy", 4: "A bend in the line", 5: "Strong grey metal" }
    },
    {
      title: "Song Night",
      rows: ["LEASE", "ERROR", "ARENA", "SONGS", "ERASE"],
      across: { 1: "A rental agreement", 6: "A wrong answer", 7: "A big concert room", 8: "Tracks on a mixtape", 9: "Rub the pencil out" },
      down: { 1: "A rental agreement", 2: "A wrong answer", 3: "A big concert room", 4: "Tracks on a mixtape", 5: "Rub the pencil out" }
    }
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (err) { return fallback; }
  }
  function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

  const progressKey = "pfp-play-progress";
  function progress() {
    const saved = loadJSON(progressKey, {});
    if (saved.date !== todayKey()) return { date: todayKey(), wordle: false, crossword: false, sudoku: false };
    return saved;
  }
  function markDone(game) {
    const state = progress();
    state[game] = true;
    saveJSON(progressKey, state);
    renderProgress();
  }
  function renderProgress() {
    const state = progress();
    let count = 0;
    ["wordle", "crossword", "sudoku"].forEach((game) => {
      const done = Boolean(state[game]);
      if (done) count += 1;
      const tab = $('.game-switch [data-game="' + game + '"]');
      if (!tab) return;
      let tick = $("[data-tab-done]", tab);
      if (done && !tick) {
        tick = document.createElement("span");
        tick.setAttribute("data-tab-done", "");
        const mark = document.createElement("span");
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = "✓";
        const spoken = document.createElement("span");
        spoken.className = "sr-only";
        spoken.textContent = " (cracked today)";
        tick.appendChild(mark);
        tick.appendChild(spoken);
        tab.appendChild(tick);
      } else if (!done && tick) {
        tick.remove();
      }
    });
    const label = $("[data-progress-count]");
    if (label) label.textContent = count + " of 3 cracked today";
  }

  const modal = $("[data-draw]");
  let lastGame = "Word game";
  let lastSolved = "";
  let sessionEntry = null;
  function confirmedEntry() {
    const saved = loadJSON("pfp-monthly-draw", null);
    return sessionEntry || (saved && saved.submitted === true ? saved : null);
  }
  function openDraw(game) {
    lastGame = game;
    lastSolved = game + " — " + todayKey();
    if (!modal) return;
    modal.hidden = false;
    const saved = confirmedEntry();
    $("[data-draw-intro]", modal).hidden = Boolean(saved);
    const form = $("[data-draw-form]", modal);
    const done = $("[data-draw-done]", modal);
    if (saved) {
      form.hidden = true;
      done.hidden = false;
      $("[data-draw-confirm]", modal).textContent = "Thank you, " + saved.name + ". We'll be in touch if you win.";
    } else {
      form.hidden = false;
      done.hidden = true;
      const legacy = loadJSON("pfp-monthly-draw", null);
      const nameInput = $("[data-draw-name]", modal);
      const emailInput = $("[data-draw-email]", modal);
      if (legacy && legacy.email && !nameInput.value && !emailInput.value) {
        nameInput.value = String(legacy.name || "").trim().split(/\s+/)[0] || "";
        emailInput.value = legacy.email;
      }
      $("[data-draw-puzzle]", modal).value = lastSolved;
    }
    const name = $("[data-draw-name]", modal);
    if (name && !form.hidden && !name.disabled) name.focus({ preventScroll: true });
  }
  if (modal) {
    const form = $("[data-draw-form]", modal);
    const done = $("[data-draw-done]", modal);
    function closeDraw() { modal.hidden = true; }
    $all("[data-draw-close]", modal).forEach((button) => button.addEventListener("click", closeDraw));
    modal.addEventListener("click", (event) => { if (event.target === modal) closeDraw(); });
    document.addEventListener("keydown", (event) => {
      if (!modal.hidden) window.PFPEntries.trapFocus(event, modal);
    });
    window.PFPEntries.attach({
      form: form,
      status: $("[data-draw-status]", modal),
      meta: function () {
        return {
          puzzle: lastSolved || lastGame + " — " + todayKey(),
          source: "perfectforpockets.com/play",
          request: "Monthly Book Subscription Draw Entry",
          subject: "Monthly Book Subscription Draw Entry"
        };
      },
      success: function (data) {
        sessionEntry = { name: data.name, submitted: true, game: data["Puzzle Won"], date: todayKey() };
        try { saveJSON("pfp-monthly-draw", sessionEntry); } catch (err) { /* The entry was still delivered. */ }
        form.hidden = true;
        done.hidden = false;
        $("[data-draw-intro]", modal).hidden = true;
        $("[data-draw-confirm]", modal).textContent = "Thank you, " + data.name + ". We'll be in touch if you win.";
        done.focus({ preventScroll: true });
      }
    });
  }

  function showGame(game) {
    $all("[data-game]").forEach((btn) => btn.setAttribute("aria-selected", btn.getAttribute("data-game") === game ? "true" : "false"));
    $all("[data-panel]").forEach((panel) => { panel.hidden = panel.getAttribute("data-panel") !== game; });
  }
  $all("[data-game]").forEach((btn) => btn.addEventListener("click", () => showGame(btn.getAttribute("data-game"))));

  /* Pocket Word: daily five-letter word game.
     One word per day, the same for everyone, chosen from the date in the
     Australia/Perth timezone (UTC+8 all year, no daylight saving). */
  const wordleBoard = $("[data-wordle-board]");
  const wordleKeys = $("[data-wordle-keys]");
  const wordleStatus = $("[data-wordle-status]");
  const pfPanel = $('[data-panel="wordle"]');
  const PF_WORDS = window.PocketFiveWords || { answers: ANSWERS, guesses: [] };
  const PF_ANSWERS = PF_WORDS.answers;
  const PF_VALID = new Set(PF_ANSWERS.concat(PF_WORDS.guesses));
  /* Any five letters may be guessed, except the previously filtered offensive or sensitive words. */
  const PF_BLOCKED = new Set("ABORT ABUSE ACOCK ARSES ASSES BAWDS BAWDY BIMBO BINTS BITCH BONER BOOBS BOOBY BOSOM BUSTY BUTTS CHINK CISSY COCKS COONS CRAPS CUNTS DAGOS DAMNS DARKY DESEX DICKS DICKY DIKES DILDO DINKS DONGS DRUGS DRUNK DYKED DYKES DYKEY FAGGY FAGOT FANNY FARTS FATSO FECAL FECES FECKS FRIGS FUCKS GIMPS GOOKS GOOKY GROPE GYPSY HADJI HAJIS HEBES HOERS HOMOS HONKY HORNY HUSSY JIHAD JISMS KAFIR KIKES KINKS KINKY LABIA LEZZY LUSTS LUSTY LYNCH MAMMY MICKS MORON NAKED NAZIS NOOKY NUDER NUDES NUDIE PANTY PEENS PENES PENIS PIMPS PONCE POOFS POOFY POONS POOVE PORNO PORNS PORNY PRICK PUBES PUBIC PUSSY RANDY RAPED RAPER RAPES SADIS SAMBO SCATS SCATT SEMEN SEXED SEXES SEXTS SHAGS SHITS SISSY SKEET SLAGS SLAVE SLUTS SMUTS SPANK SPERM SPICK SPICS SPUNK SQUAW SUCKS TARTY TEATS TITTY TRULL TURDS TUSHY TWATS UNSEX URINE VULVA WHORE".split(" "));
  const PF_ROWS = 6;
  const PF_FLIP_STEP = 260; /* ms between tiles starting their flip */
  const PF_FLIP_HALF = 230; /* ms for half a flip */
  const PF_STATE_KEY = "pfp-pocket-five-state";
  const PF_STATS_KEY = "pfp-pocket-five-stats";
  const PF_PREFS_KEY = "pfp-pocket-five-prefs";
  /* Launch day (date in Australia/Perth) is puzzle No. 1. */
  const LAUNCH_DATE = "2026-12-30";
  const PF_EPOCH = (function () {
    const d = LAUNCH_DATE.split("-").map(Number);
    return Date.UTC(d[0], d[1] - 1, d[2]);
  })();
  const PF_LABEL = { correct: "right spot", present: "in the word, wrong spot", absent: "not in the word" };
  /* Only books live on Amazon whose own site page lists 4 × 6 pocket size and whose cover has no puzzle count. */
  const PF_BOOKS = [
    { name: "Offshore notebook", cover: "../covers/offshore-notebook.jpg", url: "https://www.amazon.com.au/dp/B0HPKBFD4S", w: 327, h: 500 }
  ];

  let pfDay = "";
  let answer = "";
  let guesses = [];
  let current = "";
  let wordleOver = false;
  let pfWon = false;
  let pfBusy = false;
  let pfPlugTimer = null;
  let pfPlugIndex = 0;
  const keyState = {};
  const pfTiles = [];
  const pfRows = [];

  function pfNow() {
    return window.PocketFiveTestNow ? new Date(window.PocketFiveTestNow) : new Date();
  }
  function pfPerthParts(date) {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Australia/Perth",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
    }).formatToParts(date || pfNow());
    const out = {};
    parts.forEach((p) => { out[p.type] = p.value; });
    return out;
  }
  function pfPerthKey(date) {
    const p = pfPerthParts(date);
    return p.year + "-" + p.month + "-" + p.day;
  }
  function pfDayNumber(key) {
    const bits = key.split("-").map(Number);
    return Math.round((Date.UTC(bits[0], bits[1] - 1, bits[2]) - PF_EPOCH) / 86400000) + 1;
  }
  function pfPrevKey(key) {
    const bits = key.split("-").map(Number);
    const d = new Date(Date.UTC(bits[0], bits[1] - 1, bits[2]) - 86400000);
    return d.toISOString().slice(0, 10);
  }
  function pfHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16; h = Math.imul(h, 2246822507);
    h ^= h >>> 13; h = Math.imul(h, 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  }
  function pfAnswerFor(key) {
    return PF_ANSWERS[pfHash("pocket-five:" + key) % PF_ANSWERS.length];
  }
  function pfSecondsToMidnight() {
    const p = pfPerthParts();
    return 86400 - (Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second));
  }
  function pfReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function scoreGuess(guess, target) {
    const marks = Array(5).fill("absent");
    const left = {};
    for (let i = 0; i < 5; i++) {
      if (guess[i] === target[i]) marks[i] = "correct";
      else left[target[i]] = (left[target[i]] || 0) + 1;
    }
    for (let i = 0; i < 5; i++) {
      if (marks[i] === "correct") continue;
      if (left[guess[i]]) {
        marks[i] = "present";
        left[guess[i]] -= 1;
      }
    }
    return marks;
  }

  /* Board */
  function pfBuildBoard() {
    wordleBoard.innerHTML = "";
    pfTiles.length = 0;
    pfRows.length = 0;
    for (let r = 0; r < PF_ROWS; r++) {
      const row = document.createElement("div");
      row.className = "wordle-row pf-row";
      row.setAttribute("role", "group");
      const tiles = [];
      for (let c = 0; c < 5; c++) {
        const tile = document.createElement("span");
        tile.className = "wordle-cell pf-tile";
        const face = document.createElement("span");
        face.className = "pf-face";
        tile.appendChild(face);
        row.appendChild(tile);
        tiles.push({ tile: tile, face: face });
      }
      wordleBoard.appendChild(row);
      pfRows.push(row);
      pfTiles.push(tiles);
    }
  }
  function pfSetTile(r, c, letter, mark) {
    const t = pfTiles[r][c];
    t.face.textContent = letter || "";
    t.tile.className = "wordle-cell pf-tile" + (letter ? " filled" : "") + (mark ? " revealed " + mark : "");
    t.tile.setAttribute("aria-label", letter ? letter + (mark ? ", " + PF_LABEL[mark] : "") : "empty");
  }
  function renderWordle() {
    for (let r = 0; r < PF_ROWS; r++) {
      const guess = guesses[r];
      const text = guess ? guess.word : (r === guesses.length ? current : "");
      for (let c = 0; c < 5; c++) pfSetTile(r, c, text[c] || "", guess ? guess.marks[c] : null);
    }
    pfPaintKeyboard();
  }
  function pfPaintKeyboard() {
    $all("button", wordleKeys).forEach((btn) => {
      const key = btn.getAttribute("data-key");
      const state = keyState[key];
      btn.className = state || "";
      if (/^[A-Z]$/.test(key)) btn.setAttribute("aria-label", key + (state ? ", " + PF_LABEL[state] : ""));
    });
  }
  function paintKeys(guess, marks) {
    const rank = { absent: 1, present: 2, correct: 3 };
    for (let i = 0; i < 5; i++) {
      const prev = keyState[guess[i]];
      if (!prev || rank[marks[i]] > rank[prev]) keyState[guess[i]] = marks[i];
    }
  }

  /* Storage */
  function pfSaveState() {
    try {
      saveJSON(PF_STATE_KEY, { day: pfDay, guesses: guesses.map((g) => g.word), done: wordleOver, won: pfWon });
    } catch (err) { /* Storage may be unavailable; the game still plays. */ }
  }
  function pfStats() {
    const s = loadJSON(PF_STATS_KEY, null) || {};
    return {
      played: Number(s.played) || 0,
      wins: Number(s.wins) || 0,
      streak: Number(s.streak) || 0,
      max: Number(s.max) || 0,
      dist: Array.isArray(s.dist) && s.dist.length === 6 ? s.dist.map((n) => Number(n) || 0) : [0, 0, 0, 0, 0, 0],
      lastWin: typeof s.lastWin === "string" ? s.lastWin : "",
      lastPlayed: typeof s.lastPlayed === "string" ? s.lastPlayed : ""
    };
  }
  function pfRecordResult(won) {
    const s = pfStats();
    if (s.lastPlayed === pfDay) return;
    s.played += 1;
    s.lastPlayed = pfDay;
    if (won) {
      s.wins += 1;
      s.streak = s.lastWin === pfPrevKey(pfDay) ? s.streak + 1 : 1;
      s.max = Math.max(s.max, s.streak);
      s.lastWin = pfDay;
      s.dist[guesses.length - 1] += 1;
    } else {
      s.streak = 0;
    }
    try { saveJSON(PF_STATS_KEY, s); } catch (err) { /* ignore */ }
  }
  function pfLiveStreak(s) {
    if (!s.lastWin) return 0;
    if (s.lastWin === pfDay || s.lastWin === pfPrevKey(pfDay)) return s.streak;
    return 0;
  }

  /* Status line */
  let pfStatusTimer = null;
  function pfSetStatus(text, tone) {
    if (!wordleStatus) return;
    wordleStatus.textContent = text;
    wordleStatus.classList.toggle("warn", tone === "warn");
    clearTimeout(pfStatusTimer);
    if (tone === "warn") {
      pfStatusTimer = setTimeout(() => { wordleStatus.classList.remove("warn"); }, 1800);
    }
  }
  function pfDefaultStatus() {
    if (wordleOver) return pfWon ? "Solved in " + guesses.length + (guesses.length === 1 ? " guess." : " guesses.") : "Out of guesses. The word was " + answer + ".";
    if (guesses.length) return "Guess " + (guesses.length + 1) + " of 6.";
    return "Guess the five-letter word in six tries.";
  }
  const pfToast = $("[data-pf-toast]", pfPanel);
  let pfToastTimer = null;
  let pfShakeTimer = null;
  let pfShakeTarget = null;

  function pfClearToast() {
    clearTimeout(pfToastTimer);
    clearTimeout(pfShakeTimer);
    if (pfToast) {
      pfToast.classList.remove("show");
      pfToast.textContent = "";
    }
    if (pfShakeTarget) pfShakeTarget.classList.remove("shake");
    pfShakeTarget = null;
  }

  /* The sticky site header covers the top of the screen on mobile. */
  function pfVisibleBounds() {
    const vv = window.visualViewport;
    let top = vv ? vv.offsetTop : 0;
    let bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    const mast = $(".mast");
    if (mast) {
      const position = getComputedStyle(mast).position;
      const rect = mast.getBoundingClientRect();
      if ((position === "sticky" || position === "fixed") && rect.bottom > top && rect.top <= top + 1) top = rect.bottom;
    }
    return { top: top, bottom: bottom };
  }

  function pfKeepBoardInView(rowIndex) {
    if (!window.matchMedia || !window.matchMedia("(max-width: 860px), (pointer: coarse)").matches) return;
    const first = pfRows[rowIndex];
    const last = pfRows[Math.min(rowIndex + 1, PF_ROWS - 1)];
    if (!first || !last) return;
    const view = pfVisibleBounds();
    const margin = 12;
    const upper = first.getBoundingClientRect().top;
    const lower = last.getBoundingClientRect().bottom;
    if (upper >= view.top && lower <= view.bottom) return;
    const board = wordleBoard.getBoundingClientRect();
    let delta;
    if (board.height <= view.bottom - view.top - margin * 2) {
      /* Prefer showing the whole board together with the keyboard when they fit. */
      const keysBottom = wordleKeys ? wordleKeys.getBoundingClientRect().bottom : board.bottom;
      if (keysBottom - board.top <= view.bottom - view.top - margin * 2) {
        if (board.top < view.top + margin) delta = board.top - (view.top + margin);
        else delta = keysBottom - (view.bottom - margin);
      } else {
        delta = board.top - (view.top + margin);
      }
    } else {
      delta = upper - (view.top + margin);
    }
    const legend = $(".pf-colour-key", pfPanel);
    if (legend) {
      const legendBottom = legend.getBoundingClientRect().bottom;
      if (legendBottom - upper <= view.bottom - view.top - margin * 2 && legendBottom - delta > view.bottom) {
        delta = legendBottom - (view.bottom - margin);
      }
    }
    window.scrollBy({ top: delta, left: 0, behavior: "instant" });
  }

  function pfShakeRow(message) {
    pfSetStatus(pfDefaultStatus());
    const row = pfRows[Math.min(guesses.length, PF_ROWS - 1)];
    if (!row) return;
    pfClearToast();
    void row.offsetWidth;
    const rowIndex = pfRows.indexOf(row);
    /* Make the current row visible if it is off-screen or behind the sticky header. */
    pfKeepBoardInView(rowIndex);
    row.classList.add("shake");
    pfShakeTarget = row;

    if (pfToast) {
      const stage = pfToast.parentElement;
      pfToast.textContent = message;
      pfToast.classList.add("show");
      const sr = stage.getBoundingClientRect();
      const rr = row.getBoundingClientRect();
      const height = pfToast.offsetHeight;
      let top = rr.top + rr.height / 2 - height / 2;
      /* Keep it close to the row, but inside the part of the board still visible. */
      const view = pfVisibleBounds();
      const min = Math.max(sr.top + 6, view.top + 6);
      const max = Math.min(sr.bottom - 6, view.bottom - 6) - height;
      if (max >= min) top = Math.max(min, Math.min(top, max));
      pfToast.style.top = Math.round(top - sr.top) + "px";
    }
    pfShakeTimer = setTimeout(() => {
      row.classList.remove("shake");
      pfShakeTarget = null;
    }, pfReducedMotion() ? 1800 : 600);
    pfToastTimer = setTimeout(() => {
      if (pfToast) {
        pfToast.classList.remove("show");
        pfToast.textContent = "";
      }
    }, 1800);
  }

  /* Play */
  function submitWordle() {
    if (wordleOver || pfBusy) return;
    if (pfCheckDay()) return;
    if (current.length !== 5) { pfShakeRow("Not enough letters."); return; }
    if (!/^[A-Z]{5}$/.test(current) || PF_BLOCKED.has(current)) { pfShakeRow("Try another word."); return; }
    const word = current;
    pfClearToast();
    pfSetStatus(pfDefaultStatus());
    const marks = scoreGuess(word, answer);
    const rowIndex = guesses.length;
    pfKeepBoardInView(rowIndex);
    guesses.push({ word: word, marks: marks });
    current = "";
    const won = marks.every((mark) => mark === "correct");
    const lost = !won && guesses.length >= PF_ROWS;
    pfSaveState();
    pfRevealRow(rowIndex, word, marks, () => {
      paintKeys(word, marks);
      pfPaintKeyboard();
      if (won || lost) {
        wordleOver = true;
        pfWon = won;
        pfSaveState();
        pfRecordResult(won);
        pfSetStatus(pfDefaultStatus());
        if (won) {
          markDone("wordle");
          pfCelebrate(() => {
            pfShowResult();
            openDraw("Word game");
          });
        } else {
          setTimeout(pfShowResult, pfReducedMotion() ? 0 : 350);
        }
      } else {
        pfSetStatus(pfDefaultStatus());
      }
    });
  }
  function pfRevealRow(rowIndex, word, marks, done) {
    const reduced = pfReducedMotion();
    pfBusy = true;
    for (let c = 0; c < 5; c++) {
      const t = pfTiles[rowIndex][c];
      if (reduced) {
        pfSetTile(rowIndex, c, word[c], marks[c]);
        continue;
      }
      setTimeout(() => {
        t.tile.classList.add("flip");
        setTimeout(() => { pfSetTile(rowIndex, c, word[c], marks[c]); t.tile.classList.add("flip"); }, PF_FLIP_HALF);
        setTimeout(() => { t.tile.classList.remove("flip"); }, PF_FLIP_HALF * 2);
      }, c * PF_FLIP_STEP);
    }
    const total = reduced ? 0 : (4 * PF_FLIP_STEP + PF_FLIP_HALF * 2 + 40);
    setTimeout(() => { pfBusy = false; done(); }, total);
  }
  function typeWordle(key) {
    if (pfCheckDay()) return;
    if (wordleOver || pfBusy) return;
    if (key === "ENTER") { submitWordle(); return; }
    if (key === "BACK") current = current.slice(0, -1);
    else if (/^[A-Z]$/.test(key) && current.length < 5) {
      current += key;
      const t = pfTiles[guesses.length] && pfTiles[guesses.length][current.length - 1];
      renderWordle();
      if (t && !pfReducedMotion()) {
        t.tile.classList.remove("pop");
        void t.tile.offsetWidth;
        t.tile.classList.add("pop");
      }
      return;
    }
    renderWordle();
  }

  /* Win moment: SOLVED stamp and light confetti */
  function pfCelebrate(done) {
    const stamp = $("[data-pf-stamp]", pfPanel);
    const reduced = pfReducedMotion();
    if (stamp) {
      stamp.hidden = false;
      stamp.classList.remove("slam");
      void stamp.offsetWidth;
      stamp.classList.add("slam");
    }
    if (!reduced) pfConfetti();
    setTimeout(done, reduced ? 500 : 1500);
  }
  function pfConfetti() {
    const box = $("[data-pf-confetti]", pfPanel);
    if (!box) return;
    box.innerHTML = "";
    const colors = ["#1c2542", "#a8323f", "#c4a574", "#1a1a1a", "#cf4b59"];
    for (let i = 0; i < 28; i++) {
      const bit = document.createElement("i");
      bit.style.left = (4 + Math.random() * 92) + "%";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = (Math.random() * 250) + "ms";
      bit.style.setProperty("--dx", (Math.random() * 80 - 40) + "px");
      bit.style.setProperty("--rot", (Math.random() * 540 - 270) + "deg");
      if (i % 3 === 0) bit.className = "round";
      box.appendChild(bit);
    }
    setTimeout(() => { box.innerHTML = ""; }, 2600);
  }

  /* Result card, stats, share, book plug */
  function pfRenderStats() {
    const s = pfStats();
    const values = {
      played: String(s.played),
      winpct: String(s.played ? Math.round((s.wins / s.played) * 100) : 0),
      streak: String(pfLiveStreak(s)),
      max: String(s.max)
    };
    $all("[data-pf-stat]", pfPanel).forEach((el) => { el.textContent = values[el.getAttribute("data-pf-stat")]; });
    $all("[data-pf-dist]", pfPanel).forEach((box) => {
      box.innerHTML = "";
      const top = Math.max.apply(null, s.dist.concat([1]));
      for (let i = 0; i < 6; i++) {
        const line = document.createElement("div");
        line.className = "pf-dist-row";
        const n = document.createElement("span");
        n.className = "pf-dist-n";
        n.textContent = String(i + 1);
        const bar = document.createElement("span");
        bar.className = "pf-dist-bar" + (pfWon && guesses.length === i + 1 ? " today" : "");
        bar.style.width = Math.max(8, Math.round((s.dist[i] / top) * 100)) + "%";
        bar.textContent = String(s.dist[i]);
        line.appendChild(n);
        line.appendChild(bar);
        line.setAttribute("aria-label", (i + 1) + (i === 0 ? " guess: " : " guesses: ") + s.dist[i]);
        box.appendChild(line);
      }
    });
  }
  function pfShowResult() {
    const card = $("[data-pf-result]", pfPanel);
    if (!card || !wordleOver) return;
    $("[data-pf-result-kicker]", card).textContent = "Pocket Word · No. " + pfDayNumber(pfDay);
    $("[data-pf-result-title]", card).textContent = pfWon
      ? (["Genius", "Splendid", "Impressive", "Lovely", "Nicely done", "Just in time"][guesses.length - 1] || "Solved")
      : "So close!";
    const ans = $("[data-pf-result-answer]", card);
    ans.textContent = "";
    if (pfWon) {
      ans.textContent = "You cracked " + answer + " in " + guesses.length + (guesses.length === 1 ? " guess." : " guesses.");
    } else {
      ans.appendChild(document.createTextNode("Today's word was "));
      const strong = document.createElement("strong");
      strong.textContent = answer;
      ans.appendChild(strong);
      ans.appendChild(document.createTextNode("."));
    }
    const drawBtn = $("[data-pf-draw]", card);
    if (drawBtn) drawBtn.hidden = !(pfWon && modal && modal.hidden);
    pfRenderStats();
    pfPickPlug();
    card.hidden = false;
    pfStartPlugRotation();
    pfTickCountdown();
  }
  function pfShareText() {
    const sym = { correct: "●", present: "◐", absent: "○" };
    const lines = guesses.map((g) => g.marks.map((m) => sym[m]).join(""));
    return "Pocket Word · No. " + pfDayNumber(pfDay) + " · " + (pfWon ? guesses.length + "/6" : "X/6") + "\n\n" + lines.join("\n") + "\n\nperfectforpockets.com/play";
  }
  function pfShare() {
    const text = pfShareText();
    const status = $("[data-pf-share-status]", pfPanel);
    function ok() { if (status) status.textContent = "Result copied. Paste it anywhere."; }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch (err) { copied = false; }
      document.body.removeChild(ta);
      if (copied) ok();
      else if (status) status.textContent = "Couldn't copy. Your result: " + text.replace(/\n+/g, " ");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  }
  function pfPickPlug() {
    pfPlugIndex = ((pfDayNumber(pfDay) - 1) % PF_BOOKS.length + PF_BOOKS.length) % PF_BOOKS.length;
    pfShowPlug(pfPlugIndex);
  }
  function pfShowPlug(i) {
    const book = PF_BOOKS[i % PF_BOOKS.length];
    const img = $("[data-pf-plug-img]", pfPanel);
    const link = $("[data-pf-plug-link]", pfPanel);
    const buy = $("[data-pf-plug-buy]", pfPanel);
    const name = $("[data-pf-plug-name]", pfPanel);
    if (!img) return;
    img.src = book.cover;
    img.alt = "Cover of " + book.name;
    img.width = book.w;
    img.height = book.h;
    link.href = book.url;
    link.setAttribute("aria-label", book.name + " on Amazon");
    buy.href = book.url;
    name.textContent = book.name;
  }
  function pfStartPlugRotation() {
    clearInterval(pfPlugTimer);
    pfPlugTimer = null;
    if (PF_BOOKS.length < 2 || pfReducedMotion()) return;
    pfPlugTimer = setInterval(() => {
      const card = $("[data-pf-result]", pfPanel);
      if (!card || card.hidden || document.hidden) return;
      const plug = $("[data-pf-plug]", pfPanel);
      if (plug && plug.matches(":hover")) return;
      pfPlugIndex = (pfPlugIndex + 1) % PF_BOOKS.length;
      const img = $("[data-pf-plug-img]", pfPanel);
      if (img) {
        img.classList.add("swap");
        setTimeout(() => { pfShowPlug(pfPlugIndex); img.classList.remove("swap"); }, 300);
      } else pfShowPlug(pfPlugIndex);
    }, 6000);
  }
  function pfTickCountdown() {
    let secs = pfSecondsToMidnight();
    if (secs >= 86400) secs = 0;
    const hh = String(Math.floor(secs / 3600)).padStart(2, "0");
    const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    $all("[data-pf-countdown]", pfPanel).forEach((el) => { el.textContent = hh + ":" + mm + ":" + ss; });
  }

  /* Dialogs */
  let pfDialogOpener = null;
  function pfOpenDialog(sel, opener) {
    const dlg = $(sel, pfPanel);
    if (!dlg) return;
    pfDialogOpener = opener || null;
    pfRenderStats();
    const next = $("[data-pf-stats-next]", dlg);
    if (next) next.hidden = !wordleOver;
    pfTickCountdown();
    dlg.hidden = false;
    const close = $("[data-pf-dialog-close]", dlg);
    if (close) close.focus({ preventScroll: true });
  }
  let pfPointerClose = false;
  function pfCloseDialogs() {
    let closed = false;
    $all(".pf-dialog", pfPanel).forEach((dlg) => { if (!dlg.hidden) { dlg.hidden = true; closed = true; } });
    /* Return focus to the button that opened the dialog for keyboard users;
       after a mouse click or tap, leave focus free so Enter submits guesses. */
    if (closed && pfDialogOpener && !pfPointerClose) pfDialogOpener.focus({ preventScroll: true });
    if (closed && pfPointerClose && document.activeElement && document.activeElement.blur) document.activeElement.blur();
    pfPointerClose = false;
    return closed;
  }
  function pfDialogOpen() {
    return $all(".pf-dialog", pfPanel).some((dlg) => !dlg.hidden);
  }

  /* Day handling */
  function pfCheckDay() {
    const today = pfPerthKey();
    if (today === pfDay) return false;
    startWordle();
    return true;
  }
  function pfSetDayLabel() {
    const el = $("[data-pf-day]", pfPanel);
    if (el) el.textContent = "No. " + pfDayNumber(pfDay);
  }
  function startWordle() {
    pfClearToast();
    pfDay = pfPerthKey();
    answer = pfAnswerFor(pfDay);
    guesses = [];
    current = "";
    wordleOver = false;
    pfWon = false;
    pfBusy = false;
    Object.keys(keyState).forEach((key) => delete keyState[key]);
    const saved = loadJSON(PF_STATE_KEY, null);
    if (saved && saved.day === pfDay && Array.isArray(saved.guesses)) {
      saved.guesses.slice(0, PF_ROWS).forEach((word) => {
        if (typeof word !== "string" || !/^[A-Z]{5}$/.test(word)) return;
        const marks = scoreGuess(word, answer);
        guesses.push({ word: word, marks: marks });
        paintKeys(word, marks);
      });
      const won = guesses.some((g) => g.marks.every((m) => m === "correct"));
      if (won || guesses.length >= PF_ROWS) {
        wordleOver = true;
        pfWon = won;
      }
    }
    const card = $("[data-pf-result]", pfPanel);
    if (card) card.hidden = true;
    const stamp = $("[data-pf-stamp]", pfPanel);
    if (stamp) { stamp.hidden = !pfWon; stamp.classList.remove("slam"); }
    pfSetDayLabel();
    pfSetStatus(pfDefaultStatus());
    renderWordle();
    if (wordleOver) {
      pfRecordResult(pfWon);
      pfShowResult();
    }
  }

  if (wordleBoard && pfPanel) {
    pfBuildBoard();
    const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
    rows.forEach((row, idx) => {
      const line = document.createElement("div");
      line.className = "wordle-key-row pf-key-row";
      if (idx === 2) {
        const enter = document.createElement("button");
        enter.type = "button";
        enter.className = "wide";
        enter.textContent = "Enter";
        enter.setAttribute("data-key", "ENTER");
        enter.addEventListener("click", () => typeWordle("ENTER"));
        line.appendChild(enter);
      }
      row.split("").forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = ch;
        btn.setAttribute("data-key", ch);
        btn.setAttribute("aria-label", ch);
        btn.addEventListener("click", () => typeWordle(ch));
        line.appendChild(btn);
      });
      if (idx === 2) {
        const back = document.createElement("button");
        back.type = "button";
        back.className = "wide";
        back.textContent = "⌫";
        back.setAttribute("data-key", "BACK");
        back.setAttribute("aria-label", "Backspace");
        back.addEventListener("click", () => typeWordle("BACK"));
        line.appendChild(back);
      }
      wordleKeys.appendChild(line);
    });

    const prefs = loadJSON(PF_PREFS_KEY, {}) || {};
    const contrastBtn = $("[data-pf-contrast]", pfPanel);
    function pfApplyContrast(on) {
      pfPanel.classList.toggle("pf-contrast", Boolean(on));
      if (contrastBtn) contrastBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    pfApplyContrast(prefs.contrast);
    if (contrastBtn) contrastBtn.addEventListener("click", () => {
      const on = !pfPanel.classList.contains("pf-contrast");
      pfApplyContrast(on);
      try { saveJSON(PF_PREFS_KEY, { contrast: on }); } catch (err) { /* ignore */ }
    });
    const helpBtn = $("[data-pf-help]", pfPanel);
    const statsBtn = $("[data-pf-stats-open]", pfPanel);
    if (helpBtn) helpBtn.addEventListener("click", () => pfOpenDialog("[data-pf-help-dialog]", helpBtn));
    if (statsBtn) statsBtn.addEventListener("click", () => pfOpenDialog("[data-pf-stats-dialog]", statsBtn));
    $all("[data-pf-dialog-close]", pfPanel).forEach((btn) => btn.addEventListener("click", (event) => { pfPointerClose = event.detail > 0; pfCloseDialogs(); }));
    $all(".pf-dialog", pfPanel).forEach((dlg) => dlg.addEventListener("click", (event) => { if (event.target === dlg) { pfPointerClose = true; pfCloseDialogs(); } }));
    /* A mouse click or tap on a toolbar button leaves focus on it, which would
       make the next physical Enter re-press that button instead of submitting
       the guess. Release focus after pointer use only; keyboard focus stays. */
    $all(".pf-tool", pfPanel).forEach((btn) => btn.addEventListener("pointerup", () => {
      setTimeout(() => { if (!pfDialogOpen() && document.activeElement === btn) btn.blur(); }, 0);
    }));
    const shareBtn = $("[data-pf-share]", pfPanel);
    if (shareBtn) shareBtn.addEventListener("click", pfShare);
    const drawBtn = $("[data-pf-draw]", pfPanel);
    if (drawBtn) drawBtn.addEventListener("click", () => openDraw("Word game"));
    if (modal) {
      const syncDrawBtn = () => { if (drawBtn) drawBtn.hidden = !(pfWon && modal.hidden); };
      $all("[data-draw-close]", modal).forEach((btn) => btn.addEventListener("click", () => setTimeout(syncDrawBtn, 0)));
      modal.addEventListener("click", () => setTimeout(syncDrawBtn, 0));
    }

    startWordle();
    setInterval(() => {
      pfTickCountdown();
      if (pfPerthKey() !== pfDay) {
        startWordle();
      }
    }, 1000);

    window.PocketFive = {
      dayKey: pfPerthKey,
      answerFor: pfAnswerFor,
      scoreGuess: scoreGuess,
      answers: PF_ANSWERS,
      validCount: PF_VALID.size,
      shareText: pfShareText,
      state: function () { return { day: pfDay, answer: answer, guesses: guesses.map((g) => g.word), over: wordleOver, won: pfWon }; }
    };
  }

  /* Crossword */
  let puzzleIndex = 0;
  let crossLetters = [];
  let crossSel = { r: 0, c: 0 };
  let crossDir = "across";
  let crosswordDone = false;
  const crossBoard = $("[data-crossword-board]");

  function currentPuzzle() { return CROSSWORDS[puzzleIndex]; }
  function cellNumber(r, c) {
    if (r === 0 && c === 0) return 1;
    if (r === 0) return c + 1;
    if (c === 0) return r + 5;
    return 0;
  }
  function renderCrossword() {
    const puzzle = currentPuzzle();
    crossBoard.innerHTML = "";
    crossBoard.style.gridTemplateColumns = "repeat(5, minmax(0, 1fr))";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cross-cell";
        const num = cellNumber(r, c);
        btn.innerHTML = (num ? '<span class="num">' + num + "</span>" : "") + (crossLetters[r][c] || "");
        const inWord = crossDir === "across" ? r === crossSel.r : c === crossSel.c;
        if (inWord) btn.classList.add("in-word");
        if (r === crossSel.r && c === crossSel.c) btn.classList.add("sel");
        if (btn.dataset) btn.dataset.r = String(r);
        btn.addEventListener("click", () => {
          if (crossSel.r === r && crossSel.c === c) crossDir = crossDir === "across" ? "down" : "across";
          crossSel = { r: r, c: c };
          renderCrossword();
          highlightClues();
        });
        crossBoard.appendChild(btn);
      }
    }
  }
  function highlightClues() {
    const puzzle = currentPuzzle();
    const acrossNum = crossSel.r === 0 ? 1 : crossSel.r + 5;
    const downNum = crossSel.c + 1;
    $all("[data-clues-across] button, [data-clues-down] button").forEach((btn) => {
      const dir = btn.getAttribute("data-dir");
      const num = Number(btn.getAttribute("data-num"));
      btn.classList.toggle("current", (dir === "across" && crossDir === "across" && num === acrossNum) || (dir === "down" && crossDir === "down" && num === downNum));
    });
    void puzzle;
  }
  function fillClues() {
    const puzzle = currentPuzzle();
    function list(target, dir, map) {
      target.innerHTML = "";
      Object.keys(map).forEach((num) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-dir", dir);
        btn.setAttribute("data-num", num);
        btn.textContent = num + ". " + map[num];
        btn.addEventListener("click", () => {
          crossDir = dir;
          if (dir === "across") crossSel = { r: Number(num) === 1 ? 0 : Number(num) - 5, c: 0 };
          else crossSel = { r: 0, c: Number(num) - 1 };
          renderCrossword();
          highlightClues();
        });
        li.appendChild(btn);
        target.appendChild(li);
      });
    }
    list($("[data-clues-across]"), "across", puzzle.across);
    list($("[data-clues-down]"), "down", puzzle.down);
  }
  function crosswordSolved() {
    const rows = currentPuzzle().rows;
    return rows.every((row, r) => row.split("").every((ch, c) => crossLetters[r][c] === ch));
  }
  function advanceCross() {
    if (crossDir === "across") {
      if (crossSel.c < 4) crossSel.c += 1;
      else if (crossSel.r < 4) { crossSel.r += 1; crossSel.c = 0; }
    } else if (crossSel.r < 4) crossSel.r += 1;
    else if (crossSel.c < 4) { crossSel.c += 1; crossSel.r = 0; }
  }
  function retreatCross() {
    if (crossDir === "across") {
      if (crossSel.c > 0) crossSel.c -= 1;
      else if (crossSel.r > 0) { crossSel.r -= 1; crossSel.c = 4; }
    } else if (crossSel.r > 0) crossSel.r -= 1;
    else if (crossSel.c > 0) { crossSel.c -= 1; crossSel.r = 4; }
  }
  function finishCrossword() {
    crosswordDone = true;
    $("[data-crossword-status]").textContent = "Crossword cracked.";
    markDone("crossword");
    openDraw("Crossword");
  }
  function typeCross(ch) {
    if (crosswordDone) return;
    crossLetters[crossSel.r][crossSel.c] = ch;
    advanceCross();
    renderCrossword();
    highlightClues();
    if (crosswordSolved()) finishCrossword();
  }
  function startCrossword(next) {
    if (next) puzzleIndex = (puzzleIndex + 1) % CROSSWORDS.length;
    crossLetters = currentPuzzle().rows.map((row) => row.split("").map(() => ""));
    crossSel = { r: 0, c: 0 };
    crossDir = "across";
    crosswordDone = false;
    $("[data-crossword-status]").textContent = currentPuzzle().title + ". Tap a square or a clue, then type.";
    fillClues();
    renderCrossword();
    highlightClues();
  }
  if (crossBoard) {
    $("[data-crossword-check]").addEventListener("click", () => {
      const rows = currentPuzzle().rows;
      let wrong = 0;
      $all(".cross-cell", crossBoard).forEach((cell, i) => {
        const r = Math.floor(i / 5), c = i % 5;
        const bad = crossLetters[r][c] && crossLetters[r][c] !== rows[r][c];
        cell.classList.toggle("bad", Boolean(bad));
        if (bad) wrong += 1;
      });
      $("[data-crossword-status]").textContent = wrong ? wrong + " square" + (wrong === 1 ? "" : "s") + " to rethink." : "Every filled square is right so far.";
    });
    $("[data-crossword-reveal]").addEventListener("click", () => {
      if (crosswordDone) return;
      crossLetters[crossSel.r][crossSel.c] = currentPuzzle().rows[crossSel.r][crossSel.c];
      advanceCross();
      renderCrossword();
      highlightClues();
      if (crosswordSolved()) finishCrossword();
    });
    $("[data-crossword-next]").addEventListener("click", () => startCrossword(true));
    startCrossword(false);
  }

  /* Sudoku */
  const sudokuBoard = $("[data-sudoku-board]");
  let sudokuKind = "quick";
  let sudokuLevel = "easy";
  let sudokuMade = null;
  let sudokuValues = [];
  let sudokuMarks = [];
  let sudokuSel = -1;
  let pencil = false;
  let sudokuDone = false;
  let gridSeed = Date.now() % 100000;

  function conflicts(values, spec) {
    const n = spec.n;
    const bad = Array(values.length).fill(false);
    function markGroup(indices) {
      const seen = {};
      indices.forEach((i) => {
        const v = values[i];
        if (!v) return;
        if (seen[v] !== undefined) { bad[i] = true; bad[seen[v]] = true; }
        else seen[v] = i;
      });
    }
    for (let r = 0; r < n; r++) markGroup([...Array(n)].map((_, c) => r * n + c));
    for (let c = 0; c < n; c++) markGroup([...Array(n)].map((_, r) => r * n + c));
    for (let br = 0; br < n; br += spec.br) {
      for (let bc = 0; bc < n; bc += spec.bc) {
        const group = [];
        for (let i = 0; i < spec.br; i++) for (let j = 0; j < spec.bc; j++) group.push((br + i) * n + bc + j);
        markGroup(group);
      }
    }
    return bad;
  }
  function renderSudoku() {
    const spec = sudokuMade.spec;
    const n = spec.n;
    sudokuBoard.className = "board n" + n + " play-sudoku";
    sudokuBoard.innerHTML = "";
    const bad = conflicts(sudokuValues, spec);
    for (let i = 0; i < sudokuValues.length; i++) {
      const cell = document.createElement("button");
      cell.type = "button";
      const given = sudokuMade.puzzle[i] !== 0;
      if (sudokuValues[i]) cell.textContent = String(sudokuValues[i]);
      else if (sudokuMarks[i] && sudokuMarks[i].length) {
        cell.className = "marks";
        cell.textContent = sudokuMarks[i].join("");
      }
      if (given) cell.classList.add("given");
      if (i === sudokuSel) cell.classList.add("sel");
      if (!given && bad[i]) cell.classList.add("bad");
      const r = Math.floor(i / n), c = i % n;
      if ((c + 1) % spec.bc === 0 && c !== n - 1) cell.classList.add("box-r");
      if ((r + 1) % spec.br === 0 && r !== n - 1) cell.classList.add("box-b");
      cell.addEventListener("click", () => { sudokuSel = i; renderSudoku(); });
      sudokuBoard.appendChild(cell);
    }
    const pad = $("[data-sudoku-pad]");
    pad.innerHTML = "";
    for (let v = 1; v <= n; v++) {
      const key = document.createElement("button");
      key.type = "button";
      key.textContent = String(v);
      key.addEventListener("click", () => enterSudoku(v));
      pad.appendChild(key);
    }
    const clear = document.createElement("button");
    clear.type = "button";
    clear.textContent = "Clear";
    clear.addEventListener("click", () => enterSudoku(0));
    pad.appendChild(clear);
  }
  function sudokuSolved() {
    return sudokuValues.every((value, i) => value === sudokuMade.solution[i]);
  }
  function enterSudoku(value) {
    if (sudokuDone || sudokuSel < 0 || sudokuMade.puzzle[sudokuSel] !== 0) return;
    if (pencil && value) {
      const marks = sudokuMarks[sudokuSel] || [];
      sudokuMarks[sudokuSel] = marks.includes(value) ? marks.filter((n) => n !== value) : marks.concat(value).sort();
      sudokuValues[sudokuSel] = 0;
    } else {
      sudokuValues[sudokuSel] = value;
      sudokuMarks[sudokuSel] = [];
    }
    renderSudoku();
    if (sudokuSolved()) {
      sudokuDone = true;
      $("[data-sudoku-status]").textContent = "Sudoku cracked.";
      markDone("sudoku");
      openDraw("Sudoku");
    }
  }
  function startSudoku() {
    if (!window.PocketPuzzle) return;
    sudokuMade = PocketPuzzle.make(sudokuKind, sudokuLevel, gridSeed >>> 0);
    sudokuValues = sudokuMade.puzzle.slice();
    sudokuMarks = sudokuValues.map(() => []);
    sudokuSel = sudokuValues.findIndex((value) => value === 0);
    sudokuDone = false;
    $("[data-sudoku-status]").textContent = "Fill the grid so every row, column, and box is complete.";
    $all("[data-sudoku-kind]").forEach((btn) => btn.setAttribute("aria-pressed", btn.getAttribute("data-sudoku-kind") === sudokuKind ? "true" : "false"));
    $all("[data-sudoku-level]").forEach((btn) => btn.setAttribute("aria-pressed", btn.getAttribute("data-sudoku-level") === sudokuLevel ? "true" : "false"));
    renderSudoku();
  }
  if (sudokuBoard) {
    $all("[data-sudoku-kind]").forEach((btn) => btn.addEventListener("click", () => {
      sudokuKind = btn.getAttribute("data-sudoku-kind");
      gridSeed += 1;
      startSudoku();
    }));
    $all("[data-sudoku-level]").forEach((btn) => btn.addEventListener("click", () => {
      sudokuLevel = btn.getAttribute("data-sudoku-level");
      gridSeed += 1;
      startSudoku();
    }));
    $("[data-sudoku-pencil]").addEventListener("click", (event) => {
      pencil = !pencil;
      event.currentTarget.setAttribute("aria-pressed", pencil ? "true" : "false");
    });
    $("[data-sudoku-check]").addEventListener("click", () => {
      let wrong = 0;
      sudokuValues.forEach((value, i) => {
        if (value && value !== sudokuMade.solution[i]) wrong += 1;
      });
      $("[data-sudoku-status]").textContent = wrong ? wrong + " cell" + (wrong === 1 ? "" : "s") + " to rethink." : "Every filled cell is right so far.";
      renderSudoku();
      $all("button", sudokuBoard).forEach((cell, i) => {
        if (sudokuValues[i] && sudokuValues[i] !== sudokuMade.solution[i]) cell.classList.add("bad");
      });
    });
    $("[data-sudoku-hint]").addEventListener("click", () => {
      const idx = sudokuValues.findIndex((value, i) => value !== sudokuMade.solution[i]);
      if (idx < 0) return;
      sudokuValues[idx] = sudokuMade.solution[idx];
      sudokuMarks[idx] = [];
      sudokuSel = idx;
      renderSudoku();
      if (sudokuSolved()) {
        sudokuDone = true;
        $("[data-sudoku-status]").textContent = "Sudoku cracked.";
        markDone("sudoku");
        openDraw("Sudoku");
      }
    });
    $("[data-sudoku-new]").addEventListener("click", () => { gridSeed += 17; startSudoku(); });
    startSudoku();
  }

  document.addEventListener("keydown", (event) => {
    if (modal && !modal.hidden) {
      if (event.key === "Escape") modal.hidden = true;
      return;
    }
    const game = ($("[data-game][aria-selected='true']") || {}).getAttribute("data-game");
    const tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (game === "wordle") {
      /* Pocket Word only takes keys while its own tab is selected, so the
         crossword and sudoku never receive its keystrokes, and it never
         receives theirs. Shortcuts (Ctrl/Cmd/Alt) and keys typed into the
         How to play / Stats dialogs are left alone. */
      if (pfPanel && pfDialogOpen()) {
        if (event.key === "Escape") pfCloseDialogs();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const onGameKey = Boolean(event.target && event.target.closest && event.target.closest("[data-wordle-keys]"));
      if (event.key === "Enter") {
        /* Enter submits the guess even when an on-screen key still has focus
           after a click or tap; other buttons and links keep their own Enter. */
        if (!onGameKey && (tag === "BUTTON" || tag === "A" || tag === "SUMMARY")) return;
        event.preventDefault();
        typeWordle("ENTER");
      }
      else if (event.key === "Backspace") { event.preventDefault(); typeWordle("BACK"); }
      else if (event.key === " " && onGameKey) { return; }
      else if (/^[a-zA-Z]$/.test(event.key)) { event.preventDefault(); typeWordle(event.key.toUpperCase()); }
    } else if (game === "crossword") {
      if (event.key === "Backspace") {
        event.preventDefault();
        if (crosswordDone) return;
        if (crossLetters[crossSel.r][crossSel.c]) crossLetters[crossSel.r][crossSel.c] = "";
        else {
          retreatCross();
          crossLetters[crossSel.r][crossSel.c] = "";
        }
        renderCrossword();
        highlightClues();
      } else if (event.key === "ArrowRight") { event.preventDefault(); crossDir = "across"; crossSel.c = Math.min(4, crossSel.c + 1); renderCrossword(); highlightClues(); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); crossDir = "across"; crossSel.c = Math.max(0, crossSel.c - 1); renderCrossword(); highlightClues(); }
      else if (event.key === "ArrowDown") { event.preventDefault(); crossDir = "down"; crossSel.r = Math.min(4, crossSel.r + 1); renderCrossword(); highlightClues(); }
      else if (event.key === "ArrowUp") { event.preventDefault(); crossDir = "down"; crossSel.r = Math.max(0, crossSel.r - 1); renderCrossword(); highlightClues(); }
      else if (/^[a-zA-Z]$/.test(event.key)) { event.preventDefault(); typeCross(event.key.toUpperCase()); }
    } else if (game === "sudoku" && sudokuMade) {
      const n = sudokuMade.spec.n;
      if (event.key === "Backspace" || event.key === "Delete") { event.preventDefault(); enterSudoku(0); }
      else if (/^[1-9]$/.test(event.key) && Number(event.key) <= n) { event.preventDefault(); enterSudoku(Number(event.key)); }
      else if (event.key === "ArrowRight") { event.preventDefault(); sudokuSel = Math.min(sudokuValues.length - 1, Math.max(0, sudokuSel) + 1); renderSudoku(); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); sudokuSel = Math.max(0, sudokuSel - 1); renderSudoku(); }
      else if (event.key === "ArrowDown") { event.preventDefault(); sudokuSel = Math.min(sudokuValues.length - 1, Math.max(0, sudokuSel) + n); renderSudoku(); }
      else if (event.key === "ArrowUp") { event.preventDefault(); sudokuSel = Math.max(0, sudokuSel - n); renderSudoku(); }
    }
  });

  renderProgress();
  window.PocketPlay = {
    answers: ANSWERS,
    crosswords: CROSSWORDS,
    scoreGuess: scoreGuess
  };
})();
