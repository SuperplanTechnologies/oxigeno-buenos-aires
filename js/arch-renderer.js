/* ============================================================================
 * Oxígeno, Buenos Aires! — Procedural Architectural Perspective Renderer
 * Renders high-DPI editorial architectural visualizations for:
 *   - Estudio de Renders (5 programmatic kits × 3 atmospheres)
 *   - Pitch Mode render cards
 *   - Street View 10 situations (fallback when photorealistic JPG not present,
 *     plus live "Antes: Microcentro Actual" comparison layer for ALL 10 scenes)
 * ============================================================================ */
(() => {
  function seededRng(seed) {
    let s = seed | 0;
    return () => {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const ATMO = {
    manana: {
      skyTop: '#5b8ec4',
      skyMid: '#a7cde8',
      skyHor: '#f4e8d2',
      sunColor: '#fff5d6',
      sunPos: [0.76, 0.24],
      ambientTint: 'rgba(255, 248, 230, 0.08)',
      shadowTint: 'rgba(32, 54, 82, 0.26)',
      windowGlow: null,
      isNight: false,
      facadeWarm: '#e6dccb',
      facadeShade: '#b8b0a4',
      brick: '#b97b62',
      glass: '#7fa2b8',
      groundA: '#d9cfc0',
      groundB: '#c2b8a8',
    },
    atardecer: {
      skyTop: '#4c5f87',
      skyMid: '#c48668',
      skyHor: '#f7c58a',
      sunColor: '#ffcf86',
      sunPos: [0.24, 0.34],
      ambientTint: 'rgba(255, 178, 96, 0.14)',
      shadowTint: 'rgba(42, 34, 62, 0.32)',
      windowGlow: 'rgba(255, 212, 138, 0.38)',
      isNight: false,
      facadeWarm: '#e8cfb2',
      facadeShade: '#a4908a',
      brick: '#b4654a',
      glass: '#6f7e94',
      groundA: '#d4be9f',
      groundB: '#b59d82',
    },
    noche: {
      skyTop: '#0b1426',
      skyMid: '#182847',
      skyHor: '#2a3d61',
      sunColor: '#dce6ff',
      sunPos: [0.78, 0.18],
      ambientTint: 'rgba(18, 30, 56, 0.24)',
      shadowTint: 'rgba(6, 10, 22, 0.55)',
      windowGlow: 'rgba(255, 206, 122, 0.88)',
      isNight: true,
      facadeWarm: '#4b5263',
      facadeShade: '#2c3342',
      brick: '#523836',
      glass: '#25344d',
      groundA: '#353c48',
      groundB: '#252b36',
    },
  };

  function drawSky(ctx, w, h, atmo, isBefore) {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    if (isBefore) {
      g.addColorStop(0, atmo.isNight ? '#0e131c' : '#8592a1');
      g.addColorStop(0.55, atmo.isNight ? '#1b2230' : '#b8c0c9');
      g.addColorStop(1, atmo.isNight ? '#2a3140' : '#d6d8db');
    } else {
      g.addColorStop(0, atmo.skyTop);
      g.addColorStop(0.55, atmo.skyMid);
      g.addColorStop(1, atmo.skyHor);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h * 0.65);

    if (!isBefore) {
      const sx = w * atmo.sunPos[0];
      const sy = h * atmo.sunPos[1];
      const rad = ctx.createRadialGradient(sx, sy, 4, sx, sy, w * (atmo.isNight ? 0.12 : 0.28));
      rad.addColorStop(0, atmo.isNight ? 'rgba(220,235,255,0.45)' : 'rgba(255,244,210,0.72)');
      rad.addColorStop(0.35, atmo.isNight ? 'rgba(120,150,210,0.12)' : 'rgba(255,212,150,0.22)');
      rad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h * 0.7);
    }
  }

  function drawPerspectiveWall(ctx, x1, top1, bot1, x2, top2, bot2, fill) {
    ctx.beginPath();
    ctx.moveTo(x1, top1);
    ctx.lineTo(x2, top2);
    ctx.lineTo(x2, bot2);
    ctx.lineTo(x1, bot1);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawFacadeWindows(ctx, x1, top1, bot1, x2, top2, bot2, cols, rows, atmo, rng, style = 'beaux') {
    const winColor = atmo.isNight ? '#1c2433' : '#2e3c4c';
    for (let r = 0; r < rows; r++) {
      const vr0 = (r + 0.22) / rows;
      const vr1 = (r + 0.76) / rows;
      for (let c = 0; c < cols; c++) {
        const u0 = (c + 0.18) / cols;
        const u1 = (c + 0.82) / cols;
        const lx0 = x1 + (x2 - x1) * u0;
        const lx1 = x1 + (x2 - x1) * u1;
        const t0 = top1 + (top2 - top1) * u0;
        const b0 = bot1 + (bot2 - bot1) * u0;
        const t1 = top1 + (top2 - top1) * u1;
        const b1 = bot1 + (bot2 - bot1) * u1;

        const y00 = t0 + (b0 - t0) * vr0;
        const y01 = t0 + (b0 - t0) * vr1;
        const y10 = t1 + (b1 - t1) * vr0;
        const y11 = t1 + (b1 - t1) * vr1;

        const lit = atmo.windowGlow && rng() > (atmo.isNight ? 0.34 : 0.65);
        ctx.beginPath();
        ctx.moveTo(lx0, y00);
        ctx.lineTo(lx1, y10);
        ctx.lineTo(lx1, y11);
        ctx.lineTo(lx0, y01);
        ctx.closePath();
        ctx.fillStyle = lit ? atmo.windowGlow : winColor;
        ctx.fill();

        if (style === 'beaux') {
          ctx.strokeStyle = atmo.isNight ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.35)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    // Cornice lines
    ctx.strokeStyle = atmo.isNight ? 'rgba(255,255,255,0.1)' : 'rgba(90,78,65,0.28)';
    ctx.lineWidth = 1.5;
    for (let r = 1; r < rows; r++) {
      const f = r / rows;
      ctx.beginPath();
      ctx.moveTo(x1, top1 + (bot1 - top1) * f);
      ctx.lineTo(x2, top2 + (bot2 - top2) * f);
      ctx.stroke();
    }
  }

  function drawVerticalGarden(ctx, x1, top1, bot1, x2, top2, bot2, atmo, rng) {
    drawPerspectiveWall(ctx, x1, top1, bot1, x2, top2, bot2, atmo.isNight ? '#1b3526' : '#2d5c3a');
    const shades = atmo.isNight
      ? ['#1d3b29', '#254a33', '#2e593d', '#162d20']
      : ['#356b40', '#48854f', '#5fa05e', '#285231', '#7ab86b'];
    for (let i = 0; i < 160; i++) {
      const u = rng();
      const v = rng();
      const x = x1 + (x2 - x1) * u;
      const t = top1 + (top2 - top1) * u;
      const b = bot1 + (bot2 - bot1) * u;
      const y = t + (b - t) * v;
      const rad = (5 + rng() * 14) * (1 - 0.45 * u);
      ctx.fillStyle = shades[Math.floor(rng() * shades.length)];
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawTree(ctx, x, groundY, height, species, atmo, rng) {
    // Trunk & branches
    const trunkW = Math.max(4, height * 0.055);
    ctx.strokeStyle = atmo.isNight ? '#2a2220' : '#57463a';
    ctx.lineWidth = trunkW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, groundY);
    ctx.quadraticCurveTo(x + (rng() - 0.5) * 14, groundY - height * 0.42, x, groundY - height * 0.64);
    ctx.stroke();

    // Secondary limbs
    ctx.lineWidth = trunkW * 0.55;
    for (let b = -1; b <= 1; b += 2) {
      ctx.beginPath();
      ctx.moveTo(x, groundY - height * 0.48);
      ctx.lineTo(x + b * height * 0.24, groundY - height * 0.72);
      ctx.stroke();
    }

    // Canopy clusters
    const palettes = {
      jacaranda: atmo.isNight
        ? ['#43386b', '#564785', '#322952', '#263f2e']
        : ['#7e6bc4', '#9885de', '#6856ad', '#b3a3eb', '#4d7a4a'],
      lapacho: atmo.isNight
        ? ['#6e3552', '#824163', '#4d243a']
        : ['#d96b9e', '#eb8fb9', '#c45286', '#f2b1cf', '#4e7a48'],
      tipa: atmo.isNight
        ? ['#1e3b2a', '#294d36', '#162c1f']
        : ['#3f7848', '#569458', '#6eb065', '#2f5e38', '#8ac476'],
    };
    const pal = palettes[species] || palettes.tipa;
    const cy = groundY - height * 0.76;
    const spreadX = height * 0.44;
    const spreadY = height * 0.24;

    for (let i = 0; i < 42; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng());
      const cx = x + Math.cos(ang) * spreadX * dist;
      const cyy = cy + Math.sin(ang) * spreadY * dist;
      const r = height * (0.07 + rng() * 0.09);
      ctx.fillStyle = pal[Math.floor(rng() * pal.length)];
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.arc(cx, cyy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawPerson(ctx, x, y, scale, atmo, rng) {
    const h = 44 * scale;
    const shirtColors = atmo.isNight
      ? ['#546175', '#6e584a', '#44594d', '#6b4c57']
      : ['#2b3c4d', '#c96f4b', '#3a6b5c', '#d6a45a', '#4f5d73', '#8c4b52'];
    // Soft ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y, 7 * scale, 2.6 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.strokeStyle = atmo.isNight ? '#1a1f29' : '#262c36';
    ctx.lineWidth = Math.max(1.5, 2.8 * scale);
    ctx.beginPath();
    ctx.moveTo(x - 2 * scale, y - h * 0.42);
    ctx.lineTo(x - 4 * scale, y);
    ctx.moveTo(x + 2 * scale, y - h * 0.42);
    ctx.lineTo(x + 4 * scale, y);
    ctx.stroke();
    // Torso
    ctx.fillStyle = shirtColors[Math.floor(rng() * shirtColors.length)];
    ctx.beginPath();
    ctx.roundRect(x - 5.5 * scale, y - h * 0.82, 11 * scale, h * 0.44, 3 * scale);
    ctx.fill();
    // Head
    ctx.fillStyle = atmo.isNight ? '#7d6a5c' : '#d8b498';
    ctx.beginPath();
    ctx.arc(x, y - h * 0.92, 4.2 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawStringLights(ctx, w, h, yStart, yEnd, count = 4) {
    for (let s = 0; s < count; s++) {
      const t = s / Math.max(1, count - 1);
      const y = yStart + (yEnd - yStart) * t;
      const lx = w * (0.06 + t * 0.18);
      const rx = w * (0.94 - t * 0.18);
      const sag = 34 * (1 - t * 0.45);
      ctx.strokeStyle = 'rgba(40,35,30,0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx, y);
      ctx.quadraticCurveTo(w * 0.5, y + sag, rx, y);
      ctx.stroke();

      const bulbs = 11 - s;
      for (let b = 1; b < bulbs; b++) {
        const u = b / bulbs;
        const bx = (1 - u) * (1 - u) * lx + 2 * (1 - u) * u * (w * 0.5) + u * u * rx;
        const by = (1 - u) * (1 - u) * y + 2 * (1 - u) * u * (y + sag) + u * u * y;
        const glow = ctx.createRadialGradient(bx, by, 1, bx, by, 16 * (1 - t * 0.35));
        glow.addColorStop(0, 'rgba(255, 240, 185, 0.95)');
        glow.addColorStop(0.35, 'rgba(255, 188, 92, 0.42)');
        glow.addColorStop(1, 'rgba(255, 160, 60, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(bx, by, 16 * (1 - t * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff9df';
        ctx.beginPath();
        ctx.arc(bx, by, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawBeforeMicrocentro(ctx, w, h, atmo, rng) {
    drawSky(ctx, w, h, atmo, true);
    const vpX = w * 0.5;
    const vpY = h * 0.54;

    // Dark canyon asphalt & narrow sidewalk
    ctx.fillStyle = atmo.isNight ? '#1b1f26' : '#4a4e54';
    ctx.fillRect(0, vpY, w, h - vpY);
    // Sidewalks
    drawPerspectiveWall(ctx, 0, vpY, h, vpX - 70, vpY, vpY + 6, atmo.isNight ? '#2c3038' : '#8a8d91');
    drawPerspectiveWall(ctx, w, vpY, h, vpX + 70, vpY, vpY + 6, atmo.isNight ? '#2c3038' : '#8a8d91');
    // Lane markings
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.setLineDash([18, 16]);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(vpX, vpY + 12);
    ctx.lineTo(vpX, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dense oppressive grey office walls & blank medianeras
    drawPerspectiveWall(ctx, 0, -20, h * 0.95, vpX - 95, h * 0.14, vpY + 4, atmo.isNight ? '#232833' : '#7b8087');
    drawFacadeWindows(ctx, 0, 10, h * 0.88, vpX - 95, h * 0.16, vpY, 7, 9, atmo, rng, 'office');

    drawPerspectiveWall(ctx, w, -20, h * 0.95, vpX + 95, h * 0.12, vpY + 4, atmo.isNight ? '#1d222b' : '#6c7178');
    drawFacadeWindows(ctx, w, 10, h * 0.88, vpX + 95, h * 0.14, vpY, 7, 9, atmo, rng, 'office');

    // Closed mid-block obstacle building blocking light
    ctx.fillStyle = atmo.isNight ? '#262b36' : '#8e9296';
    ctx.fillRect(vpX - 105, h * 0.18, 210, vpY - h * 0.18 + 6);
    drawFacadeWindows(ctx, vpX - 98, h * 0.21, vpY - 12, vpX + 98, h * 0.21, vpY - 12, 6, 7, atmo, rng, 'office');

    // Parked cars / shutters
    ctx.fillStyle = atmo.isNight ? '#13161d' : '#3a3e45';
    ctx.fillRect(vpX - 64, h * 0.72, 128, 42);
    ctx.fillStyle = atmo.isNight ? '#a83232' : '#555b63';
    ctx.fillRect(vpX - 54, h * 0.735, 18, 8);
    ctx.fillRect(vpX + 36, h * 0.735, 18, 8);

    // Subtle heat/smog haze
    ctx.fillStyle = atmo.isNight ? 'rgba(10,14,24,0.22)' : 'rgba(130,136,142,0.16)';
    ctx.fillRect(0, 0, w, h);
  }

  function drawBiocentroScene(ctx, w, h, sceneType, atmo, rng, panOffset = 0) {
    const vpX = w * 0.5 + panOffset * 65;
    const vpY = h * 0.55;

    drawSky(ctx, w, h, atmo, false);

    // Ground plane with warm stone paving
    const groundGrad = ctx.createLinearGradient(0, vpY, 0, h);
    groundGrad.addColorStop(0, atmo.groundB);
    groundGrad.addColorStop(1, atmo.groundA);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, vpY, w, h - vpY);

    // Subtle stone paving perspective lines
    ctx.strokeStyle = atmo.isNight ? 'rgba(255,255,255,0.06)' : 'rgba(80,68,55,0.14)';
    ctx.lineWidth = 1;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(vpX + i * 26, vpY);
      ctx.lineTo(vpX + i * 155, h);
      ctx.stroke();
    }
    for (let j = 1; j <= 8; j++) {
      const f = Math.pow(j / 8, 1.65);
      const y = vpY + (h - vpY) * f;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Background distant Beaux-Arts & skyline silhouette inside block
    ctx.fillStyle = atmo.facadeShade;
    ctx.fillRect(vpX - 240, h * 0.22, 160, vpY - h * 0.22 + 2);
    ctx.fillRect(vpX + 70, h * 0.19, 175, vpY - h * 0.19 + 2);
    drawFacadeWindows(ctx, vpX - 232, h * 0.25, vpY - 8, vpX - 88, h * 0.25, vpY - 8, 5, 6, atmo, rng, 'beaux');
    drawFacadeWindows(ctx, vpX + 78, h * 0.22, vpY - 8, vpX + 236, h * 0.22, vpY - 8, 5, 7, atmo, rng, 'beaux');

    // Left & Right enclosing block architecture tailored per sceneType
    if (sceneType === 'medianeras') {
      drawVerticalGarden(ctx, 0, -10, h * 0.92, vpX - 110, h * 0.14, vpY + 6, atmo, rng);
      drawPerspectiveWall(ctx, w, -10, h * 0.92, vpX + 115, h * 0.16, vpY + 6, atmo.facadeWarm);
      drawFacadeWindows(ctx, w, 12, h * 0.84, vpX + 115, h * 0.19, vpY, 6, 7, atmo, rng, 'beaux');
      // Timber balconies protruding on right wall
      for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.2;
        const bx = w + (vpX + 115 - w) * u;
        const by = h * 0.34 + i * 12;
        ctx.fillStyle = atmo.isNight ? '#5c4534' : '#b57b4a';
        ctx.fillRect(bx - 32, by, 58, 12);
        ctx.fillStyle = atmo.isNight ? '#24472e' : '#4a8a52';
        ctx.fillRect(bx - 28, by - 7, 50, 8);
      }
    } else if (sceneType === 'vivienda') {
      // Recycled 1970s concrete & glass tower with stepped green balconies
      drawPerspectiveWall(ctx, 0, -20, h * 0.92, vpX - 105, h * 0.1, vpY + 6, atmo.facadeWarm);
      drawFacadeWindows(ctx, 0, 10, h * 0.82, vpX - 105, h * 0.14, vpY, 7, 8, atmo, rng, 'modern');
      drawPerspectiveWall(ctx, w, -20, h * 0.92, vpX + 125, h * 0.12, vpY + 6, atmo.glass);
      drawFacadeWindows(ctx, w, 15, h * 0.85, vpX + 125, h * 0.16, vpY, 6, 8, atmo, rng, 'modern');
      // Stepped wood terraces
      for (let lvl = 0; lvl < 4; lvl++) {
        const y = h * (0.28 + lvl * 0.12);
        ctx.fillStyle = atmo.isNight ? '#694e38' : '#c98e59';
        ctx.fillRect(w * 0.64 - lvl * 18, y, w * 0.36 + lvl * 18, 12);
        ctx.fillStyle = atmo.isNight ? '#234a31' : '#4d9154';
        ctx.fillRect(w * 0.65 - lvl * 18, y - 9, w * 0.34 + lvl * 18, 9);
      }
    } else if (sceneType === 'cultural') {
      // Left wall with vibrant porteño botanical mural
      drawPerspectiveWall(ctx, 0, -10, h * 0.92, vpX - 115, h * 0.15, vpY + 6, atmo.isNight ? '#3d3042' : '#f0dfca');
      // Botanical mural artwork shapes
      const muralCols = atmo.isNight
        ? ['#783c3c', '#2e5749', '#8a6835', '#4c3e70']
        : ['#d45b46', '#2e8268', '#e3a544', '#6b5bb0', '#e07b9a'];
      for (let m = 0; m < 18; m++) {
        const u = 0.08 + rng() * 0.78;
        const v = 0.16 + rng() * 0.65;
        const mx = (vpX - 115) * u;
        const mt = -10 + (h * 0.15 + 10) * u;
        const mb = h * 0.92 + (vpY + 6 - h * 0.92) * u;
        const my = mt + (mb - mt) * v;
        ctx.fillStyle = muralCols[m % muralCols.length];
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        ctx.ellipse(mx, my, 24 + rng() * 34, 14 + rng() * 22, rng() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawPerspectiveWall(ctx, w, -10, h * 0.92, vpX + 125, h * 0.16, vpY + 6, atmo.brick);
      drawFacadeWindows(ctx, w, 14, h * 0.84, vpX + 125, h * 0.19, vpY, 5, 6, atmo, rng, 'beaux');
    } else {
      // Classic Buenos Aires Beaux-Arts left + vertical garden / brick right
      drawPerspectiveWall(ctx, 0, -10, h * 0.92, vpX - 125, h * 0.14, vpY + 6, atmo.facadeWarm);
      drawFacadeWindows(ctx, 0, 14, h * 0.84, vpX - 125, h * 0.18, vpY, 6, 7, atmo, rng, 'beaux');
      if (sceneType === 'gastronomico' || sceneType === 'noche' || sceneType === 'plaza_nativa') {
        drawVerticalGarden(ctx, w, -10, h * 0.92, vpX + 130, h * 0.15, vpY + 6, atmo, rng);
      } else {
        drawPerspectiveWall(ctx, w, -10, h * 0.92, vpX + 130, h * 0.15, vpY + 6, atmo.facadeShade);
        drawFacadeWindows(ctx, w, 16, h * 0.84, vpX + 130, h * 0.19, vpY, 6, 7, atmo, rng, 'modern');
      }
    }

    // Scene-specific ground & architectural centerpiece
    if (sceneType === 'estudio') {
      // Reflective water mirror pool in the center
      ctx.beginPath();
      ctx.moveTo(vpX - 62, vpY + 26);
      ctx.lineTo(vpX + 62, vpY + 26);
      ctx.lineTo(vpX + 185, h * 0.92);
      ctx.lineTo(vpX - 185, h * 0.92);
      ctx.closePath();
      const wg = ctx.createLinearGradient(0, vpY + 26, 0, h * 0.92);
      wg.addColorStop(0, atmo.isNight ? '#1d3654' : '#7eb0c9');
      wg.addColorStop(1, atmo.isNight ? '#102238' : '#4d829c');
      ctx.fillStyle = wg;
      ctx.fill();
      ctx.strokeStyle = atmo.isNight ? '#495a70' : '#dfd6c8';
      ctx.lineWidth = 4;
      ctx.stroke();
      // Subtle water shimmer
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 10; k++) {
        const wy = vpY + 42 + k * 24;
        ctx.beginPath();
        ctx.moveTo(vpX - 40 - k * 8, wy);
        ctx.lineTo(vpX + 40 + k * 8, wy);
        ctx.stroke();
      }
    } else if (sceneType === 'plaza_nativa') {
      // 85% permeable green lawn & native grasses + wooden boardwalk
      ctx.fillStyle = atmo.isNight ? '#1c3b27' : '#538a4b';
      ctx.beginPath();
      ctx.moveTo(0, vpY + 6);
      ctx.lineTo(w, vpY + 6);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      // Winding timber boardwalk
      ctx.beginPath();
      ctx.moveTo(vpX - 38, vpY + 6);
      ctx.quadraticCurveTo(vpX - 95, h * 0.72, vpX - 110, h);
      ctx.lineTo(vpX + 110, h);
      ctx.quadraticCurveTo(vpX + 45, h * 0.72, vpX + 38, vpY + 6);
      ctx.closePath();
      ctx.fillStyle = atmo.isNight ? '#5c4636' : '#c29463';
      ctx.fill();
    } else if (sceneType === 'gastronomico' || sceneType === 'noche') {
      // Wooden pergola + outdoor café tables
      const pTop = h * 0.43;
      ctx.fillStyle = atmo.isNight ? '#4d382a' : '#8c5d3c';
      for (let i = 0; i < 6; i++) {
        const y = pTop + i * 10;
        ctx.fillRect(vpX - 240 + i * 18, y, 220 - i * 14, 4);
      }
      ctx.fillRect(vpX - 230, pTop, 9, h * 0.34);
      ctx.fillRect(vpX - 65, pTop + 26, 7, h * 0.24);
      // Bistro tables & warm lamps
      for (let t = 0; t < 5; t++) {
        const tx = vpX - 185 + t * 88;
        const ty = h * (0.76 + (t % 2) * 0.06);
        ctx.fillStyle = atmo.isNight ? '#2b2420' : '#f2eadc';
        ctx.beginPath();
        ctx.ellipse(tx, ty, 22, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#332c28';
        ctx.fillRect(tx - 2, ty + 6, 4, 22);
        if (atmo.isNight) {
          const lg = ctx.createRadialGradient(tx, ty - 5, 1, tx, ty - 5, 22);
          lg.addColorStop(0, 'rgba(255,220,140,0.95)');
          lg.addColorStop(1, 'rgba(255,170,60,0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(tx, ty - 5, 22, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (sceneType === 'cultural') {
      // Low terraced timber & brick amphitheater steps
      for (let st = 0; st < 5; st++) {
        const sy = h * (0.66 + st * 0.055);
        const sw = w * (0.48 + st * 0.07);
        ctx.fillStyle = st % 2 === 0 ? (atmo.isNight ? '#594232' : '#c28b59') : (atmo.isNight ? '#423128' : '#a8674a');
        ctx.fillRect(vpX - sw * 0.5, sy, sw, 18);
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        ctx.fillRect(vpX - sw * 0.5, sy + 16, sw, 4);
      }
    } else if (sceneType === 'cruce') {
      // Crosswalk / 0°–90° parallel network intersection + green bike lane
      ctx.fillStyle = atmo.isNight ? '#214536' : '#3d8768';
      ctx.beginPath();
      ctx.moveTo(vpX + 55, vpY + 4);
      ctx.lineTo(vpX + 95, vpY + 4);
      ctx.lineTo(vpX + 265, h);
      ctx.lineTo(vpX + 145, h);
      ctx.closePath();
      ctx.fill();
      // Cross paving stripes
      ctx.fillStyle = atmo.isNight ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.68)';
      for (let k = -3; k <= 3; k++) {
        ctx.fillRect(vpX + k * 42 - 12, h * 0.72, 24, 10);
      }
    } else if (sceneType === 'movilidad') {
      // Elevated green park deck over discreet wood-slatted mobility hub entrance
      const deckY = h * 0.54;
      ctx.fillStyle = atmo.isNight ? '#1f2630' : '#2e3742';
      ctx.fillRect(vpX - 180, deckY + 18, 360, h * 0.24);
      // Warm glowing interior of e-bike hub
      ctx.fillStyle = atmo.isNight ? 'rgba(255,214,138,0.45)' : 'rgba(240,248,255,0.35)';
      ctx.fillRect(vpX - 140, deckY + 34, 280, h * 0.16);
      // Timber slats
      ctx.fillStyle = atmo.isNight ? '#5c4534' : '#b88352';
      for (let sl = -165; sl <= 165; sl += 22) {
        ctx.fillRect(vpX + sl, deckY + 18, 7, h * 0.24);
      }
      // Lush green roof deck on top
      ctx.fillStyle = atmo.isNight ? '#244d32' : '#4f9154';
      ctx.beginPath();
      ctx.roundRect(vpX - 210, deckY - 6, 420, 28, 10);
      ctx.fill();
      // Wide wooden stairs climbing up on right
      for (let st = 0; st < 7; st++) {
        ctx.fillStyle = atmo.isNight ? '#634c38' : '#c99765';
        ctx.fillRect(vpX + 150 + st * 14, deckY + 14 + st * 16, 95, 13);
      }
    }

    // Lush Native Trees (Jacarandá, Lapacho, Tipa)
    if (sceneType === 'plaza_nativa') {
      drawTree(ctx, vpX - 210, h * 0.82, 270, 'jacaranda', atmo, rng);
      drawTree(ctx, vpX + 195, h * 0.80, 260, 'lapacho', atmo, rng);
      drawTree(ctx, vpX - 75, h * 0.67, 175, 'tipa', atmo, rng);
      drawTree(ctx, vpX + 82, h * 0.68, 185, 'jacaranda', atmo, rng);
    } else if (sceneType === 'estudio') {
      drawTree(ctx, vpX - 215, h * 0.78, 250, 'tipa', atmo, rng);
      drawTree(ctx, vpX + 210, h * 0.76, 240, 'tipa', atmo, rng);
      drawTree(ctx, vpX - 105, h * 0.63, 145, 'jacaranda', atmo, rng);
    } else if (sceneType === 'movilidad') {
      drawTree(ctx, vpX - 110, h * 0.54, 155, 'jacaranda', atmo, rng);
      drawTree(ctx, vpX + 75, h * 0.54, 145, 'lapacho', atmo, rng);
      drawTree(ctx, vpX - 255, h * 0.84, 240, 'tipa', atmo, rng);
    } else {
      drawTree(ctx, vpX - 195, h * 0.78, 250, 'jacaranda', atmo, rng);
      drawTree(ctx, vpX + 185, h * 0.76, 245, 'tipa', atmo, rng);
      drawTree(ctx, vpX + 68, h * 0.64, 155, 'lapacho', atmo, rng);
    }

    // Warm festoon lights at night (or in noche/gastronomico)
    if (atmo.isNight || sceneType === 'noche') {
      drawStringLights(ctx, w, h, h * 0.28, h * 0.44, 4);
    }

    // Human scale pedestrians strolling
    const peopleCount = sceneType === 'estudio' ? 5 : 8;
    for (let p = 0; p < peopleCount; p++) {
      const depth = 0.25 + rng() * 0.72;
      const py = vpY + (h - vpY) * depth * 0.86;
      const px = vpX + (rng() - 0.5) * w * (0.28 + depth * 0.48);
      drawPerson(ctx, px, py, 0.45 + depth * 0.95, atmo, rng);
    }

    // Atmospheric light wash & subtle vignette
    ctx.fillStyle = atmo.ambientTint;
    ctx.fillRect(0, 0, w, h);
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(10,14,20,0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  // Cache data URLs for Estudio de Renders & Pitch Mode
  const dataUrlCache = new Map();

  function renderToCanvas(canvas, sceneType, options = {}) {
    const { atmoKey = 'atardecer', isBefore = false, panOffset = 0, seed = 2026 } = options;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const atmo = ATMO[atmoKey] || ATMO.atardecer;
    const rng = seededRng(seed + sceneType.length * 997 + (isBefore ? 13 : 0));
    ctx.clearRect(0, 0, w, h);
    if (isBefore) {
      drawBeforeMicrocentro(ctx, w, h, atmo, rng);
    } else {
      drawBiocentroScene(ctx, w, h, sceneType, atmo, rng, panOffset);
    }
  }

  function getStudioRenderUrl(kitKey, atmoKey = 'atardecer') {
    const effectiveScene = atmoKey === 'noche' ? 'noche' : kitKey;
    const cacheKey = `${effectiveScene}_${atmoKey}`;
    if (dataUrlCache.has(cacheKey)) return dataUrlCache.get(cacheKey);
    const off = document.createElement('canvas');
    off.width = 1280;
    off.height = 720;
    renderToCanvas(off, effectiveScene, { atmoKey, isBefore: false, seed: 4040 + kitKey.length * 31 });
    const url = off.toDataURL('image/jpeg', 0.9);
    dataUrlCache.set(cacheKey, url);
    return url;
  }

  window.OxigenoRenderer = {
    renderToCanvas,
    getStudioRenderUrl,
  };
})();
