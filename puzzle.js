(function () {
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function spec(kind) {
    if (kind === "quick" || kind === "n4") return { n: 4, br: 2, bc: 2 };
    if (kind === "mini" || kind === "n6") return { n: 6, br: 2, bc: 3 };
    return { n: 9, br: 3, bc: 3 };
  }
  function ok(grid, r, c, v, s) {
    const n = s.n;
    for (let i = 0; i < n; i++) {
      if (grid[r * n + i] === v || grid[i * n + c] === v) return false;
    }
    const r0 = Math.floor(r / s.br) * s.br;
    const c0 = Math.floor(c / s.bc) * s.bc;
    for (let i = 0; i < s.br; i++) for (let j = 0; j < s.bc; j++) {
      if (grid[(r0 + i) * n + (c0 + j)] === v) return false;
    }
    return true;
  }
  function fill(grid, s, rnd) {
    const n = s.n;
    const idx = grid.indexOf(0);
    if (idx < 0) return true;
    const r = Math.floor(idx / n), c = idx % n;
    const vals = shuffle([...Array(n)].map((_, i) => i + 1), rnd);
    for (const v of vals) {
      if (!ok(grid, r, c, v, s)) continue;
      grid[idx] = v;
      if (fill(grid, s, rnd)) return true;
      grid[idx] = 0;
    }
    return false;
  }
  function countSolutions(grid, s, limit) {
    const n = s.n;
    let count = 0;
    function walk() {
      if (count >= limit) return;
      const idx = grid.indexOf(0);
      if (idx < 0) { count++; return; }
      const r = Math.floor(idx / n), c = idx % n;
      for (let v = 1; v <= n; v++) {
        if (!ok(grid, r, c, v, s)) continue;
        grid[idx] = v;
        walk();
        grid[idx] = 0;
        if (count >= limit) return;
      }
    }
    walk();
    return count;
  }
  function make(kind, level, seed) {
    const s = spec(kind);
    const rnd = mulberry32(seed >>> 0);
    const solution = Array(s.n * s.n).fill(0);
    fill(solution, s, rnd);
    const puzzle = solution.slice();
    const order = shuffle([...Array(puzzle.length)].map((_, i) => i), rnd);
    const ratio = kind === "quick" || kind === "n4" ? 0.4 : level === "easy" ? 0.45 : level === "hard" ? 0.62 : 0.54;
    const removeTarget = Math.floor(puzzle.length * ratio);
    let removed = 0;
    for (const i of order) {
      if (removed >= removeTarget) break;
      const keep = puzzle[i];
      puzzle[i] = 0;
      const copy = puzzle.slice();
      if (countSolutions(copy, s, 2) !== 1) puzzle[i] = keep;
      else removed++;
    }
    return { spec: s, puzzle, solution, kind, level };
  }
  function dateSeed(d) {
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }
  function dayParts(now) {
    const date = now || new Date();
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-AU", { weekday: "long" })
    };
  }
  function dayKey(now) {
    const p = dayParts(now);
    return p.year * 10000 + p.month * 100 + p.day;
  }
  function dayISO(now) {
    const p = dayParts(now);
    return p.year + "-" + String(p.month).padStart(2, "0") + "-" + String(p.day).padStart(2, "0");
  }
  function shiftISO(iso, days) {
    const bits = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(bits[0], bits[1] - 1, bits[2] + days));
    return dt.toISOString().slice(0, 10);
  }

  const CROSSWORDS = [
    {
      rows: 4,
      cols: 5,
      solution: ["PUNK#", "###I#", "SKATE", "###E#"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "PUNK", text: "Side B guitar music, loud and fast" },
        { num: 2, dir: "down", row: 0, col: 3, answer: "KITE", text: "Four-letter flyer you might spot at the beach" },
        { num: 3, dir: "across", row: 2, col: 0, answer: "SKATE", text: "Board sport behind those noughties game soundtracks" }
      ]
    },
    {
      rows: 5,
      cols: 5,
      solution: ["BEATS", "W###K", "A###A", "L###T", "K###E"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "BEATS", text: "Hip-hop rhythm, in the plural" },
        { num: 2, dir: "down", row: 1, col: 0, answer: "WALK", text: "What a cassette does when the mixtape is rolling" },
        { num: 3, dir: "down", row: 0, col: 4, answer: "SKATE", text: "Sport behind the classic skate-game soundtracks" }
      ]
    },
    {
      rows: 3,
      cols: 4,
      solution: ["RIFF", "EMO#", "M###"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "RIFF", text: "Guitar hook that opens a punk track" },
        { num: 2, dir: "down", row: 0, col: 0, answer: "REM", text: "Short for the dream-filled sleep stage with rapid eye movement" },
        { num: 3, dir: "across", row: 1, col: 0, answer: "EMO", text: "Side B mood, from heartfelt singer-songwriter nights" }
      ]
    },
    {
      rows: 5,
      cols: 5,
      solution: ["PUNK#", "A##T#", "C##A#", "E##P#", "###E#"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "PUNK", text: "Side B guitar music, loud and fast" },
        { num: 2, dir: "down", row: 0, col: 0, answer: "PACE", text: "Tempo of a track, or a walk home" },
        { num: 3, dir: "down", row: 1, col: 3, answer: "TAPE", text: "What a portable cassette player was built to play" }
      ]
    },
    {
      rows: 4,
      cols: 5,
      solution: ["RADIO", "A###N", "PUNK#", "S####"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "RADIO", text: "Where nineties hits lived before the aux cord" },
        { num: 2, dir: "down", row: 0, col: 0, answer: "RAPS", text: "What a golden-era MC does on the mic" },
        { num: 3, dir: "across", row: 2, col: 0, answer: "PUNK", text: "Three-chord Side B energy" }
      ]
    },
    {
      rows: 4,
      cols: 4,
      solution: ["DEMO", "ISC#", "SKA#", "C###"],
      clues: [
        { num: 1, dir: "across", row: 0, col: 0, answer: "DEMO", text: "Rough first version of a track" },
        { num: 2, dir: "down", row: 0, col: 0, answer: "DISC", text: "Shiny circle that followed the cassette" },
        { num: 3, dir: "across", row: 2, col: 0, answer: "SKA", text: "Offbeat guitar cousin of punk" }
      ]
    }
  ];

  function crosswordForSeed(seed) {
    return CROSSWORDS[Math.abs(seed) % CROSSWORDS.length];
  }

  window.PocketPuzzle = {
    make: make,
    dateSeed: dateSeed,
    spec: spec,
    dayParts: dayParts,
    dayKey: dayKey,
    dayISO: dayISO,
    shiftISO: shiftISO,
    crosswordForSeed: crosswordForSeed
  };
})();
