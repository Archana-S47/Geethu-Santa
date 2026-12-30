/* INDIE SANTA — Fired, Broke & Stealing Back Christmas
 * Complete HTML5 Canvas 2.5D Comedy Heist-Chase Game
 */
(function () {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  // UI refs
  const hud = document.getElementById("hud");
  const startOverlay = document.getElementById("start-overlay");
  const upgradeOverlay = document.getElementById("upgrade-overlay");
  const pauseOverlay = document.getElementById("pause-overlay");
  const gameoverOverlay = document.getElementById("gameover-overlay");

  const startBtn = document.getElementById("start-btn");
  const retryBtn = document.getElementById("retry-btn");
  const resumeBtn = document.getElementById("resume-btn");
  const restartPauseBtn = document.getElementById("restart-pause-btn");
  const muteBtn = document.getElementById("mute-btn");
  const pauseBtn = document.getElementById("pause-btn");

  const heatStarsEl = document.getElementById("heat-stars");
  const heatTitleEl = document.getElementById("heat-title");
  const dignityHeartsEl = document.getElementById("dignity-hearts");
  const shiftNumEl = document.getElementById("shift-num");
  const quotaTextEl = document.getElementById("quota-text");
  const quotaBarEl = document.getElementById("quota-bar");
  const comboBadgeEl = document.getElementById("combo-badge");
  const comboMultEl = document.getElementById("combo-mult");
  const chaserCountEl = document.getElementById("chaser-count");
  const scoreValEl = document.getElementById("score-val");
  const bagCountEl = document.getElementById("bag-count");
  const bagMaxEl = document.getElementById("bag-max");
  const dashStatusEl = document.getElementById("dash-status");
  const dashCdEl = document.getElementById("dash-cd");
  const ammoCountEl = document.getElementById("ammo-count");
  const ramenCountEl = document.getElementById("ramen-count");
  const chipBagEl = document.getElementById("chip-bag");
  const chipDashEl = document.getElementById("chip-dash");
  const chipThrowEl = document.getElementById("chip-throw");
  const chipRamenEl = document.getElementById("chip-ramen");
  const bestScoreStartEl = document.getElementById("best-score-start");
  const bestScoreGoEl = document.getElementById("best-score-go");
  const upgradeCardsEl = document.getElementById("upgrade-cards");
  const upgradeTitleEl = document.getElementById("upgrade-title");
  const upgradeSubEl = document.getElementById("upgrade-subtitle");

  // World constants
  const WORLD_W = 2200;
  const WORLD_H = 1460;
  const BEST_KEY = "indie_santa_best_v1";

  const LOOT_CATALOG = [
    { id: "flamingo", emoji: "🦩", name: "Lawn Flamingo", gift: "Pink Ostrich", value: 150, yell: "HEY! MY FLAMINGO!" },
    { id: "toaster", emoji: "🍞", name: "Golden Toaster", gift: "Magic Heat Box", value: 220, yell: "NOT MY TOASTER, BRO!" },
    { id: "cat", emoji: "🐱", name: "Grandma's Cat", gift: "Spicy Furry Scarf", value: 280, yell: "PUT MR. MITTENS DOWN!" },
    { id: "router", emoji: "📡", name: "Wi-Fi Router", gift: "Blinky Magic Box", value: 240, yell: "WHO STOLE MY PING?!" },
    { id: "fruitcake", emoji: "🧱", name: "1998 Fruitcake", gift: "Doorstop Deluxe", value: 180, yell: "IT'S AN HEIRLOOM!" },
    { id: "shoe", emoji: "👟", name: "One Left Sneaker", gift: "Half a Pair of J's", value: 160, yell: "WHERE'S THE RIGHT ONE?!" },
    { id: "inflatable", emoji: "🎅", name: "Inflatable Santa", gift: "Self-Esteem Clone", value: 300, yell: "IDENTITY THEFT!!" },
    { id: "gnome", emoji: "🪴", name: "Garden Gnome", gift: "Definitely An Elf", value: 190, yell: "FREE BARNABY!!" },
    { id: "tp", emoji: "🧻", name: "Mega 2-Ply Pack", gift: "2020 Gold Bullion", value: 260, yell: "NOT THE 2-PLY!!" },
    { id: "duck", emoji: "🦆", name: "Rubber Duck", gift: "Luxury Yacht", value: 170, yell: "SIR THAT'S MY DUCK!" },
    { id: "clipboard", emoji: "📋", name: "Repo Clipboard", gift: "HR Evidence", value: 350, yell: "MY PAPERWORK!!" },
    { id: "trike", emoji: "🚲", name: "Tiny Tricycle", gift: "Off-Road Sleigh", value: 230, yell: "THAT'S TIMMY'S!!" },
  ];

  const HEAT_TITLES = [
    "Suspicious Grandpa",
    "Porch Light Alert",
    "Nextdoor Trending",
    "HOA Emergency",
    "Santa Inc. Legal Team",
    "NORTH POLE MOST WANTED",
  ];

  const SANTA_QUIPS = [
    "It's for the kids!",
    "No refunds!",
    "Corporate made me!",
    "Totally tax-free!",
    "My cart drifts!!",
    "Zero pension energy!",
    "Ho-Ho-NOPE!",
    "I accept ramen!",
    "Tell HR I quit—oh wait.",
  ];

  const DELIVERY_QUIPS = [
    "GIFT 'LIBERATED'!",
    "TAX-FREE DELIVERY!",
    "KIDS LOVE IT!",
    "PROBABLY LEGAL!",
    "FREE SHIPPING!",
    "INDIE MAGIC!",
  ];

  const CHASER_DEFS = {
    karen: {
      label: "Neighbor Karen",
      speed: 178,
      radius: 17,
      aggro: 330,
      shirt: "#f472b6",
      pants: "#fbcfe8",
      hat: "#e9d5ff",
      weapon: "slipper",
      quotes: ["I WANT HR!", "MY FLAMINGO!", "NEXTDOOR TIME!", "EXCUSE ME, SIR!"],
      caughtQuote: "He stole my decorative bird and drifted across my hydrangeas in a squeaky Target cart.",
    },
    gary: {
      label: "Grill Dad Gary",
      speed: 168,
      radius: 20,
      aggro: 310,
      shirt: "#3b82f6",
      pants: "#334155",
      hat: "#1d4ed8",
      weapon: "charge",
      quotes: ["PUT IT DOWN!", "MY TOASTER!", "NOT ON MY LAWN!", "OH IT'S ON, PAL!"],
      caughtQuote: "A grown man in a stained bathrobe took my four-slice toaster. I wore my good New Balances for this.",
    },
    repo: {
      label: "Santa Inc. Repo Man",
      speed: 188,
      radius: 18,
      aggro: 420,
      shirt: "#1f2937",
      pants: "#111827",
      hat: "#dc2626",
      weapon: "pinkslip",
      quotes: ["YOU'RE FIRED!", "CEASE & DESIST!", "SIGN HERE!", "SLEIGH IS REPO'D!"],
      caughtQuote: "Per Clause 47(b) of the Nice List TOS, Santa Claus owes 400 years of uncollected brand sponsorship fees.",
    },
    cop: {
      label: "Mall Cop Elf",
      speed: 196,
      radius: 16,
      aggro: 380,
      shirt: "#15803d",
      pants: "#14532d",
      hat: "#ef4444",
      weapon: "whistle",
      quotes: ["FREEZE, OLD MAN!", "UNION BREAK OVER!", "HEY! BACKUP!", "WHOOP WHOOP!"],
      caughtQuote: "Suspect fled on foot pushing an unregistered shopping cart with a cardboard antler taped to it.",
    },
    dog: {
      label: "Mr. Barkles",
      speed: 224,
      radius: 11,
      aggro: 360,
      shirt: "#b45309",
      pants: "#92400e",
      hat: "#d97706",
      weapon: "bark",
      quotes: ["BORK BORK!", "YAP!!", "GRRR!!", "MY SHIN SNACK!"],
      caughtQuote: "Bork bork bork bork (translation: I have personally saved Christmas from this bearded thief).",
    },
    reindeer: {
      label: "Dasher (Unpaid)",
      speed: 212,
      radius: 21,
      aggro: 450,
      shirt: "#78350f",
      pants: "#451a03",
      hat: "#92400e",
      weapon: "charge",
      quotes: ["WHERE'S MY PAY?!", "NO CARROTS?!", "4 MONTHS LATE!", "PAY ME, NICK!"],
      caughtQuote: "He promised us dental and unlimited moss. We got exposure and a pink slip.",
    },
  };

  const UPGRADE_POOL = [
    {
      id: "wd40",
      emoji: "🛠️",
      name: "WD-40 on Wheels",
      desc: "Cart stops squeaking slightly less. +18% movement speed!",
      tag: "SPEED UP",
      apply(g) { g.mods.speedMult += 0.18; },
    },
    {
      id: "ducttape",
      emoji: "🧳",
      name: "Extra Duct-Tape Bag",
      desc: "Carry +2 more stolen gifts at once for huge combos!",
      tag: "BAG +2",
      apply(g) { g.mods.bagMax += 2; },
    },
    {
      id: "ramen",
      emoji: "🍜",
      name: "Spicy Beef Ramen",
      desc: "+2 Ramen cups now & MSG Overdrive lasts +1.4s longer!",
      tag: "OVERDRIVE+",
      apply(g) {
        g.mods.ramenDur += 1.4;
        g.santa.ramen = Math.min(5, g.santa.ramen + 2);
      },
    },
    {
      id: "skates",
      emoji: "⛸️",
      name: "Stolen Roller Skates",
      desc: "Faster Belly Slide with 30% shorter cooldown!",
      tag: "SLIDE PRO",
      apply(g) {
        g.mods.slideCdMult *= 0.7;
        g.mods.slideSpeedMult += 0.16;
      },
    },
    {
      id: "bricks",
      emoji: "🧱",
      name: "Wholesale Fruitcakes",
      desc: "+3 decoy ammo now & bigger bonk blast radius!",
      tag: "BONK+",
      apply(g) {
        g.mods.bonkRadius += 28;
        g.santa.ammo = Math.min(9, g.santa.ammo + 3);
      },
    },
    {
      id: "mustache",
      emoji: "🥸",
      name: "Fake Mustache",
      desc: "Neighbors take 35% longer to notice it's you!",
      tag: "STEALTH",
      apply(g) { g.mods.aggroMult *= 0.65; },
    },
    {
      id: "dignity",
      emoji: "🩹",
      name: "Extra Safety Pants",
      desc: "+1 Max Dignity & restore all Dignity hearts right now!",
      tag: "FULL HEAL",
      apply(g) {
        g.mods.maxDignity = Math.min(5, g.mods.maxDignity + 1);
        g.santa.dignity = g.mods.maxDignity;
      },
    },
    {
      id: "wax",
      emoji: "🧼",
      name: "Discount Floor Wax",
      desc: "Chasers stay stunned +45% longer when bonked or bowled!",
      tag: "STUN+",
      apply(g) { g.mods.stunMult += 0.45; },
    },
  ];

  // Deterministic seeded helper
  function rand(min, max) {
    return min + Math.random() * (max - min);
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }
  function dist(ax, ay, bx, by) {
    return Math.hypot(bx - ax, by - ay);
  }

  // ==================== BUILD WORLD ====================
  function createWorld() {
    // 8 cozy cottages forming blocks around a crisp snowy road loop
    const houses = [
      { x: 160, y: 120, w: 280, h: 190, roof: "#8d2f3b", wall: "#f4e6d2", name: "Karen's Place" },
      { x: 640, y: 110, w: 260, h: 185, roof: "#2f5d50", wall: "#eae2c8", name: "Gary's Grill" },
      { x: 1290, y: 110, w: 270, h: 185, roof: "#3b4c7a", wall: "#f1e8df", name: "Tech Bro Dan" },
      { x: 1750, y: 125, w: 290, h: 190, roof: "#7c3f58", wall: "#fae7d8", name: "Grandma Betty" },

      { x: 150, y: 1090, w: 290, h: 205, roof: "#4a5d3b", wall: "#f5ebdc", name: "HOA President" },
      { x: 640, y: 1110, w: 270, h: 190, roof: "#8f4f2b", wall: "#f7ecd9", name: "Timmy's House" },
      { x: 1290, y: 1110, w: 270, h: 190, roof: "#395d6d", wall: "#eaf0f2", name: "Santa Inc. Branch" },
      { x: 1750, y: 1085, w: 295, h: 210, roof: "#6e3838", wall: "#f2e1d2", name: "Repo Office" },
    ];

    // Assign blinking holiday bulb offsets on every house
    houses.forEach((h, idx) => {
      h.lights = [];
      const count = 10;
      for (let i = 0; i < count; i++) {
        h.lights.push({
          t: (i + 0.5) / count,
          color: ["#ff595e", "#ffca3a", "#8ac926", "#38bdf8"][(i + idx) % 4],
        });
      }
      // Front yard center for loot spawning
      h.yardX = h.x + h.w / 2;
      h.yardY = h.y < 600 ? h.y + h.h + 75 : h.y - 75;
    });

    // Small decorative & smashable obstacles
    const trees = [
      { x: 525, y: 200, r: 28 }, { x: 1090, y: 150, r: 30 }, { x: 1650, y: 215, r: 27 },
      { x: 120, y: 550, r: 28 }, { x: 130, y: 890, r: 29 },
      { x: 2080, y: 560, r: 28 }, { x: 2065, y: 895, r: 30 },
      { x: 525, y: 1210, r: 28 }, { x: 1095, y: 1295, r: 30 }, { x: 1655, y: 1205, r: 27 },
      { x: 470, y: 690, r: 25 }, { x: 1720, y: 740, r: 25 },
    ];

    const snowmen = [
      { x: 520, y: 370, r: 19, alive: true, respawn: 0 },
      { x: 1670, y: 390, r: 19, alive: true, respawn: 0 },
      { x: 515, y: 1045, r: 19, alive: true, respawn: 0 },
      { x: 1680, y: 1030, r: 19, alive: true, respawn: 0 },
      { x: 895, y: 650, r: 18, alive: true, respawn: 0 },
      { x: 1310, y: 810, r: 18, alive: true, respawn: 0 },
    ];

    // Glossy frozen ice patches (drift physics + chaser slip comedy!)
    const icePatches = [
      { x: 320, y: 720, rx: 118, ry: 78 },
      { x: 1885, y: 705, rx: 124, ry: 82 },
      { x: 1100, y: 465, rx: 110, ry: 60 },
      { x: 1100, y: 995, rx: 115, ry: 60 },
    ];

    // Lamp posts with warm pools of golden glow
    const lamps = [
      { x: 560, y: 430 }, { x: 1640, y: 430 },
      { x: 560, y: 1015 }, { x: 1640, y: 1015 },
      { x: 960, y: 600 }, { x: 1240, y: 600 },
      { x: 960, y: 860 }, { x: 1240, y: 860 },
      { x: 260, y: 430 }, { x: 1940, y: 430 },
      { x: 260, y: 1015 }, { x: 1940, y: 1015 },
    ];

    // Chimney Drop-Off landmarks (one active at a time!)
    const dropZones = [
      { x: 1100, y: 730, r: 58, label: "KIDS' CHIMNEY" },
      { x: 1100, y: 265, r: 54, label: "NORTH CHUTE" },
      { x: 1100, y: 1190, r: 54, label: "ORPHANAGE DROP" },
      { x: 350, y: 545, r: 52, label: "TREEHOUSE DROP" },
      { x: 1860, y: 905, r: 52, label: "GARAGE CHIMNEY" },
    ];

    // Cozy road network rectangles (drawn on ground)
    const roads = [
      { x: 0, y: 430, w: WORLD_W, h: 110 }, // Upper avenue
      { x: 0, y: 915, w: WORLD_W, h: 110 }, // Lower avenue
      { x: 520, y: 0, w: 96, h: WORLD_H }, // West street
      { x: 1584, y: 0, w: 96, h: WORLD_H }, // East street
      { x: 1042, y: 0, w: 116, h: WORLD_H }, // Central avenue
    ];

    // Spawn anchor points around yards
    const lootAnchors = houses.map((h) => ({ x: h.yardX, y: h.yardY, house: h }));
    // Extra curb anchors
    lootAnchors.push(
      { x: 760, y: 690, house: houses[1] },
      { x: 1440, y: 690, house: houses[2] },
      { x: 310, y: 905, house: houses[4] },
      { x: 1890, y: 550, house: houses[3] }
    );

    return { houses, trees, snowmen, icePatches, lamps, dropZones, roads, lootAnchors };
  }

  // ==================== INPUT ====================
  const keys = new Set();
  const mouse = { x: 0, y: 0, worldX: WORLD_W / 2, worldY: WORLD_H / 2, inside: false };

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(code)) {
      e.preventDefault();
    }
    keys.add(code);

    if (code === "KeyM") {
      toggleMute();
      return;
    }
    if (code === "KeyP" || code === "Escape") {
      if (state.mode === "playing") setPaused(true);
      else if (state.mode === "paused") setPaused(false);
      return;
    }

    if (state.mode !== "playing") return;
    if (code === "Space" || code === "ShiftLeft" || code === "ShiftRight") {
      triggerSlide();
    } else if (code === "KeyE" || code === "KeyF") {
      throwDecoy();
    } else if (code === "KeyQ") {
      useRamen();
    }
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.inside = true;
  });

  canvas.addEventListener("mousedown", (e) => {
    if (state.mode !== "playing") return;
    window.sound.ensure();
    if (e.button === 0) {
      throwDecoy();
    } else if (e.button === 2) {
      useRamen();
    }
  });

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  // ==================== GAME STATE ====================
  let world = createWorld();
  let state = null;
  let lastFrame = performance.now();
  let bestScore = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0;
  bestScoreStartEl.textContent = bestScore.toLocaleString();
  bestScoreGoEl.textContent = bestScore.toLocaleString();

  function newState(mode = "attract") {
    world = createWorld();
    const s = {
      mode, // attract | playing | upgrade | paused | gameover
      time: 0,
      shift: 1,
      score: 0,
      deliveredTotal: 0,
      deliveredThisShift: 0,
      quota: 5,
      combo: 0,
      comboTimer: 0,
      maxCombo: 1,
      heat: 0, // 0..5 continuous
      lastCaughtBy: "Neighbor Karen",
      lastCaughtQuote: CHASER_DEFS.karen.caughtQuote,
      screenShake: 0,
      hitstop: 0,
      flashTimer: 0,
      activeDropIdx: 0,
      dropSwapCount: 0,
      mods: {
        speedMult: 1,
        bagMax: 3,
        ramenDur: 3.6,
        slideCdMult: 1,
        slideSpeedMult: 1,
        bonkRadius: 72,
        aggroMult: 1,
        maxDignity: 3,
        stunMult: 1,
      },
      santa: {
        x: 1100,
        y: 830,
        vx: 0,
        vy: 0,
        r: 19,
        angle: -Math.PI / 2,
        speed: 258,
        dignity: 3,
        invuln: 0,
        slideTimer: 0,
        slideCd: 0,
        slideDirX: 0,
        slideDirY: -1,
        ramen: 1,
        ramenTimer: 0,
        ammo: 3,
        bag: [], // carried stolen loot objects
        onIce: false,
        wobble: 0,
        speech: mode === "playing" ? "Who needs corporate funding? I'm going indie!" : "",
        speechTimer: mode === "playing" ? 3.2 : 0,
        stepAccum: 0,
      },
      camera: { x: 1100, y: 780, zoom: 1 },
      chasers: [],
      loot: [],
      pickups: [],
      projectiles: [],
      particles: [],
      tracks: [],
      popups: [],
      snowflakes: [],
      nextLootSpawn: 1.5,
      nextPickupSpawn: 4.5,
    };

    // Ambient falling snow
    for (let i = 0; i < 85; i++) {
      s.snowflakes.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        r: rand(1.4, 3.6),
        vy: rand(26, 68),
        vx: rand(-18, 12),
        a: rand(0.35, 0.85),
      });
    }

    return s;
  }

  function populateShift(shift) {
    // Spawn initial loot
    state.loot = [];
    const targetLoot = 8 + Math.min(shift, 5);
    for (let i = 0; i < targetLoot; i++) {
      spawnLoot();
    }

    // Helpful ramen + bricks on map
    state.pickups = [];
    spawnPickup("ramen");
    spawnPickup("ramen");
    spawnPickup("brick");
    spawnPickup("brick");

    // Spawn neighborhood chasers
    state.chasers = [];
    const roster = ["karen", "gary", "dog", "karen", "repo"];
    if (shift >= 2) roster.push("cop", "gary");
    if (shift >= 3) roster.push("reindeer", "karen", "cop");
    if (shift >= 4) roster.push("repo", "dog", "reindeer");
    if (shift >= 5) roster.push("cop", "reindeer", "gary");

    roster.forEach((type, i) => {
      const h = world.houses[i % world.houses.length];
      const spawnX = h.yardX + rand(-55, 55);
      const spawnY = h.yardY + (h.y < 600 ? 45 : -45) + rand(-25, 25);
      spawnChaser(type, spawnX, spawnY, h);
    });
  }

  function spawnChaser(type, x, y, homeHouse = null) {
    const def = CHASER_DEFS[type];
    const shiftBoost = 1 + (state.shift - 1) * 0.05;
    state.chasers.push({
      type,
      label: def.label,
      x,
      y,
      vx: 0,
      vy: 0,
      homeX: x,
      homeY: y,
      homeHouse,
      r: def.radius,
      baseSpeed: def.speed * shiftBoost * rand(0.95, 1.07),
      aggro: def.aggro,
      angle: Math.random() * Math.PI * 2,
      alerted: state.mode === "attract",
      stunTimer: 0,
      slowTimer: 0,
      slipTimer: 0,
      attackCd: rand(1.4, 3.0),
      chargeTimer: 0,
      chargeDirX: 0,
      chargeDirY: 0,
      speech: "",
      speechTimer: 0,
      stepAccum: 0,
      patrolAngle: Math.random() * Math.PI * 2,
      patrolTimer: rand(1.5, 4),
      wobble: rand(0, 6.28),
      alertFlash: 0,
    });
  }

  function spawnLoot(forcedPos = null) {
    const item = pick(LOOT_CATALOG);
    let x, y, ownerHouse = null;
    if (forcedPos) {
      x = forcedPos.x;
      y = forcedPos.y;
    } else {
      // Pick anchor furthest from existing loot
      let bestAnchor = pick(world.lootAnchors);
      let bestMin = -1;
      for (let t = 0; t < 6; t++) {
        const a = pick(world.lootAnchors);
        const cx = clamp(a.x + rand(-68, 68), 90, WORLD_W - 90);
        const cy = clamp(a.y + rand(-36, 36), 90, WORLD_H - 90);
        let minD = 9999;
        for (const l of state.loot) minD = Math.min(minD, dist(cx, cy, l.x, l.y));
        const dDrop = dist(cx, cy, world.dropZones[state.activeDropIdx].x, world.dropZones[state.activeDropIdx].y);
        if (dDrop < 170) continue;
        if (minD > bestMin && !isInsideHouse(cx, cy, 34)) {
          bestMin = minD;
          bestAnchor = { x: cx, y: cy, house: a.house };
        }
      }
      x = bestAnchor.x;
      y = bestAnchor.y;
      ownerHouse = bestAnchor.house;
    }

    state.loot.push({
      ...item,
      x,
      y,
      r: 20,
      ownerHouse,
      bob: Math.random() * Math.PI * 2,
      grabProgress: 0,
      dropped: !!forcedPos,
      ignoreTimer: forcedPos ? 1.1 : 0,
    });
  }

  function spawnPickup(kind) {
    for (let i = 0; i < 20; i++) {
      const x = rand(180, WORLD_W - 180);
      const y = rand(220, WORLD_H - 220);
      if (isInsideHouse(x, y, 42)) continue;
      if (dist(x, y, state.santa.x, state.santa.y) < 120) continue;
      state.pickups.push({
        kind, // ramen | brick
        x,
        y,
        r: 17,
        bob: Math.random() * Math.PI * 2,
      });
      return;
    }
  }

  function isInsideHouse(x, y, pad = 0) {
    for (const h of world.houses) {
      if (x > h.x - pad && x < h.x + h.w + pad && y > h.y - pad && y < h.y + h.h + pad) {
        return true;
      }
    }
    return false;
  }

  function isOnIce(x, y) {
    for (const p of world.icePatches) {
      const dx = (x - p.x) / p.rx;
      const dy = (y - p.y) / p.ry;
      if (dx * dx + dy * dy <= 1) return true;
    }
    return false;
  }

  // ==================== ACTIONS ====================
  function triggerSlide() {
    const s = state.santa;
    if (s.slideCd > 0 || s.slideTimer > 0) return;

    const mv = getMoveInput();
    if (mv.mag > 0.05) {
      s.slideDirX = mv.x;
      s.slideDirY = mv.y;
    } else {
      s.slideDirX = Math.cos(s.angle);
      s.slideDirY = Math.sin(s.angle);
    }
    s.slideTimer = 0.34;
    s.slideCd = 1.6 * state.mods.slideCdMult;
    window.sound.slide();
    spawnBurst(s.x, s.y, "#e8f4ff", 12, 130);
    addPopup(s.x, s.y - 30, "WHEEEE!", "#38bdf8");
  }

  function throwDecoy() {
    const s = state.santa;
    if (s.ammo <= 0) {
      addPopup(s.x, s.y - 30, "NO BRICKS!", "#ff7597");
      return;
    }
    s.ammo--;

    let dx, dy;
    if (mouse.inside) {
      dx = mouse.worldX - s.x;
      dy = mouse.worldY - s.y;
    } else {
      dx = Math.cos(s.angle);
      dy = Math.sin(s.angle);
    }
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;

    const kind = Math.random() < 0.5 ? "brick" : "fruitcake";
    state.projectiles.push({
      from: "santa",
      kind,
      x: s.x + dx * 22,
      y: s.y + dy * 22,
      vx: dx * 580,
      vy: dy * 580,
      r: 12,
      life: 0.9,
      spin: 0,
    });
    window.sound.yeet();
    addPopup(s.x, s.y - 26, kind === "brick" ? "FREE BRICK!" : "FRUITCAKE!", "#ffb703");
  }

  function useRamen() {
    const s = state.santa;
    if (s.ramen <= 0 || s.ramenTimer > 0.4) {
      if (s.ramen <= 0) addPopup(s.x, s.y - 30, "NEED RAMEN!", "#fb923c");
      return;
    }
    s.ramen--;
    s.ramenTimer = state.mods.ramenDur;
    santaSay("SLUUURP! MSG OVERDRIVE!!", 2.0);
    addPopup(s.x, s.y - 40, "🍜 MSG OVERDRIVE!", "#fbbf24");
    spawnBurst(s.x, s.y, "#ffca3a", 20, 210);
    window.sound.ramenSlurp();
    state.screenShake = Math.max(state.screenShake, 7);
  }

  function santaSay(text, dur = 2.0) {
    state.santa.speech = text;
    state.santa.speechTimer = dur;
  }

  function chaserSay(c, text, dur = 2.1) {
    c.speech = text;
    c.speechTimer = dur;
  }

  function addPopup(x, y, text, color = "#fff", scale = 1) {
    state.popups.push({ x, y, text, color, life: 1.05, maxLife: 1.05, vy: -52, scale });
  }

  function spawnBurst(x, y, color, count = 10, speed = 150) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = rand(speed * 0.35, speed);
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: rand(3, 6.5),
        color,
        life: rand(0.32, 0.72),
        maxLife: 0.72,
      });
    }
  }

  function getMoveInput() {
    let x = 0, y = 0;
    if (keys.has("KeyW") || keys.has("ArrowUp")) y -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) y += 1;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) x -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) x += 1;
    const mag = Math.hypot(x, y);
    if (mag > 0) {
      x /= mag;
      y /= mag;
    }
    return { x, y, mag };
  }

  // ==================== COLLISION HELPERS ====================
  function resolveHouseCollision(ent) {
    for (const h of world.houses) {
      const cx = clamp(ent.x, h.x, h.x + h.w);
      const cy = clamp(ent.y, h.y, h.y + h.h);
      const dx = ent.x - cx;
      const dy = ent.y - cy;
      const d = Math.hypot(dx, dy);
      if (d < ent.r) {
        if (d > 0.001) {
          const push = ent.r - d;
          ent.x += (dx / d) * push;
          ent.y += (dy / d) * push;
        } else {
          // Inside box fallback: push out nearest edge
          const left = ent.x - h.x;
          const right = h.x + h.w - ent.x;
          const top = ent.y - h.y;
          const bottom = h.y + h.h - ent.y;
          const m = Math.min(left, right, top, bottom);
          if (m === left) ent.x = h.x - ent.r;
          else if (m === right) ent.x = h.x + h.w + ent.r;
          else if (m === top) ent.y = h.y - ent.r;
          else ent.y = h.y + h.h + ent.r;
        }
      }
    }
    // Keep inside world borders
    ent.x = clamp(ent.x, 36 + ent.r, WORLD_W - 36 - ent.r);
    ent.y = clamp(ent.y, 36 + ent.r, WORLD_H - 36 - ent.r);
  }

  function resolveCircleObstacle(ent, ox, oy, or) {
    const dx = ent.x - ox;
    const dy = ent.y - oy;
    const d = Math.hypot(dx, dy);
    const minD = ent.r + or;
    if (d < minD && d > 0.001) {
      ent.x += (dx / d) * (minD - d);
      ent.y += (dy / d) * (minD - d);
      return true;
    }
    return false;
  }

  // ==================== UPDATE ====================
  function update(dt) {
    if (state.mode === "paused" || state.mode === "upgrade" || state.mode === "gameover") {
      updateSnow(dt);
      return;
    }

    if (state.hitstop > 0) {
      state.hitstop -= dt;
      return;
    }

    state.time += dt;
    state.screenShake = Math.max(0, state.screenShake - dt * 28);
    state.flashTimer = Math.max(0, state.flashTimer - dt);

    updateSanta(dt);
    updateChasers(dt);
    updateLoot(dt);
    updatePickups(dt);
    updateProjectiles(dt);
    updateParticlesAndFX(dt);
    updateSnow(dt);

    // Respawn snowmen over time
    for (const sm of world.snowmen) {
      if (!sm.alive) {
        sm.respawn -= dt;
        if (sm.respawn <= 0) sm.alive = true;
      }
    }

    // Periodic loot & pickup replenishment
    state.nextLootSpawn -= dt;
    if (state.nextLootSpawn <= 0) {
      if (state.loot.length < 9) spawnLoot();
      state.nextLootSpawn = 3.2;
    }
    state.nextPickupSpawn -= dt;
    if (state.nextPickupSpawn <= 0) {
      if (state.pickups.length < 5) {
        spawnPickup(Math.random() < 0.45 ? "ramen" : "brick");
      }
      state.nextPickupSpawn = 5.5;
    }

    // Combo decay
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    // Update music intensity based on active chasers
    const activeChasers = state.chasers.filter((c) => c.alerted).length;
    window.sound.setMusicIntensity(clamp(activeChasers / 7, 0.08, 1));

    // Smooth camera follow with velocity lookahead
    const lookX = clamp(state.santa.vx * 0.22, -110, 110);
    const lookY = clamp(state.santa.vy * 0.22, -85, 85);
    state.camera.x += (state.santa.x + lookX - state.camera.x) * Math.min(1, dt * 6.5);
    state.camera.y += (state.santa.y + lookY - state.camera.y) * Math.min(1, dt * 6.5);
    const targetZoom = state.santa.ramenTimer > 0 ? 0.94 : (activeChasers >= 5 ? 0.92 : 1.0);
    state.camera.zoom += (targetZoom - state.camera.zoom) * Math.min(1, dt * 3.5);

    // Update mouse world coords
    const rect = canvas.getBoundingClientRect();
    mouse.worldX = (mouse.x - rect.width / 2) / state.camera.zoom + state.camera.x;
    mouse.worldY = (mouse.y - rect.height / 2) / state.camera.zoom + state.camera.y;

    if (state.mode === "playing") updateHUD();
  }

  function updateSanta(dt) {
    const s = state.santa;
    s.invuln = Math.max(0, s.invuln - dt);
    s.slideCd = Math.max(0, s.slideCd - dt);
    s.ramenTimer = Math.max(0, s.ramenTimer - dt);
    if (s.speechTimer > 0) {
      s.speechTimer -= dt;
      if (s.speechTimer <= 0) s.speech = "";
    }

    // Weight penalty slightly for overstuffing the cart
    const bagWeight = Math.max(0, s.bag.length - 1) * 0.045;
    const ramenBoost = s.ramenTimer > 0 ? 1.48 : 1;
    const maxSpeed = s.speed * state.mods.speedMult * ramenBoost * (1 - Math.min(bagWeight, 0.22));
    s.onIce = isOnIce(s.x, s.y);

    // Input or attract AI steering
    let ix = 0, iy = 0;
    if (state.mode === "attract") {
      // Hilarious circle drifting around the plaza!
      const orbitAngle = state.time * 0.72;
      const tx = 1100 + Math.cos(orbitAngle) * 410;
      const ty = 720 + Math.sin(orbitAngle * 1.15) * 230;
      const dx = tx - s.x;
      const dy = ty - s.y;
      const d = Math.hypot(dx, dy) || 1;
      ix = dx / d;
      iy = dy / d;
    } else {
      const mv = getMoveInput();
      ix = mv.x;
      iy = mv.y;
    }

    if (s.slideTimer > 0) {
      s.slideTimer -= dt;
      const slideSpd = 515 * state.mods.slideSpeedMult;
      s.vx = s.slideDirX * slideSpd;
      s.vy = s.slideDirY * slideSpd;
      if (Math.random() < 0.7) {
        state.particles.push({
          x: s.x + rand(-10, 10),
          y: s.y + rand(-10, 10),
          vx: -s.vx * 0.1 + rand(-40, 40),
          vy: -s.vy * 0.1 + rand(-40, 40),
          r: rand(4, 8),
          color: "#eef6ff",
          life: 0.38,
          maxLife: 0.38,
        });
      }
    } else {
      const accel = s.onIce ? 3.2 : 11.5;
      const drag = s.onIce ? 1.15 : 8.2;
      if (ix !== 0 || iy !== 0) {
        s.vx += (ix * maxSpeed - s.vx) * Math.min(1, accel * dt);
        s.vy += (iy * maxSpeed - s.vy) * Math.min(1, accel * dt);
      } else {
        s.vx -= s.vx * Math.min(1, drag * dt);
        s.vy -= s.vy * Math.min(1, drag * dt);
      }
    }

    // Clamp max velocity
    const curSpd = Math.hypot(s.vx, s.vy);
    const cap = s.slideTimer > 0 ? 590 : maxSpeed * 1.12;
    if (curSpd > cap) {
      s.vx = (s.vx / curSpd) * cap;
      s.vy = (s.vy / curSpd) * cap;
    }

    s.x += s.vx * dt;
    s.y += s.vy * dt;

    // Collisions
    resolveHouseCollision(s);
    for (const t of world.trees) resolveCircleObstacle(s, t.x, t.y, t.r);
    for (const sm of world.snowmen) {
      if (!sm.alive) continue;
      if (dist(s.x, s.y, sm.x, sm.y) < s.r + sm.r) {
        if (s.slideTimer > 0 || s.ramenTimer > 0) {
          sm.alive = false;
          sm.respawn = 16;
          spawnBurst(sm.x, sm.y, "#ffffff", 16, 190);
          spawnBurst(sm.x, sm.y, "#fb923c", 4, 150); // carrot shards
          addPopup(sm.x, sm.y - 24, "BONK SNOWMAN!", "#e2e8f0");
          window.sound.bonk();
          if (state.mode === "playing") state.score += 35;
        } else {
          resolveCircleObstacle(s, sm.x, sm.y, sm.r);
        }
      }
    }

    // Facing & cart wobble
    if (curSpd > 24) {
      const targetA = Math.atan2(s.vy, s.vx);
      let diff = targetA - s.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      s.angle += diff * Math.min(1, dt * 11);
      s.wobble += dt * (8 + curSpd * 0.04);

      if (state.mode === "playing") {
        window.sound.cartSqueak(curSpd / 280);
      }
      // Persistent tire tracks in snow
      s.stepAccum += curSpd * dt;
      if (s.stepAccum > 18) {
        s.stepAccum = 0;
        const perpX = -Math.sin(s.angle) * 9;
        const perpY = Math.cos(s.angle) * 9;
        state.tracks.push({ x: s.x + perpX, y: s.y + perpY, a: 0.34, r: s.slideTimer > 0 ? 5.5 : 3 });
        state.tracks.push({ x: s.x - perpX, y: s.y - perpY, a: 0.34, r: s.slideTimer > 0 ? 5.5 : 3 });
        if (state.tracks.length > 340) state.tracks.splice(0, 2);
      }
    }

    // Flame particles during MSG Overdrive!
    if (s.ramenTimer > 0 && Math.random() < 0.8) {
      state.particles.push({
        x: s.x - Math.cos(s.angle) * 18 + rand(-8, 8),
        y: s.y - Math.sin(s.angle) * 18 + rand(-8, 8),
        vx: -s.vx * 0.15 + rand(-40, 40),
        vy: -s.vy * 0.15 + rand(-40, 40),
        r: rand(5, 10),
        color: pick(["#ffca3a", "#ff595e", "#fb923c"]),
        life: 0.36,
        maxLife: 0.36,
      });
    }

    // Random hilarious panicked quips while fleeing with stolen goods!
    if (
      state.mode === "playing" &&
      s.bag.length > 0 &&
      s.speechTimer <= 0 &&
      state.chasers.some((c) => c.alerted) &&
      Math.random() < dt * 0.22
    ) {
      santaSay(pick(SANTA_QUIPS), 1.9);
    }

    // Drop-off Chimney delivery check!
    if (state.mode === "playing" && s.bag.length > 0) {
      const dz = world.dropZones[state.activeDropIdx];
      if (dist(s.x, s.y, dz.x, dz.y) < dz.r + s.r + 10) {
        deliverBag(dz);
      }
    }
  }

  function deliverBag(dz) {
    const s = state.santa;
    const count = s.bag.length;
    let sumVal = 0;
    for (const item of s.bag) sumVal += item.value;

    state.combo += count;
    state.comboTimer = 8.5;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    const mult = Math.min(1 + Math.floor(state.combo / 2), 6);
    const earned = Math.round(sumVal * mult);

    state.score += earned;
    state.deliveredTotal += count;
    state.deliveredThisShift += count;
    s.bag = [];

    // Cool heat slightly on delivery for satisfying push-pull rhythm
    state.heat = Math.max(0.4, state.heat - 0.35);

    window.sound.deliver(mult);
    spawnBurst(dz.x, dz.y, "#ffe066", 24, 240);
    spawnBurst(dz.x, dz.y, "#ff595e", 14, 190);
    spawnBurst(dz.x, dz.y, "#2d9e73", 12, 180);
    state.screenShake = Math.max(state.screenShake, 8);
    addPopup(dz.x, dz.y - 45, `${pick(DELIVERY_QUIPS)} +${earned}`, "#ffe066", 1.25);
    santaSay(count >= 2 ? `BOOM! ${count} totally legit gifts!` : "Enjoy your mildly stolen gift, kid!", 2.2);

    // Move active drop zone after every delivery so Santa runs fresh routes!
    state.dropSwapCount++;
    let nextIdx = state.activeDropIdx;
    while (nextIdx === state.activeDropIdx) {
      nextIdx = Math.floor(Math.random() * world.dropZones.length);
    }
    state.activeDropIdx = nextIdx;

    // Shift complete check!
    if (state.deliveredThisShift >= state.quota) {
      completeShift();
    } else {
      // Spawn bonus angry neighbor occasionally as infamy rises
      if (state.chasers.length < 10 + state.shift * 2 && Math.random() < 0.72) {
        const types = state.shift >= 2 ? ["karen", "gary", "cop", "repo", "dog", "reindeer"] : ["karen", "gary", "repo", "dog"];
        const t = pick(types);
        const h = pick(world.houses);
        spawnChaser(t, h.yardX, h.yardY, h);
        const c = state.chasers[state.chasers.length - 1];
        c.alerted = true;
        c.alertFlash = 1.2;
        chaserSay(c, pick(CHASER_DEFS[t].quotes), 2.3);
      }
    }
  }

  function completeShift() {
    window.sound.shiftWin();
    state.mode = "upgrade";
    state.santa.vx = 0;
    state.santa.vy = 0;
    // Choose 3 distinct upgrades
    const shuffled = [...UPGRADE_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
    upgradeTitleEl.textContent = `SHIFT ${state.shift} COMPLETE!`;
    upgradeSubEl.textContent = `You "delivered" ${state.quota} gifts! Pick one sketchy garage upgrade for Shift ${state.shift + 1}:`;
    upgradeCardsEl.innerHTML = "";
    shuffled.forEach((u) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "upgrade-opt";
      btn.innerHTML = `
        <div class="upgrade-emoji">${u.emoji}</div>
        <div class="upgrade-name">${u.name}</div>
        <div class="upgrade-desc">${u.desc}</div>
        <span class="upgrade-tag">${u.tag}</span>
      `;
      btn.addEventListener("click", () => {
        u.apply(state);
        state.shift++;
        state.deliveredThisShift = 0;
        state.quota = 5 + (state.shift - 1) * 2;
        state.santa.x = 1100;
        state.santa.y = 830;
        state.santa.invuln = 2.0;
        state.santa.ramen = Math.min(5, state.santa.ramen + 1);
        state.santa.ammo = Math.min(9, state.santa.ammo + 2);
        state.projectiles = [];
        populateShift(state.shift);
        upgradeOverlay.classList.add("hidden");
        state.mode = "playing";
        santaSay(`Shift ${state.shift}: Even fewer morals, even better gifts!`, 2.8);
        addPopup(state.santa.x, state.santa.y - 42, `SHIFT ${state.shift}!`, "#ffe066", 1.35);
      });
      upgradeCardsEl.appendChild(btn);
    });
    upgradeOverlay.classList.remove("hidden");
  }

  function updateLoot(dt) {
    const s = state.santa;
    for (let i = state.loot.length - 1; i >= 0; i--) {
      const l = state.loot[i];
      l.bob += dt * 3.8;
      if (l.ignoreTimer > 0) l.ignoreTimer -= dt;

      if (state.mode !== "playing") continue;

      const d = dist(s.x, s.y, l.x, l.y);
      if (d < s.r + l.r + 18 && l.ignoreTimer <= 0 && s.bag.length < state.mods.bagMax) {
        l.grabProgress += dt * 5.2;
        if (l.grabProgress >= 1) {
          // YOINK!
          s.bag.push(l);
          state.loot.splice(i, 1);
          window.sound.yoink();
          state.score += 30;
          state.heat = Math.min(5, state.heat + 0.55);
          addPopup(l.x, l.y - 26, `YOINK! ${l.name.toUpperCase()}`, "#ffe066", 1.05);
          spawnBurst(l.x, l.y, "#fff7e6", 9, 130);

          if (Math.random() < 0.55) {
            santaSay(`Ooh, a "${l.gift}"!`, 1.7);
          }

          // Alert owner & nearby neighbors!
          let alertedCount = 0;
          for (const c of state.chasers) {
            const dc = dist(c.x, c.y, l.x, l.y);
            const isOwner = l.ownerHouse && c.homeHouse === l.ownerHouse;
            if (isOwner || dc < 430 * state.mods.aggroMult) {
              if (!c.alerted) {
                c.alerted = true;
                c.alertFlash = 1.1;
                window.sound.alert(c.type);
                alertedCount++;
              }
              if (isOwner || alertedCount === 1) {
                chaserSay(c, l.yell, 2.3);
              }
            }
          }
          // Guarantee at least one chaser joins the party on a steal
          if (state.chasers.every((c) => !c.alerted) && state.chasers.length > 0) {
            let nearest = state.chasers[0];
            for (const c of state.chasers) {
              if (dist(c.x, c.y, l.x, l.y) < dist(nearest.x, nearest.y, l.x, l.y)) nearest = c;
            }
            nearest.alerted = true;
            nearest.alertFlash = 1.1;
            chaserSay(nearest, l.yell, 2.4);
            window.sound.alert(nearest.type);
          }
        }
      } else {
        l.grabProgress = Math.max(0, l.grabProgress - dt * 3);
      }
    }
  }

  function updatePickups(dt) {
    const s = state.santa;
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const p = state.pickups[i];
      p.bob += dt * 4.2;
      if (state.mode !== "playing") continue;
      if (dist(s.x, s.y, p.x, p.y) < s.r + p.r + 10) {
        if (p.kind === "ramen") {
          s.ramen = Math.min(5, s.ramen + 1);
          addPopup(p.x, p.y - 24, "+1 RAMEN! (PRESS Q)", "#fb923c");
          spawnBurst(p.x, p.y, "#fbbf24", 10, 120);
        } else {
          s.ammo = Math.min(9, s.ammo + 2);
          addPopup(p.x, p.y - 24, "+2 DECOY BRICKS!", "#e2e8f0");
          spawnBurst(p.x, p.y, "#cbd5e1", 9, 110);
        }
        window.sound.yoink();
        state.pickups.splice(i, 1);
      }
    }
  }

  function stunChaser(c, dur, pushX, pushY, label = "BONKED!") {
    c.stunTimer = Math.max(c.stunTimer, dur * state.mods.stunMult);
    c.chargeTimer = 0;
    c.vx = pushX;
    c.vy = pushY;
    c.alerted = true;
    addPopup(c.x, c.y - 30, label, "#ffe066", 1.1);
    spawnBurst(c.x, c.y, "#ffca3a", 12, 165);
  }

  function updateChasers(dt) {
    const s = state.santa;

    for (let i = 0; i < state.chasers.length; i++) {
      const c = state.chasers[i];
      c.wobble += dt * 10;
      c.alertFlash = Math.max(0, c.alertFlash - dt);
      c.slowTimer = Math.max(0, c.slowTimer - dt);
      c.slipTimer = Math.max(0, c.slipTimer - dt);
      c.attackCd = Math.max(0, c.attackCd - dt);
      if (c.speechTimer > 0) {
        c.speechTimer -= dt;
        if (c.speechTimer <= 0) c.speech = "";
      }

      const dToSanta = dist(c.x, c.y, s.x, s.y);

      // Stunned ragdoll spin!
      if (c.stunTimer > 0) {
        c.stunTimer -= dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vx *= Math.pow(0.06, dt);
        c.vy *= Math.pow(0.06, dt);
        c.angle += dt * 13;
        resolveHouseCollision(c);
        continue;
      }

      // Passive aggro when Santa has stolen goods or high heat
      if (!c.alerted && state.mode === "playing") {
        const carryBonus = s.bag.length > 0 ? 1.25 : 0.72;
        const heatBonus = 1 + state.heat * 0.08;
        if (dToSanta < c.aggro * state.mods.aggroMult * carryBonus * heatBonus) {
          c.alerted = true;
          c.alertFlash = 1.0;
          chaserSay(c, pick(CHASER_DEFS[c.type].quotes), 2.0);
          window.sound.alert(c.type);
        }
      }

      let targetX = c.homeX;
      let targetY = c.homeY;
      let desiredSpd = c.baseSpeed * 0.42;

      if (c.alerted) {
        targetX = s.x;
        targetY = s.y;
        desiredSpd = c.baseSpeed * (c.slowTimer > 0 ? 0.58 : 1.0);
        // High heat makes neighbors marginally spicier
        desiredSpd *= 1 + state.heat * 0.025;

        // Special attacks per chaser archetype!
        if (state.mode === "playing" && c.attackCd <= 0 && dToSanta < 360) {
          if (c.type === "karen" && dToSanta > 110 && dToSanta < 300) {
            fireEnemyProjectile(c, "slipper", 300);
            chaserSay(c, "TAKE MY SLIPPER!", 1.4);
            c.attackCd = rand(3.6, 5.2);
          } else if (c.type === "repo" && dToSanta > 100 && dToSanta < 340) {
            fireEnemyProjectile(c, "pinkslip", 340);
            chaserSay(c, "YOU'RE SERVED!", 1.5);
            c.attackCd = rand(3.2, 4.6);
          } else if ((c.type === "gary" || c.type === "reindeer") && dToSanta > 90 && dToSanta < 250) {
            const dx = s.x - c.x, dy = s.y - c.y;
            const len = Math.hypot(dx, dy) || 1;
            c.chargeDirX = dx / len;
            c.chargeDirY = dy / len;
            c.chargeTimer = 0.46;
            c.attackCd = rand(3.8, 5.4);
            chaserSay(c, c.type === "reindeer" ? "PAY ME!!" : "OH IT'S ON!", 1.3);
          } else if (c.type === "cop" && dToSanta < 290) {
            // Whistle alerts nearby neighbors!
            window.sound.alert("cop");
            chaserSay(c, "BACKUP! RIGHT HERE!", 1.6);
            addPopup(c.x, c.y - 32, "♪ TWEEEET!", "#38bdf8");
            for (const o of state.chasers) {
              if (!o.alerted && dist(o.x, o.y, c.x, c.y) < 480) {
                o.alerted = true;
                o.alertFlash = 1.0;
              }
            }
            c.attackCd = rand(5.8, 7.6);
          }
        }
      } else {
        // Cozy patrol around home yard
        c.patrolTimer -= dt;
        if (c.patrolTimer <= 0) {
          c.patrolAngle = Math.random() * Math.PI * 2;
          c.patrolTimer = rand(1.6, 3.8);
        }
        targetX = c.homeX + Math.cos(c.patrolAngle) * 65;
        targetY = c.homeY + Math.sin(c.patrolAngle) * 45;
      }

      if (c.chargeTimer > 0) {
        c.chargeTimer -= dt;
        c.vx = c.chargeDirX * c.baseSpeed * 1.72;
        c.vy = c.chargeDirY * c.baseSpeed * 1.72;
      } else {
        let dx = targetX - c.x;
        let dy = targetY - c.y;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len;
        dy /= len;

        // Soft separation from other chasers so they fan out into a hilarious mob
        let sepX = 0, sepY = 0;
        for (let j = 0; j < state.chasers.length; j++) {
          if (i === j) continue;
          const o = state.chasers[j];
          const sdx = c.x - o.x;
          const sdy = c.y - o.y;
          const sd = Math.hypot(sdx, sdy);
          const minSep = c.r + o.r + 12;
          if (sd < minSep && sd > 0.01) {
            const f = (minSep - sd) / minSep;
            sepX += (sdx / sd) * f * 1.15;
            sepY += (sdy / sd) * f * 1.15;
          }
        }

        // Obstacle detour steering (prevent getting stuck behind houses!)
        const probeDist = 48;
        const px = c.x + dx * probeDist;
        const py = c.y + dy * probeDist;
        if (isInsideHouse(px, py, c.r + 4)) {
          // Try steering left/right perpendicularly
          const leftOk = !isInsideHouse(c.x - dy * 64, c.y + dx * 64, c.r);
          const rightOk = !isInsideHouse(c.x + dy * 64, c.y - dx * 64, c.r);
          if (leftOk && !rightOk) {
            const t = dx; dx = -dy; dy = t;
          } else if (rightOk && !leftOk) {
            const t = dx; dx = dy; dy = -t;
          } else {
            // Bias consistently by index so mob wraps both ways
            const sign = i % 2 === 0 ? 1 : -1;
            const t = dx; dx = -dy * sign; dy = t * sign;
          }
        }

        const dirX = dx + sepX;
        const dirY = dy + sepY;
        const dLen = Math.hypot(dirX, dirY) || 1;
        const onIce = isOnIce(c.x, c.y);

        // Occasional hilarious chaser ice slip!
        if (onIce && c.alerted && Math.random() < dt * 0.42) {
          window.sound.slip();
          stunChaser(c, 1.1, c.vx * 0.9, c.vy * 0.9, "SLIPPED!");
          continue;
        }

        const steerRate = onIce ? 2.4 : 7.8;
        c.vx += ((dirX / dLen) * desiredSpd - c.vx) * Math.min(1, steerRate * dt);
        c.vy += ((dirY / dLen) * desiredSpd - c.vy) * Math.min(1, steerRate * dt);
      }

      c.x += c.vx * dt;
      c.y += c.vy * dt;
      resolveHouseCollision(c);
      for (const t of world.trees) resolveCircleObstacle(c, t.x, t.y, t.r);
      for (const sm of world.snowmen) if (sm.alive) resolveCircleObstacle(c, sm.x, sm.y, sm.r);

      const spd = Math.hypot(c.vx, c.vy);
      if (spd > 15) c.angle = Math.atan2(c.vy, c.vx);

      // Tiny pawprints/footprints in snow
      c.stepAccum += spd * dt;
      if (c.stepAccum > 24 && Math.random() < 0.55) {
        c.stepAccum = 0;
        state.tracks.push({ x: c.x, y: c.y, a: 0.22, r: c.type === "dog" ? 2 : 2.8 });
        if (state.tracks.length > 340) state.tracks.shift();
      }

      // Collision with Santa!
      if (state.mode === "playing" && dToSanta < s.r + c.r - 2) {
        if (s.ramenTimer > 0) {
          // BOWL 'EM OVER LIKE BOWLING PINS!
          const bx = c.x - s.x, by = c.y - s.y;
          const bl = Math.hypot(bx, by) || 1;
          stunChaser(c, 2.2, (bx / bl) * 460, (by / bl) * 460, "BOWLED!");
          window.sound.bowl();
          state.score += 120;
          state.hitstop = 0.035;
          state.screenShake = Math.max(state.screenShake, 10);
        } else if (s.slideTimer > 0 && s.invuln <= 0) {
          // Belly slide clips & stuns chasing ankle!
          const bx = c.x - s.x, by = c.y - s.y;
          const bl = Math.hypot(bx, by) || 1;
          stunChaser(c, 1.35, (bx / bl) * 320, (by / bl) * 320, "TRIPPED!");
          window.sound.bonk();
          state.score += 65;
          state.screenShake = Math.max(state.screenShake, 5);
        } else if (s.invuln <= 0) {
          damageSanta(c);
        }
      }
    }
  }

  function fireEnemyProjectile(c, kind, speed) {
    const s = state.santa;
    const dx = s.x - c.x, dy = s.y - c.y;
    const len = Math.hypot(dx, dy) || 1;
    state.projectiles.push({
      from: "enemy",
      kind, // slipper | pinkslip
      owner: c,
      x: c.x + (dx / len) * 18,
      y: c.y + (dy / len) * 18,
      vx: (dx / len) * speed,
      vy: (dy / len) * speed,
      r: 11,
      life: 1.65,
      spin: 0,
    });
  }

  function damageSanta(attacker) {
    const s = state.santa;
    s.dignity -= 1;
    s.invuln = 2.0;
    state.combo = 0;
    state.comboTimer = 0;
    state.hitstop = 0.065;
    state.screenShake = 14;
    state.flashTimer = 0.25;
    window.sound.hurt();

    state.lastCaughtBy = attacker.label;
    state.lastCaughtQuote = CHASER_DEFS[attacker.type]?.caughtQuote || CHASER_DEFS.karen.caughtQuote;

    // Knock nearby chasers back so player gets a fair comedic escape window
    for (const c of state.chasers) {
      const d = dist(c.x, c.y, s.x, s.y);
      if (d < 150) {
        const dx = c.x - s.x, dy = c.y - s.y;
        const len = Math.hypot(dx, dy) || 1;
        c.vx = (dx / len) * 320;
        c.vy = (dy / len) * 320;
        c.stunTimer = Math.max(c.stunTimer, 0.7);
      }
    }

    // Dramatically spill 1 stolen gift back onto the snow!
    if (s.bag.length > 0) {
      const dropped = s.bag.pop();
      state.loot.push({
        ...dropped,
        x: clamp(s.x + rand(-48, 48), 90, WORLD_W - 90),
        y: clamp(s.y + rand(-48, 48), 90, WORLD_H - 90),
        grabProgress: 0,
        ignoreTimer: 1.2,
        dropped: true,
      });
    }

    santaSay(pick(["MY BACK!!", "NOT THE CART!!", "WHOA! EASY!", "OW, MY DIGNITY!"]), 1.8);
    addPopup(s.x, s.y - 36, "-1 DIGNITY!", "#ff4757", 1.3);
    spawnBurst(s.x, s.y, "#ff4757", 18, 220);

    if (s.dignity <= 0) {
      triggerGameOver();
    }
  }

  function updateProjectiles(dt) {
    const s = state.santa;
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      p.spin += dt * 14;

      if (p.life <= 0 || isInsideHouse(p.x, p.y, 6)) {
        spawnBurst(p.x, p.y, p.kind === "pinkslip" ? "#ffd6e0" : "#e2e8f0", 6, 90);
        state.projectiles.splice(i, 1);
        continue;
      }

      if (p.from === "santa") {
        let hit = false;
        for (const c of state.chasers) {
          if (dist(p.x, p.y, c.x, c.y) < p.r + c.r + 8) {
            hit = true;
            // Splash bonk nearby chasers too!
            for (const o of state.chasers) {
              const d = dist(p.x, p.y, o.x, o.y);
              if (d < state.mods.bonkRadius) {
                const dx = o.x - p.x, dy = o.y - p.y;
                const l = Math.hypot(dx, dy) || 1;
                stunChaser(o, 2.35, (dx / l) * 260, (dy / l) * 260, p.kind === "brick" ? "BONK!" : "FRUITCAKED!");
                if (state.mode === "playing") state.score += 80;
              }
            }
            window.sound.bonk();
            state.hitstop = 0.03;
            state.screenShake = Math.max(state.screenShake, 7);
            break;
          }
        }
        if (hit) state.projectiles.splice(i, 1);
      } else {
        // Enemy slipper or pink slip
        if (dist(p.x, p.y, s.x, s.y) < p.r + s.r) {
          if (s.ramenTimer > 0) {
            addPopup(s.x, s.y - 28, "BLOCKED!", "#ffe066");
            spawnBurst(p.x, p.y, "#ffe066", 7, 110);
          } else if (s.slideTimer <= 0) {
            // Brief comedy slow + tiny knockback instead of unfair cheap damage
            s.vx *= 0.25;
            s.vy *= 0.25;
            addPopup(
              s.x,
              s.y - 34,
              p.kind === "pinkslip" ? "SERVED! (SLOWED)" : "SLIPPERED!",
              "#ff7597",
              1.05
            );
            window.sound.bonk();
            spawnBurst(p.x, p.y, p.kind === "pinkslip" ? "#ff7597" : "#f472b6", 10, 120);
          }
          state.projectiles.splice(i, 1);
        }
      }
    }
  }

  function updateParticlesAndFX(dt) {
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.25, dt);
      pt.vy *= Math.pow(0.25, dt);
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pp = state.popups[i];
      pp.y += pp.vy * dt;
      pp.vy *= Math.pow(0.2, dt);
      pp.life -= dt;
      if (pp.life <= 0) state.popups.splice(i, 1);
    }
    for (let i = state.tracks.length - 1; i >= 0; i--) {
      state.tracks[i].a -= dt * 0.028;
      if (state.tracks[i].a <= 0.01) state.tracks.splice(i, 1);
    }
  }

  function updateSnow(dt) {
    const w = canvas.clientWidth || 1280;
    const h = canvas.clientHeight || 720;
    for (const fl of state.snowflakes) {
      fl.x += fl.vx * dt + Math.sin(state.time * 1.4 + fl.y * 0.01) * 8 * dt;
      fl.y += fl.vy * dt;
      if (fl.y > h + 10) { fl.y = -10; fl.x = Math.random() * w; }
      if (fl.x < -10) fl.x = w + 10;
      if (fl.x > w + 10) fl.x = -10;
    }
  }

  // ==================== RENDERING ====================
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function render() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Background snow-night edge
    ctx.fillStyle = "#1b2845";
    ctx.fillRect(0, 0, vw, vh);

    ctx.save();
    const shakeX = state.screenShake > 0 ? rand(-state.screenShake, state.screenShake) : 0;
    const shakeY = state.screenShake > 0 ? rand(-state.screenShake, state.screenShake) : 0;
    ctx.translate(vw / 2 + shakeX, vh / 2 + shakeY);
    ctx.scale(state.camera.zoom, state.camera.zoom);
    ctx.translate(-state.camera.x, -state.camera.y);

    drawGround();
    drawIcePatches();
    drawTracks();
    drawDropZone();
    drawLoot();
    drawPickups();
    drawTrees();
    drawSnowmen();

    // Depth-sorted characters
    const drawList = [{ y: state.santa.y, draw: drawSanta }];
    for (const c of state.chasers) drawList.push({ y: c.y, draw: () => drawChaser(c) });
    drawList.sort((a, b) => a.y - b.y);
    for (const item of drawList) item.draw();

    drawProjectiles();
    drawHouses();
    drawLamps();
    drawParticles();
    drawPopups();

    // Speech bubbles drawn above roofs so punchlines stay crisp!
    drawSpeechBubbles();

    ctx.restore();

    // Screen-space falling snow & warm vignette
    drawFallingSnow(vw, vh);

    if (state.flashTimer > 0) {
      ctx.fillStyle = `rgba(255, 71, 87, ${state.flashTimer * 1.1})`;
      ctx.fillRect(0, 0, vw, vh);
    }

    if (state.mode === "playing") {
      drawEdgeArrows(vw, vh);
    }
  }

  function drawGround() {
    // Crisp snowy ground base (twilight winter blue-white so colors pop!)
    ctx.fillStyle = "#dce8f5";
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle snowdrift bands
    ctx.fillStyle = "#e8f1fb";
    for (let y = 80; y < WORLD_H; y += 220) {
      for (let x = 90; x < WORLD_W; x += 380) {
        ctx.beginPath();
        ctx.ellipse(x + ((y * 3) % 90), y, 130, 52, 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Plowed asphalt roads & curbs
    for (const r of world.roads) {
      ctx.fillStyle = "#b8cadc";
      ctx.fillRect(r.x - 8, r.y - 8, r.w + 16, r.h + 16);
      ctx.fillStyle = "#3c485e";
      ctx.fillRect(r.x, r.y, r.w, r.h);

      // Dashed winter road stripes
      ctx.save();
      ctx.strokeStyle = "#f2cc6b";
      ctx.lineWidth = 4;
      ctx.setLineDash([22, 18]);
      ctx.beginPath();
      if (r.w > r.h) {
        ctx.moveTo(r.x, r.y + r.h / 2);
        ctx.lineTo(r.x + r.w, r.y + r.h / 2);
      } else {
        ctx.moveTo(r.x + r.w / 2, r.y);
        ctx.lineTo(r.x + r.w / 2, r.y + r.h);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Central plaza concrete pad
    ctx.fillStyle = "#cbd8e6";
    ctx.beginPath();
    ctx.roundRect(960, 590, 280, 280, 26);
    ctx.fill();
    ctx.strokeStyle = "#94a9c2";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Cute neighborhood perimeter wooden fence
    ctx.strokeStyle = "#7c5838";
    ctx.lineWidth = 10;
    ctx.strokeRect(26, 26, WORLD_W - 52, WORLD_H - 52);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.setLineDash([26, 18]);
    ctx.strokeRect(26, 26, WORLD_W - 52, WORLD_H - 52);
    ctx.setLineDash([]);
  }

  function drawIcePatches() {
    for (const p of world.icePatches) {
      ctx.save();
      ctx.fillStyle = "#9ed8f5";
      ctx.strokeStyle = "#f1f9ff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glossy sheen streaks
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.ellipse(p.x - p.rx * 0.28, p.y - p.ry * 0.22, p.rx * 0.36, p.ry * 0.14, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawTracks() {
    for (const tr of state.tracks) {
      ctx.fillStyle = `rgba(92, 118, 152, ${tr.a})`;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawDropZone() {
    const dz = world.dropZones[state.activeDropIdx];
    const pulse = Math.sin(state.time * 5.2) * 6;

    // Warm glowing beacon ring
    const grad = ctx.createRadialGradient(dz.x, dz.y, 12, dz.x, dz.y, dz.r + 48 + pulse);
    grad.addColorStop(0, "rgba(255, 214, 70, 0.55)");
    grad.addColorStop(0.55, "rgba(45, 158, 115, 0.28)");
    grad.addColorStop(1, "rgba(45, 158, 115, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(dz.x, dz.y, dz.r + 48 + pulse, 0, Math.PI * 2);
    ctx.fill();

    // Candy-cane target ring
    ctx.save();
    ctx.translate(dz.x, dz.y);
    ctx.rotate(state.time * 0.45);
    ctx.strokeStyle = "#e63946";
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, dz.r + pulse * 0.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Brick chimney / cardboard indie drop-off box!
    ctx.fillStyle = "rgba(26, 27, 46, 0.28)";
    ctx.beginPath();
    ctx.roundRect(dz.x - 32, dz.y - 20, 68, 52, 8);
    ctx.fill();

    ctx.fillStyle = "#b94635";
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(dz.x - 30, dz.y - 26, 60, 48, 6);
    ctx.fill();
    ctx.stroke();

    // Snow rim + cozy dark flue
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.roundRect(dz.x - 34, dz.y - 31, 68, 14, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1e1b2e";
    ctx.beginPath();
    ctx.roundRect(dz.x - 20, dz.y - 27, 40, 8, 3);
    ctx.fill();

    // Gift icon & floating sign
    ctx.font = "900 22px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🎁", dz.x, dz.y + 4);

    // Floating label pill
    const ly = dz.y - 52 + Math.sin(state.time * 4.5) * 4;
    ctx.fillStyle = "#ffe066";
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(dz.x - 74, ly - 12, 148, 24, 99);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1a1b2e";
    ctx.font = "900 11px Trebuchet MS, sans-serif";
    ctx.fillText(state.santa.bag.length > 0 ? "▼ DUMP GIFTS HERE! ▼" : dz.label, dz.x, ly + 0.5);
  }

  function drawHouses() {
    for (const h of world.houses) {
      // Soft ground shadow
      ctx.fillStyle = "rgba(26, 27, 46, 0.22)";
      ctx.beginPath();
      ctx.roundRect(h.x + 12, h.y + 16, h.w, h.h, 12);
      ctx.fill();

      // House wall front strip
      ctx.fillStyle = h.wall;
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(h.x, h.y, h.w, h.h, 10);
      ctx.fill();
      ctx.stroke();

      // Glowing warm windows on bottom wall
      const winY = h.y + h.h - 24;
      for (let wx = h.x + 34; wx < h.x + h.w - 42; wx += 74) {
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(wx, winY, 34, 18);
        ctx.strokeStyle = "#1a1b2e";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(wx, winY, 34, 18);
        ctx.fillStyle = "rgba(255, 224, 102, 0.16)";
        ctx.beginPath();
        ctx.ellipse(wx + 17, winY + 34, 34, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cozy front door
      ctx.fillStyle = "#6c3b2a";
      ctx.fillRect(h.x + h.w / 2 - 14, h.y + h.h - 28, 28, 28);
      ctx.strokeRect(h.x + h.w / 2 - 14, h.y + h.h - 28, 28, 28);

      // Pitched 2.5D snow-dusted roof
      ctx.fillStyle = h.roof;
      ctx.beginPath();
      ctx.roundRect(h.x - 6, h.y - 6, h.w + 12, h.h - 26, 12);
      ctx.fill();
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 4;
      ctx.stroke();

      // Snow ridge highlight on roof
      ctx.fillStyle = "rgba(246, 250, 255, 0.86)";
      ctx.beginPath();
      ctx.roundRect(h.x + 6, h.y + 4, h.w - 12, h.h * 0.34, 10);
      ctx.fill();

      // Roof ridge line
      ctx.strokeStyle = "rgba(26, 27, 46, 0.25)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(h.x + 12, h.y + (h.h - 26) / 2);
      ctx.lineTo(h.x + h.w - 12, h.y + (h.h - 26) / 2);
      ctx.stroke();

      // Twinkling string lights along eaves
      const eaveY = h.y + h.h - 32;
      for (let i = 0; i < h.lights.length; i++) {
        const lt = h.lights[i];
        const lx = h.x + lt.t * h.w;
        const glow = 0.65 + 0.35 * Math.sin(state.time * 5 + i * 1.4);
        ctx.fillStyle = lt.color;
        ctx.globalAlpha = glow;
        ctx.beginPath();
        ctx.arc(lx, eaveY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Tiny owner mailbox label
      ctx.fillStyle = "rgba(26,27,46,0.65)";
      ctx.font = "900 11px Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(h.name.toUpperCase(), h.x + h.w / 2, h.y + h.h * 0.62);
    }
  }

  function drawTrees() {
    for (const t of world.trees) {
      ctx.fillStyle = "rgba(26, 27, 46, 0.2)";
      ctx.beginPath();
      ctx.ellipse(t.x + 6, t.y + 8, t.r, t.r * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();

      // Layered pine boughs
      ctx.fillStyle = "#1d5c42";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#2b825d";
      ctx.beginPath();
      ctx.arc(t.x - 2, t.y - 4, t.r * 0.72, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#eef6ff";
      ctx.beginPath();
      ctx.arc(t.x - 4, t.y - 7, t.r * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSnowmen() {
    for (const sm of world.snowmen) {
      if (!sm.alive) continue;
      ctx.fillStyle = "rgba(26,27,46,0.18)";
      ctx.beginPath();
      ctx.ellipse(sm.x + 4, sm.y + 8, sm.r, sm.r * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Red scarf + carrot nose
      ctx.fillStyle = "#e63946";
      ctx.fillRect(sm.x - 10, sm.y - 2, 20, 6);
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.moveTo(sm.x + 2, sm.y - 9);
      ctx.lineTo(sm.x + 14, sm.y - 6);
      ctx.lineTo(sm.x + 2, sm.y - 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1a1b2e";
      ctx.beginPath();
      ctx.arc(sm.x - 4, sm.y - 9, 2, 0, Math.PI * 2);
      ctx.arc(sm.x + 3, sm.y - 10, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLamps() {
    for (const l of world.lamps) {
      const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, 110);
      grad.addColorStop(0, "rgba(255, 224, 130, 0.28)");
      grad.addColorStop(1, "rgba(255, 224, 130, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 110, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#2b2d42";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fff3b0";
      ctx.beginPath();
      ctx.arc(l.x, l.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLoot() {
    for (const l of state.loot) {
      const bob = Math.sin(l.bob) * 4;
      // Glowing spotlight halo
      const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, 34);
      grad.addColorStop(0, "rgba(255, 214, 70, 0.65)");
      grad.addColorStop(1, "rgba(255, 214, 70, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(l.x, l.y, 34, 0, Math.PI * 2);
      ctx.fill();

      // Shadow
      ctx.fillStyle = "rgba(26,27,46,0.22)";
      ctx.beginPath();
      ctx.ellipse(l.x, l.y + 12, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Grab progress ring
      if (l.grabProgress > 0) {
        ctx.strokeStyle = "#2d9e73";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(l.x, l.y, 26, -Math.PI / 2, -Math.PI / 2 + l.grabProgress * Math.PI * 2);
        ctx.stroke();
      }

      // Sticker badge
      ctx.fillStyle = "#fffdf5";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(l.x, l.y + bob, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = "21px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(l.emoji, l.x, l.y + bob + 1);
    }
  }

  function drawPickups() {
    for (const p of state.pickups) {
      const bob = Math.sin(p.bob) * 3.5;
      ctx.fillStyle = p.kind === "ramen" ? "rgba(251, 146, 60, 0.45)" : "rgba(148, 163, 184, 0.45)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.kind === "ramen" ? "#fff7ed" : "#f1f5f9";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(p.x - 14, p.y - 14 + bob, 28, 28, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = "18px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.kind === "ramen" ? "🍜" : "🧱", p.x, p.y + bob + 1);
    }
  }

  function drawSanta() {
    const s = state.santa;
    // Blink slightly during brief invulnerability
    if (s.invuln > 0 && Math.floor(s.invuln * 14) % 2 === 0) return;

    ctx.save();
    ctx.translate(s.x, s.y);

    // Shadow
    ctx.fillStyle = "rgba(26,27,46,0.28)";
    ctx.beginPath();
    ctx.ellipse(3, 10, 22, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ramen Overdrive aura!
    if (s.ramenTimer > 0) {
      const pulse = Math.sin(state.time * 22) * 5;
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 30 + pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Diegetic golden compass chevron around Santa pointing to the Chimney when carrying loot!
    if (state.mode === "playing" && s.bag.length > 0) {
      const dz = world.dropZones[state.activeDropIdx];
      const angToDrop = Math.atan2(dz.y - s.y, dz.x - s.x);
      ctx.save();
      ctx.rotate(angToDrop);
      ctx.translate(42 + Math.sin(state.time * 7) * 3, 0);
      ctx.fillStyle = "#ffe066";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(-5, -7);
      ctx.lineTo(-2, 0);
      ctx.lineTo(-5, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.rotate(s.angle);
    if (s.slideTimer > 0) {
      ctx.scale(1.22, 0.84);
    }

    // Shopping Cart ("Indie Sleigh") pushed in front of Santa!
    const cartWob = Math.sin(s.wobble) * 1.6;
    ctx.save();
    ctx.translate(20, cartWob);
    // Cardboard reindeer antlers taped to front of cart!
    ctx.strokeStyle = "#c99d5e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(14, -8); ctx.lineTo(24, -15);
    ctx.moveTo(14, 8); ctx.lineTo(24, 15);
    ctx.stroke();

    // Wire basket
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-8, -13, 24, 26, 4);
    ctx.fill();
    ctx.stroke();

    // Basket grid
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -12); ctx.lineTo(0, 12);
    ctx.moveTo(8, -12); ctx.lineTo(8, 12);
    ctx.moveTo(-7, 0); ctx.lineTo(15, 0);
    ctx.stroke();

    // Carried stolen loot wobbling inside the cart!
    for (let i = 0; i < s.bag.length; i++) {
      const it = s.bag[i];
      ctx.save();
      ctx.translate(3 + (i % 2) * 3 - i * 1.5, ((i % 3) - 1) * 6 + Math.sin(s.wobble + i) * 1.4);
      ctx.rotate(-s.angle);
      ctx.font = "15px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(it.emoji, 0, 0);
      ctx.restore();
    }
    ctx.restore();

    // Broke Santa's patched bathrobe / red coat body
    ctx.fillStyle = "#e63946";
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(-3, 0, 16, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Duct-tape patch on back of coat
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(-14, -4, 8, 8);

    // Big fluffy white beard peeking out in front
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(8, 0, 10, -Math.PI * 0.6, Math.PI * 0.6);
    ctx.fill();

    // Crooked Santa hat with pom-pom
    ctx.fillStyle = "#c1121f";
    ctx.beginPath();
    ctx.moveTo(-6, -9);
    ctx.lineTo(-19, -2 + Math.sin(s.wobble) * 3);
    ctx.lineTo(-6, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(-19, -2 + Math.sin(s.wobble) * 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.fillStyle = "#fcd5ce";
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Fluffy white hat trim arc
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-2, 0, 11.2, Math.PI * 0.58, Math.PI * 1.42);
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#1a1b2e";
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Determined googly eyes
    ctx.fillStyle = "#1a1b2e";
    ctx.beginPath();
    ctx.arc(5, -4, 2.2, 0, Math.PI * 2);
    ctx.arc(5, 4, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawChaser(c) {
    const def = CHASER_DEFS[c.type];
    ctx.save();
    ctx.translate(c.x, c.y);

    // Shadow
    ctx.fillStyle = "rgba(26,27,46,0.24)";
    ctx.beginPath();
    ctx.ellipse(2, 9, c.r * 0.95, c.r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    // Red anger ring when chasing
    if (c.alerted && c.stunTimer <= 0) {
      ctx.strokeStyle = "rgba(230, 57, 70, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, c.r + 5 + Math.sin(state.time * 12) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.rotate(c.angle);
    if (c.type === "dog") {
      // Cute angry chihuahua Mr. Barkles!
      ctx.fillStyle = "#b45309";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Pointy ears
      ctx.beginPath();
      ctx.moveTo(4, -7); ctx.lineTo(9, -13); ctx.lineTo(10, -4);
      ctx.moveTo(4, 7); ctx.lineTo(9, 13); ctx.lineTo(10, 4);
      ctx.fill();
      ctx.stroke();
    } else if (c.type === "reindeer") {
      // Salty unpaid Dasher with cardboard sign & antlers!
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Antlers
      ctx.strokeStyle = "#e6c28b";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(10, -8); ctx.lineTo(22, -20);
      ctx.moveTo(10, 8); ctx.lineTo(22, 20);
      ctx.stroke();
      // Red angry nose
      ctx.fillStyle = "#ff4757";
      ctx.beginPath();
      ctx.arc(20, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Human chaser (Karen / Gary / Repo / Mall Cop)
      ctx.fillStyle = def.shirt;
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(-1, 0, c.r * 0.85, c.r * 0.92, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Head
      ctx.fillStyle = "#fde2d4";
      ctx.beginPath();
      ctx.arc(2, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Distinctive hat/curlers!
      if (c.type === "karen") {
        ctx.fillStyle = "#a855f7";
        ctx.beginPath();
        ctx.arc(-3, -7, 4.5, 0, Math.PI * 2);
        ctx.arc(-3, 7, 4.5, 0, Math.PI * 2);
        ctx.arc(-6, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (c.type === "cop") {
        ctx.fillStyle = "#1e3a8a";
        ctx.beginPath();
        ctx.arc(1, 0, 9.5, Math.PI * 0.5, Math.PI * 1.5);
        ctx.fill();
        // Flashing tiny siren on cop hat!
        ctx.fillStyle = Math.floor(state.time * 10) % 2 === 0 ? "#ff4757" : "#3b82f6";
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (c.type === "repo") {
        // Sunglasses & red tie!
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(6, -6, 4, 12);
        ctx.fillStyle = "#e63946";
        ctx.fillRect(10, -2, 6, 4);
      } else {
        // Gary's blue cap
        ctx.fillStyle = "#1d4ed8";
        ctx.beginPath();
        ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Angry eyebrows facing forward
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(7, -6); ctx.lineTo(10, -2);
      ctx.moveTo(7, 6); ctx.lineTo(10, 2);
      ctx.stroke();
    }

    ctx.restore();

    // Comic spinning stars above stunned chasers!
    if (c.stunTimer > 0) {
      for (let s = 0; s < 3; s++) {
        const a = state.time * 8 + s * (Math.PI * 2 / 3);
        ctx.font = "14px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("⭐", c.x + Math.cos(a) * 18, c.y - 26 + Math.sin(a) * 6);
      }
    } else if (c.alertFlash > 0) {
      // Big comic !
      ctx.fillStyle = "#ff4757";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 4;
      ctx.font = "900 28px Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeText("!", c.x, c.y - c.r - 16);
      ctx.fillText("!", c.x, c.y - c.r - 16);
    } else if (!c.alerted && state.mode === "playing") {
      ctx.fillStyle = "rgba(26,27,46,0.55)";
      ctx.font = "900 13px Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("z", c.x + 12, c.y - c.r - 6 + Math.sin(state.time * 2 + c.wobble) * 3);
    }
  }

  function drawProjectiles() {
    for (const p of state.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin);
      ctx.font = "22px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const icon = p.kind === "brick" ? "🧱"
        : p.kind === "fruitcake" ? "🍰"
        : p.kind === "pinkslip" ? "📄"
        : "🩴";
      ctx.fillText(icon, 0, 0);
      ctx.restore();
    }
  }

  function drawParticles() {
    for (const pt of state.particles) {
      const a = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r * (0.4 + 0.6 * a), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPopups() {
    for (const pp of state.popups) {
      const a = clamp(pp.life / pp.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, a * 1.4);
      ctx.translate(pp.x, pp.y);
      ctx.scale(pp.scale, pp.scale);
      ctx.font = "900 17px Trebuchet MS, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "#1a1b2e";
      ctx.lineWidth = 5;
      ctx.strokeText(pp.text, 0, 0);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, 0, 0);
      ctx.restore();
    }
  }

  function drawSpeechBubble(x, y, text, tint = "#fff") {
    ctx.save();
    ctx.font = "900 12px Trebuchet MS, sans-serif";
    const padX = 10;
    const tw = ctx.measureText(text).width;
    const bw = Math.max(52, tw + padX * 2);
    const bh = 24;
    const bx = x - bw / 2;
    const by = y - bh;

    ctx.fillStyle = tint;
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 9);
    ctx.fill();
    ctx.stroke();

    // Little comic pointer tail
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 1);
    ctx.lineTo(x + 5, y - 1);
    ctx.lineTo(x, y + 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#1a1b2e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, by + bh / 2 + 0.5);
    ctx.restore();
  }

  function drawSpeechBubbles() {
    if (state.santa.speech) {
      drawSpeechBubble(state.santa.x, state.santa.y - 42, state.santa.speech, "#fff8c5");
    }
    let shown = 0;
    for (const c of state.chasers) {
      if (c.speech && shown < 4) {
        drawSpeechBubble(c.x, c.y - c.r - 22, c.speech, "#ffe4ec");
        shown++;
      }
    }
  }

  function drawFallingSnow(vw, vh) {
    ctx.fillStyle = "#ffffff";
    for (const fl of state.snowflakes) {
      ctx.globalAlpha = fl.a;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Subtle crisp vignette around edges
    const vg = ctx.createRadialGradient(vw / 2, vh / 2, Math.min(vw, vh) * 0.34, vw / 2, vh / 2, Math.max(vw, vh) * 0.72);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(18, 28, 56, 0.32)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, vw, vh);
  }

  function drawEdgeArrow(vw, vh, tx, ty, color, emoji) {
    const sx = (tx - state.camera.x) * state.camera.zoom + vw / 2;
    const sy = (ty - state.camera.y) * state.camera.zoom + vh / 2;
    const pad = 54;
    if (sx > pad && sx < vw - pad && sy > pad + 40 && sy < vh - pad - 40) return;

    const ang = Math.atan2(sy - vh / 2, sx - vw / 2);
    const maxRx = vw / 2 - pad;
    const maxRy = vh / 2 - pad - 24;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const t = Math.min(
      Math.abs(cos) > 0.001 ? maxRx / Math.abs(cos) : 9999,
      Math.abs(sin) > 0.001 ? maxRy / Math.abs(sin) : 9999
    );
    const ax = vw / 2 + cos * t;
    const ay = vh / 2 + sin * t;

    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.strokeStyle = "#1a1b2e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(-10, -14);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-10, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.font = "15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, ax - cos * 16, ay - sin * 16);
  }

  function drawEdgeArrows(vw, vh) {
    const s = state.santa;
    // Always show Golden Chimney when carrying loot!
    if (s.bag.length > 0) {
      const dz = world.dropZones[state.activeDropIdx];
      drawEdgeArrow(vw, vh, dz.x, dz.y, "#ffe066", "🎁");
    } else if (state.loot.length > 0) {
      let nearest = state.loot[0];
      let bestD = Infinity;
      for (const l of state.loot) {
        const d = dist(s.x, s.y, l.x, l.y);
        if (d < bestD) { bestD = d; nearest = l; }
      }
      drawEdgeArrow(vw, vh, nearest.x, nearest.y, "#38bdf8", nearest.emoji);
    }
  }

  // ==================== HUD & UI ====================
  function updateHUD() {
    const s = state.santa;
    const heatInt = Math.min(5, Math.max(0, Math.round(state.heat)));
    heatStarsEl.textContent = "⭐".repeat(heatInt) + "☆".repeat(5 - heatInt);
    heatTitleEl.textContent = HEAT_TITLES[heatInt];

    dignityHeartsEl.textContent =
      "❤️".repeat(Math.max(0, s.dignity)) +
      "🖤".repeat(Math.max(0, state.mods.maxDignity - s.dignity));

    shiftNumEl.textContent = state.shift;
    quotaTextEl.textContent = `${state.deliveredThisShift} / ${state.quota}`;
    quotaBarEl.style.width = `${clamp((state.deliveredThisShift / state.quota) * 100, 0, 100)}%`;

    if (state.combo >= 2) {
      comboBadgeEl.classList.remove("hidden");
      comboMultEl.textContent = `x${Math.min(1 + Math.floor(state.combo / 2), 6)}`;
    } else {
      comboBadgeEl.classList.add("hidden");
    }

    const chasing = state.chasers.filter((c) => c.alerted).length;
    chaserCountEl.textContent = chasing;
    scoreValEl.textContent = state.score.toLocaleString();

    bagCountEl.textContent = s.bag.length;
    bagMaxEl.textContent = state.mods.bagMax;
    chipBagEl.classList.toggle("active-glow", s.bag.length >= state.mods.bagMax);

    const maxSlideCd = 1.6 * state.mods.slideCdMult;
    const cdFrac = clamp(s.slideCd / maxSlideCd, 0, 1);
    dashCdEl.style.transform = `scaleX(${cdFrac})`;
    dashStatusEl.textContent = cdFrac > 0 ? `${s.slideCd.toFixed(1)}s` : "SLIDE";
    chipDashEl.classList.toggle("active-glow", s.slideTimer > 0);

    ammoCountEl.textContent = s.ammo;
    chipThrowEl.classList.toggle("empty", s.ammo <= 0);

    ramenCountEl.textContent = s.ramen;
    chipRamenEl.classList.toggle("empty", s.ramen <= 0);
    chipRamenEl.classList.toggle("active-glow", s.ramenTimer > 0);
  }

  function renderMugshot() {
    const mc = document.getElementById("mugshot-canvas");
    const m = mc.getContext("2d");
    const w = mc.width, h = mc.height;

    // Height chart background
    m.fillStyle = "#e8eef7";
    m.fillRect(0, 0, w, h);
    m.strokeStyle = "#94a3b8";
    m.lineWidth = 1.5;
    m.font = "bold 9px monospace";
    m.fillStyle = "#64748b";
    for (let y = 24; y < h - 40; y += 22) {
      m.beginPath(); m.moveTo(0, y); m.lineTo(w, y); m.stroke();
      const ft = Math.floor((h - y) / 26);
      m.fillText(`${ft}'${((y * 3) % 12)}"`, 4, y - 3);
    }

    // Faded red jacket shoulders
    m.fillStyle = "#e63946";
    m.strokeStyle = "#1a1b2e";
    m.lineWidth = 3.5;
    m.beginPath();
    m.roundRect(22, 118, 136, 90, 32);
    m.fill(); m.stroke();

    // Head
    m.fillStyle = "#fcd5ce";
    m.beginPath();
    m.arc(90, 88, 36, 0, Math.PI * 2);
    m.fill(); m.stroke();

    // Fluffy crooked beard
    m.fillStyle = "#fff";
    m.beginPath();
    m.moveTo(56, 92);
    m.quadraticCurveTo(90, 150, 124, 92);
    m.quadraticCurveTo(90, 108, 56, 92);
    m.fill(); m.stroke();

    // Silly guilty eyes + bandage
    m.fillStyle = "#1a1b2e";
    m.beginPath();
    m.arc(76, 80, 4, 0, Math.PI * 2);
    m.arc(104, 82, 4, 0, Math.PI * 2);
    m.fill();
    // Little X bandage on cheek
    m.fillStyle = "#f3d5a5";
    m.save();
    m.translate(110, 96);
    m.rotate(-0.35);
    m.fillRect(-9, -4, 18, 8);
    m.strokeRect(-9, -4, 18, 8);
    m.restore();

    // Rosy nose
    m.fillStyle = "#ff758f";
    m.beginPath();
    m.arc(90, 91, 6, 0, Math.PI * 2);
    m.fill();

    // Crooked Santa hat
    m.fillStyle = "#c1121f";
    m.beginPath();
    m.moveTo(50, 68);
    m.quadraticCurveTo(90, 10, 148, 52);
    m.lineTo(126, 68);
    m.closePath();
    m.fill(); m.stroke();

    m.fillStyle = "#fff";
    m.beginPath();
    m.roundRect(48, 58, 84, 16, 8);
    m.fill(); m.stroke();
    m.beginPath();
    m.arc(149, 54, 10, 0, Math.PI * 2);
    m.fill(); m.stroke();

    // Mugshot placard
    m.fillStyle = "#1a1b2e";
    m.fillRect(30, 138, 120, 48);
    m.strokeStyle = "#fff";
    m.lineWidth = 2;
    m.strokeRect(34, 142, 112, 40);
    m.fillStyle = "#ffe066";
    m.font = "900 10px monospace";
    m.textAlign = "center";
    m.fillText("CASE #HO-404", 90, 158);
    m.fillStyle = "#fff";
    m.font = "900 12px monospace";
    m.fillText("INDIE SANTA", 90, 174);
  }

  function triggerGameOver() {
    state.mode = "gameover";
    window.sound.stopMusic();
    window.sound.gameOver();

    if (state.score > bestScore) {
      bestScore = state.score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }

    const lawsuit = (4200 + state.deliveredTotal * 1340 + Math.floor(Math.random() * 999)).toLocaleString();
    document.getElementById("go-score").textContent = state.score.toLocaleString();
    document.getElementById("go-delivered").textContent = state.deliveredTotal;
    document.getElementById("go-shift").textContent = state.shift;
    document.getElementById("go-combo").textContent = `x${Math.min(1 + Math.floor(state.maxCombo / 2), 6)}`;
    document.getElementById("go-lawsuit").textContent = `$${lawsuit}.99`;
    document.getElementById("go-caught-by").textContent = `Tackled by: ${state.lastCaughtBy}`;
    document.getElementById("nd-quote").textContent = `"${state.lastCaughtQuote}"`;
    document.getElementById("nd-title").textContent = pick([
      "BEARDED CART MAN APPREHENDED!",
      "EX-CEO OF CHRISTMAS DETAINED!",
      "NO MORE LAWN FLAMINGO HEISTS!",
      "LOCAL SANTA BANNED FROM CUL-DE-SAC!",
    ]);
    bestScoreStartEl.textContent = bestScore.toLocaleString();
    bestScoreGoEl.textContent = bestScore.toLocaleString();

    renderMugshot();
    hud.classList.add("hidden");
    gameoverOverlay.classList.remove("hidden");
  }

  function startGame() {
    window.sound.ensure();
    state = newState("playing");
    populateShift(1);
    startOverlay.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");
    upgradeOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    hud.classList.remove("hidden");
    window.sound.startMusic();
    updateHUD();
  }

  function setPaused(paused) {
    if (paused && state.mode === "playing") {
      state.mode = "paused";
      pauseOverlay.classList.remove("hidden");
    } else if (!paused && state.mode === "paused") {
      state.mode = "playing";
      pauseOverlay.classList.add("hidden");
    }
  }

  function toggleMute() {
    const m = window.sound.toggleMute();
    muteBtn.textContent = m ? "🔇" : "🔊";
  }

  // Wire buttons
  startBtn.addEventListener("click", startGame);
  retryBtn.addEventListener("click", startGame);
  resumeBtn.addEventListener("click", () => setPaused(false));
  restartPauseBtn.addEventListener("click", startGame);
  muteBtn.addEventListener("click", toggleMute);
  pauseBtn.addEventListener("click", () => {
    if (state.mode === "playing") setPaused(true);
    else if (state.mode === "paused") setPaused(false);
  });

  // Boot live attract background!
  state = newState("attract");
  populateShift(1);
  // Make background chase immediately hilarious
  state.chasers.forEach((c, idx) => {
    c.alerted = true;
    if (idx === 0) chaserSay(c, "MY FLAMINGO!", 3.2);
    if (idx === 1) chaserSay(c, "MY TOASTER!", 3.6);
  });
  santaSay("Who needs corporate funding?!", 4.0);

  function loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
