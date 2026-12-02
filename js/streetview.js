/* ============================================================================
 * Oxígeno, Buenos Aires! — Recorrido Street View Peatonal (10 Situaciones)
 * Interactive branching pedestrian walkthrough with:
 *   - 10 urban situations ("Del Microcentro al Biocentro")
 *   - On-scene directional bifurcation hotspots
 *   - Live Antes (Microcentro Actual) / Después (Biocentro) slider
 *   - Mañana / Atardecer / Noche atmosphere switcher
 *   - Interactive 10-node branching SVG minimap + visited progress
 *   - Direct teleport into the 50-block 3D Simulator
 * ============================================================================ */
(() => {
  const SITUATIONS = [
    {
      id: 'S01',
      num: 1,
      title: 'El Umbral: Acceso desde Av. Corrientes',
      subtitle: 'Demolición quirúrgica a mitad de cuadra preservando fachada APH',
      location: 'Av. Corrientes y Florida · Manzana M-4-6',
      blockId: 'M-4-6',
      kit: 'gastronomico',
      sceneType: 'umbral',
      photo: './assets/sv-01-umbral.jpg',
      defaultAtmo: 'atardecer',
      tag: 'Acceso',
      mapPos: [14, 50],
      metrics: { deltaT: '-2.1 °C', permeable: '68%', plusvalia: '+19%', horario: '07–00 hs' },
      flora: 'Jacarandá mimosifolia · Helechos nativos',
      narrative:
        'A metros del ruido de Av. Corrientes, la remoción selectiva de un lote bajo y obsoleto abre un portal sereno entre fachadas patrimoniales protegidas (APH). En diez pasos el asfalto cede lugar a piedra permeable, sombra y frescor.',
      branches: [
        { to: 'S02', label: 'Pasaje de Medianeras Verdes', dir: '↖', dist: '45 m', pos: { x: 28, y: 74 }, note: 'Corredor arbolado + jardines verticales' },
        { to: 'S03', label: 'Claustro de Estudio y Academias', dir: '↗', dist: '55 m', pos: { x: 72, y: 74 }, note: 'Espejo de agua + librerías y coworking' },
      ],
    },
    {
      id: 'S02',
      num: 2,
      title: 'Pasaje de Medianeras Verdes',
      subtitle: 'Contrafrentes ciegos transformados en fachadas vivas y balcones',
      location: 'Lavalle y Maipú · Manzana M-3-5',
      blockId: 'M-3-5',
      kit: 'plaza_nativa',
      sceneType: 'medianeras',
      photo: null,
      defaultAtmo: 'manana',
      tag: 'Pasaje',
      mapPos: [31, 24],
      metrics: { deltaT: '-2.8 °C', permeable: '74%', plusvalia: '+24%', horario: '07–23 hs' },
      flora: 'Tipa blanca · Enredaderas nativas · Pasiflora',
      narrative:
        'Las viejas medianeras grises que antes daban la espalda a la ciudad ahora albergan jardines verticales continuos y nuevos balcones abiertos por servidumbre de luz y vista, multiplicando los metros lineales de fachada activa.',
      branches: [
        { to: 'S04', label: 'Patio Gastronómico Porteño', dir: '↖', dist: '60 m', pos: { x: 30, y: 72 }, note: 'Pérgolas de madera, bistrós y jacarandás' },
        { to: 'S05', label: 'Plaza Nativa Rioplatense', dir: '↗', dist: '50 m', pos: { x: 70, y: 72 }, note: 'Bosque urbano 85% permeable' },
        { to: 'S01', label: 'Volver al Umbral (Av. Corrientes)', dir: '↙', dist: '45 m', pos: { x: 14, y: 86 }, note: 'Regresar al acceso principal', isBack: true },
      ],
    },
    {
      id: 'S03',
      num: 3,
      title: 'Claustro de Estudio y Academias',
      subtitle: 'Silencio urbano, espejo de agua y oficinas recicladas en aulas',
      location: 'Viamonte y Esmeralda · Manzana M-2-4',
      blockId: 'M-2-4',
      kit: 'estudio',
      sceneType: 'estudio',
      photo: null,
      defaultAtmo: 'manana',
      tag: 'Estudio',
      mapPos: [31, 76],
      metrics: { deltaT: '-3.1 °C', permeable: '72%', plusvalia: '+22%', horario: '08–22 hs' },
      flora: 'Tipa blanca · Totora · Cortadera',
      narrative:
        'Un pulmón sereno articulado alrededor de un espejo de agua de lluvia recolectada. Las plantas bajas de antiguas oficinas se abren como librerías independientes, salas de lectura y coworking universitario.',
      branches: [
        { to: 'S05', label: 'Plaza Nativa Rioplatense', dir: '↖', dist: '52 m', pos: { x: 30, y: 72 }, note: 'Senderos de madera y lapachos' },
        { to: 'S06', label: 'Anfiteatro y Patio Cultural', dir: '↗', dist: '65 m', pos: { x: 70, y: 72 }, note: 'Gradas acústicas + muralismo porteño' },
        { to: 'S01', label: 'Volver al Umbral', dir: '↙', dist: '55 m', pos: { x: 14, y: 86 }, note: 'Regresar a Av. Corrientes', isBack: true },
      ],
    },
    {
      id: 'S04',
      num: 4,
      title: 'Patio Gastronómico Porteño',
      subtitle: 'Corazón de manzana vivo con pérgolas, cafés y jacarandás en flor',
      location: 'Tucumán y San Martín · Manzana M-2-7',
      blockId: 'M-2-7',
      kit: 'gastronomico',
      sceneType: 'gastronomico',
      photo: null,
      defaultAtmo: 'atardecer',
      tag: 'Gastronomía',
      mapPos: [50, 16],
      metrics: { deltaT: '-2.9 °C', permeable: '64%', plusvalia: '+31%', horario: '08–01 hs' },
      flora: 'Jacarandá · Jazmín del país · Lavandas',
      narrative:
        'Donde existía un galpón de cocheras y un contrafrente oscuro, hoy florece un patio gastronómico con pérgolas de madera, mesas bajo jacarandás y locales que disparan la plusvalía de toda la manzana (+31%).',
      branches: [
        { to: 'S07', label: 'Cruce de la Red Paralela (0°–90°)', dir: '↑', dist: '48 m', pos: { x: 42, y: 70 }, note: 'Conexión peatonal entre manzanas' },
        { to: 'S08', label: 'Vivienda Joven y Coliving', dir: '↗', dist: '70 m', pos: { x: 74, y: 74 }, note: 'Torres recicladas con balcones al pulmón' },
        { to: 'S02', label: 'Volver a Medianeras Verdes', dir: '↙', dist: '60 m', pos: { x: 14, y: 86 }, note: 'Pasaje Lavalle / Maipú', isBack: true },
      ],
    },
    {
      id: 'S05',
      num: 5,
      title: 'Plaza Nativa Rioplatense',
      subtitle: 'Bosque de bolsillo 85% permeable que reduce 3.5 °C la isla de calor',
      location: 'Suipacha y Tucumán · Manzana M-2-3',
      blockId: 'M-2-3',
      kit: 'plaza_nativa',
      sceneType: 'plaza_nativa',
      photo: null,
      defaultAtmo: 'manana',
      tag: 'Naturaleza',
      mapPos: [50, 50],
      metrics: { deltaT: '-3.5 °C', permeable: '85%', plusvalia: '+28%', horario: '24 hs' },
      flora: 'Lapacho rosado · Jacarandá · Tipa · Ceibo',
      narrative:
        'El corazón ecológico del Biocentro: suelo absorbente con jardines de lluvia que retienen escorrentía pluvial, pasarelas elevadas de madera y un dosel nativo que atrae mariposas y aves urbanas al centro porteño.',
      branches: [
        { to: 'S07', label: 'Cruce de la Red Paralela (0°–90°)', dir: '↖', dist: '55 m', pos: { x: 32, y: 72 }, note: 'Avenida verde + ciclovía integrada' },
        { to: 'S06', label: 'Anfiteatro y Patio Cultural', dir: '↗', dist: '58 m', pos: { x: 70, y: 72 }, note: 'Música acústica y muralismo' },
        { to: 'S02', label: 'Volver a Medianeras Verdes', dir: '↙', dist: '50 m', pos: { x: 14, y: 86 }, note: 'Hacia Lavalle y Maipú', isBack: true },
      ],
    },
    {
      id: 'S06',
      num: 6,
      title: 'Anfiteatro y Patio Cultural',
      subtitle: 'Gradas bajas, muralismo porteño y agenda cultural al atardecer',
      location: 'Lavalle y Reconquista · Manzana M-3-8',
      blockId: 'M-3-8',
      kit: 'cultural',
      sceneType: 'cultural',
      photo: null,
      defaultAtmo: 'atardecer',
      tag: 'Cultura',
      mapPos: [50, 84],
      metrics: { deltaT: '-2.6 °C', permeable: '62%', plusvalia: '+25%', horario: '10–23 hs' },
      flora: 'Jacarandá · Santa Rita · Gramíneas',
      narrative:
        'Una gran medianera intervenida por muralistas porteños funciona como telón de fondo para gradas bajas de madera y ladrillo donde vecinos, estudiantes y turistas comparten música acústica y cine de verano.',
      branches: [
        { to: 'S08', label: 'Vivienda Joven y Coliving', dir: '↖', dist: '62 m', pos: { x: 32, y: 72 }, note: 'Reciclaje residencial de oficinas vacías' },
        { to: 'S09', label: 'Hub de Movilidad + Cubierta Verde', dir: '↗', dist: '75 m', pos: { x: 72, y: 72 }, note: 'Bicicletero eléctrico + terraza parque' },
        { to: 'S03', label: 'Volver al Claustro de Estudio', dir: '↙', dist: '65 m', pos: { x: 14, y: 86 }, note: 'Hacia Viamonte y Esmeralda', isBack: true },
      ],
    },
    {
      id: 'S07',
      num: 7,
      title: 'Cruce de la Red Paralela (0° y 90°)',
      subtitle: 'Continuidad peatonal de manzana a manzana a través de calle pacificada',
      location: 'Florida y Tucumán · Cruce M-2-6 / M-3-6',
      blockId: 'M-3-6',
      kit: 'plaza_nativa',
      sceneType: 'cruce',
      photo: null,
      defaultAtmo: 'manana',
      tag: 'Red 0°–90°',
      mapPos: [70, 30],
      metrics: { deltaT: '-3.0 °C', permeable: '70%', plusvalia: '+29%', horario: '24 hs' },
      flora: 'Lapacho · Jacarandá · Arbolado lineal',
      narrative:
        'Al escalar el modelo de 4 a 50 manzanas, los pulmones dejan de ser islas sueltas: se conectan a 0° y 90° mediante calles pacificadas a nivel, creando una ciudad poética y caminable dentro de la ciudad.',
      branches: [
        { to: 'S09', label: 'Hub de Movilidad + Cubierta Verde', dir: '↖', dist: '80 m', pos: { x: 30, y: 72 }, note: 'Intercambio multimodal en borde Oeste' },
        { to: 'S10', label: 'Vida Nocturna: "Ojos en la Calle"', dir: '↗', dist: '55 m', pos: { x: 72, y: 72 }, note: 'El Biocentro iluminado a las 22:00 hs' },
        { to: 'S04', label: 'Volver al Patio Gastronómico', dir: '↙', dist: '48 m', pos: { x: 14, y: 86 }, note: 'Hacia Tucumán y San Martín', isBack: true },
      ],
    },
    {
      id: 'S08',
      num: 8,
      title: 'Vivienda Joven y Coliving sobre Pulmón',
      subtitle: 'Torre de oficinas de los años 70 reciclada con terrazas verdes escalonadas',
      location: 'Esmeralda y Sarmiento · Manzana M-5-4',
      blockId: 'M-5-4',
      kit: 'gastronomico',
      sceneType: 'vivienda',
      photo: './assets/sv-08-vivienda-joven.jpg',
      defaultAtmo: 'atardecer',
      tag: 'Reconversión',
      mapPos: [70, 68],
      metrics: { deltaT: '-2.7 °C', permeable: '66%', plusvalia: '+33%', horario: '24 hs' },
      flora: 'Balcones productivos · Jazmín · Tipa',
      narrative:
        'Con la vista y el sol garantizados por el nuevo pulmón verde, reciclar torres de oficinas vacías en viviendas jóvenes, coliving y hoteles boutique se vuelve financieramente viable y repuebla el Microcentro.',
      branches: [
        { to: 'S10', label: 'Vida Nocturna: "Ojos en la Calle"', dir: '↑', dist: '50 m', pos: { x: 52, y: 72 }, note: 'Ventanas encendidas + pasaje nocturno' },
        { to: 'S04', label: 'Ir al Patio Gastronómico', dir: '↖', dist: '70 m', pos: { x: 24, y: 76 }, note: 'Bajar a cafés y pérgolas' },
        { to: 'S06', label: 'Volver al Patio Cultural', dir: '↙', dist: '62 m', pos: { x: 14, y: 86 }, note: 'Hacia Lavalle y Reconquista', isBack: true },
      ],
    },
    {
      id: 'S09',
      num: 9,
      title: 'Hub de Movilidad + Cubierta Verde',
      subtitle: 'Estacionamiento subterráneo y e-bikes coronados por una plaza elevada',
      location: 'Av. 9 de Julio y C. Pellegrini · Manzana M-3-1',
      blockId: 'M-3-1',
      kit: 'movilidad',
      sceneType: 'movilidad',
      photo: null,
      defaultAtmo: 'manana',
      tag: 'Movilidad',
      mapPos: [84, 24],
      metrics: { deltaT: '-2.4 °C', permeable: '60%', plusvalia: '+21%', horario: '24 hs' },
      flora: 'Cubierta verde nativa · Jacarandá · Gramíneas',
      narrative:
        'En el borde del polígono, un hub multimodal absorbe autos en subsuelo y ofrece recarga de bicicletas eléctricas bajo una estructura de listones de madera coronada por un parque elevado conectado al pulmón.',
      branches: [
        { to: 'S10', label: 'Vida Nocturna: "Ojos en la Calle"', dir: '↗', dist: '68 m', pos: { x: 68, y: 72 }, note: 'Cierre nocturno del recorrido' },
        { to: 'S01', label: 'Volver al Umbral (Av. Corrientes)', dir: '↺', dist: '120 m', pos: { x: 30, y: 74 }, note: 'Recorrer otra rama desde el inicio' },
      ],
    },
    {
      id: 'S10',
      num: 10,
      title: 'Vida Nocturna: "Ojos en la Calle" (22:00 hs)',
      subtitle: 'El Microcentro deja de morir a las 19 hs: pasajes cálidos y seguros',
      location: 'San Martín y Lavalle · Manzana M-3-7',
      blockId: 'M-3-7',
      kit: 'gastronomico',
      sceneType: 'noche',
      photo: null,
      defaultAtmo: 'noche',
      tag: 'Noche 22h',
      mapPos: [88, 62],
      metrics: { deltaT: '-3.2 °C', permeable: '71%', plusvalia: '+34%', horario: 'Hasta 02 hs' },
      flora: 'Jacarandás iluminados · Medianera verde con luz rasante',
      narrative:
        'A las diez de la noche el Biocentro respira: guirnaldas cálidas entre jacarandás, bares y librerías abiertas, y cientos de ventanas residenciales iluminadas sobre el pulmón generan seguridad natural ("ojos en la calle").',
      branches: [
        { to: 'S01', label: 'Reiniciar recorrido desde El Umbral', dir: '↺', dist: 'Inicio', pos: { x: 32, y: 74 }, note: 'Explorar nuevas bifurcaciones' },
        { to: 'S04', label: 'Ver Patio Gastronómico de día', dir: '↗', dist: '42 m', pos: { x: 70, y: 74 }, note: 'Contraste diurno del corazón de manzana' },
      ],
    },
  ];

  const svState = {
    currentId: 'S01',
    visited: new Set(['S01']),
    atmo: 'atardecer',
    comparePct: 0, // 0 = 100% Biocentro (Después), 50 = split, 100 = 100% Antes
    panX: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartPan: 0,
    photoCache: new Map(),
  };

  function getSit(id) {
    return SITUATIONS.find(s => s.id === id) || SITUATIONS[0];
  }

  function loadPhoto(src, onLoad) {
    if (!src) return null;
    if (svState.photoCache.has(src)) {
      const entry = svState.photoCache.get(src);
      if (entry.loaded) return entry.img;
      return null;
    }
    const img = new Image();
    const entry = { img, loaded: false, failed: false };
    svState.photoCache.set(src, entry);
    img.onload = () => {
      entry.loaded = true;
      onLoad();
    };
    img.onerror = () => {
      entry.failed = true;
      onLoad();
    };
    img.src = src;
    return null;
  }

  function drawScene() {
    const afterCanvas = document.getElementById('sv-canvas-after');
    const beforeCanvas = document.getElementById('sv-canvas-before');
    if (!afterCanvas || !beforeCanvas) return;

    const sit = getSit(svState.currentId);
    const wrap = document.getElementById('sv-stage');
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(640, Math.floor(rect.width * dpr));
    const h = Math.max(360, Math.floor(rect.height * dpr));

    if (afterCanvas.width !== w || afterCanvas.height !== h) {
      afterCanvas.width = w;
      afterCanvas.height = h;
      beforeCanvas.width = w;
      beforeCanvas.height = h;
    }

    // 1. Render "Después" (Biocentro): photorealistic photo if available, else procedural architectural render
    const ctxAfter = afterCanvas.getContext('2d');
    const photoImg = sit.photo ? loadPhoto(sit.photo, drawScene) : null;
    if (photoImg) {
      // Draw cover-fitted with subtle pan parallax
      const imgRatio = photoImg.naturalWidth / photoImg.naturalHeight;
      const canRatio = w / h;
      let drawW, drawH;
      const zoom = 1.08;
      if (canRatio > imgRatio) {
        drawW = w * zoom;
        drawH = drawW / imgRatio;
      } else {
        drawH = h * zoom;
        drawW = drawH * imgRatio;
      }
      const maxShift = (drawW - w) * 0.48;
      const ox = (w - drawW) * 0.5 + svState.panX * maxShift;
      const oy = (h - drawH) * 0.5;
      ctxAfter.clearRect(0, 0, w, h);
      ctxAfter.drawImage(photoImg, ox, oy, drawW, drawH);

      // Subtle atmospheric grading if user switches atmosphere on photo
      if (svState.atmo === 'noche') {
        ctxAfter.fillStyle = 'rgba(12, 24, 52, 0.56)';
        ctxAfter.fillRect(0, 0, w, h);
      } else if (svState.atmo === 'manana') {
        ctxAfter.fillStyle = 'rgba(225, 244, 255, 0.12)';
        ctxAfter.fillRect(0, 0, w, h);
      }
    } else if (window.OxigenoRenderer) {
      window.OxigenoRenderer.renderToCanvas(afterCanvas, sit.sceneType, {
        atmoKey: svState.atmo,
        isBefore: false,
        panOffset: svState.panX,
        seed: 7000 + sit.num * 137,
      });
    }

    // 2. Render "Antes" (Microcentro actual) only when compare slider > 0
    if (svState.comparePct > 0 && window.OxigenoRenderer) {
      window.OxigenoRenderer.renderToCanvas(beforeCanvas, sit.sceneType, {
        atmoKey: svState.atmo,
        isBefore: true,
        panOffset: svState.panX,
        seed: 9000 + sit.num * 73,
      });
    }

    // Apply clip-path for Before/After comparison
    const beforeWrap = document.getElementById('sv-before-wrap');
    const divider = document.getElementById('sv-divider');
    const lblBefore = document.getElementById('sv-lbl-before');
    if (beforeWrap && divider) {
      beforeWrap.style.clipPath = `inset(0 ${100 - svState.comparePct}% 0 0)`;
      divider.style.left = `${svState.comparePct}%`;
      divider.classList.toggle('hidden', svState.comparePct <= 0 || svState.comparePct >= 100);
      if (lblBefore) lblBefore.classList.toggle('hidden', svState.comparePct < 12);
    }
  }

  function goToSituation(id) {
    const sit = getSit(id);
    svState.currentId = sit.id;
    svState.visited.add(sit.id);
    svState.atmo = sit.defaultAtmo;
    svState.panX = 0;

    // Brief smooth transition flash
    const stage = document.getElementById('sv-stage');
    if (stage) {
      stage.classList.add('sv-transitioning');
      setTimeout(() => stage.classList.remove('sv-transitioning'), 220);
    }
    renderStreetViewUI();
    drawScene();
  }

  function renderMinimap() {
    const svg = document.getElementById('sv-minimap-svg');
    if (!svg) return;
    const cur = getSit(svState.currentId);

    // Collect unique undirected edges for clean graph rendering
    const edgeSet = new Set();
    const edges = [];
    SITUATIONS.forEach(s => {
      s.branches.forEach(b => {
        const key = [s.id, b.to].sort().join('-');
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push({ from: s, to: getSit(b.to) });
        }
      });
    });

    const curTargets = new Set(cur.branches.map(b => b.to));

    const edgeMarkup = edges.map(e => {
      const active = (e.from.id === cur.id && curTargets.has(e.to.id)) || (e.to.id === cur.id && curTargets.has(e.from.id));
      return `<line x1="${e.from.mapPos[0]}" y1="${e.from.mapPos[1]}" x2="${e.to.mapPos[0]}" y2="${e.to.mapPos[1]}" stroke="${active ? '#10b981' : 'rgba(120,120,128,0.38)'}" stroke-width="${active ? 1.8 : 0.9}" ${active ? '' : 'stroke-dasharray="2,1.5"'} />`;
    }).join('');

    const nodeMarkup = SITUATIONS.map(s => {
      const isCur = s.id === cur.id;
      const isNext = curTargets.has(s.id);
      const isVis = svState.visited.has(s.id);
      const fill = isCur ? '#10b981' : isNext ? '#f59e0b' : isVis ? '#3b82f6' : '#64748b';
      const r = isCur ? 4.8 : isNext ? 3.8 : 3.1;
      return `
        <g class="cursor-pointer sv-map-node" data-sv-jump="${s.id}">
          ${isCur ? `<circle cx="${s.mapPos[0]}" cy="${s.mapPos[1]}" r="7.5" fill="rgba(16,185,129,0.24)" />` : ''}
          <circle cx="${s.mapPos[0]}" cy="${s.mapPos[1]}" r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="0.9" />
          <text x="${s.mapPos[0]}" y="${s.mapPos[1] + 1.1}" text-anchor="middle" font-size="3.1" font-weight="700" fill="#ffffff" pointer-events="none">${s.num}</text>
          <title>${s.id}: ${s.title}</title>
        </g>
      `;
    }).join('');

    svg.innerHTML = edgeMarkup + nodeMarkup;
    svg.querySelectorAll('[data-sv-jump]').forEach(el => {
      el.addEventListener('click', () => goToSituation(el.dataset.svJump));
    });
  }

  function renderStreetViewUI() {
    const sit = getSit(svState.currentId);

    // Top-left situation badge
    document.getElementById('sv-badge-num').textContent = `${sit.id} · ${sit.num}/10`;
    document.getElementById('sv-badge-tag').textContent = sit.tag;
    document.getElementById('sv-badge-photo').classList.toggle('hidden', !sit.photo);
    document.getElementById('sv-title').textContent = sit.title;
    document.getElementById('sv-location').textContent = sit.location;

    // Atmosphere buttons
    document.querySelectorAll('.sv-atmo-btn').forEach(btn => {
      const act = btn.dataset.svAtmo === svState.atmo;
      btn.className = `sv-atmo-btn px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${act ? 'bg-emerald-600 text-white shadow' : 'text-white/80 hover:text-white'}`;
    });

    // On-scene bifurcation hotspots
    const hotspotsWrap = document.getElementById('sv-hotspots');
    hotspotsWrap.innerHTML = sit.branches.map((br, idx) => {
      const target = getSit(br.to);
      return `
        <button data-sv-go="${br.to}" style="left:${br.pos.x}%; top:${br.pos.y}%;"
          class="sv-hotspot pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-2 px-3 py-2 rounded-full border backdrop-blur-md shadow-xl transition-all duration-200 hover:scale-105 ${
            br.isBack
              ? 'bg-neutral-900/75 border-white/25 text-white/90 hover:bg-neutral-900/95 text-[11px]'
              : 'bg-emerald-950/85 border-emerald-400/60 text-white hover:bg-emerald-700 hover:border-white text-xs'
          }">
          <span class="w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${br.isBack ? 'bg-white/15' : 'bg-emerald-500 text-neutral-950'}">${br.dir}</span>
          <span class="text-left leading-tight">
            <span class="block font-semibold whitespace-nowrap">${br.label}</span>
            <span class="block text-[10px] opacity-80">${target.id} · ${br.dist}</span>
          </span>
        </button>
      `;
    }).join('');

    hotspotsWrap.querySelectorAll('[data-sv-go]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSituation(btn.dataset.svGo);
      });
    });

    // Right sidebar dossier
    document.getElementById('sv-progress-txt').textContent = `${svState.visited.size}/10 exploradas`;
    document.getElementById('sv-progress-bar').style.width = `${(svState.visited.size / SITUATIONS.length) * 100}%`;

    document.getElementById('sv-dossier').innerHTML = `
      <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2 py-0.5 rounded-full bg-emerald-600/15 text-emerald-700 font-mono font-bold text-[10.5px]">${sit.id} · ${sit.tag}</span>
          <span class="font-mono text-[10.5px] text-[var(--muted-foreground)]">${sit.blockId}</span>
        </div>
        <h3 class="text-sm font-bold leading-snug">${sit.title}</h3>
        <p class="text-[11.5px] text-emerald-700 font-medium leading-snug">${sit.subtitle}</p>
        <p class="text-[11.5px] text-[var(--foreground)]/85 leading-relaxed">${sit.narrative}</p>
        <div class="text-[11px] pt-1.5 border-t border-[var(--border)] text-[var(--muted-foreground)]">
          <strong class="text-[var(--foreground)]">Flora nativa:</strong> ${sit.flora}
        </div>
      </section>

      <section class="grid grid-cols-2 gap-2">
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
          <div class="text-[10.5px] text-[var(--muted-foreground)]">Isla de calor</div>
          <div class="font-mono text-sm font-bold text-emerald-700">${sit.metrics.deltaT}</div>
        </div>
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
          <div class="text-[10.5px] text-[var(--muted-foreground)]">Plusvalía local</div>
          <div class="font-mono text-sm font-bold text-emerald-700">${sit.metrics.plusvalia}</div>
        </div>
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
          <div class="text-[10.5px] text-[var(--muted-foreground)]">Suelo permeable</div>
          <div class="font-mono text-sm font-bold">${sit.metrics.permeable}</div>
        </div>
        <div class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-2.5">
          <div class="text-[10.5px] text-[var(--muted-foreground)]">Actividad urbana</div>
          <div class="font-mono text-sm font-bold">${sit.metrics.horario}</div>
        </div>
      </section>

      <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3 space-y-2">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-xs">Bifurcaciones desde aquí</h4>
          <span class="text-[10.5px] text-[var(--muted-foreground)]">${sit.branches.length} caminos</span>
        </div>
        <div class="space-y-1.5">
          ${sit.branches.map(br => `
            <button data-sv-branch="${br.to}" class="w-full text-left p-2 rounded-lg border bg-[var(--card)] border-[var(--border)] hover:border-emerald-600 transition flex items-start gap-2">
              <span class="w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${br.isBack ? 'bg-[var(--background)] text-[var(--muted-foreground)]' : 'bg-emerald-600/15 text-emerald-700'}">${br.dir}</span>
              <div class="min-w-0 flex-1">
                <div class="font-semibold text-[11.5px] flex items-center justify-between gap-1">
                  <span class="truncate">${br.label}</span>
                  <span class="font-mono text-[10px] text-[var(--muted-foreground)] shrink-0">${br.dist}</span>
                </div>
                <div class="text-[10.5px] text-[var(--muted-foreground)]">${br.note}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </section>

      <section class="flex gap-2">
        <button id="sv-jump-3d" class="flex-1 py-2 px-3 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold text-[11.5px] hover:opacity-90 transition">
          Ver manzana en 3D
        </button>
        <button id="sv-walk-3d" class="flex-1 py-2 px-3 rounded-lg border border-emerald-600/40 bg-emerald-600/10 text-emerald-700 font-semibold text-[11.5px] hover:bg-emerald-600/20 transition">
          Caminar 1ª Persona
        </button>
      </section>
    `;

    document.querySelectorAll('[data-sv-branch]').forEach(btn => {
      btn.addEventListener('click', () => goToSituation(btn.dataset.svBranch));
    });
    document.getElementById('sv-jump-3d')?.addEventListener('click', () => {
      window.OxigenoApp?.setMode('sim');
      window.OxigenoSim?.focusBlock(sit.blockId, { stage: 3, kit: sit.kit, night: svState.atmo === 'noche', peatonal: false });
    });
    document.getElementById('sv-walk-3d')?.addEventListener('click', () => {
      window.OxigenoApp?.setMode('sim');
      window.OxigenoSim?.focusBlock(sit.blockId, { stage: 3, kit: sit.kit, night: svState.atmo === 'noche', peatonal: true });
    });

    // Quick-jump situation pills at bottom of stage
    const strip = document.getElementById('sv-strip');
    if (strip) {
      strip.innerHTML = SITUATIONS.map(s => {
        const act = s.id === sit.id;
        const vis = svState.visited.has(s.id);
        return `
          <button data-sv-pill="${s.id}" title="${s.title}"
            class="px-2 py-1 rounded-md text-[10.5px] font-mono font-semibold transition whitespace-nowrap border ${
              act
                ? 'bg-emerald-500 text-neutral-950 border-emerald-400 shadow'
                : vis
                  ? 'bg-neutral-900/80 text-emerald-300 border-emerald-500/40 hover:bg-neutral-800'
                  : 'bg-neutral-900/70 text-white/75 border-white/15 hover:text-white hover:bg-neutral-800'
            }">${s.id}</button>
        `;
      }).join('');
      strip.querySelectorAll('[data-sv-pill]').forEach(btn => {
        btn.addEventListener('click', () => goToSituation(btn.dataset.svPill));
      });
    }

    renderMinimap();
  }

  function initStreetView() {
    const stage = document.getElementById('sv-stage');
    if (!stage) return;

    // Horizontal drag pan
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('input')) return;
      svState.isDragging = true;
      svState.dragStartX = e.clientX;
      svState.dragStartPan = svState.panX;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!svState.isDragging) return;
      const dx = (e.clientX - svState.dragStartX) / Math.max(300, stage.clientWidth * 0.45);
      svState.panX = Math.max(-1, Math.min(1, svState.dragStartPan + dx));
      drawScene();
    });
    const endDrag = () => { svState.isDragging = false; };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Atmosphere buttons
    document.querySelectorAll('.sv-atmo-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        svState.atmo = btn.dataset.svAtmo;
        renderStreetViewUI();
        drawScene();
      });
    });

    // Before / After compare slider
    const cmpSlider = document.getElementById('sv-compare-slider');
    const cmpToggle = document.getElementById('sv-compare-toggle');
    if (cmpSlider) {
      cmpSlider.addEventListener('input', (e) => {
        svState.comparePct = Number(e.target.value);
        drawScene();
      });
    }
    if (cmpToggle) {
      cmpToggle.addEventListener('click', () => {
        svState.comparePct = svState.comparePct > 0 ? 0 : 50;
        if (cmpSlider) cmpSlider.value = String(svState.comparePct);
        cmpToggle.textContent = svState.comparePct > 0 ? 'Ocultar Antes' : 'Comparar Antes/Después';
        drawScene();
      });
    }

    // Keyboard shortcuts when Street View is active
    window.addEventListener('keydown', (e) => {
      const svRoot = document.getElementById('streetview-view');
      if (!svRoot || svRoot.classList.contains('hidden')) return;
      const sit = getSit(svState.currentId);
      if (e.key >= '1' && e.key <= '9') {
        goToSituation('S0' + e.key);
      } else if (e.key === '0') {
        goToSituation('S10');
      } else if (e.key === 'ArrowRight' && sit.branches[0]) {
        goToSituation(sit.branches[0].to);
      } else if (e.key === 'ArrowLeft' && sit.branches[1]) {
        goToSituation(sit.branches[1].to);
      }
    });

    window.addEventListener('resize', () => {
      const svRoot = document.getElementById('streetview-view');
      if (svRoot && !svRoot.classList.contains('hidden')) drawScene();
    });

    renderStreetViewUI();
    drawScene();
  }

  window.OxigenoStreetView = {
    init: initStreetView,
    open: (id) => {
      if (id) goToSituation(id);
      else {
        renderStreetViewUI();
        drawScene();
      }
    },
    redraw: drawScene,
  };
})();
