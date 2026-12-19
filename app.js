(() => {
  "use strict";

  const canvas = document.getElementById("scene");
  const ctx = canvas.getContext("2d");

  // Elements
  const audioPlayer = document.getElementById("audioPlayer");
  const audioFileInput = document.getElementById("audioFileInput");
  const greetingEl = document.getElementById("greeting");
  const greetingTextEl = document.getElementById("greetingText");
  const statusDot = document.getElementById("statusDot");
  const btnReplay = document.getElementById("btnReplay");
  const btnPause = document.getElementById("btnPause");
  const btnMusic = document.getElementById("btnMusic");
  const btnRecord = document.getElementById("btnRecord");
  const recordLabel = document.getElementById("recordLabel");
  const btnSnapshot = document.getElementById("btnSnapshot");
  const btnPanel = document.getElementById("btnPanel");
  const btnClosePanel = document.getElementById("btnClosePanel");
  const btnChooseAudio = document.getElementById("btnChooseAudio");
  const trackNameEl = document.getElementById("trackName");
  const panel = document.getElementById("panel");
  const densityRange = document.getElementById("densityRange");
  const densityVal = document.getElementById("densityVal");
  const speedRange = document.getElementById("speedRange");
  const speedVal = document.getElementById("speedVal");
  const glowRange = document.getElementById("glowRange");
  const glowVal = document.getElementById("glowVal");
  const volumeRange = document.getElementById("volumeRange");
  const volumeVal = document.getElementById("volumeVal");
  const toggleAudioReact = document.getElementById("toggleAudioReact");
  const toggleSnow = document.getElementById("toggleSnow");
  const toggleTwinkle = document.getElementById("toggleTwinkle");
  const toggleGreeting = document.getElementById("toggleGreeting");
  const greetingInput = document.getElementById("greetingInput");
  const btnShare = document.getElementById("btnShare");
  const btnResetView = document.getElementById("btnResetView");
  const toastEl = document.getElementById("toast");

  // Gift modal elements
  const giftModal = document.getElementById("giftModal");
  const btnCloseModal = document.getElementById("btnCloseModal");
  const giftIcon = document.getElementById("giftIcon");
  const giftTitle = document.getElementById("giftTitle");
  const giftMessage = document.getElementById("giftMessage");
  const giftEditInput = document.getElementById("giftEditInput");
  const btnSaveGiftMsg = document.getElementById("btnSaveGiftMsg");

  // Default secret messages for each of the 6 gift boxes
  const DEFAULT_GIFT_MESSAGES = [
    "Chúc bạn một mùa Giáng sinh an lành, ấm áp bên gia đình và những người thương yêu nhất! 🎄",
    "Mong rằng mọi điều ước nhỏ bé của bạn trong đêm Noel đều sẽ trở thành hiện thực. ✨",
    "Cảm ơn vì đã luôn đồng hành cùng nhau suốt năm qua. Giáng sinh vui vẻ nhé! 💛",
    "Chúc năm mới thật nhiều sức khỏe, bình an, tiền vào như nước và luôn mỉm cười thật tươi! 🌟",
    "Dù ngoài trời có lạnh đến đâu, mong tim bạn luôn ấm áp như ánh đèn cây thông Noel này. 🔥",
    "Món quà bí mật lớn nhất chính là niềm vui và hạnh phúc mỗi ngày — Merry Christmas! 🎁",
  ];

  const GIFT_ICONS = ["🎁", "🎀", "🧸", "🌟", "🎄", "💌"];
  const STORAGE_KEY_GIFTS = "ascii_xmas_gift_messages_v1";

  function loadGiftMessages() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_GIFTS));
      if (Array.isArray(saved) && saved.length === 6) return saved;
    } catch {}
    return [...DEFAULT_GIFT_MESSAGES];
  }

  let giftMessages = loadGiftMessages();
  let activeGiftIdx = 0;

  // App state
  const state = {
    model: "tree", // 'tree' | 'snowman' | 'heart'
    theme: "classic",
    charset: "classic",
    density: 3, // 1=Mịn, 2=Rất nét, 3=Siêu thực (default), 4=Pixel Thực 4K
    speed: 1.0,
    glow: 0.65,
    volume: 0.75,
    audioReact: true,
    snow: true,
    twinkle: true,
    showGreeting: true,
    greeting: "Merry Christmas",
    paused: false,
    rotY: 0,
    rotX: 0.14,
    zoom: 1.0,
    targetZoom: 1.0,
    introTime: 0,
    clock: 0,
  };

  const CHARSETS = {
    classic: ".,-~:;=!*#$@",
    blocks: " ░▒▓█",
    dots: " .·•+*#@",
    binary: "01",
  };

  const THEMES = {
    classic: {
      bgTop: "#06101f",
      bgBottom: "#000000",
      treeBase: [34, 178, 70],
      treeTip: [88, 236, 122],
      snow: [204, 228, 248],
      garland: [242, 56, 56],
      star: [255, 220, 68],
      trunk: [130, 82, 46],
      heart: [244, 52, 92],
      heartTip: [255, 138, 174],
      scarf: [236, 52, 62],
      carrot: [255, 138, 32],
      hat: [58, 66, 86],
      coal: [28, 32, 42],
      ornaments: [
        [255, 72, 72],
        [255, 214, 62],
        [68, 172, 255],
        [104, 242, 245],
        [255, 118, 200],
        [242, 246, 255],
      ],
      gifts: [
        { body: [42, 108, 240], ribbon: [255, 210, 70] },
        { body: [224, 52, 58], ribbon: [255, 225, 110] },
        { body: [132, 72, 226], ribbon: [255, 238, 180] },
        { body: [28, 172, 120], ribbon: [255, 76, 86] },
        { body: [238, 134, 40], ribbon: [255, 245, 210] },
        { body: [56, 178, 218], ribbon: [255, 255, 255] },
      ],
      greetingColor: "#fef08a",
    },
    gold: {
      bgTop: "#140e04",
      bgBottom: "#020100",
      treeBase: [168, 132, 48],
      treeTip: [255, 220, 112],
      snow: [248, 234, 204],
      garland: [255, 92, 64],
      star: [255, 245, 170],
      trunk: [110, 72, 38],
      heart: [255, 188, 56],
      heartTip: [255, 242, 168],
      scarf: [212, 68, 48],
      carrot: [255, 152, 42],
      hat: [72, 58, 38],
      coal: [42, 32, 24],
      ornaments: [
        [255, 240, 160],
        [255, 168, 60],
        [255, 86, 86],
        [255, 255, 255],
      ],
      gifts: [
        { body: [188, 136, 38], ribbon: [255, 245, 195] },
        { body: [158, 42, 38], ribbon: [255, 214, 102] },
        { body: [64, 56, 48], ribbon: [255, 214, 96] },
        { body: [198, 92, 40], ribbon: [255, 244, 205] },
        { body: [122, 92, 42], ribbon: [255, 230, 150] },
        { body: [214, 166, 62], ribbon: [148, 36, 32] },
      ],
      greetingColor: "#fde68a",
    },
    ice: {
      bgTop: "#041628",
      bgBottom: "#01040a",
      treeBase: [72, 168, 218],
      treeTip: [196, 242, 255],
      snow: [224, 244, 255],
      garland: [130, 218, 255],
      star: [255, 255, 255],
      trunk: [88, 108, 132],
      heart: [84, 202, 255],
      heartTip: [226, 248, 255],
      scarf: [66, 158, 248],
      carrot: [255, 168, 92],
      hat: [58, 86, 128],
      coal: [28, 42, 62],
      ornaments: [
        [255, 255, 255],
        [110, 231, 255],
        [165, 180, 252],
        [96, 165, 250],
      ],
      gifts: [
        { body: [56, 132, 235], ribbon: [240, 250, 255] },
        { body: [110, 100, 230], ribbon: [180, 240, 255] },
        { body: [42, 178, 202], ribbon: [255, 255, 255] },
        { body: [148, 163, 184], ribbon: [125, 211, 252] },
        { body: [37, 99, 235], ribbon: [199, 234, 255] },
        { body: [99, 102, 241], ribbon: [244, 248, 255] },
      ],
      greetingColor: "#bae6fd",
    },
    neon: {
      bgTop: "#130424",
      bgBottom: "#030008",
      treeBase: [0, 214, 152],
      treeTip: [92, 255, 224],
      snow: [196, 178, 255],
      garland: [255, 58, 198],
      star: [255, 244, 72],
      trunk: [146, 72, 196],
      heart: [255, 56, 190],
      heartTip: [88, 248, 255],
      scarf: [255, 56, 198],
      carrot: [255, 212, 48],
      hat: [92, 42, 168],
      coal: [28, 16, 48],
      ornaments: [
        [255, 64, 196],
        [56, 248, 255],
        [255, 238, 64],
        [168, 85, 247],
        [74, 222, 128],
      ],
      gifts: [
        { body: [236, 56, 168], ribbon: [80, 250, 255] },
        { body: [132, 58, 242], ribbon: [255, 238, 72] },
        { body: [16, 192, 220], ribbon: [255, 84, 196] },
        { body: [20, 214, 148], ribbon: [255, 245, 110] },
        { body: [244, 114, 54], ribbon: [108, 250, 255] },
        { body: [192, 68, 255], ribbon: [255, 255, 255] },
      ],
      greetingColor: "#f0abfc",
    },
  };

  // Load state from URL params
  function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("model") && ["tree", "snowman", "heart"].includes(params.get("model"))) {
      state.model = params.get("model");
    }
    if (params.has("theme") && THEMES[params.get("theme")]) {
      state.theme = params.get("theme");
    }
    if (params.has("charset") && CHARSETS[params.get("charset")]) {
      state.charset = params.get("charset");
    }
    if (params.has("msg")) {
      state.greeting = params.get("msg").slice(0, 48);
    }
    if (params.has("snow")) {
      state.snow = params.get("snow") !== "0";
    }
  }

  // Deterministic PRNG
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Geometry storage
  let points = [];
  let giftAnchors = []; // 3D center of each gift box for click hit-testing
  let giftScreenPos = []; // updated each frame: { idx, x, y, z, radiusPx }
  let bgStars = [];
  let snowflakes = [];

  const GROUND_Y = -1.08;
  const TREE_BOTTOM_Y = -0.9;
  const TREE_TOP_Y = 1.24;
  const TREE_H = TREE_TOP_Y - TREE_BOTTOM_Y;

  function addGifts(mult, rand) {
    giftAnchors = [];
    const giftSpecs = [
      { angle: 0.38, dist: 1.06, sx: 0.32, sy: 0.25, sz: 0.28, rot: 0.28, idx: 0 },
      { angle: 1.48, dist: 1.10, sx: 0.28, sy: 0.30, sz: 0.28, rot: -0.35, idx: 1 },
      { angle: 2.52, dist: 1.04, sx: 0.30, sy: 0.22, sz: 0.26, rot: 0.55, idx: 2 },
      { angle: 3.55, dist: 1.08, sx: 0.26, sy: 0.28, sz: 0.26, rot: -0.18, idx: 3 },
      { angle: 4.62, dist: 1.04, sx: 0.34, sy: 0.24, sz: 0.28, rot: 0.42, idx: 4 },
      { angle: 5.56, dist: 1.10, sx: 0.28, sy: 0.26, sz: 0.26, rot: -0.42, idx: 5 },
    ];

    giftSpecs.forEach((g, gi) => {
      const cx = Math.cos(g.angle) * g.dist;
      const cz = Math.sin(g.angle) * g.dist;
      const cy = GROUND_Y + g.sy * 0.5 - 0.01;
      giftAnchors.push({ x: cx, y: cy, z: cz, r: Math.max(g.sx, g.sy, g.sz) * 0.65, idx: g.idx });

      const cosR = Math.cos(g.rot);
      const sinR = Math.sin(g.rot);
      const step = Math.max(7, Math.round(11 * mult));

      const faces = [
        { u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, 1] },
        { u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, -1] },
        { u: [0, 0, 1], v: [0, 1, 0], n: [1, 0, 0] },
        { u: [0, 0, 1], v: [0, 1, 0], n: [-1, 0, 0] },
        { u: [1, 0, 0], v: [0, 0, 1], n: [0, 1, 0] },
      ];

      faces.forEach((f) => {
        for (let iu = 0; iu <= step; iu++) {
          const fu = iu / step - 0.5;
          for (let iv = 0; iv <= step; iv++) {
            const fv = iv / step - 0.5;
            const lx = (f.n[0] * 0.5 + f.u[0] * fu + f.v[0] * fv) * g.sx;
            const ly = (f.n[1] * 0.5 + f.u[1] * fu + f.v[1] * fv) * g.sy;
            const lz = (f.n[2] * 0.5 + f.u[2] * fu + f.v[2] * fv) * g.sz;

            const isRibbon =
              (f.n[1] === 0 && Math.abs(fu) < 0.12) ||
              (f.n[1] !== 0 && (Math.abs(fu) < 0.12 || Math.abs(fv) < 0.12)) ||
              (f.n[1] === 0 && Math.abs(fv) < 0.12);

            const rx = lx * cosR - lz * sinR;
            const rz = lx * sinR + lz * cosR;
            const rnx = f.n[0] * cosR - f.n[2] * sinR;
            const rnz = f.n[0] * sinR + f.n[2] * cosR;

            points.push({
              x: cx + rx,
              y: cy + ly,
              z: cz + rz,
              nx: rnx,
              ny: f.n[1],
              nz: rnz,
              kind: isRibbon ? "ribbon" : "gift",
              sub: g.idx,
              phase: rand() * Math.PI * 2,
              tNorm: gi / giftSpecs.length,
            });
          }
        }
      });

      // Bow knot on top
      for (let b = 0; b < 22; b++) {
        const ba = (b / 22) * Math.PI * 2;
        const br = 0.06;
        points.push({
          x: cx + Math.cos(ba) * br,
          y: GROUND_Y + g.sy + 0.03 + Math.abs(Math.sin(ba)) * 0.028,
          z: cz + Math.sin(ba) * br * 0.55,
          nx: Math.cos(ba),
          ny: 0.72,
          nz: Math.sin(ba),
          kind: "ribbon",
          sub: g.idx,
          phase: rand() * Math.PI * 2,
          tNorm: gi / giftSpecs.length,
        });
      }
    });
  }

  function addSnowBase(mult, rand, radiusMax = 1.52) {
    const baseRings = Math.round(28 * mult);
    for (let i = 1; i <= baseRings; i++) {
      const u = i / baseRings;
      const r = u * radiusMax;
      const count = Math.max(18, Math.round(r * 78 * mult));
      for (let j = 0; j < count; j++) {
        const a = (j / count) * Math.PI * 2 + (rand() - 0.5) * 0.06;
        const wave = 0.02 * Math.sin(a * 5) * u + (rand() - 0.5) * 0.008;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        points.push({
          x,
          y: GROUND_Y + wave - u * 0.04,
          z,
          nx: Math.cos(a) * 0.14,
          ny: 0.99,
          nz: Math.sin(a) * 0.14,
          kind: "base",
          sub: u,
          phase: rand() * Math.PI * 2,
          tNorm: u,
        });
      }
    }
  }

  function addSphere(cx, cy, cz, radius, latSteps, lonSteps, kind, sub, rand, tNorm = 0) {
    for (let la = 0; la <= latSteps; la++) {
      const theta = (la / latSteps) * Math.PI;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      for (let lo = 0; lo < lonSteps; lo++) {
        const phi = (lo / lonSteps) * Math.PI * 2;
        const sx = sinT * Math.cos(phi);
        const sy = cosT;
        const sz = sinT * Math.sin(phi);
        points.push({
          x: cx + sx * radius,
          y: cy + sy * radius,
          z: cz + sz * radius,
          nx: sx,
          ny: sy,
          nz: sz,
          kind,
          sub,
          phase: rand() * Math.PI * 2,
          tNorm,
        });
      }
    }
  }

  function buildTree(mult, rand) {
    // 1. Trunk
    const trunkRows = Math.round(14 * mult);
    const trunkCols = Math.round(30 * mult);
    for (let i = 0; i < trunkRows; i++) {
      const y = GROUND_Y + (i / trunkRows) * 0.25;
      for (let j = 0; j < trunkCols; j++) {
        const a = (j / trunkCols) * Math.PI * 2;
        const r = 0.14;
        points.push({
          x: Math.cos(a) * r,
          y,
          z: Math.sin(a) * r,
          nx: Math.cos(a),
          ny: 0.08,
          nz: Math.sin(a),
          kind: "trunk",
          sub: 0,
          phase: rand() * Math.PI * 2,
          tNorm: 0.1,
        });
      }
    }

    // 2. Layered Pine Tree (high-resolution realistic drooping spruce)
    const tiers = 6;
    const treeRows = Math.round(176 * mult);
    for (let i = 0; i < treeRows; i++) {
      const v = i / (treeRows - 1);
      const y = TREE_BOTTOM_Y + v * TREE_H;
      const baseRadius = (1 - v) * 0.96 + 0.03;
      const tierPhase = (v * tiers) % 1;
      const tierFlare = v > 0.95 ? 1 : 0.72 + 0.38 * Math.pow(1 - tierPhase, 0.68);
      const rRing = baseRadius * tierFlare;
      const ringCount = Math.max(14, Math.round(rRing * 136 * mult));

      for (let j = 0; j < ringCount; j++) {
        const a = (j / ringCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
        const lobe = 1 + 0.11 * Math.sin(a * 8 + v * 12) + 0.04 * Math.cos(a * 17 - v * 20);
        // Volumetric depth: some needles recessed deeper inside for realistic shadow AO
        const depthLayer = rand() < 0.34 ? 0.78 + rand() * 0.14 : 0.94 + rand() * 0.12;
        const r = rRing * lobe * depthLayer;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const ny = 0.38 + (1 - depthLayer) * 0.25;
        const nLen = Math.hypot(x, ny, z) || 1;
        points.push({
          x,
          y: y - (tierFlare - 0.85) * 0.055 + (rand() - 0.5) * 0.018,
          z,
          nx: x / nLen,
          ny: ny / nLen,
          nz: z / nLen,
          kind: "tree",
          sub: Math.min(1, v * 0.7 + depthLayer * 0.32),
          phase: rand() * Math.PI * 2,
          tNorm: 1 - v,
        });
      }
    }

    // 3. Snowy Base
    addSnowBase(mult, rand);

    // 4. Glowing 3D Star
    const starCenterY = TREE_TOP_Y + 0.17;
    const starOuter = 0.22;
    const starInner = 0.088;
    const starSteps = Math.round(20 * mult);
    for (let p = 0; p < 10; p++) {
      const a0 = (p / 10) * Math.PI * 2 + Math.PI / 2;
      const a1 = ((p + 1) / 10) * Math.PI * 2 + Math.PI / 2;
      const r0 = p % 2 === 0 ? starOuter : starInner;
      const r1 = p % 2 === 0 ? starInner : starOuter;
      const x0 = Math.cos(a0) * r0;
      const y0 = Math.sin(a0) * r0;
      const x1 = Math.cos(a1) * r1;
      const y1 = Math.sin(a1) * r1;
      for (let s = 0; s <= starSteps; s++) {
        const t = s / starSteps;
        const ex = x0 + (x1 - x0) * t;
        const ey = y0 + (y1 - y0) * t;
        for (let k = 0; k <= 4; k++) {
          const f = k / 4;
          const depth = (1 - f) * 0.068;
          points.push({ x: ex * f, y: starCenterY + ey * f, z: depth, nx: 0, ny: 0.2, nz: 1, kind: "star", sub: 1 - f * 0.25, phase: rand() * Math.PI * 2, tNorm: 0 });
          points.push({ x: ex * f, y: starCenterY + ey * f, z: -depth, nx: 0, ny: 0.2, nz: -1, kind: "star", sub: 1 - f * 0.25, phase: rand() * Math.PI * 2, tNorm: 0 });
        }
      }
    }

    // 5. Spiral Red Garland (matches 6-tier realistic pine profile)
    const garlandSteps = Math.round(620 * mult);
    const turns = 4.6;
    for (let i = 0; i < garlandSteps; i++) {
      const t = i / (garlandSteps - 1);
      const v = 0.05 + t * 0.86;
      const y = TREE_BOTTOM_Y + v * TREE_H;
      const baseR = (1 - v) * 0.96 + 0.03;
      const tierPhase = (v * tiers) % 1;
      const tierFlare = v > 0.95 ? 1 : 0.72 + 0.38 * Math.pow(1 - tierPhase, 0.68);
      const r = baseR * tierFlare + 0.056;
      const a = t * turns * Math.PI * 2;
      const drape = -0.025 * Math.sin(t * turns * Math.PI * 4);
      for (let w = -2; w <= 2; w++) {
        points.push({
          x: Math.cos(a) * r,
          y: y + drape + w * 0.013,
          z: Math.sin(a) * r,
          nx: Math.cos(a),
          ny: 0.3,
          nz: Math.sin(a),
          kind: "garland",
          sub: t,
          phase: rand() * Math.PI * 2,
          tNorm: t,
        });
      }
    }

    // 6. Clickable Gifts
    addGifts(mult, rand);

    // 7. Spherical Ornaments
    const ornCount = 42;
    const goldenAngle = 2.3999632;
    for (let i = 0; i < ornCount; i++) {
      const v = 0.10 + (i / ornCount) * 0.80;
      const y = TREE_BOTTOM_Y + v * TREE_H;
      const baseR = (1 - v) * 0.96 + 0.03;
      const tierPhase = (v * tiers) % 1;
      const tierFlare = v > 0.95 ? 1 : 0.72 + 0.38 * Math.pow(1 - tierPhase, 0.68);
      const r = baseR * tierFlare + 0.075;
      const a = i * goldenAngle + 0.4;
      addSphere(
        Math.cos(a) * r,
        y,
        Math.sin(a) * r,
        0.068 + rand() * 0.022,
        Math.round(9 * mult),
        Math.round(16 * mult),
        "ornament",
        i % 6,
        rand,
        i / ornCount
      );
    }
  }

  function buildSnowman(mult, rand) {
    addSnowBase(mult, rand);
    addGifts(mult, rand);

    // 3 snowballs
    const ls = Math.round(18 * mult);
    const lns = Math.round(32 * mult);
    addSphere(0, -0.52, 0, 0.54, ls, lns, "snowball", 0, rand, 0.15);
    addSphere(0, 0.24, 0, 0.40, Math.round(15 * mult), Math.round(28 * mult), "snowball", 0.5, rand, 0.45);
    addSphere(0, 0.80, 0, 0.28, Math.round(13 * mult), Math.round(24 * mult), "snowball", 1.0, rand, 0.75);

    // Eyes
    addSphere(-0.10, 0.87, 0.24, 0.038, 6, 10, "coal", 0, rand, 0.85);
    addSphere(0.10, 0.87, 0.24, 0.038, 6, 10, "coal", 0, rand, 0.85);

    // Coal buttons
    [0.36, 0.21, 0.06].forEach((by, i) => {
      addSphere(0, by, 0.39 - Math.abs(by - 0.24) * 0.1, 0.04, 6, 10, "coal", 0, rand, 0.6 + i * 0.05);
    });

    // Carrot nose
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const r = (1 - t) * 0.046;
      for (let j = 0; j < 10; j++) {
        const a = (j / 10) * Math.PI * 2;
        points.push({
          x: Math.cos(a) * r,
          y: 0.79 + Math.sin(a) * r,
          z: 0.26 + t * 0.24,
          nx: Math.cos(a),
          ny: Math.sin(a),
          nz: 0.4,
          kind: "carrot",
          sub: t,
          phase: rand() * Math.PI * 2,
          tNorm: 0.82,
        });
      }
    }

    // Red scarf ring + tail
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      for (let w = -2; w <= 2; w++) {
        points.push({
          x: Math.cos(a) * 0.32,
          y: 0.54 + w * 0.025,
          z: Math.sin(a) * 0.32,
          nx: Math.cos(a),
          ny: 0.2,
          nz: Math.sin(a),
          kind: "scarf",
          sub: 0,
          phase: rand() * Math.PI * 2,
          tNorm: 0.55,
        });
      }
    }
    for (let i = 0; i < 20; i++) {
      const t = i / 19;
      for (let w = -2; w <= 2; w++) {
        points.push({
          x: 0.24 + w * 0.026 + t * 0.04,
          y: 0.52 - t * 0.38,
          z: 0.24 + t * 0.08,
          nx: 0.4,
          ny: 0.1,
          nz: 0.9,
          kind: "scarf",
          sub: t,
          phase: rand() * Math.PI * 2,
          tNorm: 0.58,
        });
      }
    }

    // Top hat (brim + cylinder + red band)
    for (let rStep = 0; rStep <= 10; rStep++) {
      const r = (rStep / 10) * 0.38;
      for (let j = 0; j < 44; j++) {
        const a = (j / 44) * Math.PI * 2;
        points.push({
          x: Math.cos(a) * r,
          y: 1.03,
          z: Math.sin(a) * r,
          nx: 0,
          ny: 1,
          nz: 0,
          kind: "hat",
          sub: 0,
          phase: rand() * Math.PI * 2,
          tNorm: 0.92,
        });
      }
    }
    for (let h = 0; h <= 16; h++) {
      const y = 1.04 + (h / 16) * 0.36;
      const isBand = h < 4;
      for (let j = 0; j < 40; j++) {
        const a = (j / 40) * Math.PI * 2;
        points.push({
          x: Math.cos(a) * 0.22,
          y,
          z: Math.sin(a) * 0.22,
          nx: Math.cos(a),
          ny: 0.1,
          nz: Math.sin(a),
          kind: isBand ? "scarf" : "hat",
          sub: 0,
          phase: rand() * Math.PI * 2,
          tNorm: 0.95,
        });
      }
    }

    // Stick arms
    [-1, 1].forEach((side) => {
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        const ax = side * (0.36 + t * 0.54);
        const ay = 0.28 + t * 0.34;
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          points.push({
            x: ax + Math.cos(a) * 0.022,
            y: ay + Math.sin(a) * 0.022,
            z: Math.sin(a) * 0.022,
            nx: 0,
            ny: 0.6,
            nz: 0.8,
            kind: "trunk",
            sub: 0,
            phase: rand() * Math.PI * 2,
            tNorm: 0.52,
          });
        }
      }
    });
  }

  function buildHeart(mult, rand) {
    giftAnchors = [];
    // Parametric 3D heart shell
    const uSteps = Math.round(78 * mult);
    const vSteps = Math.round(32 * mult);
    for (let i = 0; i < uSteps; i++) {
      const u = (i / uSteps) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(u), 3);
      const hy = 13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u);
      for (let j = 0; j < vSteps; j++) {
        const v = (j / (vSteps - 1)) * 2 - 1; // -1..1 thickness
        const shell = Math.sqrt(Math.max(0, 1 - v * v));
        const scale = 0.056;
        const x = hx * scale * (0.35 + 0.65 * shell);
        const y = (hy + 1.8) * scale * (0.35 + 0.65 * shell) + 0.14;
        const z = v * 0.42;
        const nLen = Math.hypot(x, y - 0.14, z) || 1;
        points.push({
          x,
          y,
          z,
          nx: x / nLen,
          ny: (y - 0.14) / nLen,
          nz: z / nLen,
          kind: "heart",
          sub: Math.min(1, Math.max(0, (y + 0.6) / 1.8)),
          phase: rand() * Math.PI * 2,
          tNorm: i / uSteps,
        });
      }
    }

    // Sparkling halo ring underneath
    const ringCount = Math.round(180 * mult);
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      const r = 1.0 + 0.16 * Math.sin(a * 6);
      points.push({
        x: Math.cos(a) * r,
        y: -0.92 + Math.sin(a * 4) * 0.03,
        z: Math.sin(a) * r,
        nx: Math.cos(a),
        ny: 0.8,
        nz: Math.sin(a),
        kind: "star",
        sub: 0.7,
        phase: rand() * Math.PI * 2,
        tNorm: 0.4,
      });
    }
  }

  function buildScenePoints() {
    const rand = mulberry32(20261225);
    points = [];
    // Ultra-high density so micro-pixels form solid realistic surfaces
    const mult =
      state.density === 1 ? 0.85 :
      state.density === 2 ? 1.12 :
      state.density === 3 ? 1.48 : 1.78;

    if (state.model === "tree") {
      buildTree(mult, rand);
    } else if (state.model === "snowman") {
      buildSnowman(mult, rand);
    } else {
      buildHeart(mult, rand);
    }
  }

  function buildBackground() {
    const rand = mulberry32(99117);
    bgStars = [];
    for (let i = 0; i < 140; i++) {
      bgStars.push({
        x: rand(),
        y: rand(),
        size: rand() < 0.78 ? 1 : 1.7,
        phase: rand() * Math.PI * 2,
        speed: 0.7 + rand() * 1.8,
      });
    }
    snowflakes = [];
    for (let i = 0; i < 110; i++) {
      snowflakes.push({
        x: rand(),
        y: rand(),
        speed: 0.04 + rand() * 0.08,
        drift: (rand() - 0.5) * 0.025,
        char: rand() < 0.65 ? "." : rand() < 0.88 ? "*" : "+",
        phase: rand() * Math.PI * 2,
      });
    }
  }

  // Canvas sizing (HiDPI)
  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function shadeRGB(rgb, light, boost = 0) {
    const r = Math.min(255, Math.max(0, Math.round(rgb[0] * light + boost)));
    const g = Math.min(255, Math.max(0, Math.round(rgb[1] * light + boost)));
    const b = Math.min(255, Math.max(0, Math.round(rgb[2] * light + boost)));
    return `rgb(${r},${g},${b})`;
  }

  function lerpRGB(a, b, t) {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];
  }

  // Audio player + Web Audio Analyser (Last Christmas visualizer!)
  let audioCtx = null;
  let analyser = null;
  let mediaSrc = null;
  let audioDest = null; // for recording audio into .webm
  let freqData = null;
  let musicPlaying = false;
  let beatEnergy = 0;

  audioPlayer.volume = state.volume;

  function ensureAudioGraph() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.78;
    freqData = new Uint8Array(analyser.frequencyBinCount);
    audioDest = audioCtx.createMediaStreamDestination();
    mediaSrc = audioCtx.createMediaElementSource(audioPlayer);
    mediaSrc.connect(analyser);
    analyser.connect(audioCtx.destination);
    analyser.connect(audioDest);
  }

  async function toggleMusic() {
    try {
      ensureAudioGraph();
      if (audioCtx && audioCtx.state === "suspended") {
        await audioCtx.resume();
      }
      if (!musicPlaying) {
        await audioPlayer.play();
        musicPlaying = true;
        btnMusic.classList.add("active");
        showToast(`Đang phát: ${trackNameEl.textContent} ♪`);
      } else {
        audioPlayer.pause();
        musicPlaying = false;
        beatEnergy = 0;
        btnMusic.classList.remove("active");
        showToast("Đã tạm dừng nhạc");
      }
    } catch (err) {
      showToast("Không phát được file nhạc — hãy thử chọn file .mp3/.mp4 khác.");
      console.error(err);
    }
  }

  function sampleBeat() {
    if (!musicPlaying || !analyser || !state.audioReact) {
      beatEnergy *= 0.9;
      return beatEnergy;
    }
    analyser.getByteFrequencyData(freqData);
    let bassSum = 0;
    const bins = Math.min(10, freqData.length);
    for (let i = 0; i < bins; i++) bassSum += freqData[i];
    const raw = bassSum / (bins * 255);
    beatEnergy += (raw - beatEnergy) * 0.35;
    return beatEnergy;
  }

  // Video Recorder (.webm)
  let recorder = null;
  let recordedChunks = [];
  let isRecording = false;
  let recTimer = null;
  let recSeconds = 0;

  function toggleRecording() {
    if (!isRecording) {
      if (typeof MediaRecorder === "undefined") {
        showToast("Trình duyệt không hỗ trợ quay video.");
        return;
      }
      const stream = canvas.captureStream(30);
      if (musicPlaying && audioDest) {
        audioDest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
      }
      const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      recorder = new MediaRecorder(stream, { mimeType: mime });
      recordedChunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `ascii-${state.model}-${state.theme}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showToast("Đã xuất video .webm thành công!");
      };
      // Restart build-up so the recorded video looks awesome!
      state.introTime = 0;
      state.paused = false;
      btnPause.innerHTML = "⏸ <span>Tạm dừng</span>";
      recorder.start();
      isRecording = true;
      recSeconds = 0;
      btnRecord.classList.add("recording");
      recordLabel.textContent = "Dừng 0s";
      recTimer = setInterval(() => {
        recSeconds++;
        recordLabel.textContent = `Dừng ${recSeconds}s`;
      }, 1000);
      showToast("Đang quay video dựng hình...");
    } else {
      isRecording = false;
      clearInterval(recTimer);
      btnRecord.classList.remove("recording");
      recordLabel.textContent = "Quay video";
      if (recorder && recorder.state !== "inactive") recorder.stop();
    }
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  // Gift Modal helpers
  function openGiftModal(idx) {
    activeGiftIdx = idx;
    giftIcon.textContent = GIFT_ICONS[idx % GIFT_ICONS.length];
    giftTitle.textContent = `Hộp quà bí mật #${idx + 1}`;
    giftMessage.textContent = giftMessages[idx];
    giftEditInput.value = giftMessages[idx];
    giftModal.classList.remove("hidden");
  }

  function closeGiftModal() {
    giftModal.classList.add("hidden");
  }

  // Main render loop
  let lastTs = performance.now();

  function render(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    state.clock += dt;
    if (!state.paused) {
      state.introTime += dt;
      state.rotY += dt * 0.52 * state.speed;
    }
    state.zoom += (state.targetZoom - state.zoom) * 0.14;

    const beat = sampleBeat();
    const beatPulse = state.audioReact ? 1 + beat * 0.08 : 1;
    statusDot.style.transform = `scale(${1 + beat * 0.7})`;

    const theme = THEMES[state.theme];
    const charset = CHARSETS[state.charset];

    // Background
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.46,
      20,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.72
    );
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Snow & Stars
    if (state.snow) {
      for (const s of bgStars) {
        const twinkle = 0.32 + 0.68 * Math.abs(Math.sin(state.clock * s.speed + s.phase));
        ctx.fillStyle = `rgba(226, 240, 255, ${Math.min(1, twinkle * (0.72 + beat * 0.45))})`;
        ctx.fillRect(s.x * width, s.y * height, s.size, s.size);
      }
      ctx.font = `10px "Cascadia Code", Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const f of snowflakes) {
        if (!state.paused) {
          f.y = (f.y + f.speed * (1 + beat * 0.5) * dt) % 1.04;
          f.x = (f.x + (f.drift + Math.sin(state.clock + f.phase) * 0.01) * dt + 1) % 1;
        }
        const alpha = 0.24 + 0.48 * Math.abs(Math.sin(state.clock * 1.4 + f.phase));
        ctx.fillStyle = `rgba(218, 238, 255, ${alpha})`;
        ctx.fillText(f.char, f.x * width, f.y * height);
      }
    }

    // Ultra-fine pixel / ASCII cell sizes
    const charW =
      state.density === 1 ? 5.4 :
      state.density === 2 ? 4.0 :
      state.density === 3 ? 2.9 : 2.1;
    const charH =
      state.density === 1 ? 7.2 :
      state.density === 2 ? 5.3 :
      state.density === 3 ? 3.8 : 2.1;
    const useMicroPixel = state.density >= 3; // Level 3 & 4 render razor-sharp micro-pixels at 60 FPS
    const cols = Math.max(80, Math.floor(width / charW));
    const rows = Math.max(50, Math.floor(height / charH));
    const size = cols * rows;

    const zBuf = new Float32Array(size);
    zBuf.fill(-Infinity);
    const charBuf = new Uint16Array(size);
    const colorBuf = new Array(size);
    const glowBuf = new Uint8Array(size);

    const cosY = Math.cos(state.rotY);
    const sinY = Math.sin(state.rotY);
    const cosX = Math.cos(state.rotX);
    const sinX = Math.sin(state.rotX);

    const lx = 0.48;
    const ly = 0.56;
    const lz = 0.67;

    const camDist = 4.6;
    const scaleBase =
      Math.min(width / (charW * 2.15), height / (charH * 1.6)) *
      0.92 *
      state.zoom *
      (state.model === "heart" ? beatPulse * 1.05 : 1);
    const cx = cols * 0.5;
    const cy = rows * 0.49;

    // Update gift box screen hit-areas
    giftScreenPos = [];
    for (const g of giftAnchors) {
      const gx1 = g.x * cosY + g.z * sinY;
      const gz1 = -g.x * sinY + g.z * cosY;
      const gy2 = g.y * cosX - gz1 * sinX;
      const gz2 = g.y * sinX + gz1 * cosX;
      const invZ = 1 / (camDist - gz2);
      const px = (cx + gx1 * invZ * scaleBase * (charH / charW) * 1.38) * charW;
      const py = (cy - gy2 * invZ * scaleBase * 1.38) * charH;
      const radiusPx = g.r * invZ * scaleBase * 1.38 * charH * 1.25;
      giftScreenPos.push({ idx: g.idx, x: px, y: py, z: gz2, radiusPx });
    }

    // Build-up timings
    const t = state.introTime;
    const treeProg = Math.min(1, t / 2.2);
    const baseProg = Math.min(1, Math.max(0, (t - 1.5) / 1.1));
    const starProg = Math.min(1, Math.max(0, (t - 2.4) / 0.55));
    const giftProg = Math.min(1, Math.max(0, (t - 2.8) / 1.8));
    const garlandProg = Math.min(1, Math.max(0, (t - 3.3) / 1.8));
    const ornProg = Math.min(1, Math.max(0, (t - 4.4) / 1.8));
    const generalProg = Math.min(1, t / 2.8);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];

      if (state.model === "tree") {
        if (p.kind === "tree" && p.tNorm > treeProg) continue;
        if (p.kind === "trunk" && treeProg < 0.85) continue;
        if (p.kind === "base" && p.tNorm > baseProg) continue;
        if (p.kind === "star" && starProg <= 0.01) continue;
        if ((p.kind === "gift" || p.kind === "ribbon") && p.tNorm > giftProg) continue;
        if (p.kind === "garland" && p.tNorm > garlandProg) continue;
        if (p.kind === "ornament" && p.tNorm > ornProg) continue;
      } else {
        if (p.tNorm > generalProg) continue;
      }

      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const invZ = 1 / (camDist - z2);
      const projX = Math.round(cx + x1 * invZ * scaleBase * (charH / charW) * 1.38);
      const projY = Math.round(cy - y2 * invZ * scaleBase * 1.38);

      if (projX < 0 || projX >= cols || projY < 0 || projY >= rows) continue;
      const idx = projY * cols + projX;
      if (z2 <= zBuf[idx]) continue;
      zBuf[idx] = z2;

      const nx1 = p.nx * cosY + p.nz * sinY;
      const nz1 = -p.nx * sinY + p.nz * cosY;
      const ny2 = p.ny * cosX - nz1 * sinX;
      const nz2 = p.ny * sinX + nz1 * cosX;

      let ndl = nx1 * lx + ny2 * ly + nz2 * lz;
      ndl = Math.max(0.16, Math.min(1, ndl * 0.88 + 0.32));

      // Specular highlight for realistic glossy baubles, star, and ribbons
      const hx = lx;
      const hy = ly;
      const hz = lz + 1.0;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const ndh = Math.max(0, (nx1 * hx + ny2 * hy + nz2 * hz) / hLen);
      const spec = Math.pow(ndh, 24);

      let color;
      let bright = ndl;
      let isGlow = 0;
      const beatBoost = beat * 0.55;

      if (p.kind === "tree") {
        const baseC = lerpRGB(theme.treeBase, theme.treeTip, p.sub);
        if (state.twinkle && Math.sin(state.clock * 4.5 + p.phase * 13) > 0.992 - beat * 0.015) {
          color = "rgb(255,248,200)";
          bright = 1.0;
          isGlow = 1;
        } else {
          color = shadeRGB(baseC, bright * (1.04 + beat * 0.16));
        }
      } else if (p.kind === "snowball") {
        color = shadeRGB(theme.snow, bright * 1.04);
      } else if (p.kind === "coal") {
        color = shadeRGB(theme.coal, 0.9, 12);
        bright = 0.9;
      } else if (p.kind === "carrot") {
        color = shadeRGB(theme.carrot, bright * 1.2, 16);
      } else if (p.kind === "scarf") {
        color = shadeRGB(theme.scarf, bright * (1.15 + beat * 0.25), 14);
        isGlow = beat > 0.38 ? 1 : 0;
      } else if (p.kind === "hat") {
        color = shadeRGB(theme.hat, bright * 0.95);
      } else if (p.kind === "heart") {
        const hc = lerpRGB(theme.heart, theme.heartTip, p.sub);
        color = shadeRGB(hc, Math.min(1.3, bright * (1.1 + beatBoost)), 18 + beat * 35);
        bright = Math.min(1, bright * (1.08 + beat * 0.3));
        if (p.sub > 0.72 || beat > 0.45) isGlow = 1;
      } else if (p.kind === "trunk") {
        color = shadeRGB(theme.trunk, bright * 0.92);
      } else if (p.kind === "base") {
        const shimmer = state.twinkle ? 0.86 + 0.14 * Math.sin(state.clock * 2.1 + p.phase) : 0.9;
        color = shadeRGB(theme.snow, bright * shimmer);
      } else if (p.kind === "star") {
        const pulse = 0.86 + 0.22 * Math.sin(state.clock * 4.2 + p.phase * 0.5) + beatBoost;
        color = shadeRGB(theme.star, Math.min(1.28, pulse), 26);
        bright = 1.0;
        isGlow = 1;
      } else if (p.kind === "garland") {
        const pulse = state.twinkle ? 0.92 + 0.18 * Math.sin(state.clock * 3.5 + p.sub * 16) + beatBoost * 0.6 : 1;
        color = shadeRGB(theme.garland, Math.min(1.22, bright * 1.16 * pulse), 18);
        bright = Math.min(1, bright * 1.16);
      } else if (p.kind === "gift") {
        const g = theme.gifts[p.sub % theme.gifts.length];
        color = shadeRGB(g.body, bright * 1.1);
      } else if (p.kind === "ribbon") {
        const g = theme.gifts[p.sub % theme.gifts.length];
        color = shadeRGB(g.ribbon, Math.min(1.2, bright * (1.24 + beat * 0.2)), 14);
        bright = Math.min(1, bright * 1.2);
      } else {
        const oc = theme.ornaments[p.sub % theme.ornaments.length];
        const tw = state.twinkle
          ? 0.72 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(state.clock * 3.6 + p.phase), 2) + beatBoost
          : 1 + beatBoost;
        const specBoost = spec * 155;
        color = shadeRGB(oc, Math.min(1.28, bright * 1.18 * tw), (tw > 1.05 ? 32 : 6) + specBoost);
        bright = Math.min(1, bright * 1.15 * tw + spec * 0.6);
        if (tw > 1.02 || spec > 0.38) isGlow = 1;
      }

      const cIdx = Math.min(
        charset.length - 1,
        Math.max(0, Math.floor(bright * (charset.length - 1)))
      );
      charBuf[idx] = cIdx + 1;
      colorBuf[idx] = color;
      glowBuf[idx] = isGlow;
    }

    // Volumetric soft golden halo behind the star (tree model)
    if (state.model === "tree" && starProg > 0.1) {
      const sInv = 1 / (camDist - (0));
      const sx = (cx) * charW;
      const sy = (cy - (TREE_TOP_Y + 0.17) * sInv * scaleBase * 1.38) * charH;
      const haloR = (42 + beat * 28) * state.zoom;
      const halo = ctx.createRadialGradient(sx, sy, 2, sx, sy, haloR);
      halo.addColorStop(0, "rgba(255, 224, 96, 0.38)");
      halo.addColorStop(0.45, "rgba(255, 198, 60, 0.12)");
      halo.addColorStop(1, "rgba(255, 180, 40, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(sx - haloR, sy - haloR, haloR * 2, haloR * 2);
    }

    if (useMicroPixel) {
      // Ultra-sharp micro-pixel renderer (60 FPS even at 4K density!)
      const pw = state.density === 4 ? Math.max(1.6, charW * 0.96) : Math.max(1.8, charW * 0.84);
      const ph = state.density === 4 ? Math.max(1.6, charH * 0.96) : Math.max(2.0, charH * 0.82);

      // Pass 1: crisp lit micro-pixels
      ctx.shadowBlur = 0;
      for (let r = 0; r < rows; r++) {
        const py = r * charH;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          if (!charBuf[idx] || glowBuf[idx]) continue;
          ctx.fillStyle = colorBuf[idx];
          ctx.fillRect(c * charW, py, pw, ph);
        }
      }

      // Pass 2: glowing ornaments, star, fairy lights, specular sheen
      ctx.shadowBlur = state.glow * (11 + beat * 16);
      for (let r = 0; r < rows; r++) {
        const py = r * charH;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          if (!charBuf[idx] || !glowBuf[idx]) continue;
          const col = colorBuf[idx];
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.fillRect(c * charW, py, pw * 1.12, ph * 1.12);
        }
      }
      ctx.shadowBlur = 0;
    } else {
      // Crisp monospace ASCII glyph renderer
      const fontSize = Math.max(5, Math.round(charH * 1.08));
      ctx.font = `700 ${fontSize}px "Cascadia Code", "JetBrains Mono", Consolas, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Pass 1: regular ASCII pixels
      ctx.shadowBlur = 0;
      for (let r = 0; r < rows; r++) {
        const py = (r + 0.5) * charH;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          const ch = charBuf[idx];
          if (!ch || glowBuf[idx]) continue;
          ctx.fillStyle = colorBuf[idx];
          ctx.fillText(charset[ch - 1], (c + 0.5) * charW, py);
        }
      }

      // Pass 2: glowing accents & beat-reactive lights
      ctx.shadowBlur = state.glow * (14 + beat * 18);
      for (let r = 0; r < rows; r++) {
        const py = (r + 0.5) * charH;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          const ch = charBuf[idx];
          if (!ch || !glowBuf[idx]) continue;
          const col = colorBuf[idx];
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.fillText(charset[ch - 1], (c + 0.5) * charW, py);
        }
      }
      ctx.shadowBlur = 0;
    }

    // Subtle beat pulse on greeting
    greetingEl.style.transform = `translateX(-50%) scale(${1 + beat * 0.06})`;

    requestAnimationFrame(render);
  }

  // Hit-test gifts
  function findGiftAt(clientX, clientY) {
    if (giftAnchors.length === 0 || state.introTime < 2.9) return -1;
    let bestIdx = -1;
    let bestZ = -Infinity;
    for (const g of giftScreenPos) {
      const dist = Math.hypot(clientX - g.x, clientY - g.y);
      if (dist <= g.radiusPx && g.z > bestZ) {
        bestZ = g.z;
        bestIdx = g.idx;
      }
    }
    return bestIdx;
  }

  // Pointer drag, click gift, wheel zoom
  let dragging = false;
  let moved = false;
  let lastX = 0;
  let lastY = 0;
  let downX = 0;
  let downY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    lastX = downX = e.clientX;
    lastY = downY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) {
      const gIdx = findGiftAt(e.clientX, e.clientY);
      canvas.classList.toggle("hover-gift", gIdx !== -1);
      return;
    }
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) moved = true;
    lastX = e.clientX;
    lastY = e.clientY;
    state.rotY += dx * 0.008;
    state.rotX = Math.max(-0.45, Math.min(0.68, state.rotX + dy * 0.006));
  });

  canvas.addEventListener("pointerup", (e) => {
    dragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    if (!moved) {
      const gIdx = findGiftAt(e.clientX, e.clientY);
      if (gIdx !== -1) openGiftModal(gIdx);
    }
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      state.targetZoom = Math.max(0.55, Math.min(2.2, state.targetZoom - e.deltaY * 0.001));
    },
    { passive: false }
  );

  // Sync UI
  function syncUI() {
    document.querySelectorAll("#modelChips .chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.model === state.model);
    });
    document.querySelectorAll("#themeChips .chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.theme === state.theme);
    });
    document.querySelectorAll("#charsetChips .chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.charset === state.charset);
    });
    densityRange.value = String(state.density);
    densityVal.textContent =
      state.density === 1 ? "ASCII Mịn" :
      state.density === 2 ? "ASCII Nét" :
      state.density === 3 ? "Siêu thực" : "Pixel 4K";
    speedRange.value = String(state.speed);
    speedVal.textContent = `${state.speed.toFixed(1)}×`;
    glowRange.value = String(Math.round(state.glow * 100));
    glowVal.textContent = `${Math.round(state.glow * 100)}%`;
    volumeRange.value = String(Math.round(state.volume * 100));
    volumeVal.textContent = `${Math.round(state.volume * 100)}%`;
    toggleAudioReact.checked = state.audioReact;
    toggleSnow.checked = state.snow;
    toggleTwinkle.checked = state.twinkle;
    toggleGreeting.checked = state.showGreeting;
    greetingInput.value = state.greeting;
    greetingTextEl.textContent = state.greeting || "Merry Christmas";
    greetingEl.classList.toggle("hidden", !state.showGreeting);
    greetingEl.style.color = THEMES[state.theme].greetingColor;
  }

  // Event listeners
  btnReplay.addEventListener("click", () => {
    state.introTime = 0;
    state.paused = false;
    btnPause.innerHTML = "⏸ <span>Tạm dừng</span>";
    showToast("Đang dựng lại mô hình...");
  });

  btnPause.addEventListener("click", () => {
    state.paused = !state.paused;
    btnPause.innerHTML = state.paused ? "▶ <span>Tiếp tục</span>" : "⏸ <span>Tạm dừng</span>";
  });

  btnMusic.addEventListener("click", toggleMusic);
  btnRecord.addEventListener("click", toggleRecording);

  btnChooseAudio.addEventListener("click", () => audioFileInput.click());
  audioFileInput.addEventListener("change", () => {
    const file = audioFileInput.files && audioFileInput.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    audioPlayer.src = url;
    trackNameEl.textContent = file.name.replace(/\.[^.]+$/, "");
    musicPlaying = false;
    toggleMusic();
  });

  btnSnapshot.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `ascii-${state.model}-${state.theme}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Đã tải xuống ảnh PNG!");
  });

  btnPanel.addEventListener("click", () => {
    panel.classList.toggle("collapsed");
    btnPanel.classList.toggle("active", !panel.classList.contains("collapsed"));
  });

  btnClosePanel.addEventListener("click", () => {
    panel.classList.add("collapsed");
    btnPanel.classList.remove("active");
  });

  document.querySelectorAll("#modelChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.model = btn.dataset.model;
      state.introTime = 0;
      buildScenePoints();
      syncUI();
      showToast(`Đã chuyển sang: ${btn.textContent}`);
    });
  });

  document.querySelectorAll("#themeChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.theme;
      syncUI();
    });
  });

  document.querySelectorAll("#charsetChips .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.charset = btn.dataset.charset;
      syncUI();
    });
  });

  densityRange.addEventListener("input", () => {
    state.density = Number(densityRange.value);
    syncUI();
    buildScenePoints();
  });

  speedRange.addEventListener("input", () => {
    state.speed = Number(speedRange.value);
    syncUI();
  });

  glowRange.addEventListener("input", () => {
    state.glow = Number(glowRange.value) / 100;
    syncUI();
  });

  volumeRange.addEventListener("input", () => {
    state.volume = Number(volumeRange.value) / 100;
    audioPlayer.volume = state.volume;
    syncUI();
  });

  toggleAudioReact.addEventListener("change", () => {
    state.audioReact = toggleAudioReact.checked;
  });

  toggleSnow.addEventListener("change", () => {
    state.snow = toggleSnow.checked;
  });

  toggleTwinkle.addEventListener("change", () => {
    state.twinkle = toggleTwinkle.checked;
  });

  toggleGreeting.addEventListener("change", () => {
    state.showGreeting = toggleGreeting.checked;
    syncUI();
  });

  greetingInput.addEventListener("input", () => {
    state.greeting = greetingInput.value;
    greetingTextEl.textContent = state.greeting;
  });

  btnResetView.addEventListener("click", () => {
    state.rotX = 0.14;
    state.targetZoom = 1.0;
    showToast("Đã đặt lại góc nhìn");
  });

  btnShare.addEventListener("click", async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("model", state.model);
    url.searchParams.set("theme", state.theme);
    url.searchParams.set("charset", state.charset);
    url.searchParams.set("msg", state.greeting);
    url.searchParams.set("snow", state.snow ? "1" : "0");
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast("Đã sao chép link chia sẻ!");
    } catch {
      showToast("Không thể sao chép tự động — hãy copy URL trên thanh địa chỉ.");
    }
  });

  // Gift modal events
  btnCloseModal.addEventListener("click", closeGiftModal);
  giftModal.addEventListener("click", (e) => {
    if (e.target === giftModal) closeGiftModal();
  });
  btnSaveGiftMsg.addEventListener("click", () => {
    const val = giftEditInput.value.trim();
    if (val) {
      giftMessages[activeGiftIdx] = val;
      giftMessage.textContent = val;
      try {
        localStorage.setItem(STORAGE_KEY_GIFTS, JSON.stringify(giftMessages));
      } catch {}
      showToast("Đã lưu lời nhắn bí mật!");
    }
  });

  window.addEventListener("keydown", (e) => {
    if (document.activeElement === greetingInput || document.activeElement === giftEditInput) return;
    if (e.key === "Escape") {
      closeGiftModal();
    } else if (e.key === "h" || e.key === "H") {
      document.body.classList.toggle("cinema");
    } else if (e.code === "Space") {
      e.preventDefault();
      btnPause.click();
    } else if (e.key === "r" || e.key === "R") {
      btnReplay.click();
    }
  });

  window.addEventListener("resize", resize);

  // Init
  loadFromURL();
  resize();
  buildScenePoints();
  buildBackground();
  syncUI();
  requestAnimationFrame(render);
})();
