/* ==========================================================================
   OBSCURA QUEST — History Odyssey
   HD-2D Sprite-Sheet & Seamless 7-Stop Road Engine
   ========================================================================== */
(() => {
  "use strict";

  const CANVAS_W = 1280;
  const CANVAS_H = 720;
  const QUESTION_SECONDS = 25;
  const READING_BEAT = 1.15;
  const MAX_HEARTS = 4;
  const TOTAL_STOPS = 7;

  // Asset Manifest (Exact relative paths for GitHub Pages)
  const SCENE_FILES = [
    "assets/scenes/stop1_village.webp",
    "assets/scenes/stop2_farm.webp",
    "assets/scenes/stop3_forest.webp",
    "assets/scenes/stop4_bridge.webp",
    "assets/scenes/stop5_pass.webp",
    "assets/scenes/stop6_moat.webp",
    "assets/scenes/stop7_castle.webp"
  ];

  const SPRITE_FILES = {
    knight:    { src: "assets/sprites/knight.webp",    cols: 4, rows: 4 },
    rivals:    { src: "assets/sprites/rivals.webp",    cols: 4, rows: 4 },
    townsfolk: { src: "assets/sprites/townsfolk.webp", cols: 4, rows: 4 },
    ambient:   { src: "assets/sprites/ambient.webp",   cols: 4, rows: 3 }
  };

  // Stop definitions mapped precisely to the 7 user scenes
  // Coordinates are normalized (0..1 of 1280x720)
  const STOPS = [
    {
      name: "VILLAGE SQUARE",
      rivalName: "Village Militia",
      rivalRow: 0,
      heroScale: 0.42,
      rivalScale: 0.42,
      enterPath: [{ x: 0.04, y: 0.47 }, { x: 0.36, y: 0.48 }],
      heroPos: { x: 0.43, y: 0.48 },
      rivalPos: { x: 0.56, y: 0.48 },
      exitPath: [{ x: 0.72, y: 0.48 }, { x: 1.05, y: 0.47 }],
      wipeProp: 0, // Oak tree
      vfx: "village",
      waterBoxes: [
        { x: 0.48, y: 0.56, w: 0.06, h: 0.08, fountain: true },
        { x: 0.04, y: 0.30, w: 0.11, h: 0.09 },
        { x: 0.46, y: 0.87, w: 0.50, h: 0.11 }
      ],
      braziers: [{ x: 0.695, y: 0.33, scale: 0.22 }],
      banners: [],
      npcSpawns: [
        { row: 0, x: 0.34, y: 0.68, patrol: 0.04, speed: 0.015 },
        { row: 2, x: 0.60, y: 0.74, patrol: 0.0,  speed: 0, bard: true },
        { row: 3, x: 0.24, y: 0.50, patrol: 0.06, speed: 0.028 }
      ],
      petSpawns: [
        { type: "dog", x: 0.32, y: 0.46, patrol: 0.07, speed: 0.024 },
        { type: "chicken", x: 0.21, y: 0.23, patrol: 0.04, speed: 0.01 }
      ]
    },
    {
      name: "COUNTRYSIDE FARM",
      rivalName: "Orchard Marksman",
      rivalRow: 2,
      heroScale: 0.42,
      rivalScale: 0.42,
      enterPath: [{ x: -0.04, y: 0.51 }, { x: 0.30, y: 0.53 }],
      heroPos: { x: 0.42, y: 0.56 },
      rivalPos: { x: 0.56, y: 0.56 },
      exitPath: [{ x: 0.76, y: 0.52 }, { x: 1.05, y: 0.44 }],
      wipeProp: 0, // Oak tree into forest
      vfx: "farm",
      waterBoxes: [
        { x: 0.04, y: 0.30, w: 0.11, h: 0.09 },
        { x: 0.40, y: 0.94, w: 0.38, h: 0.05 }
      ],
      braziers: [],
      banners: [],
      npcSpawns: [
        { row: 1, x: 0.32, y: 0.47, patrol: 0.05, speed: 0.014 },
        { row: 0, x: 0.65, y: 0.44, patrol: 0.04, speed: 0.013 },
        { row: 3, x: 0.48, y: 0.76, patrol: 0.04, speed: 0.022 }
      ],
      petSpawns: [
        { type: "dog", x: 0.24, y: 0.57, patrol: 0.06, speed: 0.022 },
        { type: "chicken", x: 0.22, y: 0.25, patrol: 0.04, speed: 0.012 },
        { type: "chicken", x: 0.29, y: 0.69, patrol: 0.03, speed: 0.009 }
      ]
    },
    {
      name: "ENCHANTED FOREST",
      rivalName: "Woodland Warden",
      rivalRow: 0,
      heroScale: 0.41,
      rivalScale: 0.41,
      enterPath: [{ x: -0.04, y: 0.39 }, { x: 0.26, y: 0.41 }, { x: 0.34, y: 0.51 }],
      heroPos: { x: 0.42, y: 0.53 },
      rivalPos: { x: 0.55, y: 0.52 },
      exitPath: [{ x: 0.62, y: 0.39 }, { x: 0.78, y: 0.31 }, { x: 1.05, y: 0.30 }],
      wipeProp: 2, // Pine tree
      vfx: "forest",
      waterBoxes: [
        { x: 0.10, y: 0.72, w: 0.35, h: 0.08 },
        { x: 0.56, y: 0.54, w: 0.26, h: 0.11 },
        { x: 0.83, y: 0.40, w: 0.14, h: 0.10, waterfall: true }
      ],
      braziers: [{ x: 0.818, y: 0.77, scale: 0.22 }],
      banners: [],
      npcSpawns: [
        { row: 2, x: 0.62, y: 0.34, patrol: 0.0, speed: 0, bard: true },
        { row: 1, x: 0.18, y: 0.36, patrol: 0.04, speed: 0.012 }
      ],
      petSpawns: [
        { type: "dog", x: 0.74, y: 0.79, patrol: 0.05, speed: 0.018 }
      ]
    },
    {
      name: "STONE RIVER BRIDGE",
      rivalName: "Bridge Halberdier",
      rivalRow: 1,
      heroScale: 0.42,
      rivalScale: 0.42,
      enterPath: [{ x: -0.04, y: 0.44 }, { x: 0.22, y: 0.44 }],
      heroPos: { x: 0.42, y: 0.44 },
      rivalPos: { x: 0.57, y: 0.44 },
      exitPath: [{ x: 0.79, y: 0.44 }, { x: 1.05, y: 0.44 }],
      wipeProp: 3, // Lantern signpost
      vfx: "bridge",
      waterBoxes: [
        { x: 0.31, y: 0.12, w: 0.21, h: 0.12, waterfall: true },
        { x: 0.42, y: 0.73, w: 0.25, h: 0.14, waterfall: true },
        { x: 0.28, y: 0.58, w: 0.44, h: 0.16 }
      ],
      braziers: [],
      banners: [
        { x: 0.25, y: 0.31, scale: 0.30 },
        { x: 0.75, y: 0.31, scale: 0.30 }
      ],
      npcSpawns: [
        { row: 2, x: 0.15, y: 0.47, patrol: 0.0, speed: 0, bard: true },
        { row: 0, x: 0.86, y: 0.47, patrol: 0.04, speed: 0.013 },
        { row: 3, x: 0.11, y: 0.39, patrol: 0.03, speed: 0.02 }
      ],
      petSpawns: [
        { type: "dog", x: 0.87, y: 0.39, patrol: 0.05, speed: 0.022 }
      ]
    },
    {
      name: "HIGHLAND PASS",
      rivalName: "Highland Scout",
      rivalRow: 2,
      heroScale: 0.42,
      rivalScale: 0.42,
      enterPath: [{ x: -0.04, y: 0.52 }, { x: 0.26, y: 0.54 }],
      heroPos: { x: 0.42, y: 0.56 },
      rivalPos: { x: 0.57, y: 0.56 },
      exitPath: [{ x: 0.78, y: 0.52 }, { x: 1.05, y: 0.51 }],
      wipeProp: 2, // Pine tree
      vfx: "pass",
      waterBoxes: [],
      braziers: [{ x: 0.426, y: 0.405, scale: 0.24 }],
      banners: [{ x: 0.65, y: 0.42, scale: 0.32 }],
      npcSpawns: [
        { row: 1, x: 0.22, y: 0.44, patrol: 0.04, speed: 0.013 },
        { row: 0, x: 0.36, y: 0.45, patrol: 0.03, speed: 0.012 },
        { row: 2, x: 0.75, y: 0.48, patrol: 0.0, speed: 0, bard: true }
      ],
      petSpawns: [
        { type: "dog", x: 0.28, y: 0.58, patrol: 0.05, speed: 0.02 }
      ]
    },
    {
      name: "CASTLE MOAT GATE",
      rivalName: "Gatehouse Sentinel",
      rivalRow: 1,
      heroScale: 0.43,
      rivalScale: 0.43,
      enterPath: [{ x: -0.04, y: 0.51 }, { x: 0.28, y: 0.51 }],
      heroPos: { x: 0.42, y: 0.51 },
      rivalPos: { x: 0.56, y: 0.51 },
      exitPath: [{ x: 0.76, y: 0.51 }, { x: 1.05, y: 0.51 }],
      wipeProp: 1, // Stone ivy archway pillar
      vfx: "moat",
      waterBoxes: [
        { x: 0.36, y: 0.05, w: 0.23, h: 0.35 },
        { x: 0.31, y: 0.63, w: 0.29, h: 0.34 }
      ],
      braziers: [
        { x: 0.64, y: 0.41, scale: 0.25 },
        { x: 0.72, y: 0.41, scale: 0.25 }
      ],
      banners: [
        { x: 0.34, y: 0.42, scale: 0.30 },
        { x: 0.77, y: 0.42, scale: 0.30 }
      ],
      npcSpawns: [
        { row: 0, x: 0.14, y: 0.42, patrol: 0.04, speed: 0.013 },
        { row: 3, x: 0.25, y: 0.60, patrol: 0.05, speed: 0.024 },
        { row: 2, x: 0.84, y: 0.43, patrol: 0.0, speed: 0, bard: true }
      ],
      petSpawns: [
        { type: "dog", x: 0.15, y: 0.60, patrol: 0.05, speed: 0.022 }
      ]
    },
    {
      name: "GRAND CASTLE KEEP",
      rivalName: "Grand Royal Champion",
      rivalRow: 3,
      heroScale: 0.40,
      rivalScale: 0.44,
      enterPath: [{ x: 0.14, y: 0.90 }, { x: 0.27, y: 0.85 }, { x: 0.36, y: 0.75 }, { x: 0.41, y: 0.62 }],
      heroPos: { x: 0.45, y: 0.58 },
      rivalPos: { x: 0.57, y: 0.59 },
      exitPath: [{ x: 0.52, y: 0.51 }],
      wipeProp: 1,
      vfx: "castle",
      waterBoxes: [
        { x: 0.16, y: 0.58, w: 0.12, h: 0.22 },
        { x: 0.35, y: 0.86, w: 0.44, h: 0.12 },
        { x: 0.77, y: 0.52, w: 0.10, h: 0.28 }
      ],
      braziers: [
        { x: 0.47, y: 0.50, scale: 0.22 },
        { x: 0.57, y: 0.50, scale: 0.22 }
      ],
      banners: [
        { x: 0.44, y: 0.46, scale: 0.28 },
        { x: 0.63, y: 0.56, scale: 0.28 }
      ],
      npcSpawns: [
        { row: 0, x: 0.39, y: 0.49, patrol: 0.02, speed: 0.01 },
        { row: 1, x: 0.62, y: 0.64, patrol: 0.03, speed: 0.012 },
        { row: 2, x: 0.51, y: 0.67, patrol: 0.0, speed: 0, bard: true },
        { row: 3, x: 0.14, y: 0.77, patrol: 0.04, speed: 0.02 }
      ],
      petSpawns: [
        { type: "dog", x: 0.19, y: 0.86, patrol: 0.04, speed: 0.02 }
      ]
    }
  ];

  // Fallback prompts if prompts.json fails to fetch (e.g. file:// protocol)
  const FALLBACK_PROMPTS = [
    {
      id: "byzantine_emperors",
      era: "BYZANTINE EMPIRE",
      prompt: "Name an emperor of the Byzantine Empire",
      tiers: {
        common: ["Constantine", "Constantine I", "Justinian", "Justinian I", "Constantine XI"],
        trap: ["Basil II", "Alexios I", "Theodosius I"],
        uncommon: ["Heraclius", "Leo III", "Constantine V", "Irene", "Maurice", "Michael VIII"],
        rare: ["Romanos IV", "John II Komnenos", "Manuel I Komnenos", "Nikephoros II Phokas", "Zeno", "Anastasius I"],
        deep: ["Constans II", "Theophilos", "Michael III", "Theodore I Laskaris", "Manuel II Palaiologos", "Staurakios"]
      }
    },
    {
      id: "roman_emperors",
      era: "ANCIENT ROME",
      prompt: "Name a Roman Emperor",
      tiers: {
        common: ["Augustus", "Nero", "Caligula", "Marcus Aurelius", "Constantine", "Tiberius", "Claudius"],
        trap: ["Commodus", "Hadrian", "Trajan", "Diocletian", "Vespasian"],
        uncommon: ["Titus", "Domitian", "Nerva", "Septimius Severus", "Caracalla", "Aurelian", "Julian"],
        rare: ["Galba", "Otho", "Vitellius", "Pertinax", "Gallienus", "Probus", "Valentinian I"],
        deep: ["Pupienus", "Balbinus", "Majorian", "Anthemius", "Quintillus", "Florianus", "Carinus"]
      }
    }
  ];

  // DOM References
  const canvas = document.getElementById("world-canvas");
  const ctx = canvas.getContext("2d");
  const portraitCanvas = document.getElementById("portrait-canvas");
  const pCtx = portraitCanvas.getContext("2d");

  const elHud = document.getElementById("hud");
  const elHearts = document.getElementById("hearts-row");
  const elStopLabel = document.getElementById("stop-label");
  const elPips = document.getElementById("progress-pips");
  const elScore = document.getElementById("score-val");
  const elWarning = document.getElementById("asset-warning");

  const elPromptWrap = document.getElementById("prompt-wrap");
  const elPromptEra = document.getElementById("prompt-era");
  const elRivalBadge = document.getElementById("rival-badge");
  const elPromptText = document.getElementById("prompt-text");
  const elPromptSub = document.getElementById("prompt-sub");

  const elResultWrap = document.getElementById("result-wrap");
  const elResultCard = document.getElementById("result-card");
  const elResultTier = document.getElementById("result-tier");
  const elResultPts = document.getElementById("result-pts");
  const elResultHead = document.getElementById("result-headline");
  const elResultDetail = document.getElementById("result-detail");
  const elDeepCutsList = document.getElementById("deep-cuts-list");
  const btnContinue = document.getElementById("btn-continue");

  const elInputWrap = document.getElementById("input-wrap");
  const elAnswerForm = document.getElementById("answer-form");
  const elAnswerInput = document.getElementById("answer-input");
  const elTimerArc = document.getElementById("timer-arc");
  const elTimerNum = document.getElementById("timer-num");

  const elTitleOverlay = document.getElementById("title-overlay");
  const btnPlayDaily = document.getElementById("btn-play-daily");
  const btnPlayRandom = document.getElementById("btn-play-random");
  const elBestLabel = document.getElementById("best-score-label");
  const elLoadWrap = document.getElementById("loading-bar-wrap");
  const elLoadFill = document.getElementById("loading-fill");
  const elLoadText = document.getElementById("loading-text");

  const elSummaryOverlay = document.getElementById("summary-overlay");
  const elSummaryKicker = document.getElementById("summary-kicker");
  const elSummaryTitle = document.getElementById("summary-title");
  const elSummaryScore = document.getElementById("summary-score");
  const elSummaryRank = document.getElementById("summary-rank");
  const elSummaryList = document.getElementById("summary-list");
  const btnShare = document.getElementById("btn-share");
  const btnReplay = document.getElementById("btn-replay");
  const elCopyToast = document.getElementById("copy-toast");

  const elCustomOverlay = document.getElementById("custom-overlay");
  const btnCustomOpen = document.getElementById("btn-custom-open");
  const btnTitleCustom = document.getElementById("btn-title-custom");
  const btnCustomClose = document.getElementById("btn-custom-close");
  const elCustomForm = document.getElementById("custom-form");
  const btnCustomClear = document.getElementById("btn-custom-clear");
  const elCustomCount = document.getElementById("custom-count");
  const btnSfx = document.getElementById("btn-sfx");

  // =========================================================================
  // Audio Synth (Web Audio API, zero external files)
  // =========================================================================
  let audioCtx = null;
  let sfxEnabled = true;

  function ensureAudio() {
    if (!sfxEnabled) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, dur, type = "triangle", vol = 0.12, delay = 0, slideTo = null) {
    const ac = ensureAudio();
    if (!ac) return;
    try {
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  const SFX = {
    step()    { playTone(140, 0.05, "triangle", 0.04, 0, 95); },
    slash()   { playTone(520, 0.14, "sawtooth", 0.11, 0, 140); playTone(880, 0.09, "square", 0.06, 0.03, 300); },
    deepCut() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        playTone(f, 0.24, "triangle", 0.12, i * 0.065);
      });
    },
    rare()    {
      [440, 554.37, 659.25, 880].forEach((f, i) => playTone(f, 0.2, "triangle", 0.1, i * 0.06));
    },
    trap()    { playTone(380, 0.12, "square", 0.09, 0, 220); playTone(260, 0.22, "sawtooth", 0.09, 0.11, 130); },
    hurt()    { playTone(190, 0.25, "sawtooth", 0.14, 0, 65); playTone(130, 0.2, "square", 0.08, 0.05, 55); },
    tick()    { playTone(760, 0.04, "sine", 0.04); },
    fanfare() {
      [523, 659, 784, 1046, 987, 1046].forEach((f, i) => playTone(f, 0.25, "triangle", 0.12, i * 0.09));
    }
  };

  // =========================================================================
  // Asset Loader + Automatic #FF00FF Chroma-Key & Foot Calibration
  // =========================================================================
  const assets = {
    scenes: new Array(TOTAL_STOPS).fill(null),
    sprites: {},
    missing: [],
    loaded: false
  };

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ ok: true, img, src });
      img.onerror = () => resolve({ ok: false, img: null, src });
      img.src = src;
    });
  }

  function processSpriteSheet(img, cols, rows) {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.drawImage(img, 0, 0);

    const imgData = octx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Smart chroma-key + magenta despill (handles WebP compression halos)
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const minRB = r < b ? r : b;
      const mag = minRB - g;

      if (r > 165 && b > 165 && g < 125 && mag > 62) {
        d[i + 3] = 0;
      } else if (mag > 22 && r > 110 && b > 110 && g < 165) {
        // Feather semi-magenta edge pixels and remove pink spill
        const factor = Math.max(0, Math.min(1, (62 - mag) / 40));
        d[i + 3] = Math.round(d[i + 3] * factor);
        const cap = Math.min(255, g + 28);
        if (r > cap) d[i] = cap;
        if (b > cap) d[i + 2] = cap;
      }
    }
    octx.putImageData(imgData, 0, 0);

    const cw = Math.floor(w / cols);
    const ch = Math.floor(h / rows);

    // Measure tight bottom foot offset per cell for clean grounding
    const footOffsets = [];
    for (let ry = 0; ry < rows; ry++) {
      const rowArr = [];
      for (let cx = 0; cx < cols; cx++) {
        let maxY = ch - 1;
        let found = false;
        for (let py = ch - 1; py >= 0 && !found; py--) {
          const gy = ry * ch + py;
          for (let px = 0; px < cw; px++) {
            const gx = cx * cw + px;
            if (d[(gy * w + gx) * 4 + 3] > 80) {
              maxY = py;
              found = true;
              break;
            }
          }
        }
        rowArr.push(found ? maxY / ch : 0.9);
      }
      footOffsets.push(rowArr);
    }

    return { canvas: off, cols, rows, cw, ch, footOffsets };
  }

  async function loadAllAssets() {
    btnPlayDaily.disabled = true;
    btnPlayRandom.disabled = true;

    const totalTasks = SCENE_FILES.length + Object.keys(SPRITE_FILES).length + 1;
    let done = 0;
    const tickProgress = (label) => {
      done++;
      const pct = Math.round((done / totalTasks) * 100);
      elLoadFill.style.width = pct + "%";
      elLoadText.textContent = label;
    };

    // Load prompts.json
    try {
      const res = await fetch("prompts.json", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json.length > 0) basePrompts = json;
      }
    } catch (_) {
      basePrompts = FALLBACK_PROMPTS;
    }
    tickProgress("Loaded history archives...");

    // Load 7 scenes
    const scenePromises = SCENE_FILES.map(async (src, idx) => {
      const r = await loadImage(src);
      if (r.ok) assets.scenes[idx] = r.img;
      else assets.missing.push(src);
      tickProgress(`Loaded map ${idx + 1}/${TOTAL_STOPS}...`);
    });

    // Load 4 sprite sheets
    const spritePromises = Object.entries(SPRITE_FILES).map(async ([key, cfg]) => {
      const r = await loadImage(cfg.src);
      if (r.ok) {
        assets.sprites[key] = processSpriteSheet(r.img, cfg.cols, cfg.rows);
      } else {
        assets.missing.push(cfg.src);
      }
      tickProgress(`Processed ${key} sprites...`);
    });

    await Promise.all([...scenePromises, ...spritePromises]);
    assets.loaded = true;

    if (assets.missing.length > 0) {
      elWarning.textContent = `Missing ${assets.missing.length} file(s): ${assets.missing.slice(0, 3).join(", ")}${assets.missing.length > 3 ? "..." : ""}`;
      elWarning.classList.remove("hidden");
    }

    elLoadWrap.classList.add("hidden");
    btnPlayDaily.disabled = false;
    btnPlayRandom.disabled = false;

    spawnStopActors(0);
    renderPortrait(0);
  }

  // =========================================================================
  // Game State Machine
  // =========================================================================
  let basePrompts = FALLBACK_PROMPTS.slice();
  const STORAGE_BEST = "obscura_quest_best_v2";
  const STORAGE_CUSTOM = "obscura_quest_custom_v2";

  const state = {
    mode: "TITLE", // TITLE | INTRO | READING | QUESTION | COMBAT | RESULT | TRANSITION | SUMMARY
    runType: "daily",
    stopIdx: 0,
    score: 0,
    hearts: MAX_HEARTS,
    deck: [],
    history: [], // { stopName, prompt, answer, tier, pts, emoji }
    timer: QUESTION_SECONDS,
    lastTimerInt: QUESTION_SECONDS,
    readDelay: 0,
    paused: false,
    submitting: false,
    portraitIdx: 0, // 0=determined, 1=sweat, 2=hurt, 3=happy
    time: 0,
    shake: 0,
    flashAlpha: 0,
    flashColor: "#ffffff",
    hitstop: 0,

    // Camera transition across stitched scenes
    camPan: 0, // 0..1 during TRANSITION
    fromStop: 0,
    toStop: 0,

    // Actors
    hero: {
      x: 0.43, y: 0.48,
      row: 0, col: 0,
      facing: 1,
      walking: false,
      waypoints: [],
      stepTimer: 0,
      jumpY: 0
    },
    rival: {
      x: 0.56, y: 0.48,
      row: 0, col: 0,
      defeated: false,
      hitFlash: 0,
      knockX: 0
    },
    npcs: [],
    pets: [],
    particles: [],
    floatTexts: [],
    projectiles: [],
    fireflies: [],
    ambientNotes: [],
    crowdCheerTimer: 0,

    // Combat choreography
    combat: null
  };

  // =========================================================================
  // Local Storage Helpers
  // =========================================================================
  function getBestScore() {
    try { return Number(localStorage.getItem(STORAGE_BEST) || 0); }
    catch (_) { return 0; }
  }
  function saveBestScore(val) {
    try {
      const prev = getBestScore();
      if (val > prev) localStorage.setItem(STORAGE_BEST, String(val));
    } catch (_) {}
    elBestLabel.textContent = `BEST RUN: ${getBestScore()} / 700`;
  }
  function getCustomPrompts() {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }
  function saveCustomPrompts(arr) {
    try { localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(arr)); } catch (_) {}
    updateCustomCount();
  }
  function updateCustomCount() {
    const n = getCustomPrompts().length;
    elCustomCount.textContent = `${n} custom prompt${n === 1 ? "" : "s"} saved`;
  }

  // =========================================================================
  // Trivia Matching & Rarity Scoring
  // =========================================================================
  function normalizeStr(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\b(the|of|a|an|battle|treaty|peace|operation|kingdom|empire|dynasty|emperor|empress|queen|king|saint|st|sir|lord|duke)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function rawClean(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const prev = new Array(n + 1);
    const curr = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= n; j++) prev[j] = curr[j];
    }
    return prev[n];
  }

  function isMatch(input, candidate) {
    const rIn = rawClean(input);
    const rCand = rawClean(candidate);
    if (!rIn || rIn.length < 2) return false;
    if (rIn === rCand) return true;

    const nIn = normalizeStr(input);
    const nCand = normalizeStr(candidate);
    if (nIn && nCand && nIn === nCand) return true;

    const target = nCand.length >= 3 ? nCand : rCand;
    const query = nIn.length >= 3 ? nIn : rIn;
    if (!query || !target) return false;

    const maxDist = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
    if (Math.abs(query.length - target.length) <= maxDist) {
      if (levenshtein(query, target) <= maxDist) return true;
    }

    // Match last name or distinct multi-word surname if unambiguous (>=5 chars)
    const parts = target.split(" ");
    if (parts.length > 1 && query.length >= 5) {
      const last = parts[parts.length - 1];
      if (last.length >= 5 && levenshtein(query, last) <= (last.length >= 8 ? 1 : 0)) {
        return true;
      }
    }
    return false;
  }

  function evaluateAnswer(promptObj, userInput) {
    const t = promptObj.tiers;
    const checks = [
      { key: "deep",     label: "DEEP CUT!",    pts: 100, emoji: "💎", css: "tier-deep",     desc: "1 in 1,000,000 legendary scholar pick!" },
      { key: "rare",     label: "RARE ARCHIVE", pts: 80,  emoji: "🟣", css: "tier-rare",     desc: "Brilliant historical deep knowledge!" },
      { key: "uncommon", label: "SCHOLAR",      pts: 55,  emoji: "🟢", css: "tier-uncommon", desc: "Strong obscure pick!" },
      { key: "trap",     label: "TOO CLEVER!",  pts: 15,  emoji: "🟠", css: "tier-trap",     desc: "Everyone thinks this one is obscure!" },
      { key: "common",   label: "COMMON",       pts: 20,  emoji: "⚪", css: "tier-common",   desc: "Valid answer, but well-known." }
    ];

    for (const c of checks) {
      const list = t[c.key] || [];
      for (const ans of list) {
        if (isMatch(userInput, ans)) {
          return { valid: true, matched: ans, ...c };
        }
      }
    }
    return {
      valid: false,
      matched: userInput || "(Time Out)",
      key: "miss",
      label: userInput ? "INVALID ANSWER" : "TIME OUT!",
      pts: 0,
      emoji: "🔴",
      css: "tier-miss",
      desc: userInput ? "Not recognized in this historical archive." : "You hesitated too long!"
    };
  }

  // Deterministic Daily Seed RNG
  function mulberry32(seed) {
    return function() {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildDeck(runType) {
    const pool = runType === "random"
      ? [...basePrompts, ...getCustomPrompts()]
      : [...basePrompts];

    const copy = pool.slice();
    let rand = Math.random;
    if (runType === "daily") {
      const d = new Date();
      const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
      rand = mulberry32(seed);
    }

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    const deck = [];
    for (let i = 0; i < TOTAL_STOPS; i++) {
      deck.push(copy[i % copy.length]);
    }
    return deck;
  }

  // =========================================================================
  // Living World Spawning & VFX
  // =========================================================================
  function spawnStopActors(stopIdx) {
    const stop = STOPS[stopIdx];
    state.rival = {
      x: stop.rivalPos.x,
      y: stop.rivalPos.y,
      row: stop.rivalRow,
      col: 0,
      defeated: false,
      hitFlash: 0,
      knockX: 0
    };

    state.npcs = (stop.npcSpawns || []).map((n, i) => ({
      row: n.row,
      baseX: n.x,
      x: n.x,
      y: n.y,
      patrol: n.patrol || 0,
      speed: n.speed || 0,
      dir: i % 2 === 0 ? 1 : -1,
      phase: i * 1.7,
      bard: !!n.bard,
      scale: stop.heroScale * 0.88
    }));

    state.pets = (stop.petSpawns || []).map((p, i) => ({
      type: p.type,
      baseX: p.x,
      x: p.x,
      y: p.y,
      patrol: p.patrol || 0.04,
      speed: p.speed || 0.015,
      dir: i % 2 === 0 ? 1 : -1,
      phase: i * 2.3,
      scale: stop.heroScale * 0.65
    }));

    state.fireflies = [];
    const flyCount = stop.vfx === "forest" ? 28 : stop.vfx === "village" ? 10 : 12;
    for (let i = 0; i < flyCount; i++) {
      state.fireflies.push({
        x: Math.random() * CANVAS_W,
        y: Math.random() * CANVAS_H,
        r: 1.5 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 18,
        vy: -6 - Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        color: stop.vfx === "forest" ? "#ffe985" : stop.vfx === "castle" ? "#fff2c6" : "#fff7cc"
      });
    }
  }

  function spawnParticles(nx, ny, count, colors, speed = 150, gravity = 260) {
    const px = nx * CANVAS_W;
    const py = ny * CANVAS_H;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      state.particles.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 60,
        size: 3 + Math.random() * 5,
        life: 0.45 + Math.random() * 0.55,
        maxLife: 1.0,
        gravity,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function spawnDust(nx, ny) {
    state.particles.push({
      x: nx * CANVAS_W + (Math.random() - 0.5) * 14,
      y: ny * CANVAS_H + 2,
      vx: -25 - Math.random() * 25,
      vy: -14 - Math.random() * 18,
      size: 4 + Math.random() * 4,
      life: 0.35,
      maxLife: 0.35,
      gravity: 10,
      color: "rgba(235, 220, 185, 0.65)"
    });
  }

  function spawnFloatText(nx, ny, text, color = "#ffe6a1") {
    state.floatTexts.push({
      x: nx * CANVAS_W,
      y: ny * CANVAS_H - 42,
      text,
      color,
      life: 1.35,
      maxLife: 1.35
    });
  }

  // =========================================================================
  // HUD Rendering
  // =========================================================================
  function renderPortrait(idx) {
    state.portraitIdx = idx;
    pCtx.clearRect(0, 0, 64, 64);
    const sheet = assets.sprites.knight;
    if (!sheet) return;
    pCtx.imageSmoothingEnabled = false;
    pCtx.drawImage(
      sheet.canvas,
      idx * sheet.cw, 3 * sheet.ch, sheet.cw, sheet.ch,
      0, 0, 64, 64
    );
  }

  function updateHUD() {
    elScore.textContent = String(state.score);
    const stop = STOPS[Math.min(state.stopIdx, TOTAL_STOPS - 1)];
    elStopLabel.textContent = `STOP ${state.stopIdx + 1}/${TOTAL_STOPS} · ${stop.name}`;

    // Hearts
    elHearts.innerHTML = "";
    for (let i = 0; i < MAX_HEARTS; i++) {
      const span = document.createElement("span");
      span.className = "heart" + (i >= state.hearts ? " lost" : "");
      span.textContent = "❤️";
      elHearts.appendChild(span);
    }

    // Progress Pips
    elPips.innerHTML = "";
    for (let i = 0; i < TOTAL_STOPS; i++) {
      const pip = document.createElement("span");
      let cls = "pip";
      if (i < state.history.length) {
        const k = state.history[i].tier;
        if (k === "deep") cls += " deep";
        else if (k === "trap") cls += " trap";
        else if (k === "miss") cls += " miss";
        else cls += " win";
      } else if (i === state.stopIdx) {
        cls += " active";
      }
      pip.className = cls;
      elPips.appendChild(pip);
    }
  }

  function updateTimerUI() {
    const ratio = Math.max(0, state.timer / QUESTION_SECONDS);
    const circ = 113.1;
    elTimerArc.style.strokeDashoffset = String(circ * (1 - ratio));
    const sec = Math.ceil(state.timer);
    elTimerNum.textContent = String(Math.max(0, sec));

    if (sec <= 7) {
      elTimerArc.style.stroke = "#ff5b6b";
      if (state.portraitIdx !== 1 && state.mode === "QUESTION") renderPortrait(1);
    } else if (sec <= 14) {
      elTimerArc.style.stroke = "#ffb347";
    } else {
      elTimerArc.style.stroke = "#f5c86b";
    }
  }

  // =========================================================================
  // Game Flow Control
  // =========================================================================
  function startRun(runType) {
    ensureAudio();
    state.runType = runType;
    state.stopIdx = 0;
    state.score = 0;
    state.hearts = MAX_HEARTS;
    state.history = [];
    state.deck = buildDeck(runType);
    state.particles = [];
    state.floatTexts = [];
    state.projectiles = [];
    state.crowdCheerTimer = 0;
    state.submitting = false;

    elTitleOverlay.classList.add("hidden");
    elSummaryOverlay.classList.add("hidden");
    elHud.classList.remove("hidden");

    spawnStopActors(0);
    renderPortrait(0);
    updateHUD();
    beginStopIntro(0);
  }

  function beginStopIntro(idx) {
    state.mode = "INTRO";
    const stop = STOPS[idx];
    const startPt = stop.enterPath[0];
    state.hero.x = startPt.x;
    state.hero.y = startPt.y;
    state.hero.facing = 1;
    state.hero.walking = true;
    state.hero.waypoints = [...stop.enterPath.slice(1), stop.heroPos];
    state.hero.row = 0;
    state.hero.col = 1;

    elPromptWrap.classList.add("hidden");
    elInputWrap.classList.add("hidden");
    elResultWrap.classList.add("hidden");
    renderPortrait(0);
    updateHUD();
  }

  function openQuestion() {
    const stop = STOPS[state.stopIdx];
    const q = state.deck[state.stopIdx];
    state.mode = "READING";
    state.readDelay = READING_BEAT;
    state.timer = QUESTION_SECONDS;
    state.lastTimerInt = QUESTION_SECONDS;
    state.submitting = false;

    state.hero.walking = false;
    state.hero.row = 0;
    state.hero.col = 0;

    elPromptEra.textContent = q.era || "WORLD HISTORY";
    elRivalBadge.textContent = `VS. ${stop.rivalName.toUpperCase()}`;
    elPromptText.textContent = q.prompt;
    elPromptSub.textContent = "Rarer valid answers deal stronger strikes — avoid obvious traps!";
    elPromptWrap.classList.remove("hidden");
    elInputWrap.classList.add("hidden");
    updateTimerUI();
  }

  function activateInput() {
    state.mode = "QUESTION";
    elAnswerInput.value = "";
    elInputWrap.classList.remove("hidden");
    setTimeout(() => {
      try { elAnswerInput.focus({ preventScroll: true }); } catch (_) {}
    }, 60);
  }

  function handleAnswerSubmit(rawText) {
    if (state.mode !== "QUESTION" || state.submitting) return;
    state.submitting = true;
    elInputWrap.classList.add("hidden");
    elPromptWrap.classList.add("hidden");
    try { elAnswerInput.blur(); } catch (_) {}

    const q = state.deck[state.stopIdx];
    const res = evaluateAnswer(q, rawText.trim());
    startCombatSequence(res);
  }

  function startCombatSequence(res) {
    state.mode = "COMBAT";
    const stop = STOPS[state.stopIdx];

    state.combat = {
      res,
      t: 0,
      phase: 0,
      heroHomeX: stop.heroPos.x,
      heroHomeY: stop.heroPos.y,
      rivalHomeX: stop.rivalPos.x,
      rivalHomeY: stop.rivalPos.y,
      struck: false
    };

    if (res.valid) {
      state.score += res.pts;
      if (res.key === "deep") renderPortrait(3);
    } else {
      state.hearts = Math.max(0, state.hearts - 1);
    }
    updateHUD();
  }

  function finishCombat(res) {
    const q = state.deck[state.stopIdx];
    const stop = STOPS[state.stopIdx];

    state.history.push({
      stopName: stop.name,
      prompt: q.prompt,
      answer: res.matched,
      tier: res.key,
      pts: res.pts,
      emoji: res.emoji
    });

    updateHUD();

    // Populate Result Card
    elResultCard.className = "result-card " + res.css;
    elResultTier.textContent = res.label;
    elResultPts.textContent = res.pts > 0 ? `+${res.pts} PTS` : "−1 ❤️";
    elResultHead.textContent = res.valid
      ? `You felled the ${stop.rivalName}!`
      : `The ${stop.rivalName} countered!`;
    elResultDetail.textContent = `${res.matched} — ${res.desc}`;

    const dcs = (q.tiers.deep || []).slice();
    for (let i = dcs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dcs[i], dcs[j]] = [dcs[j], dcs[i]];
    }
    elDeepCutsList.textContent = dcs.slice(0, 3).join(" · ");

    const gameOver = state.hearts <= 0 || state.stopIdx >= TOTAL_STOPS - 1;
    btnContinue.textContent = state.hearts <= 0
      ? "VIEW FALLEN RECORD →"
      : state.stopIdx >= TOTAL_STOPS - 1
      ? "CLAIM VICTORY →"
      : "MARCH ONWARD →";

    state.mode = "RESULT";
    elResultWrap.classList.remove("hidden");
  }

  function advanceAfterResult() {
    if (state.mode !== "RESULT") return;
    elResultWrap.classList.add("hidden");

    if (state.hearts <= 0) {
      openSummary(false);
      return;
    }

    if (state.stopIdx >= TOTAL_STOPS - 1) {
      SFX.fanfare();
      openSummary(true);
      return;
    }

    // Begin continuous march + camera pan to next stop
    state.fromStop = state.stopIdx;
    state.toStop = state.stopIdx + 1;
    state.stopIdx = state.toStop;
    state.camPan = 0;
    state.mode = "TRANSITION";
    state.hero.walking = true;
    state.hero.row = 0;
    state.hero.col = 1;
    renderPortrait(0);
    updateHUD();
  }

  function openSummary(won) {
    state.mode = "SUMMARY";
    saveBestScore(state.score);

    elSummaryKicker.textContent = won ? "7-STOP ODYSSEY COMPLETE" : "JOURNEY ENDED EARLY";
    elSummaryTitle.textContent = won ? "CHAMPION OF THE KEEP" : "FALLEN ON THE ROAD";
    elSummaryScore.textContent = String(state.score);

    let rank = "NOVICE SQUIRE";
    if (state.score >= 600) rank = "GRAND IMPERIAL ARCHIVIST";
    else if (state.score >= 460) rank = "ROYAL CHRONICLER";
    else if (state.score >= 320) rank = "KNIGHT SCHOLAR";
    else if (state.score >= 180) rank = "WANDERING HISTORIAN";
    elSummaryRank.textContent = rank;

    elSummaryList.innerHTML = "";
    state.history.forEach((h, i) => {
      const row = document.createElement("div");
      row.className = "summary-row";
      row.innerHTML = `
        <div class="summary-row-left">
          <span>${h.emoji}</span>
          <span class="summary-row-ans">${i + 1}. ${escapeHtml(h.answer)}</span>
        </div>
        <span class="summary-row-pts">${h.pts > 0 ? "+" + h.pts : "MISS"}</span>
      `;
      elSummaryList.appendChild(row);
    });

    elCopyToast.classList.add("hidden");
    elSummaryOverlay.classList.remove("hidden");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // =========================================================================
  // Update Loop (60fps Clamped dt)
  // =========================================================================
  function update(dt) {
    state.time += dt;

    if (state.hitstop > 0) {
      state.hitstop -= dt;
      return;
    }

    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 32);
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - dt * 2.4);
    if (state.crowdCheerTimer > 0) state.crowdCheerTimer = Math.max(0, state.crowdCheerTimer - dt);
    if (state.rival.hitFlash > 0) state.rival.hitFlash = Math.max(0, state.rival.hitFlash - dt * 4);

    // Update ambient NPCs & pets
    state.npcs.forEach((n) => {
      n.phase += dt * 4.5;
      if (state.crowdCheerTimer <= 0 && n.patrol > 0) {
        n.x += n.dir * n.speed * dt;
        if (n.x > n.baseX + n.patrol) { n.x = n.baseX + n.patrol; n.dir = -1; }
        if (n.x < n.baseX - n.patrol) { n.x = n.baseX - n.patrol; n.dir = 1; }
      }
      if (n.bard && Math.random() < dt * 1.4) {
        state.ambientNotes.push({
          x: n.x * CANVAS_W + (Math.random() - 0.5) * 14,
          y: n.y * CANVAS_H - 36,
          vy: -22 - Math.random() * 14,
          life: 1.4,
          maxLife: 1.4,
          glyph: Math.random() < 0.5 ? "♪" : "♫"
        });
      }
    });

    state.pets.forEach((p) => {
      p.phase += dt * 6;
      p.x += p.dir * p.speed * dt;
      if (p.x > p.baseX + p.patrol) { p.x = p.baseX + p.patrol; p.dir = -1; }
      if (p.x < p.baseX - p.patrol) { p.x = p.baseX - p.patrol; p.dir = 1; }
    });

    // Update fireflies
    state.fireflies.forEach((f) => {
      f.phase += dt * 2.6;
      f.x += (f.vx + Math.sin(f.phase) * 10) * dt;
      f.y += f.vy * dt;
      if (f.y < -10) { f.y = CANVAS_H + 10; f.x = Math.random() * CANVAS_W; }
      if (f.x < -10) f.x = CANVAS_W + 10;
      if (f.x > CANVAS_W + 10) f.x = -10;
    });

    // Update musical notes
    for (let i = state.ambientNotes.length - 1; i >= 0; i--) {
      const m = state.ambientNotes[i];
      m.y += m.vy * dt;
      m.x += Math.sin(state.time * 4 + i) * 12 * dt;
      m.life -= dt;
      if (m.life <= 0) state.ambientNotes.splice(i, 1);
    }

    // Update particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    // Update floating texts
    for (let i = state.floatTexts.length - 1; i >= 0; i--) {
      const f = state.floatTexts[i];
      f.y -= 36 * dt;
      f.life -= dt;
      if (f.life <= 0) state.floatTexts.splice(i, 1);
    }

    // Update projectiles (crossbow bolts)
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const pr = state.projectiles[i];
      pr.x += pr.vx * dt;
      pr.life -= dt;
      if (pr.life <= 0) state.projectiles.splice(i, 1);
    }

    // State-specific updates
    if (state.mode === "INTRO") {
      updateHeroWalk(dt, () => openQuestion());
    } else if (state.mode === "READING") {
      if (!state.paused) {
        state.readDelay -= dt;
        if (state.readDelay <= 0) activateInput();
      }
    } else if (state.mode === "QUESTION") {
      if (!state.paused) {
        state.timer -= dt;
        const sec = Math.ceil(state.timer);
        if (sec < state.lastTimerInt && sec <= 7 && sec > 0) {
          SFX.tick();
        }
        state.lastTimerInt = sec;
        updateTimerUI();
        if (state.timer <= 0) {
          handleAnswerSubmit("");
        }
      }
    } else if (state.mode === "COMBAT") {
      updateCombat(dt);
    } else if (state.mode === "TRANSITION") {
      state.camPan += dt * 0.72;
      state.hero.stepTimer += dt;
      if (state.hero.stepTimer > 0.16) {
        state.hero.stepTimer = 0;
        SFX.step();
        spawnDust(0.45, STOPS[state.fromStop].heroPos.y);
      }
      if (state.camPan >= 1) {
        state.camPan = 0;
        spawnStopActors(state.toStop);
        beginStopIntro(state.toStop);
      }
    }
  }

  function updateHeroWalk(dt, onArrive) {
    const h = state.hero;
    if (!h.waypoints || h.waypoints.length === 0) {
      h.walking = false;
      onArrive();
      return;
    }
    const target = h.waypoints[0];
    const dx = target.x - h.x;
    const dy = target.y - h.y;
    const dist = Math.hypot(dx, dy);
    const speed = 0.28;

    if (dist <= speed * dt) {
      h.x = target.x;
      h.y = target.y;
      h.waypoints.shift();
      if (h.waypoints.length === 0) {
        h.walking = false;
        onArrive();
      }
    } else {
      h.x += (dx / dist) * speed * dt;
      h.y += (dy / dist) * speed * dt;
      h.facing = dx >= -0.005 ? 1 : -1;
      h.stepTimer += dt;
      if (h.stepTimer > 0.18) {
        h.stepTimer = 0;
        SFX.step();
        spawnDust(h.x, h.y);
      }
    }
  }

  function updateCombat(dt) {
    const c = state.combat;
    if (!c) return;
    c.t += dt;
    const res = c.res;
    const h = state.hero;
    const r = state.rival;

    if (res.valid) {
      // Hero dashes forward, slashes according to rarity tier, rival falls!
      if (c.t < 0.28) {
        const p = c.t / 0.28;
        h.x = c.heroHomeX + (c.rivalHomeX - 0.065 - c.heroHomeX) * p;
        h.row = 1;
        h.col = 0; // Windup
        if (Math.random() < 0.4) spawnDust(h.x, h.y);
      } else if (c.t < 0.72) {
        h.x = c.rivalHomeX - 0.065;
        h.row = 1;
        // Tier-scaled attack frame
        if (res.key === "deep") {
          h.col = c.t < 0.45 ? 1 : 3; // Golden-cyan finisher!
        } else if (res.key === "rare") {
          h.col = c.t < 0.45 ? 1 : 2;
        } else if (res.key === "trap") {
          h.row = 2; h.col = 1; // Comedic stumble bonk
        } else {
          h.col = 1;
        }

        if (!c.struck) {
          c.struck = true;
          r.defeated = true;
          r.col = 3; // Knocked flat / kneeling boss
          r.hitFlash = 1;
          r.knockX = 0.028;
          state.crowdCheerTimer = 2.6;

          if (res.key === "deep") {
            SFX.deepCut();
            state.hitstop = 0.09;
            state.shake = 18;
            state.flashColor = "#7ceeff";
            state.flashAlpha = 0.55;
            spawnParticles(r.x, r.y - 0.04, 52, ["#5ce1ff", "#ffe680", "#ff7eb6", "#7dffb3", "#ffffff"], 260, 220);
            spawnFloatText(r.x, r.y - 0.05, "+100 DEEP CUT!", "#5ce1ff");
          } else if (res.key === "rare") {
            SFX.rare();
            state.hitstop = 0.06;
            state.shake = 12;
            state.flashColor = "#d2a8ff";
            state.flashAlpha = 0.35;
            spawnParticles(r.x, r.y - 0.04, 34, ["#c58bff", "#5ce1ff", "#ffe6a1"], 210, 240);
            spawnFloatText(r.x, r.y - 0.05, `+${res.pts} RARE!`, "#d8b4ff");
          } else if (res.key === "trap") {
            SFX.trap();
            state.shake = 7;
            spawnParticles(r.x, r.y - 0.04, 18, ["#ffb347", "#fff2a6"], 150, 260);
            spawnFloatText(r.x, r.y - 0.05, "TOO CLEVER! +15", "#ffb347");
          } else {
            SFX.slash();
            state.shake = 9;
            spawnParticles(r.x, r.y - 0.04, 24, ["#7ceeff", "#ffffff", "#f5c86b"], 180, 260);
            spawnFloatText(r.x, r.y - 0.05, `+${res.pts} PTS`, "#ffe6a1");
          }
        }
      } else if (c.t < 1.25) {
        // Return & victory jump
        const p = Math.min(1, (c.t - 0.72) / 0.25);
        h.x = (c.rivalHomeX - 0.065) * (1 - p) + c.heroHomeX * p;
        h.row = 2;
        h.col = 3; // Victory jump!
        h.jumpY = Math.sin(Math.min(1, (c.t - 0.72) / 0.45) * Math.PI) * 18;
        renderPortrait(3);
      } else {
        h.x = c.heroHomeX;
        h.jumpY = 0;
        h.row = 0;
        h.col = 0;
        state.combat = null;
        finishCombat(res);
      }
    } else {
      // Enemy counter-attack!
      const isCrossbow = r.row === 2;
      if (c.t < 0.30) {
        r.col = 1; // Windup / reload
        if (!isCrossbow) {
          const p = c.t / 0.30;
          r.x = c.rivalHomeX - (c.rivalHomeX - (c.heroHomeX + 0.065)) * p;
        }
        h.row = 2;
        h.col = 0; // Raise shield
      } else if (c.t < 0.85) {
        r.col = isCrossbow ? 2 : (r.row === 3 ? 1 : 2); // Attack strike
        if (!c.struck) {
          c.struck = true;
          if (isCrossbow) {
            state.projectiles.push({
              x: r.x * CANVAS_W - 22,
              y: r.y * CANVAS_H - 22,
              vx: -720,
              life: 0.22
            });
          }
          SFX.hurt();
          state.shake = 14;
          state.flashColor = "#ff4455";
          state.flashAlpha = 0.35;
          renderPortrait(2);
          spawnParticles(h.x, h.y - 0.04, 24, ["#ff5b6b", "#ffb347", "#ffffff"], 180, 260);
          spawnFloatText(h.x, h.y - 0.05, "-1 HEART!", "#ff5b6b");
        }
        h.row = 2;
        h.col = c.t < 0.60 ? 1 : 2; // Hit recoil -> fallen dizzy
      } else if (c.t < 1.28) {
        const p = Math.min(1, (c.t - 0.85) / 0.3);
        r.x = r.x * (1 - p) + c.rivalHomeX * p;
        r.col = 0;
        h.row = 2;
        h.col = 2;
      } else {
        r.x = c.rivalHomeX;
        r.col = 0;
        h.row = 0;
        h.col = 0;
        state.combat = null;
        finishCombat(res);
      }
    }
  }

  // =========================================================================
  // Rendering Engine (1280x720 HD-2D Canvas)
  // =========================================================================
  function drawSpriteCell(sheetKey, row, col, cx, footY, scale, flipX = false, bobY = 0, flash = false) {
    const sheet = assets.sprites[sheetKey];
    if (!sheet) return;
    const footRatio = (sheet.footOffsets[row] && sheet.footOffsets[row][col]) || 0.9;
    const dw = sheet.cw * scale;
    const dh = sheet.ch * scale;
    const drawY = footY - dh * footRatio - bobY;

    // Ground contact shadow
    ctx.save();
    ctx.fillStyle = "rgba(18, 12, 22, 0.38)";
    ctx.beginPath();
    ctx.ellipse(cx, footY + 2, dw * 0.24, Math.max(4, dw * 0.08), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(cx, drawY);
    if (flipX) {
      ctx.scale(-1, 1);
      ctx.drawImage(sheet.canvas, col * sheet.cw, row * sheet.ch, sheet.cw, sheet.ch, -dw / 2, 0, dw, dh);
    } else {
      ctx.drawImage(sheet.canvas, col * sheet.cw, row * sheet.ch, sheet.cw, sheet.ch, -dw / 2, 0, dw, dh);
    }

    if (flash) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.45;
      ctx.drawImage(sheet.canvas, col * sheet.cw, row * sheet.ch, sheet.cw, sheet.ch, -dw / 2, 0, dw, dh);
    }
    ctx.restore();
  }

  function drawScenePlate(stopIdx, offsetX) {
    const img = assets.scenes[stopIdx];
    if (img) {
      ctx.drawImage(img, offsetX, 0, CANVAS_W, CANVAS_H);
    } else {
      // Clean fallback parchment gradient if image missing
      const g = ctx.createLinearGradient(offsetX, 0, offsetX, CANVAS_H);
      g.addColorStop(0, "#385239");
      g.addColorStop(0.5, "#6b8451");
      g.addColorStop(1, "#3d4e34");
      ctx.fillStyle = g;
      ctx.fillRect(offsetX, 0, CANVAS_W, CANVAS_H);
    }

    // Live environmental animations layered over this plate
    const stop = STOPS[stopIdx];
    const t = state.time;

    // Animated water sparkles, fountain spray, and waterfall mist
    (stop.waterBoxes || []).forEach((wb, wi) => {
      const bx = offsetX + wb.x * CANVAS_W;
      const by = wb.y * CANVAS_H;
      const bw = wb.w * CANVAS_W;
      const bh = wb.h * CANVAS_H;

      ctx.save();
      if (wb.fountain) {
        // Shimmering fountain arcs & foam droplets
        const fx = bx + bw * 0.5;
        const fy = by + bh * 0.35;
        ctx.fillStyle = "rgba(225, 248, 255, 0.85)";
        for (let k = 0; k < 8; k++) {
          const ph = (t * 2.2 + k * 0.42) % 1;
          const dir = k % 2 === 0 ? 1 : -1;
          const sx = fx + dir * ph * 18;
          const sy = fy - Math.sin(ph * Math.PI) * 16 + ph * 12;
          ctx.fillRect(sx, sy, 3, 3);
        }
        // Ripple ring
        const rPh = (t * 0.9) % 1;
        ctx.strokeStyle = `rgba(215, 248, 255, ${(1 - rPh) * 0.55})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(fx, by + bh * 0.72, 8 + rPh * 24, 3 + rPh * 9, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (wb.waterfall) {
        // Rising mist + cascading white streaks
        ctx.fillStyle = "rgba(235, 250, 255, 0.55)";
        for (let k = 0; k < 10; k++) {
          const ph = (t * 1.9 + k * 0.27 + wi) % 1;
          const sx = bx + ((k * 37) % 100) / 100 * bw;
          const sy = by + ph * bh;
          ctx.fillRect(sx, sy, 3, 7);
        }
      } else {
        // Gentle water glints
        ctx.fillStyle = "rgba(235, 252, 255, 0.55)";
        for (let k = 0; k < 7; k++) {
          const pulse = Math.sin(t * 2.8 + k * 1.9 + wi);
          if (pulse > 0.25) {
            const sx = bx + (((k * 53 + wi * 17) % 92) / 100) * bw;
            const sy = by + (((k * 29 + wi * 31) % 86) / 100) * bh;
            ctx.fillRect(sx, sy, 5 + pulse * 5, 2);
          }
        }
      }
      ctx.restore();
    });

    // Animated fire braziers & waving castle banners from ambient.webp
    const frame2 = Math.floor(t * 5.5) % 2;
    (stop.braziers || []).forEach((b) => {
      const bx = offsetX + b.x * CANVAS_W;
      const by = b.y * CANVAS_H;
      // Warm glow aura
      const grad = ctx.createRadialGradient(bx, by - 12, 4, bx, by - 12, 54);
      grad.addColorStop(0, "rgba(255, 190, 90, 0.30)");
      grad.addColorStop(1, "rgba(255, 140, 40, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by - 12, 54, 0, Math.PI * 2);
      ctx.fill();
      drawSpriteCell("ambient", 1, frame2, bx, by, b.scale);
    });

    (stop.banners || []).forEach((bn) => {
      drawSpriteCell("ambient", 1, 2 + frame2, offsetX + bn.x * CANVAS_W, bn.y * CANVAS_H, bn.scale);
    });

    // Forest golden sunbeams
    if (stop.vfx === "forest") {
      ctx.save();
      const beamAlpha = 0.06 + Math.sin(t * 0.9) * 0.025;
      ctx.fillStyle = `rgba(255, 240, 175, ${beamAlpha})`;
      for (let i = 0; i < 4; i++) {
        const bx = offsetX + 160 + i * 290 + Math.sin(t * 0.4 + i) * 14;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 90, 0);
        ctx.lineTo(bx - 120, CANVAS_H);
        ctx.lineTo(bx - 210, CANVAS_H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function render() {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.imageSmoothingEnabled = false;

    ctx.save();
    if (state.shake > 0.2) {
      const sx = (Math.random() - 0.5) * state.shake;
      const sy = (Math.random() - 0.5) * state.shake;
      ctx.translate(sx, sy);
    }

    if (state.mode === "TRANSITION") {
      // Smooth eased continuous road pan between scenes
      const ease = state.camPan < 0.5
        ? 2 * state.camPan * state.camPan
        : 1 - Math.pow(-2 * state.camPan + 2, 2) / 2;
      const shiftX = -ease * CANVAS_W;

      drawScenePlate(state.fromStop, shiftX);
      drawScenePlate(state.toStop, shiftX + CANVAS_W);

      // Marching Knight riding smoothly across the road seam
      const stopA = STOPS[state.fromStop];
      const stopB = STOPS[state.toStop];
      const hy = (stopA.heroPos.y * (1 - ease) + stopB.enterPath[0].y * ease) * CANVAS_H;
      const walkCol = 1 + (Math.floor(state.time * 8) % 3);
      const marchBob = Math.abs(Math.sin(state.time * 12)) * 5;
      drawSpriteCell("knight", 0, walkCol, CANVAS_W * 0.46, hy, stopA.heroScale, false, marchBob);

      // Tall foreground wipe prop gliding faster (parallax 1.35x) to mask the seam!
      const wipeCol = stopA.wipeProp || 0;
      const wipeX = (1.15 - ease * 1.35) * CANVAS_W;
      drawSpriteCell("ambient", 2, wipeCol, wipeX, CANVAS_H * 0.96, 1.45);
    } else {
      const stop = STOPS[state.stopIdx];
      drawScenePlate(state.stopIdx, 0);

      // Collect Y-sorted depth drawables (NPCs, Pets, Rival, Hero)
      const drawables = [];

      // NPCs
      state.npcs.forEach((n) => {
        const cheering = state.crowdCheerTimer > 0;
        const col = cheering
          ? 3
          : n.bard
          ? Math.floor(n.phase * 0.7) % 3
          : n.patrol > 0
          ? 1 + (Math.floor(n.phase) % 2)
          : 0;
        const bob = cheering
          ? Math.abs(Math.sin(state.time * 11 + n.phase)) * 10
          : n.patrol > 0
          ? Math.abs(Math.sin(n.phase * 1.4)) * 2.5
          : 0;
        drawables.push({
          y: n.y * CANVAS_H,
          draw: () => drawSpriteCell("townsfolk", n.row, col, n.x * CANVAS_W, n.y * CANVAS_H, n.scale, n.dir < 0, bob)
        });
      });

      // Pets
      state.pets.forEach((p) => {
        const col = p.type === "dog"
          ? Math.floor(p.phase) % 2
          : 2 + (Math.floor(p.phase * 0.7) % 2);
        const bob = p.type === "dog" ? Math.abs(Math.sin(p.phase)) * 2.5 : 0;
        drawables.push({
          y: p.y * CANVAS_H,
          draw: () => drawSpriteCell("ambient", 0, col, p.x * CANVAS_W, p.y * CANVAS_H, p.scale, p.dir < 0, bob)
        });
      });

      // Rival Soldier
      const r = state.rival;
      const rBob = (!r.defeated && state.mode !== "COMBAT") ? Math.sin(state.time * 3.5) * 1.5 : 0;
      drawables.push({
        y: r.y * CANVAS_H,
        draw: () => drawSpriteCell(
          "rivals", r.row, r.col,
          (r.x + r.knockX) * CANVAS_W, r.y * CANVAS_H,
          stop.rivalScale, false, rBob, r.hitFlash > 0.2
        )
      });

      // Hero Knight
      const h = state.hero;
      let hRow = h.row;
      let hCol = h.col;
      let hBob = h.jumpY || 0;
      if (h.walking) {
        hRow = 0;
        hCol = 1 + (Math.floor(state.time * 8) % 3);
        hBob = Math.abs(Math.sin(state.time * 13)) * 5;
      } else if (state.mode === "QUESTION" || state.mode === "READING") {
        hBob = Math.sin(state.time * 3.8) * 1.6;
      }
      drawables.push({
        y: h.y * CANVAS_H,
        draw: () => drawSpriteCell(
          "knight", hRow, hCol,
          h.x * CANVAS_W, h.y * CANVAS_H,
          stop.heroScale, h.facing < 0, hBob
        )
      });

      drawables.sort((a, b) => a.y - b.y);
      drawables.forEach((item) => item.draw());
    }

    // Crossbow bolts
    state.projectiles.forEach((pr) => {
      ctx.save();
      ctx.fillStyle = "#ffe680";
      ctx.fillRect(pr.x, pr.y, 20, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(pr.x, pr.y + 1, 8, 2);
      ctx.restore();
    });

    // Fireflies
    state.fireflies.forEach((f) => {
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(f.phase));
      ctx.fillStyle = f.color;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Bard musical notes
    state.ambientNotes.forEach((m) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, m.life / m.maxLife);
      ctx.font = "bold 18px Inter, sans-serif";
      ctx.fillStyle = "#ffe896";
      ctx.strokeStyle = "#241a18";
      ctx.lineWidth = 3;
      ctx.strokeText(m.glyph, m.x, m.y);
      ctx.fillText(m.glyph, m.x, m.y);
      ctx.restore();
    });

    // Combat & Dust Particles
    state.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      ctx.restore();
    });

    // Floating Damage / Rarity Score Texts
    state.floatTexts.forEach((ft) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, ft.life / (ft.maxLife * 0.45)));
      ctx.font = '800 20px "Press Start 2P", monospace';
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#1b1218";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    });

    // Subtle Eastward-style edge vignette for visual focus
    const vig = ctx.createRadialGradient(
      CANVAS_W * 0.5, CANVAS_H * 0.52, CANVAS_W * 0.32,
      CANVAS_W * 0.5, CANVAS_H * 0.52, CANVAS_W * 0.68
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(12, 9, 18, 0.34)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Hit / Deep-Cut Screen Flash
    if (state.flashAlpha > 0.01) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  let lastTs = 0;
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  btnPlayDaily.addEventListener("click", () => startRun("daily"));
  btnPlayRandom.addEventListener("click", () => startRun("random"));
  btnReplay.addEventListener("click", () => startRun("random"));
  btnContinue.addEventListener("click", advanceAfterResult);

  elAnswerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = elAnswerInput.value.trim();
    if (!val) return;
    handleAnswerSubmit(val);
  });

  btnSfx.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btnSfx.textContent = sfxEnabled ? "🔊" : "🔇";
  });

  // Shareable Emoji Journey Card
  btnShare.addEventListener("click", async () => {
    const emojis = state.history.map((h) => h.emoji).join("");
    const heartsStr = "❤️".repeat(state.hearts) + "🖤".repeat(MAX_HEARTS - state.hearts);
    const text = `⚔️ OBSCURA QUEST (${state.runType === "daily" ? "Daily" : "Odyssey"})\n${emojis}  ${state.score}/700\n${heartsStr}\nCan you beat my rarest historical answers?`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (__) {}
      document.body.removeChild(ta);
    }
    elCopyToast.classList.remove("hidden");
    setTimeout(() => elCopyToast.classList.add("hidden"), 2200);
  });

  // Custom Prompt Modal
  function openCustomModal() {
    state.paused = true;
    updateCustomCount();
    elCustomOverlay.classList.remove("hidden");
  }
  function closeCustomModal() {
    elCustomOverlay.classList.add("hidden");
    state.paused = false;
  }

  btnCustomOpen.addEventListener("click", openCustomModal);
  btnTitleCustom.addEventListener("click", openCustomModal);
  btnCustomClose.addEventListener("click", closeCustomModal);

  elCustomForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const split = (id) =>
      document.getElementById(id).value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

    const newPrompt = {
      id: "custom_" + Date.now(),
      era: document.getElementById("c-era").value.trim().toUpperCase() || "CUSTOM HISTORY",
      prompt: document.getElementById("c-prompt").value.trim(),
      tiers: {
        common: split("c-common"),
        trap: split("c-trap"),
        uncommon: split("c-rare").slice(0, Math.ceil(split("c-rare").length / 2)),
        rare: split("c-rare"),
        deep: split("c-deep")
      }
    };
    const arr = getCustomPrompts();
    arr.push(newPrompt);
    saveCustomPrompts(arr);
    elCustomForm.reset();
    document.getElementById("c-era").value = "CUSTOM HISTORY";
  });

  btnCustomClear.addEventListener("click", () => {
    saveCustomPrompts([]);
  });

  // Keyboard shortcut: Enter on Result screen advances immediately
  window.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && state.mode === "RESULT" && elCustomOverlay.classList.contains("hidden")) {
      e.preventDefault();
      advanceAfterResult();
    }
  });

  // Boot
  elBestLabel.textContent = `BEST RUN: ${getBestScore()} / 700`;
  updateCustomCount();
  loadAllAssets();
  requestAnimationFrame(loop);
})();
