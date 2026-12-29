(function () {
  const AMAZON = {
    shack: "https://www.amazon.com.au/dp/B0HW6MCQ5N",
    eye: "https://www.amazon.com.au/dp/B0HXMJ61SH"
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  const shelf = $("[data-shelf]");
  if (shelf) {
    const pockets = $all(".pocket", shelf);
    let statusFilter = "all";
    let categoryFilter = "all";
    function applyShelfFilters() {
      pockets.forEach((pocket) => {
        const statusOk = statusFilter === "all" || pocket.getAttribute("data-status") === statusFilter;
        const categoryOk = categoryFilter === "all" || pocket.getAttribute("data-category") === categoryFilter;
        pocket.hidden = !(statusOk && categoryOk);
      });
    }
    $all("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        statusFilter = btn.getAttribute("data-filter");
        $all("[data-filter]").forEach((other) => other.setAttribute("aria-pressed", other === btn ? "true" : "false"));
        applyShelfFilters();
      });
    });
    $all("[data-category-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        categoryFilter = btn.getAttribute("data-category-filter");
        $all("[data-category-filter]").forEach((other) => other.setAttribute("aria-pressed", other === btn ? "true" : "false"));
        applyShelfFilters();
      });
    });
    const step = () => Math.max(180, Math.round(shelf.clientWidth * 0.72));
    $all("[data-scroll]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = btn.getAttribute("data-scroll") === "prev" ? -1 : 1;
        shelf.scrollBy({ left: dir * step(), behavior: "smooth" });
      });
    });
  }

  $all("[data-marquee]").forEach((marquee) => {
    let releaseTimer = 0;
    const hold = () => {
      clearTimeout(releaseTimer);
      marquee.classList.add("is-held");
    };
    const release = () => {
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => marquee.classList.remove("is-held"), 700);
    };
    marquee.addEventListener("pointerdown", hold);
    marquee.addEventListener("pointerup", release);
    marquee.addEventListener("pointercancel", release);
    marquee.addEventListener("touchstart", hold, { passive: true });
    marquee.addEventListener("touchend", release);
  });

  const mascot = $("[data-mascot]");
  if (mascot) {
    let taps = 0;
    let timer = 0;
    mascot.addEventListener("click", () => {
      taps += 1;
      clearTimeout(timer);
      timer = setTimeout(() => { taps = 0; }, 800);
      if (taps >= 3) {
        taps = 0;
        const toast = $("[data-toast]");
        if (toast) {
          toast.hidden = false;
          toast.textContent = "Pocket secret unlocked. Bonus puzzle this way.";
        }
        setTimeout(() => {
          window.location.href = mascot.getAttribute("data-scan") || "scan/";
        }, 700);
      }
    });
  }

  const scale = $("[data-scale]");
  if (scale) {
    const items = {
      book: { label: "4×6 pocket book", w: 102, h: 152 },
      iphone: { label: "Mobile phone", w: 72, h: 147 },
      smartrider: { label: "Transport card", w: 86, h: 54 },
      passport: { label: "Passport", w: 88, h: 125 },
      pocket: { label: "Back jeans pocket", w: 130, h: 145 }
    };
    const stage = $("[data-scale-stage]", scale);
    const caption = $("[data-scale-caption]", scale);
    function draw(key) {
      const other = items[key];
      const book = items.book;
      const maxH = 180;
      const px = maxH / Math.max(book.h, other.h);
      stage.innerHTML = "";
      [["book", book], [key, other]].forEach(([id, item]) => {
        const fig = document.createElement("figure");
        fig.className = "scale-item scale-" + id;
        const sil = document.createElement("div");
        sil.className = "scale-sil";
        sil.style.width = Math.round(item.w * px) + "px";
        sil.style.height = Math.round(item.h * px) + "px";
        sil.textContent = item.label;
        fig.appendChild(sil);
        const cap = document.createElement("figcaption");
        cap.textContent = item.w + " × " + item.h + " mm";
        fig.appendChild(cap);
        stage.appendChild(fig);
      });
      caption.textContent = "True 4×6 inch paperback beside a " + other.label.toLowerCase() + ".";
      $all("[data-scale-pick]", scale).forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-scale-pick") === key ? "true" : "false");
      });
    }
    $all("[data-scale-pick]", scale).forEach((btn) => {
      btn.addEventListener("click", () => draw(btn.getAttribute("data-scale-pick")));
    });
    draw("iphone");
  }

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (err) { return fallback; }
  }
  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function streakState() {
    return loadJSON("pfp-daily-streak", { lastSolved: "", streak: 0 });
  }
  function markSolved() {
    const today = PocketPuzzle.dayISO();
    const state = streakState();
    if (state.lastSolved === today) return state;
    const yesterday = PocketPuzzle.shiftISO(today, -1);
    const grace = PocketPuzzle.shiftISO(today, -2);
    if (state.lastSolved === yesterday || state.lastSolved === grace) state.streak += 1;
    else state.streak = 1;
    state.lastSolved = today;
    saveJSON("pfp-daily-streak", state);
    return state;
  }

  function copyText(text, statusEl) {
    const done = () => { if (statusEl) statusEl.textContent = "Result copied."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        window.prompt("Copy your result", text);
      });
    } else {
      window.prompt("Copy your result", text);
    }
  }

  function mountDaily(root) {
    if (!root || !window.PocketPuzzle) return;
    const board = $("[data-board]", root);
    const pad = $("[data-pad]", root);
    const status = $("[data-status]", root);
    const meta = $("[data-daily-meta]", root);
    const streakEl = $("[data-streak]", root);
    const cluesEl = $("[data-clues]", root);
    const tabs = $all("[data-daily-kind]", root);
    let kind = "quick";
    let made, values, selected = -1, showing = false, hintsUsed = 0;
    let crossword, letters, selectedClue = 0;

    function refreshStreak() {
      if (streakEl) streakEl.textContent = "Streak " + streakState().streak;
    }

    function sudokuSolved() {
      return values.every((value, i) => value === made.solution[i]);
    }
    function crosswordSolved() {
      for (let r = 0; r < crossword.rows; r++) {
        for (let c = 0; c < crossword.cols; c++) {
          const want = crossword.solution[r][c];
          if (want !== "#" && letters[r][c] !== want) return false;
        }
      }
      return true;
    }

    function shareLine() {
      const streak = streakState().streak;
      if (kind === "crossword") {
        const marks = crossword.clues.map((clue) => {
          let ok = true;
          for (let i = 0; i < clue.answer.length; i++) {
            const r = clue.dir === "across" ? clue.row : clue.row + i;
            const c = clue.dir === "across" ? clue.col + i : clue.col;
            if (letters[r][c] !== clue.answer[i]) ok = false;
          }
          return ok ? "🟩" : "⬜";
        }).join("");
        return "Perfect for Pockets · Daily Mixtape Mini " + marks + " · Streak " + streak;
      }
      const n = made.spec.n;
      const rows = [];
      for (let r = 0; r < n; r++) {
        let row = "";
        for (let c = 0; c < n; c++) {
          const i = r * n + c;
          row += values[i] === made.solution[i] ? "🟩" : "⬜";
        }
        rows.push(row);
      }
      const label = kind === "quick" ? "Daily 4×4" : "Daily 6×6";
      return "Perfect for Pockets · " + label + " " + rows.join("") + " · Streak " + streak;
    }

    function renderSudoku() {
      const n = made.spec.n;
      board.className = "board n" + n;
      board.innerHTML = "";
      board.hidden = false;
      if (cluesEl) cluesEl.hidden = true;
      for (let i = 0; i < values.length; i++) {
        const cell = document.createElement("button");
        cell.type = "button";
        const given = made.puzzle[i] !== 0;
        const shown = showing ? made.solution[i] : values[i];
        cell.textContent = shown ? String(shown) : "";
        if (given) cell.classList.add("given");
        if (i === selected) cell.classList.add("sel");
        if (!showing && values[i] && values[i] !== made.solution[i]) cell.classList.add("bad");
        cell.addEventListener("click", () => { selected = i; renderSudoku(); });
        board.appendChild(cell);
      }
      pad.innerHTML = "";
      pad.hidden = false;
      for (let v = 1; v <= n; v++) {
        const key = document.createElement("button");
        key.type = "button";
        key.textContent = String(v);
        key.addEventListener("click", () => {
          if (selected < 0 || made.puzzle[selected] !== 0 || showing) return;
          values[selected] = v;
          afterMove();
        });
        pad.appendChild(key);
      }
    }

    function cellNumber(r, c) {
      const clue = crossword.clues.find((item) => item.row === r && item.col === c);
      return clue ? String(clue.num) : "";
    }

    function renderCrossword() {
      board.className = "board crossword";
      board.style.gridTemplateColumns = "repeat(" + crossword.cols + ", 1fr)";
      board.innerHTML = "";
      board.hidden = false;
      if (cluesEl) {
        cluesEl.hidden = false;
        cluesEl.innerHTML = crossword.clues.map((clue, idx) => {
          const current = idx === selectedClue ? " current" : "";
          return "<li class=\"" + current + "\"><button type=\"button\" data-clue=\"" + idx + "\"><strong>" + clue.num + " " + clue.dir + "</strong> " + clue.text + "</button></li>";
        }).join("");
        $all("[data-clue]", cluesEl).forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedClue = Number(btn.getAttribute("data-clue"));
            const clue = crossword.clues[selectedClue];
            selected = clue.row * crossword.cols + clue.col;
            renderCrossword();
          });
        });
      }
      for (let r = 0; r < crossword.rows; r++) {
        for (let c = 0; c < crossword.cols; c++) {
          const i = r * crossword.cols + c;
          const black = crossword.solution[r][c] === "#";
          const cell = document.createElement("button");
          cell.type = "button";
          if (black) {
            cell.className = "black";
            cell.disabled = true;
          } else {
            const shown = showing ? crossword.solution[r][c] : letters[r][c];
            cell.innerHTML = (cellNumber(r, c) ? "<span class=\"num\">" + cellNumber(r, c) + "</span>" : "") + (shown || "");
            if (i === selected) cell.classList.add("sel");
            if (!showing && letters[r][c] && letters[r][c] !== crossword.solution[r][c]) cell.classList.add("bad");
            cell.addEventListener("click", () => {
              selected = i;
              const hit = crossword.clues.findIndex((clue) => {
                if (clue.dir === "across") return clue.row === r && c >= clue.col && c < clue.col + clue.answer.length;
                return clue.col === c && r >= clue.row && r < clue.row + clue.answer.length;
              });
              if (hit >= 0) selectedClue = hit;
              renderCrossword();
            });
          }
          board.appendChild(cell);
        }
      }
      pad.innerHTML = "";
      pad.hidden = false;
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch) => {
        const key = document.createElement("button");
        key.type = "button";
        key.textContent = ch;
        key.addEventListener("click", () => typeLetter(ch));
        pad.appendChild(key);
      });
    }

    function typeLetter(ch) {
      if (kind !== "crossword" || selected < 0 || showing) return;
      const r = Math.floor(selected / crossword.cols);
      const c = selected % crossword.cols;
      if (crossword.solution[r][c] === "#") return;
      letters[r][c] = ch;
      afterMove();
    }

    function afterMove() {
      if (kind === "crossword") renderCrossword();
      else renderSudoku();
      const solved = kind === "crossword" ? crosswordSolved() : sudokuSolved();
      if (solved) {
        const state = markSolved();
        refreshStreak();
        if (status) status.textContent = "Pocket solved. Streak " + state.streak + ".";
      } else if (status) {
        status.textContent = "";
      }
    }

    function start(nextKind) {
      kind = nextKind;
      selected = -1;
      showing = false;
      hintsUsed = 0;
      const seed = PocketPuzzle.dayKey();
      const today = PocketPuzzle.dayParts();
      if (meta) {
        meta.textContent = today.weekday + " · " + PocketPuzzle.dayISO() + " · a new puzzle tomorrow";
      }
      tabs.forEach((tab) => tab.setAttribute("aria-pressed", tab.getAttribute("data-daily-kind") === kind ? "true" : "false"));
      if (kind === "crossword") {
        crossword = PocketPuzzle.crosswordForSeed(seed);
        letters = crossword.solution.map((row) => row.split("").map((ch) => ch === "#" ? "#" : ""));
        selectedClue = 0;
        selected = crossword.clues[0].row * crossword.cols + crossword.clues[0].col;
        renderCrossword();
      } else {
        made = PocketPuzzle.make(kind, "easy", seed + (kind === "quick" ? 4 : 6));
        values = made.puzzle.slice();
        renderSudoku();
      }
      refreshStreak();
      if (status) status.textContent = "";
    }

    tabs.forEach((tab) => tab.addEventListener("click", () => start(tab.getAttribute("data-daily-kind"))));
    const clearBtn = $("[data-clear]", root);
    if (clearBtn) clearBtn.addEventListener("click", () => {
      if (kind === "crossword") {
        if (selected < 0 || showing) return;
        const r = Math.floor(selected / crossword.cols);
        const c = selected % crossword.cols;
        letters[r][c] = "";
        renderCrossword();
      } else {
        if (selected < 0 || made.puzzle[selected] !== 0 || showing) return;
        values[selected] = 0;
        renderSudoku();
      }
    });
    const hintBtn = $("[data-hint]", root);
    if (hintBtn) hintBtn.addEventListener("click", () => {
      if (showing) return;
      if (kind === "crossword") {
        for (let r = 0; r < crossword.rows; r++) {
          for (let c = 0; c < crossword.cols; c++) {
            if (crossword.solution[r][c] !== "#" && letters[r][c] !== crossword.solution[r][c]) {
              letters[r][c] = crossword.solution[r][c];
              hintsUsed += 1;
              afterMove();
              return;
            }
          }
        }
      } else {
        const idx = values.findIndex((value, i) => value !== made.solution[i]);
        if (idx >= 0) {
          values[idx] = made.solution[idx];
          hintsUsed += 1;
          afterMove();
        }
      }
    });
    const answerBtn = $("[data-answer]", root);
    if (answerBtn) answerBtn.addEventListener("click", () => {
      showing = !showing;
      answerBtn.textContent = showing ? "Hide answer" : "Show answer";
      if (kind === "crossword") renderCrossword();
      else renderSudoku();
    });
    const shareBtn = $("[data-share]", root);
    if (shareBtn) shareBtn.addEventListener("click", () => copyText(shareLine(), status));

    document.addEventListener("keydown", (event) => {
      if (!root.contains(document.activeElement) && document.activeElement !== document.body) return;
      if (kind === "crossword" && /^[a-zA-Z]$/.test(event.key)) {
        typeLetter(event.key.toUpperCase());
      }
    });

    start(root.getAttribute("data-default-kind") || "quick");
  }

  $all("[data-daily]").forEach(mountDaily);

  const bonus = $("[data-bonus]");
  if (bonus && window.PocketPuzzle) {
    const board = $("[data-board]", bonus);
    const pad = $("[data-pad]", bonus);
    const status = $("[data-status]", bonus);
    const made = PocketPuzzle.make("quick", "easy", (PocketPuzzle.dayKey() + 17) >>> 0);
    const values = made.puzzle.slice();
    let selected = -1;
    function render() {
      board.className = "board n4";
      board.innerHTML = "";
      values.forEach((value, i) => {
        const cell = document.createElement("button");
        cell.type = "button";
        const given = made.puzzle[i] !== 0;
        cell.textContent = value ? String(value) : "";
        if (given) cell.classList.add("given");
        if (i === selected) cell.classList.add("sel");
        if (value && value !== made.solution[i]) cell.classList.add("bad");
        cell.addEventListener("click", () => { selected = i; render(); });
        board.appendChild(cell);
      });
      pad.innerHTML = "";
      for (let v = 1; v <= 4; v++) {
        const key = document.createElement("button");
        key.type = "button";
        key.textContent = String(v);
        key.addEventListener("click", () => {
          if (selected < 0 || made.puzzle[selected] !== 0) return;
          values[selected] = v;
          render();
          if (status) status.textContent = values.every((n, i) => n === made.solution[i]) ? "Bonus pocket solved." : "";
        });
        pad.appendChild(key);
      }
    }
    render();
  }

  const quiz = $("[data-quiz]");
  if (quiz) {
    const state = { vibe: "", level: "", gift: false };
    const result = $("[data-quiz-result]", quiz);
    const giftCard = $("[data-gift-card]", quiz);
    function recommend() {
      if (state.vibe === "music" || state.level === "words") {
        return {
          teaser: true,
          title: "Mixtape: Crosswords"
        };
      }
      if (state.level === "medium" || state.vibe === "mystery") {
        return {
          title: "Keep an Eye Out",
          copy: "The live medium sudoku, with classic grids and other shapes.",
          primary: { href: AMAZON.eye, label: "Buy on Amazon AU" },
          live: null
        };
      }
      return {
        title: "Shack Life",
        copy: "The live beginner sudoku, made for a first pocket book.",
        primary: { href: AMAZON.shack, label: "Buy on Amazon AU" },
        live: null
      };
    }
    function maybeFinish() {
      if (!state.vibe || !state.level) return;
      const rec = recommend();
      result.hidden = false;
      result.innerHTML = rec.teaser ? "<p class=\"eyebrow\">Your pocket book</p>\n<div class=\"mixtape-card\">\n<div class=\"mixtape-art\" aria-hidden=\"true\">\n  <div class=\"mixtape-cassette\">\n    <div class=\"mixtape-label\">\n      <div class=\"mixtape-label-top\"><span>SIDE A</span><span>SIDE B</span></div>\n      <div class=\"mixtape-label-name\">Music &amp; crosswords</div>\n    </div>\n    <div class=\"mixtape-window\"><span class=\"mixtape-reel\"></span><span class=\"mixtape-tape\"></span><span class=\"mixtape-reel\"></span></div>\n    <div class=\"mixtape-bottom\"><span></span><span></span></div>\n  </div>\n</div>\n<div class=\"mixtape-copy\">\n<span class=\"badge soon mixtape-badge\">Coming soon</span>\n<h3 class=\"mixtape-title\">Mixtape: Crosswords</h3>\n<p class=\"mixtape-desc\">Nineties and noughties music trivia crosswords in pocket 4 \u00d7 6 size</p>\n<div class=\"mixtape-actions\">\n<a class=\"btn mixtape-updates\" href=\"#footer-signup\">Get new release updates</a>\n<a class=\"mixtape-more\" href=\"books/mixtape-no-83.html\">See Mixtape: Crosswords</a>\n</div>\n</div>\n</div>" : "<p class=\"eyebrow\">Your pocket book</p><h3>" + rec.title + "</h3><p>" + rec.copy + "</p>" +
        "<div class=\"hero-actions\"><a class=\"btn\" href=\"" + rec.primary.href + "\">" + rec.primary.label + "</a>" +
        (rec.live ? "<a class=\"btn ghost\" href=\"" + rec.live.href + "\">" + rec.live.label + "</a>" : "") +
        "</div>" +
        (rec.primary.href.indexOf("amazon") >= 0 || rec.live ? "<p class=\"helper\">Printed and shipped by Amazon Australia</p>" : "");
      if (giftCard) giftCard.hidden = !state.gift;
    }
    $all("[data-quiz-vibe]", quiz).forEach((btn) => btn.addEventListener("click", () => {
      state.vibe = btn.getAttribute("data-quiz-vibe");
      $all("[data-quiz-vibe]", quiz).forEach((other) => other.setAttribute("aria-pressed", other === btn ? "true" : "false"));
      maybeFinish();
    }));
    $all("[data-quiz-level]", quiz).forEach((btn) => btn.addEventListener("click", () => {
      state.level = btn.getAttribute("data-quiz-level");
      $all("[data-quiz-level]", quiz).forEach((other) => other.setAttribute("aria-pressed", other === btn ? "true" : "false"));
      maybeFinish();
    }));
    const giftToggle = $("[data-gift-toggle]", quiz);
    if (giftToggle) giftToggle.addEventListener("click", () => {
      state.gift = !state.gift;
      giftToggle.setAttribute("aria-pressed", state.gift ? "true" : "false");
      maybeFinish();
    });
    const copyGift = $("[data-gift-copy]", quiz);
    const printGift = $("[data-gift-print]", quiz);
    function giftText() {
      const from = ($("[data-gift-from]", quiz) || {}).value || "";
      const to = ($("[data-gift-to]", quiz) || {}).value || "";
      const note = ($("[data-gift-note]", quiz) || {}).value || "";
      return "From: " + from + "\nTo: " + to + "\n" + note;
    }
    if (copyGift) copyGift.addEventListener("click", () => copyText(giftText(), $("[data-gift-status]", quiz)));
    if (printGift) printGift.addEventListener("click", () => window.print());
  }

  const viewer = $("[data-viewer]");
  if (viewer) {
    const track = $("[data-viewer-track]", viewer);
    $("[data-view-prev]", viewer).addEventListener("click", () => {
      track.scrollBy({ left: -Math.round(track.clientWidth * 0.86), behavior: "smooth" });
    });
    $("[data-view-next]", viewer).addEventListener("click", () => {
      track.scrollBy({ left: Math.round(track.clientWidth * 0.86), behavior: "smooth" });
    });
  }

  const collector = $("[data-collector]");
  if (collector) {
    const saved = loadJSON("pfp-pocket-shelf", {});
    const boxes = $all("input[data-book]", collector);
    function refresh() {
      const count = boxes.filter((box) => box.checked).length;
      const label = $("[data-shelf-count]", collector);
      if (label) label.textContent = count + "/3";
      const next = {};
      boxes.forEach((box) => { next[box.getAttribute("data-book")] = box.checked; });
      saveJSON("pfp-pocket-shelf", next);
    }
    boxes.forEach((box) => {
      box.checked = Boolean(saved[box.getAttribute("data-book")]);
      box.addEventListener("change", refresh);
    });
    refresh();
  }
})();
