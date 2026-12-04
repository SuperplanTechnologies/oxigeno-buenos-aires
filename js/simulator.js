(() => {
  // =========================================================================
  // 1. CONSTANTS & METADATA (45 Blocks: 9x5 Real Microcentro Polygon)
  //    North: Av. Córdoba | South: Sarmiento (+ Diagonal Norte)
  //    West: Av. 9 de Julio (+ Obelisco) | East: Av. L. N. Alem
  // =========================================================================
  const GRID_COLS = 9;
  const GRID_ROWS = 5;
  const BLOCK_SIZE = 100;
  const STREET_WIDTH = 14;
  const CELL_PITCH = BLOCK_SIZE + STREET_WIDTH;

  const NS_STREETS = ['Av. 9 de Julio','C. Pellegrini','Suipacha','Esmeralda','Maipú','Florida','San Martín','Reconquista','25 de Mayo','Av. L. N. Alem'];
  const EW_STREETS = ['Av. Córdoba','Viamonte','Tucumán','Lavalle','Av. Corrientes','Sarmiento'];

  const PHOTO_RENDERS = {
    gastronomico: './public/renders/03-patio-gastronomico.jpg',
    estudio: './public/renders/06-claustro-estudio.jpg',
    cultural: './public/renders/09-anfiteatro-cultural.jpg',
    plaza_nativa: './public/renders/08-giro-90-medianeras.jpg',
    movilidad: './public/renders/07-hub-movilidad-cubierta-verde.jpg',
    noche: './public/renders/10-noche-ojos-en-la-calle.jpg',
    manana: './public/renders/01-manana-cafe-flores.jpg',
  };

  function getRenderUrl(kitKey, atmoKey = 'atardecer') {
    if (atmoKey === 'noche') return PHOTO_RENDERS.noche;
    if (atmoKey === 'manana' && kitKey === 'gastronomico') return PHOTO_RENDERS.manana;
    if (PHOTO_RENDERS[kitKey]) return PHOTO_RENDERS[kitKey];
    if (window.OxigenoRenderer) {
      return window.OxigenoRenderer.getStudioRenderUrl(kitKey, atmoKey);
    }
    return PHOTO_RENDERS.gastronomico;
  }

  const KITS = {
    gastronomico: { label: 'Patio Gastronómico Porteño', short: 'Gastronómico', desc: 'Bares, restaurantes, pérgolas de madera y jacarandás.', color: '#c76f3b' },
    estudio: { label: 'Claustro de Estudio y Academias', short: 'Estudio', desc: 'Librerías, academias, coworking y espejo de agua.', color: '#3f7d6a' },
    cultural: { label: 'Anfiteatro y Patio Cultural', short: 'Cultural', desc: 'Gradas bajas para música acústica, arte y cine de verano.', color: '#a85a4a' },
    plaza_nativa: { label: 'Plaza Nativa Rioplatense', short: 'Plaza Nativa', desc: 'Bosque urbano de jacarandá, lapacho y tipa, 85% permeable.', color: '#4e8a4e' },
    movilidad: { label: 'Hub Movilidad + Cubierta Verde', short: 'Movilidad', desc: 'Estacionamiento subterráneo discreto coronado por plaza verde.', color: '#5a7382' },
  };

  const MEDIANERAS = {
    frente_vidriado: { label: 'Frente Vidriado Integral', desc: 'Estructura independiente: abrir la medianera ciega en cafés/academias en PB y frentes vidriados en pisos altos para viviendas recicladas, clínicas y oficinas renovadas.', color: '#3b82a6' },
    jardin_vertical: { label: 'Jardín Vertical', desc: 'Muros verdes que mitigan calor y suavizan la escala.', color: '#3f7d48' },
    balcones: { label: 'Balcones y Ventanas', desc: 'Servidumbre de luz/vista: balcones mirando al pulmón.', color: '#d49a5a' },
    mural: { label: 'Muralismo Porteño', desc: 'Intervenciones artísticas que dan identidad a cada pasaje.', color: '#c25b42' },
  };

  const PITCH_SCENES = [
    { step: 1, title: 'El Diagnóstico: Microcentro Ahogado', sub: '50 manzanas sin plazas interiores y calles vacías desde las 19 hs', body: 'El Microcentro tiene excelente conectividad y patrimonio, pero una densidad asfixiante: el verde más cercano queda a >450 m y cientos de oficinas quedaron vacías post-pandemia.', stage: 0, overlay: 'arquitectura', night: false, sun: 15.5, cam: { yaw: -0.68, pitch: 0.62, dist: 760, tx: 0, tz: 0 } },
    { step: 2, title: 'Cirugía Urbana: Etapa 1 (Piloto 4 Manzanas)', sub: 'Demolición selectiva de piezas chicas y obsoletas a mitad de cuadra', body: 'Preservando los edificios patrimoniales (APH), demolemos piezas chicas sin valor en el medio de las cuadras para abrir el pulmón y dejar entrar el sol.', stage: 1, overlay: 'potencial', night: false, sun: 11.5, cam: { yaw: -0.55, pitch: 0.72, dist: 340, tx: 0, tz: -20 } },
    { step: 3, title: 'La Red Paralela de 50 Manzanas', sub: 'Una ciudad poética dentro de la ciudad, conectada a 0° y 90°', body: 'Al escalar de 4 a 15 y luego a 50 manzanas, los pulmones se conectan en una red peatonal continua con patios gastronómicos, claustros de estudio y plazas nativas.', stage: 3, overlay: 'arquitectura', night: false, sun: 16.5, cam: { yaw: -0.35, pitch: 0.65, dist: 820, tx: 0, tz: 0 } },
    { step: 4, title: 'Vida Nocturna ("Ojos en la Calle")', sub: 'Patios iluminados, bares y ventanas residenciales hasta medianoche', body: 'Mezclando vivienda joven, hostales, academias y gastronomía mirando al pulmón, el Microcentro deja de morir a las 19 hs y reduce hasta 3.5 °C la isla de calor en verano.', stage: 3, overlay: 'arquitectura', night: true, sun: 20.5, cam: { yaw: 0.45, pitch: 0.55, dist: 340, tx: 57, tz: -57 }, render: 'noche', renderCap: 'Vida Nocturna — Pasajes iluminados y "Ojos en la calle"' },
    { step: 5, title: 'Poesía Urbana: Así se Vive el Pulmón', sub: 'Jacarandás, medianeras verdes y nuevas fachadas activas', body: 'Donde antes había contrafrentes oscuros y galpones sin uso, nacen paseos arbolados y cientos de metros lineales de fachadas vivas.', stage: 3, overlay: 'arquitectura', night: false, sun: 17.0, cam: { yaw: 0.62, pitch: 0.52, dist: 290, tx: 57, tz: -57 }, render: 'gastronomico', renderCap: 'Patio Gastronómico Porteño — Medianera verde y jacarandás' },
    { step: 6, title: 'Impacto Inmobiliario y Reconversión', sub: 'Plusvalía en tiempo real + autofinanciamiento por etapas', body: 'El mapa de calor muestra cómo el valor USD/m² sube al ganar frente verde, haciendo rentable reciclar torres de oficinas vacías en viviendas jóvenes, coliving y hoteles boutique.', stage: 3, overlay: 'plusvalia', night: false, sun: 14.0, cam: { yaw: 0.55, pitch: 0.64, dist: 760, tx: 0, tz: 0 } },
  ];

  // Deterministic PRNG
  function createRng(seed) {
    let a = seed;
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // =========================================================================
  // 2. GENERATE 50-BLOCK MICROCENTRO CITY
  // =========================================================================
  const PALETTES = {
    patrimonio: ['#d6cbb8', '#cfc2ab', '#dcd2c0'],
    oficina_activa: ['#8d9ba8', '#7d8c9a', '#96a3ae'],
    oficina_vacia: ['#9b958e', '#8e8983', '#a69f97'],
    candidato: ['#b7a695', '#a89684', '#c2b3a3'],
    consolidado: ['#c4bdb2', '#b8b0a4', '#cdc6bc'],
  };
  const KIT_KEYS = ['gastronomico', 'estudio', 'plaza_nativa', 'cultural', 'gastronomico', 'estudio', 'movilidad'];
  const MED_KEYS = ['jardin_vertical', 'balcones', 'mural'];

  function generateCity() {
    const rng = createRng(18802026);
    const blocks = [];
    const parcels = [];
    const totalW = GRID_COLS * BLOCK_SIZE + (GRID_COLS - 1) * STREET_WIDTH;
    const totalD = GRID_ROWS * BLOCK_SIZE + (GRID_ROWS - 1) * STREET_WIDTH;
    const startX = -totalW / 2 + BLOCK_SIZE / 2;
    const startZ = -totalD / 2 + BLOCK_SIZE / 2;

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const cx = startX + col * CELL_PITCH;
        const cz = startZ + row * CELL_PITCH;
        const id = `M-${row + 1}-${col + 1}`;
        let stage = 3;
        if (col >= 4 && col <= 5 && row >= 1 && row <= 2) stage = 1;
        else if (col >= 2 && col <= 6 && row >= 1 && row <= 3) stage = 2;

        // Older South/East blocks have heavier interior-block colmatación (basamentos/galpones)
        const colmatacion = Math.min(0.95, 0.55 + (row / GRID_ROWS) * 0.25 + (col / GRID_COLS) * 0.18);
        const basamentos = [];
        const bSlots = [
          { rx: -11, rz: -11, w: 20, d: 20 },
          { rx: 11,  rz: -11, w: 20, d: 20 },
          { rx: -11, rz: 11,  w: 20, d: 20 },
          { rx: 11,  rz: 11,  w: 20, d: 20 },
        ];
        for (const bs of bSlots) {
          if (rng() < colmatacion) {
            basamentos.push({
              x: cx + bs.rx + (rng() - 0.5) * 2,
              z: cz + bs.rz + (rng() - 0.5) * 2,
              w: bs.w - rng() * 2,
              d: bs.d - rng() * 2,
              h: 4.5 + rng() * 5.0, // 1 to 3 story interior galpón / cochera / salón bancario
              col: rng() > 0.5 ? '#757068' : '#68655e',
            });
          }
        }

        const isGalerias = (row === 0 && col === 5); // Av. Córdoba / Viamonte / Florida / San Martín

        const block = {
          id, col, row, cx, cz, stage,
          northStreet: EW_STREETS[row], southStreet: EW_STREETS[row + 1],
          westStreet: NS_STREETS[col], eastStreet: NS_STREETS[col + 1],
          kit: KIT_KEYS[(row * 3 + col) % KIT_KEYS.length],
          medianera: MED_KEYS[(row + col) % MED_KEYS.length],
          pedestrianStreets: false,
          basamentos,
          isGalerias,
        };
        blocks.push(block);

        // Denser Microcentro perimeter (28m deep lots, tight party walls)
        const cSz = 28, dep = 28, midW = 44 / 3;
        const specs = [
          { s: 'NW', side: 'NW', mid: false, rx: -36, rz: -36, w: cSz, d: cSz, st: `${block.westStreet} esq. ${block.northStreet}` },
          { s: 'NE', side: 'NE', mid: false, rx: 36,  rz: -36, w: cSz, d: cSz, st: `${block.eastStreet} esq. ${block.northStreet}` },
          { s: 'SW', side: 'SW', mid: false, rx: -36, rz: 36,  w: cSz, d: cSz, st: `${block.westStreet} esq. ${block.southStreet}` },
          { s: 'SE', side: 'SE', mid: false, rx: 36,  rz: 36,  w: cSz, d: cSz, st: `${block.eastStreet} esq. ${block.southStreet}` },
          { s: 'N0', side: 'N', mid: false, rx: -midW, rz: -36, w: midW - 0.3, d: dep, st: block.northStreet },
          { s: 'N1', side: 'N', mid: true,  rx: 0,     rz: -36, w: midW - 0.3, d: dep, st: block.northStreet },
          { s: 'N2', side: 'N', mid: false, rx: midW,  rz: -36, w: midW - 0.3, d: dep, st: block.northStreet },
          { s: 'S0', side: 'S', mid: false, rx: -midW, rz: 36,  w: midW - 0.3, d: dep, st: block.southStreet },
          { s: 'S1', side: 'S', mid: true,  rx: 0,     rz: 36,  w: midW - 0.3, d: dep, st: block.southStreet },
          { s: 'S2', side: 'S', mid: false, rx: midW,  rz: 36,  w: midW - 0.3, d: dep, st: block.southStreet },
          { s: 'W0', side: 'W', mid: false, rx: -36, rz: -midW, w: dep, d: midW - 0.3, st: block.westStreet },
          { s: 'W1', side: 'W', mid: true,  rx: -36, rz: 0,     w: dep, d: midW - 0.3, st: block.westStreet },
          { s: 'W2', side: 'W', mid: false, rx: -36, rz: midW,  w: dep, d: midW - 0.3, st: block.westStreet },
          { s: 'E0', side: 'E', mid: false, rx: 36,  rz: -midW, w: dep, d: midW - 0.3, st: block.eastStreet },
          { s: 'E1', side: 'E', mid: true,  rx: 36,  rz: 0,     w: dep, d: midW - 0.3, st: block.eastStreet },
          { s: 'E2', side: 'E', mid: false, rx: 36,  rz: midW,  w: dep, d: midW - 0.3, st: block.eastStreet },
        ];

        for (const sp of specs) {
          // Real Diagonal Norte (Av. R. Sáenz Peña) cuts SE from Obelisco (9 de Julio & Corrientes) across M-5-1 & M-5-2
          if (row === 4 && col === 0 && (sp.s === 'NW' || sp.s === 'N0' || sp.s === 'W0' || sp.s === 'SE' || sp.s === 'S2' || sp.s === 'E2')) continue;
          if (row === 4 && col === 1 && (sp.s === 'SW' || sp.s === 'W2')) continue;

          const r = rng();
          let cat, floors, year, price, landmarkName = '';
          if (isGalerias) {
            cat = 'patrimonio';
            floors = 6;
            year = 1889;
            price = 2900;
            landmarkName = 'Galerías Pacífico';
          } else if (sp.mid) {
            if (r < 0.64) { cat = 'candidato'; floors = 2 + Math.floor(rng() * 3); year = 1938 + Math.floor(rng() * 35); price = 1250 + Math.round(rng() * 350); }
            else if (r < 0.85) { cat = 'oficina_vacia'; floors = 8 + Math.floor(rng() * 7); year = 1968 + Math.floor(rng() * 25); price = 1500 + Math.round(rng() * 300); }
            else { cat = 'consolidado'; floors = 9 + Math.floor(rng() * 6); year = 1955 + Math.floor(rng() * 40); price = 1800 + Math.round(rng() * 350); }
          } else if (sp.side.length === 2) {
            if (r < 0.28) { cat = 'patrimonio'; floors = 7 + Math.floor(rng() * 5); year = 1912 + Math.floor(rng() * 26); price = 2250 + Math.round(rng() * 400); }
            else if (r < 0.62) { cat = 'oficina_vacia'; floors = 11 + Math.floor(rng() * 9); year = 1972 + Math.floor(rng() * 28); price = 1600 + Math.round(rng() * 350); }
            else { cat = 'oficina_activa'; floors = 12 + Math.floor(rng() * 10); year = 1985 + Math.floor(rng() * 32); price = 2100 + Math.round(rng() * 450); }
          } else {
            if (r < 0.14) { cat = 'patrimonio'; floors = 6 + Math.floor(rng() * 5); year = 1915 + Math.floor(rng() * 25); price = 2150 + Math.round(rng() * 350); }
            else if (r < 0.48) { cat = 'oficina_vacia'; floors = 9 + Math.floor(rng() * 8); year = 1965 + Math.floor(rng() * 30); price = 1550 + Math.round(rng() * 300); }
            else if (r < 0.72) { cat = 'consolidado'; floors = 8 + Math.floor(rng() * 7); year = 1958 + Math.floor(rng() * 40); price = 1850 + Math.round(rng() * 350); }
            else if (r < 0.84) { cat = 'candidato'; floors = 2 + Math.floor(rng() * 3); year = 1940 + Math.floor(rng() * 32); price = 1300 + Math.round(rng() * 320); }
            else { cat = 'oficina_activa'; floors = 10 + Math.floor(rng() * 9); year = 1988 + Math.floor(rng() * 28); price = 2050 + Math.round(rng() * 350); }
          }
          let score = 0;
          if (cat === 'patrimonio') score = 0;
          else {
            if (sp.mid) score += 45;
            if (cat === 'candidato') score += 35;
            else if (cat === 'oficina_vacia') score += 15;
            if (floors <= 4) score += 18;
            else if (floors <= 6) score += 8;
            if (year < 1970) score += 5;
            score = Math.min(99, Math.max(8, score));
          }
          const landM2 = Math.round(sp.w * sp.d);
          const builtM2 = Math.round(landM2 * floors * 0.85);
          const pal = PALETTES[cat];
          parcels.push({
            id: `${id}-${sp.s}`, blockId: id, col, row, side: sp.side, isMidBlock: sp.mid,
            x: cx + sp.rx, z: cz + sp.rz, w: sp.w, d: sp.d, floors, h: floors * 3.2,
            category: cat, aphLevel: isGalerias ? 'Integral' : null, name: landmarkName,
            demolitionScore: score, basePriceM2: price,
            demolished: false, builtM2, landM2, yearBuilt: year, streetName: sp.st,
            tint: pal[Math.floor(rng() * pal.length)],
          });
        }
      }
    }
    return { blocks, parcels };
  }

  // =========================================================================
  // 3. STATE & SIMULATION ENGINE (PARAMETRIC + REAL GCBA/OSM MICROCENTRO)
  // =========================================================================
  const parametricCity = generateCity();
  let realCity = null;
  const state = {
    dataMode: 'parametric', // auto-switches to 'real' when microcentro-real.json loads
    showRealTrees: true,
    realTrees: [],
    realStreetLines: null,
    realMeta: null,
    optimalPassages: [],
    passagesMode: false,
    expandPlazas: true,
    includeConditional: false,
    selectedPassageId: null,
    blocks: parametricCity.blocks,
    parcels: parametricCity.parcels,
    stagePreset: 0,
    toolMode: 'demolish',
    overlay: 'potencial',
    cameraMode: 'orbital',
    sunHour: 15.5,
    nightMode: false,
    beforeCompare: false,
    activeTab: 'economico',
    selectedBlockId: 'M-2-5',
    selectedParcelId: null,
    simParams: { basePriceM2: 1850, acqM2: 1450, demoM2: 190, landM2: 420, tccRatio: 0.40 },
    pitchActive: false,
    pitchIdx: 0,
    pitchPlaying: false,
    pitchTimer: null,
    rmKit: 'gastronomico',
    rmAtmo: 'atardecer',
  };

  function getTreeSpeciesColor(species = '') {
    const s = species.toLowerCase();
    if (s.includes('jacarand')) return '#8d68c4';
    if (s.includes('lapacho') || s.includes('palo borracho') || s.includes('ceibo')) return '#d96b9e';
    if (s.includes('tipa') || s.includes('gomero') || s.includes('magnolia')) return '#2d7a42';
    return '#558f52';
  }

  function buildRealCity(json) {
    const rng = createRng(202604);
    const blocks = (json.blocks || []).map((b, idx) => ({
      ...b,
      kit: KIT_KEYS[idx % KIT_KEYS.length],
      medianera: MED_KEYS[idx % MED_KEYS.length],
      pedestrianStreets: false,
      isGalerias: Math.hypot(b.cx - (json.streetLines?.galerias?.[0] ?? 9999), b.cz - (json.streetLines?.galerias?.[1] ?? 9999)) < 65,
    }));

    const parcels = (json.buildings || []).map((b) => {
      const xs = b.pts.map(pt => pt[0]);
      const zs = b.pts.map(pt => pt[1]);
      const w = Math.max(6, Math.max(...xs) - Math.min(...xs));
      const d = Math.max(6, Math.max(...zs) - Math.min(...zs));
      const pal = PALETTES[b.category] || (b.category === 'baldio' ? ['#a3b18a'] : b.category === 'medio' ? ['#b8b0a4'] : PALETTES.consolidado);
      const basePriceM2 = b.category === 'patrimonio' ? 2450 : (b.category === 'candidato' || b.category === 'baldio') ? 1450 : b.category === 'medio' ? 1780 : 2150;
      return {
        id: b.id,
        smp: b.smp,
        blockId: b.blockId,
        col: b.col,
        row: b.row,
        side: b.side,
        isMidBlock: b.isMidBlock,
        x: b.cx,
        z: b.cz,
        w,
        d,
        pts: b.pts,
        floors: b.floors,
        h: b.h,
        realHeightM: b.realHeightM ?? b.h,
        category: b.category,
        aphLevel: b.aphLevel,
        name: b.name,
        fotRatio: b.fotRatio,
        demolitionScore: b.demolitionScore,
        basePriceM2,
        demolished: false,
        builtM2: b.builtM2,
        landM2: b.areaM2,
        yearBuilt: b.category === 'patrimonio' ? 1920 : b.floors <= 4 ? 1952 : 1976,
        streetName: b.streetName,
        tint: pal[Math.floor(rng() * pal.length)],
      };
    });

    const trees = (json.trees || []).map(t => ({
      ...t,
      col: getTreeSpeciesColor(t.species),
    }));
    return { blocks, parcels, trees, streetLines: json.streetLines, meta: json.meta, optimalPassages: json.optimalPassages || [] };
  }

  function switchDataMode(mode) {
    if (mode === 'real' && !realCity) return;
    state.dataMode = mode;
    state.passagesMode = false;
    state.selectedPassageId = null;
    if (mode === 'real') {
      state.blocks = realCity.blocks;
      state.parcels = realCity.parcels;
      state.realTrees = realCity.trees;
      state.realStreetLines = realCity.streetLines;
      state.realMeta = realCity.meta;
      state.optimalPassages = realCity.optimalPassages;
      state.selectedBlockId = state.blocks[Math.floor(state.blocks.length / 2)]?.id || state.blocks[0]?.id;
    } else {
      state.blocks = parametricCity.blocks;
      state.parcels = parametricCity.parcels;
      state.realTrees = [];
      state.realStreetLines = null;
      state.optimalPassages = [];
      state.selectedBlockId = 'M-2-5';
    }
    state.selectedParcelId = null;
    applyStage(state.stagePreset);
    runSimulation();
    renderUI();
  }

  function getActivePassages() {
    if (state.includeConditional) return state.optimalPassages;
    return state.optimalPassages.filter(p => p.tier !== 'condicional');
  }

  function applyOptimalPassagesSelection() {
    const pSet = new Set();
    for (const pas of getActivePassages()) {
      const ids = (state.expandPlazas && pas.plazaParcelIds) ? pas.plazaParcelIds : pas.parcelIds;
      for (const pid of ids) pSet.add(pid);
    }
    for (const p of state.parcels) {
      p.demolished = pSet.has(p.id);
    }
  }

  function toggleOptimalPassages() {
    if (state.dataMode !== 'real' || !state.optimalPassages.length) return;
    state.passagesMode = !state.passagesMode;
    if (state.passagesMode) {
      applyOptimalPassagesSelection();
      state.beforeCompare = false;
      state.activeTab = 'inspector';
    } else {
      state.selectedPassageId = null;
      applyStage(state.stagePreset);
    }
    runSimulation();
    renderUI();
  }

  // Load 100% real GCBA Cadastral Parcels + Manzanas + APH + Arbolado automatically
  fetch('./public/data/microcentro-gcba.json?v=20261204b')
    .then(r => (r.ok ? r.json() : null))
    .then(json => {
      if (!json || !json.buildings) return;
      realCity = buildRealCity(json);
      switchDataMode('real');
    })
    .catch(() => { /* fallback stays on parametricCity */ });

  function applyStage(maxStage) {
    state.stagePreset = maxStage;
    state.beforeCompare = false;
    const bStage = new Map(state.blocks.map(b => [b.id, b.stage]));
    for (const b of state.blocks) {
      b.pedestrianStreets = maxStage > 0 && b.stage <= maxStage && (b.col % 2 === 1 || b.row === 2);
    }
    for (const p of state.parcels) {
      const st = bStage.get(p.blockId) ?? 3;
      if (maxStage === 0 || st > maxStage) { p.demolished = false; continue; }
      p.demolished = p.isMidBlock && p.category !== 'patrimonio' &&
        (p.category === 'candidato' || p.demolitionScore >= 60 || p.side === 'E' || p.side === 'W');
    }
  }
  applyStage(0);

  let sim = null;
  function runSimulation() {
    const blocks = state.blocks;
    const parcels = state.parcels;
    const params = state.simParams;
    const blockByGrid = new Map();
    const blockOpenSides = new Map();
    const blockMap = new Map();
    for (const b of blocks) {
      blockByGrid.set(`${b.col},${b.row}`, b);
      blockOpenSides.set(b.id, new Set());
      blockMap.set(b.id, b);
    }

    let demolishedCount = 0, demolishedLandM2 = 0, demolishedBuiltM2 = 0;
    for (const p of parcels) {
      const isDem = !state.beforeCompare && p.demolished;
      if (isDem) {
        demolishedCount++;
        demolishedLandM2 += p.landM2;
        demolishedBuiltM2 += p.builtM2;
        if (p.side.length === 1) blockOpenSides.get(p.blockId).add(p.side);
      }
    }

    const openBlockIds = new Set();
    for (const [bid, sides] of blockOpenSides.entries()) {
      if (sides.size > 0) openBlockIds.add(bid);
    }

    const connectedBlockIds = new Set();
    const blockDegree = new Map();
    for (const b of blocks) {
      if (!openBlockIds.has(b.id)) { blockDegree.set(b.id, 0); continue; }
      const s = blockOpenSides.get(b.id);
      let deg = 0;
      const e = blockByGrid.get(`${b.col + 1},${b.row}`);
      const w = blockByGrid.get(`${b.col - 1},${b.row}`);
      const n = blockByGrid.get(`${b.col},${b.row - 1}`);
      const so = blockByGrid.get(`${b.col},${b.row + 1}`);
      if (e && s.has('E') && blockOpenSides.get(e.id)?.has('W')) deg++;
      if (w && s.has('W') && blockOpenSides.get(w.id)?.has('E')) deg++;
      if (n && s.has('N') && blockOpenSides.get(n.id)?.has('S')) deg++;
      if (so && s.has('S') && blockOpenSides.get(so.id)?.has('N')) deg++;
      blockDegree.set(b.id, deg);
      if (deg > 0) connectedBlockIds.add(b.id);
    }

    const netScale = Math.min(1, connectedBlockIds.size / 35);
    const pedBlocks = state.beforeCompare ? 0 : blocks.filter(b => b.pedestrianStreets).length;
    const parcelStates = new Map();

    let totalBefore = 0, totalAfter = 0, totalStandingM2 = 0;
    let convCount = 0, convM2 = 0, greenViewCount = 0, standingCount = 0;

    for (const p of parcels) {
      const isDem = !state.beforeCompare && p.demolished;
      if (isDem) {
        parcelStates.set(p.id, { valueAfterM2: 0, upliftPercent: 0, isConvertible: false, facesOpen: true });
        continue;
      }
      standingCount++;
      const b = blockMap.get(p.blockId);
      const isOpen = openBlockIds.has(b.id);
      const deg = blockDegree.get(b.id) ?? 0;
      let adjOpen = 0;
      for (const [dc, dr] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nb = blockByGrid.get(`${b.col + dc},${b.row + dr}`);
        if (nb && openBlockIds.has(nb.id)) adjOpen++;
      }

      let uplift = 0;
      if (isOpen) {
        uplift += 0.16;
        if (b.kit === 'gastronomico' || b.kit === 'plaza_nativa') uplift += 0.04;
        else if (b.kit === 'estudio' || b.kit === 'cultural') uplift += 0.03;
        uplift += Math.min(0.12, deg * 0.04);
        greenViewCount++;
      } else if (adjOpen > 0) {
        uplift += Math.min(0.08, adjOpen * 0.03);
      }
      if (!state.beforeCompare && b.pedestrianStreets) uplift += 0.045;
      uplift += netScale * 0.09;

      const scale = params.basePriceM2 / 1850;
      const beforeM2 = Math.round(p.basePriceM2 * scale);
      const afterM2 = Math.round(beforeM2 * (1 + uplift));

      totalStandingM2 += p.builtM2;
      totalBefore += beforeM2 * p.builtM2;
      totalAfter += afterM2 * p.builtM2;

      const isConvertible = p.category === 'oficina_vacia' && (isOpen || adjOpen >= 2);
      if (isConvertible) { convCount++; convM2 += p.builtM2; }

      parcelStates.set(p.id, {
        valueAfterM2: afterM2,
        upliftPercent: Math.round(uplift * 1000) / 10,
        isConvertible,
        facesOpen: isOpen,
      });
    }

    const greenM2 = openBlockIds.size * 2450 + demolishedLandM2;
    const permM2 = Math.round(greenM2 * 0.68);
    const trees = openBlockIds.size * 14 + Math.round(demolishedCount * 2.5);
    const cov = openBlockIds.size / blocks.length;
    const tempRed = openBlockIds.size === 0 ? 0 : Math.round((0.6 + cov * 2.9 + (pedBlocks / blocks.length) * 0.5) * 10) / 10;

    const acqUSD = demolishedBuiltM2 * params.acqM2;
    const demoUSD = demolishedBuiltM2 * params.demoM2;
    const landUSD = greenM2 * params.landM2;
    const grossInv = acqUSD + demoUSD + landUSD;
    const tccSave = acqUSD * params.tccRatio;
    const netInv = grossInv - tccSave;
    const plusvalia = Math.max(0, totalAfter - totalBefore);
    const avgBefore = totalStandingM2 ? Math.round(totalBefore / totalStandingM2) : params.basePriceM2;
    const avgAfter = totalStandingM2 ? Math.round(totalAfter / totalStandingM2) : params.basePriceM2;
    const avgUplift = avgBefore ? Math.round(((avgAfter - avgBefore) / avgBefore) * 1000) / 10 : 0;
    const roi = netInv > 0 ? Math.round(((plusvalia - netInv) / netInv) * 100) : 0;
    const selfFund = netInv > 0 ? Math.min(2.5, (plusvalia * 0.22) / netInv) : 0;

    const newUnits = Math.round(convM2 / 55);
    const newResidents = Math.round(newUnits * 1.7);
    const newVenues = openBlockIds.size * 6 + Math.round(demolishedCount * 0.8);
    const distAfter = openBlockIds.size === 0 ? 460 : Math.max(42, Math.round(460 * (1 - Math.pow(cov, 0.55) * 0.89)));
    const activeFacades = openBlockIds.size * 180 + demolishedCount * 48;
    const daylightGain = Math.round(cov * 68 + (demolishedCount / 140) * 18);
    const greenViewPct = standingCount ? Math.round((greenViewCount / standingCount) * 100) : 0;

    sim = {
      parcelStates, openBlockIds, connectedBlockIds, blockOpenSides, blockMap,
      m: {
        demolishedCount, demolishedBuiltM2, openPulmones: openBlockIds.size, connectedPulmones: connectedBlockIds.size,
        grossInv, tccSave, netInv, avgBefore, avgAfter, avgUplift, plusvalia, roi, selfFund,
        convCount, convM2, newUnits, newResidents, newVenues,
        greenM2, permM2, trees, tempRed, rainLiters: permM2 * 45,
        distAfter, activeFacades, daylightGain, greenViewPct,
      },
    };
  }
  runSimulation();

  // =========================================================================
  // 4. CUSTOM 3D PROJECTION ENGINE ON HTML5 CANVAS (0 EXTERNAL DEPS, 60FPS)
  // =========================================================================
  const canvas = document.getElementById('city-canvas');
  const ctx = canvas.getContext('2d');
  let W = 800, H = 600, DPR = 1;

  const cam = { yaw: -0.58, pitch: 0.66, dist: 390, tx: 0, tz: -10 };
  const camTarget = { ...cam };
  const fp = { x: 0, y: 1.85, z: 32, yaw: 0, pitch: 0.04 };
  const keys = new Set();
  let hoveredParcelId = null;
  let lastHitPolys = []; // For accurate mouse picking

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  function getCameraBasis() {
    if (state.cameraMode === 'peatonal') {
      const fx = -Math.sin(fp.yaw) * Math.cos(fp.pitch);
      const fy = Math.sin(fp.pitch);
      const fz = -Math.cos(fp.yaw) * Math.cos(fp.pitch);
      const rx = Math.cos(fp.yaw), ry = 0, rz = -Math.sin(fp.yaw);
      const ux = ry * fz - rz * fy;
      const uy = rz * fx - rx * fz;
      const uz = rx * fy - ry * fx;
      return { cx: fp.x, cy: fp.y, cz: fp.z, fx, fy, fz, rx, ry, rz, ux, uy, uz, fov: Math.min(W, H) * 0.95 };
    }
    const cx = cam.tx + Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.dist;
    const cy = Math.sin(cam.pitch) * cam.dist;
    const cz = cam.tz + Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.dist;
    let fx = cam.tx - cx, fy = -cy, fz = cam.tz - cz;
    const fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;
    let rx = -fz, ry = 0, rz = fx;
    const rl = Math.hypot(rx, rz) || 1;
    rx /= rl; rz /= rl;
    const ux = ry * fz - rz * fy;
    const uy = rz * fx - rx * fz;
    const uz = rx * fy - ry * fx;
    return { cx, cy, cz, fx, fy, fz, rx, ry, rz, ux, uy, uz, fov: Math.min(W, H) * 1.15 };
  }

  function project(x, y, z, b) {
    const dx = x - b.cx, dy = y - b.cy, dz = z - b.cz;
    const depth = dx * b.fx + dy * b.fy + dz * b.fz;
    if (depth < 1.2) return null;
    const px = (dx * b.rx + dy * b.ry + dz * b.rz) * (b.fov / depth) + W / 2;
    const py = -(dx * b.ux + dy * b.uy + dz * b.uz) * (b.fov / depth) + H / 2;
    return { x: px, y: py, d: depth };
  }

  function shadeHex(hex, factor) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
    const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
    const b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
    return `rgb(${r},${g},${b})`;
  }

  function getParcelHex(p, st) {
    if (state.overlay === 'plusvalia') {
      const u = st?.upliftPercent ?? 0;
      if (u <= 2) return '#8d8a84';
      if (u < 12) return '#d1a258';
      if (u < 22) return '#78a665';
      return '#2a855e';
    }
    if (state.overlay === 'aph') {
      if (p.category === 'patrimonio') {
        if (p.aphLevel === 'Integral') return '#1d4ed8';
        if (p.aphLevel === 'Estructural') return '#2563eb';
        if (p.aphLevel === 'Cautelar') return '#0891b2';
        return '#3b82f6';
      }
      return '#a8a49d';
    }
    if (state.overlay === 'potencial') {
      if (p.category === 'patrimonio') return '#3b74a6';
      if (p.category === 'baldio') return '#eab308';
      if (p.demolitionScore >= 66) return '#cf5936';
      if (p.demolitionScore >= 42) return '#de974e';
      return '#aba7a0';
    }
    if (state.overlay === 'reconversion') {
      if (st?.isConvertible) return '#2d9b70';
      if (p.category === 'oficina_vacia') return '#c99347';
      return '#9a9892';
    }
    return p.tint;
  }

  function drawPoly(pts, fill, stroke) {
    if (pts.some(p => !p)) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.7; ctx.stroke(); }
  }

  function drawPrism(x, z, w, d, y0, h, baseHex, basis, sunDir, opts = {}) {
    const hw = w / 2, hd = d / 2, y1 = y0 + h;
    const b0 = project(x - hw, y0, z - hd, basis);
    const b1 = project(x + hw, y0, z - hd, basis);
    const b2 = project(x + hw, y0, z + hd, basis);
    const b3 = project(x - hw, y0, z + hd, basis);
    const t0 = project(x - hw, y1, z - hd, basis);
    const t1 = project(x + hw, y1, z - hd, basis);
    const t2 = project(x + hw, y1, z + hd, basis);
    const t3 = project(x - hw, y1, z + hd, basis);
    if (!b0 || !b1 || !b2 || !b3 || !t0 || !t1 || !t2 || !t3) return null;

    const nightMul = state.nightMode ? 0.52 : 1.0;
    const isHov = opts.hovered;
    const isSel = opts.selected;
    const isCand = opts.highCandidate;
    const stroke = isSel
      ? '#f0b24a'
      : isHov
      ? '#ff4d22'
      : isCand && state.overlay === 'potencial'
      ? '#8a230b'
      : (state.nightMode ? 'rgba(0,0,0,0.45)' : 'rgba(20,24,30,0.28)');

    // Visible faces relative to camera
    const faces = [];
    if (basis.cz > z + hd) faces.push({ pts: [b3, b2, t2, t3], dot: Math.max(0.45, 0.72 + sunDir.z * 0.25), side: 'S' });
    if (basis.cz < z - hd) faces.push({ pts: [b1, b0, t0, t1], dot: Math.max(0.45, 0.72 - sunDir.z * 0.25), side: 'N' });
    if (basis.cx > x + hw) faces.push({ pts: [b2, b1, t1, t2], dot: Math.max(0.45, 0.75 + sunDir.x * 0.28), side: 'E' });
    if (basis.cx < x - hw) faces.push({ pts: [b0, b3, t3, t0], dot: Math.max(0.45, 0.75 - sunDir.x * 0.28), side: 'W' });

    for (const f of faces) {
      const col = shadeHex(baseHex, f.dot * nightMul * (isHov ? 1.18 : 1));
      drawPoly(f.pts, col, stroke);

      // Night warm windows ("Ojos en la calle")
      if (state.nightMode && opts.nightLit && state.overlay === 'arquitectura') {
        const [p0, p1, p2, p3] = f.pts;
        const rows = Math.min(5, Math.max(2, Math.floor(h / 7)));
        ctx.fillStyle = 'rgba(255, 210, 125, 0.75)';
        for (let r = 1; r <= rows; r++) {
          const v = r / (rows + 1);
          for (let c = 1; c <= 3; c++) {
            const u = c / 4;
            const wx = (1 - u) * (p0.x * (1 - v) + p3.x * v) + u * (p1.x * (1 - v) + p2.x * v);
            const wy = (1 - u) * (p0.y * (1 - v) + p3.y * v) + u * (p1.y * (1 - v) + p2.y * v);
            ctx.fillRect(wx - 1.2, wy - 1, 2.4, 2);
          }
        }
      }

      // Exposed medianera treatment indicator
      if (opts.medianeraColor && f.side === opts.medianeraSide) {
        drawPoly(f.pts, opts.medianeraColor, null);
      }
    }

    // Roof
    const roofCol = shadeHex(baseHex, 1.06 * nightMul * (isHov ? 1.18 : 1));
    drawPoly([t0, t1, t2, t3], roofCol, stroke);

    // Clear rooftop target marker on high-potential demolition candidates OR APH heritage shield
    const cx = (t0.x + t1.x + t2.x + t3.x) / 4;
    const cy = (t0.y + t1.y + t2.y + t3.y) / 4;
    if (isCand && (state.overlay === 'potencial' || state.toolMode === 'demolish')) {
      const r = Math.max(3, Math.min(7.5, (4.2 * basis.fov) / ((t0.d + t2.d) / 2)));
      ctx.fillStyle = '#d94420';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1, r * 0.24);
      const s = r * 0.45;
      ctx.beginPath();
      ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy + s);
      ctx.moveTo(cx + s, cy - s); ctx.lineTo(cx - s, cy + s);
      ctx.stroke();
    } else if (opts.isAph && state.overlay === 'aph') {
      const r = Math.max(3, Math.min(7, (4.0 * basis.fov) / ((t0.d + t2.d) / 2)));
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r, cy);
      ctx.closePath();
      ctx.fill();
    }

    // Return screen-space bounding polygon for hit testing (roof + base)
    return [t0, t1, t2, t3, b0, b1, b2, b3];
  }

  function drawPolygonBuilding(p, baseHex, basis, sunDir, opts = {}) {
    const pts = p.pts;
    if (!pts || pts.length < 3) return null;
    const y0 = 0.2, y1 = 0.2 + p.h;
    const baseProj = [];
    const topProj = [];
    for (let i = 0; i < pts.length; i++) {
      const bp = project(pts[i][0], y0, pts[i][1], basis);
      const tp = project(pts[i][0], y1, pts[i][1], basis);
      if (!bp || !tp) return null;
      baseProj.push(bp);
      topProj.push(tp);
    }

    const nightMul = state.nightMode ? 0.52 : 1.0;
    const isHov = opts.hovered;
    const isSel = opts.selected;
    const isCand = opts.highCandidate;
    const stroke = isSel
      ? '#f0b24a'
      : isHov
      ? '#ff4d22'
      : isCand && state.overlay === 'potencial'
      ? '#8a230b'
      : (state.nightMode ? 'rgba(0,0,0,0.45)' : 'rgba(20,24,30,0.28)');

    // Compute winding to get outward wall normals
    let signedArea = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, z1] = pts[i];
      const [x2, z2] = pts[(i + 1) % pts.length];
      signedArea += x1 * z2 - x2 * z1;
    }
    const cw = signedArea > 0 ? 1 : -1;

    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length;
      const [x1, z1] = pts[i];
      const [x2, z2] = pts[j];
      const ex = x2 - x1, ez = z2 - z1;
      const len = Math.hypot(ex, ez) || 1;
      const nx = (ez / len) * cw;
      const nz = (-ex / len) * cw;
      const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
      const toCamX = basis.cx - mx, toCamZ = basis.cz - mz;
      if (nx * toCamX + nz * toCamZ < 0) continue;

      const dot = Math.max(0.45, 0.74 + (nx * sunDir.x + nz * sunDir.z) * 0.26);
      const col = shadeHex(baseHex, dot * nightMul * (isHov ? 1.18 : 1));
      drawPoly([baseProj[i], baseProj[j], topProj[j], topProj[i]], col, stroke);
    }

    // Roof cap
    const roofCol = shadeHex(baseHex, 1.06 * nightMul * (isHov ? 1.18 : 1));
    drawPoly(topProj, roofCol, stroke);

    // Rooftop badges (demolition candidate × OR APH heritage shield)
    const rc = project(p.x, y1 + 0.4, p.z, basis);
    if (rc) {
      if (isCand && (state.overlay === 'potencial' || state.toolMode === 'demolish')) {
        const r = Math.max(2.8, Math.min(7, (3.8 * basis.fov) / rc.d));
        ctx.fillStyle = '#d94420';
        ctx.beginPath(); ctx.arc(rc.x, rc.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, r * 0.24);
        const s = r * 0.45;
        ctx.beginPath();
        ctx.moveTo(rc.x - s, rc.y - s); ctx.lineTo(rc.x + s, rc.y + s);
        ctx.moveTo(rc.x + s, rc.y - s); ctx.lineTo(rc.x - s, rc.y + s);
        ctx.stroke();
      } else if (p.category === 'patrimonio' && state.overlay === 'aph') {
        const r = Math.max(3, Math.min(7, (4.0 * basis.fov) / rc.d));
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(rc.x, rc.y - r);
        ctx.lineTo(rc.x + r, rc.y);
        ctx.lineTo(rc.x, rc.y + r);
        ctx.lineTo(rc.x - r, rc.y);
        ctx.closePath();
        ctx.fill();
      }
    }

    return topProj.concat(baseProj);
  }

  function renderFrame() {
    // Smooth camera interpolation
    if (state.cameraMode === 'orbital') {
      cam.yaw += (camTarget.yaw - cam.yaw) * 0.12;
      cam.pitch += (camTarget.pitch - cam.pitch) * 0.12;
      cam.dist += (camTarget.dist - cam.dist) * 0.12;
      cam.tx += (camTarget.tx - cam.tx) * 0.12;
      cam.tz += (camTarget.tz - cam.tz) * 0.12;
    } else {
      const spd = 1.6;
      const fx = -Math.sin(fp.yaw), fz = -Math.cos(fp.yaw);
      const rx = Math.cos(fp.yaw), rz = -Math.sin(fp.yaw);
      if (keys.has('w') || keys.has('arrowup')) { fp.x += fx * spd; fp.z += fz * spd; }
      if (keys.has('s') || keys.has('arrowdown')) { fp.x -= fx * spd; fp.z -= fz * spd; }
      if (keys.has('a') || keys.has('arrowleft')) { fp.x -= rx * spd; fp.z -= rz * spd; }
      if (keys.has('d') || keys.has('arrowright')) { fp.x += rx * spd; fp.z += rz * spd; }
    }

    // Sky gradient based on Buenos Aires sun hour / night mode
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (state.nightMode) {
      grad.addColorStop(0, '#0b1220');
      grad.addColorStop(1, '#192438');
    } else if (state.sunHour < 8.5 || state.sunHour > 17) {
      grad.addColorStop(0, '#d9b596');
      grad.addColorStop(1, '#ede1d1');
    } else {
      grad.addColorStop(0, '#c8d9e8');
      grad.addColorStop(1, '#e6ecee');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const basis = getCameraBasis();

    // Sun vector (Buenos Aires -34.6° -> sun leans North / -Z)
    const norm = Math.max(0, Math.min(1, (state.sunHour - 6.5) / 13));
    const ang = norm * Math.PI;
    const sunDir = { x: Math.cos(ang), y: Math.sin(ang) * 0.85 + 0.2, z: -Math.sin(ang) * 0.55 };
    const shadowScale = state.nightMode ? 0 : Math.min(1.6, 0.35 / Math.max(0.22, sunDir.y));

    // Draw base city asphalt plane
    const isReal = state.dataMode === 'real';
    const halfW = isReal ? 660 : (GRID_COLS * CELL_PITCH) / 2 + 25;
    const halfD = isReal ? 460 : (GRID_ROWS * CELL_PITCH) / 2 + 25;
    const gp = [
      project(-halfW, 0, -halfD, basis),
      project(halfW, 0, -halfD, basis),
      project(halfW, 0, halfD, basis),
      project(-halfW, 0, halfD, basis),
    ];
    drawPoly(gp, state.nightMode ? '#1e2229' : '#4a4e54', null);

    // Draw blocks (real GCBA cadastral manzana polygons OR parametric 45-block grid)
    const hitPolys = [];
    const convexHull2D = (pts) => {
      if (pts.length <= 3) return pts;
      const sorted = pts.slice().sort((a, b) => a.x === b.x ? a.y - b.y : a.x - b.x);
      const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
      const lower = [];
      for (const p of sorted) {
        while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
        lower.push(p);
      }
      const upper = [];
      for (let i = sorted.length - 1; i >= 0; i--) {
        const p = sorted[i];
        while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
        upper.push(p);
      }
      lower.pop();
      upper.pop();
      return lower.concat(upper);
    };
    const pushHitPoly = (p, pts, isDemolished = false) => {
      if (!pts || !pts.length || pts.some(pt => !pt)) return;
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const pt of pts) {
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.y > maxY) maxY = pt.y;
      }
      const hull = isDemolished ? pts : convexHull2D(pts);
      hitPolys.push({ p, minX, maxX, minY, maxY, hull, isDemolished });
    };

    if (isReal) {
      for (const b of state.blocks) {
        if (!b.pts) continue;
        const isSel = b.id === state.selectedBlockId;
        const bPts = b.pts.map(pt => project(pt[0], 0.08, pt[1], basis));
        drawPoly(bPts, state.nightMode ? '#2b3038' : '#c9c3b8', isSel ? '#f0b24a' : (state.nightMode ? '#1a1e24' : '#9c968b'));
      }
      // Draw lush green permeable garden pads directly on every demolished real GCBA parcel footprint (and register them as pickable so they can be restored!)
      if (!state.beforeCompare) {
        for (const p of state.parcels) {
          if (!p.demolished || !p.pts) continue;
          const isHov = p.id === hoveredParcelId;
          const isCondPad = p.category === 'medio' || (p.floors >= 4 && p.floors <= 7);
          const gPts = p.pts.map(pt => project(pt[0], 0.18, pt[1], basis));
          const padFill = isHov
            ? (state.nightMode ? '#2f6e45' : '#6cb862')
            : isCondPad
              ? (state.nightMode ? '#374a5a' : '#74a87e')
              : (state.nightMode ? '#214d31' : '#589950');
          const padStroke = isHov
            ? '#facc15'
            : isCondPad
              ? '#8b5cf6'
              : (state.nightMode ? '#2f6e45' : '#3d7838');
          drawPoly(gPts, padFill, padStroke);
          pushHitPoly(p, gPts, true);
        }
      }
    } else {
      for (const b of state.blocks) {
        const isOpen = sim.openBlockIds.has(b.id);
        const openSides = sim.blockOpenSides.get(b.id);
        const isSel = b.id === state.selectedBlockId;

        if (!state.beforeCompare && b.pedestrianStreets) {
          const ps = [
            project(b.cx - 57, 0.05, b.cz - 57, basis),
            project(b.cx + 57, 0.05, b.cz - 57, basis),
            project(b.cx + 57, 0.05, b.cz + 57, basis),
            project(b.cx - 57, 0.05, b.cz + 57, basis),
          ];
          drawPoly(ps, state.nightMode ? '#4a4035' : '#ccb89c', null);
        }

        const sw = [
          project(b.cx - 50, 0.1, b.cz - 50, basis),
          project(b.cx + 50, 0.1, b.cz - 50, basis),
          project(b.cx + 50, 0.1, b.cz + 50, basis),
          project(b.cx - 50, 0.1, b.cz + 50, basis),
        ];
        drawPoly(sw, state.nightMode ? '#2f343b' : '#c7c1b6', isSel ? '#f0b24a' : null);

        const core = [
          project(b.cx - 22, 0.2, b.cz - 22, basis),
          project(b.cx + 22, 0.2, b.cz - 22, basis),
          project(b.cx + 22, 0.2, b.cz + 22, basis),
          project(b.cx - 22, 0.2, b.cz + 22, basis),
        ];
        if (!isOpen) {
          drawPoly(core, state.nightMode ? '#21252b' : '#7a7771', null);
        } else {
          drawPoly(core, state.nightMode ? '#224730' : '#5c9152', null);
          const pathCol = state.nightMode ? '#5e5548' : '#dcd0bc';
          const drawStrip = (x0, z0, x1, z1) => drawPoly([
            project(b.cx + x0, 0.25, b.cz + z0, basis),
            project(b.cx + x1, 0.25, b.cz + z0, basis),
            project(b.cx + x1, 0.25, b.cz + z1, basis),
            project(b.cx + x0, 0.25, b.cz + z1, basis),
          ], pathCol, null);

          drawStrip(-9, -9, 9, 9);
          if (openSides.has('N')) drawStrip(-5, -56, 5, 0);
          if (openSides.has('S')) drawStrip(-5, 0, 5, 56);
          if (openSides.has('E')) drawStrip(0, -5, 56, 5);
          if (openSides.has('W')) drawStrip(-56, -5, 0, 5);

          if (b.kit === 'estudio') {
            drawPoly([
              project(b.cx - 10, 0.3, b.cz - 4, basis),
              project(b.cx + 10, 0.3, b.cz - 4, basis),
              project(b.cx + 10, 0.3, b.cz + 4, basis),
              project(b.cx - 10, 0.3, b.cz + 4, basis),
            ], state.nightMode ? '#22536b' : '#58a3ba', null);
          } else if (b.kit === 'gastronomico') {
            drawPoly([
              project(b.cx - 12, 0.3, b.cz - 10, basis),
              project(b.cx + 2, 0.3, b.cz - 10, basis),
              project(b.cx + 2, 0.3, b.cz + 2, basis),
              project(b.cx - 12, 0.3, b.cz + 2, basis),
            ], '#9c663d', null);
          }

          if (state.nightMode) {
            const cPt = project(b.cx, 2, b.cz, basis);
            if (cPt) {
              const rad = Math.max(8, Math.min(48, (26 * basis.fov) / cPt.d));
              const rg = ctx.createRadialGradient(cPt.x, cPt.y, 1, cPt.x, cPt.y, rad);
              rg.addColorStop(0, 'rgba(255, 200, 105, 0.65)');
              rg.addColorStop(1, 'rgba(255, 175, 70, 0)');
              ctx.fillStyle = rg;
              ctx.beginPath(); ctx.arc(cPt.x, cPt.y, rad, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }
      // Also register demolished parametric parcel footprints as pickable so users can click/right-click to restore them
      if (!state.beforeCompare) {
        for (const p of state.parcels) {
          if (!p.demolished) continue;
          const hw = (p.w - 0.8) / 2, hd = (p.d - 0.8) / 2;
          const gPts = [
            project(p.x - hw, 0.24, p.z - hd, basis),
            project(p.x + hw, 0.24, p.z - hd, basis),
            project(p.x + hw, 0.24, p.z + hd, basis),
            project(p.x - hw, 0.24, p.z + hd, basis),
          ];
          if (p.id === hoveredParcelId) {
            drawPoly(gPts, 'rgba(108, 184, 98, 0.55)', '#facc15');
          }
          pushHitPoly(p, gPts, true);
        }
      }
    }

    // Real Diagonal Norte & Obelisco coordinates
    const totalW_dn = GRID_COLS * BLOCK_SIZE + (GRID_COLS - 1) * STREET_WIDTH;
    const totalD_dn = GRID_ROWS * BLOCK_SIZE + (GRID_ROWS - 1) * STREET_WIDTH;
    const obX = isReal && state.realStreetLines?.obelisco ? state.realStreetLines.obelisco[0] : (-totalW_dn / 2 - STREET_WIDTH / 2 - 8);
    const obZ = isReal && state.realStreetLines?.obelisco ? state.realStreetLines.obelisco[1] : (-totalD_dn / 2 + 4 * CELL_PITCH - STREET_WIDTH / 2);
    if (!isReal) {
      const dnDx = 195, dnDz = 160, dnW = 11;
      drawPoly([
        project(obX - dnW, 0.14, obZ + dnW, basis),
        project(obX + dnW, 0.14, obZ - dnW, basis),
        project(obX + dnDx + dnW, 0.14, obZ + dnDz - dnW, basis),
        project(obX + dnDx - dnW, 0.14, obZ + dnDz + dnW, basis),
      ], state.nightMode ? '#262b34' : '#5e636b', null);
    }

    // Collect renderable 3D items (buildings + interior basamentos + Obelisco + trees) sorted back-to-front
    const demolishedSet = new Set(
      state.beforeCompare ? [] : state.parcels.filter(p => p.demolished).map(p => p.id)
    );

    const drawList = [];
    for (const p of state.parcels) {
      if (!state.beforeCompare && p.demolished) {
        // Plant native trees directly on demolished real GCBA footprints!
        if (isReal) {
          const distSq = (p.x - basis.cx) ** 2 + (6 - basis.cy) ** 2 + (p.z - basis.cz) ** 2;
          drawList.push({ type: 't', x: p.x, z: p.z, col: (p.row + p.col) % 2 === 0 ? '#8d68c4' : '#d67da0', h: 7.5, monumental: false, distSq });
        }
        continue;
      }
      const distSq = (p.x - basis.cx) ** 2 + (p.h / 2 - basis.cy) ** 2 + (p.z - basis.cz) ** 2;
      drawList.push({ type: 'b', p, distSq });
    }
    // Interior-block colmatación in parametric mode
    if (!isReal) {
      for (const b of state.blocks) {
        const isOpen = !state.beforeCompare && sim.openBlockIds.has(b.id);
        if (isOpen || !b.basamentos) continue;
        for (const bm of b.basamentos) {
          const distSq = (bm.x - basis.cx) ** 2 + (bm.h / 2 - basis.cy) ** 2 + (bm.z - basis.cz) ** 2;
          drawList.push({ type: 'bm', bm, distSq });
        }
      }
    }
    // Iconic Obelisco landmark at Av. 9 de Julio & Av. Corrientes
    drawList.push({
      type: 'obelisco',
      x: obX,
      z: obZ,
      distSq: (obX - basis.cx) ** 2 + (33 - basis.cy) ** 2 + (obZ - basis.cz) ** 2,
    });
    if (isReal && state.showRealTrees) {
      for (const t of state.realTrees) {
        const distSq = (t.x - basis.cx) ** 2 + (6 - basis.cy) ** 2 + (t.z - basis.cz) ** 2;
        drawList.push({
          type: 't',
          x: t.x,
          z: t.z,
          col: t.col,
          h: t.monumental ? Math.min(13, Math.max(7.5, t.height * 0.5)) : 5.2,
          monumental: t.monumental,
          distSq,
        });
      }
    }
    for (const b of state.blocks) {
      if (!sim.openBlockIds.has(b.id)) continue;
      const treeSpots = [
        [-15, -14, '#8d68c4'], // Jacarandá
        [15, -14, '#4e8f4b'],  // Tipa
        [-14, 15, '#d67da0'],  // Lapacho
        [15, 14, '#8d68c4'],   // Jacarandá
      ];
      for (const [ox, oz, col] of treeSpots) {
        const tx = b.cx + ox, tz = b.cz + oz;
        const distSq = (tx - basis.cx) ** 2 + (5 - basis.cy) ** 2 + (tz - basis.cz) ** 2;
        drawList.push({ type: 't', x: tx, z: tz, col, h: 5.5, monumental: false, distSq });
      }
    }
    drawList.sort((a, b) => b.distSq - a.distSq);

    // Draw shadows first on ground (parametric mode)
    if (!state.nightMode && !isReal) {
      ctx.fillStyle = 'rgba(20, 26, 36, 0.14)';
      for (const item of drawList) {
        if (item.type !== 'b') continue;
        const p = item.p;
        const sx = -sunDir.x * p.h * shadowScale;
        const sz = -sunDir.z * p.h * shadowScale;
        const hw = p.w / 2, hd = p.d / 2;
        const shPts = [
          project(p.x - hw + sx, 0.15, p.z - hd + sz, basis),
          project(p.x + hw + sx, 0.15, p.z - hd + sz, basis),
          project(p.x + hw + sx, 0.15, p.z + hd + sz, basis),
          project(p.x - hw + sx, 0.15, p.z + hd + sz, basis),
        ];
        drawPoly(shPts, 'rgba(20, 26, 36, 0.13)', null);
      }
    }

    // Draw 3D buildings, interior basamentos, Obelisco & trees back-to-front
    for (const item of drawList) {
      if (item.type === 'obelisco') {
        drawPrism(item.x, item.z, 7.5, 7.5, 0.2, 67.5, '#f4f2ec', basis, sunDir, {});
        continue;
      }
      if (item.type === 'bm') {
        const bm = item.bm;
        drawPrism(bm.x, bm.z, bm.w, bm.d, 0.2, bm.h, bm.col, basis, sunDir, {});
        continue;
      }
      if (item.type === 't') {
        const th = item.h || 5.5;
        const top = project(item.x, th, item.z, basis);
        const base = project(item.x, 0.3, item.z, basis);
        if (!top || !base) continue;
        const radScale = item.monumental ? 6.4 : 4.0;
        const r = Math.max(2.5, Math.min(24, (radScale * basis.fov) / top.d));
        if (item.monumental) {
          ctx.strokeStyle = 'rgba(234, 179, 8, 0.85)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(base.x, base.y, r * 0.95, r * 0.45, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = '#5c4636';
        ctx.lineWidth = Math.max(1, r * 0.22);
        ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(top.x, top.y); ctx.stroke();
        ctx.fillStyle = state.nightMode ? shadeHex(item.col, 0.62) : item.col;
        ctx.beginPath(); ctx.arc(top.x, top.y, r, 0, Math.PI * 2); ctx.fill();
        continue;
      }

      const p = item.p;
      const pState = sim.parcelStates.get(p.id);
      const b = sim.blockMap.get(p.blockId);
      const baseHex = getParcelHex(p, pState);

      let medianeraColor = null, medianeraSide = null;
      if (!p.isMidBlock && p.side.length === 1 && demolishedSet.has(`${p.blockId}-${p.side}1`)) {
        medianeraColor = MEDIANERAS[b.medianera].color;
        if (p.side === 'N' || p.side === 'S') medianeraSide = p.x < b.cx ? 'E' : 'W';
        else medianeraSide = p.z < b.cz ? 'S' : 'N';
      }

      const bOpts = {
        hovered: p.id === hoveredParcelId,
        selected: p.id === state.selectedParcelId,
        highCandidate: p.category !== 'patrimonio' && p.demolitionScore >= 68,
        isAph: p.category === 'patrimonio',
        nightLit: pState?.facesOpen || pState?.isConvertible || p.category === 'consolidado',
        medianeraColor,
        medianeraSide,
      };
      const poly = (isReal && p.pts)
        ? drawPolygonBuilding(p, baseHex, basis, sunDir, bOpts)
        : drawPrism(p.x, p.z, p.w - 0.8, p.d - 0.8, 0.2, p.h, baseHex, basis, sunDir, bOpts);

      if (poly) {
        pushHitPoly(p, poly, false);
      }
    }
    lastHitPolys = hitPolys;

    // Draw Microcentro street name labels in orbital mode
    if (state.cameraMode === 'orbital') {
      const totalW = GRID_COLS * BLOCK_SIZE + (GRID_COLS - 1) * STREET_WIDTH;
      const totalD = GRID_ROWS * BLOCK_SIZE + (GRID_ROWS - 1) * STREET_WIDTH;
      const startX = -totalW / 2;
      const startZ = -totalD / 2;

      const drawStreetBadge = (label, x, z) => {
        const pt = project(x, 1.2, z, basis);
        if (!pt || pt.x < -40 || pt.x > W + 40 || pt.y < -20 || pt.y > H + 20) return;
        ctx.font = '600 10px system-ui, -apple-system, sans-serif';
        const tw = ctx.measureText(label).width;
        const px = pt.x - tw / 2 - 5;
        const py = pt.y - 8;
        ctx.fillStyle = state.nightMode ? 'rgba(15, 22, 34, 0.88)' : 'rgba(24, 27, 31, 0.84)';
        ctx.beginPath();
        ctx.roundRect(px, py, tw + 10, 16, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, pt.x, pt.y);
      };

      // Draw glowing route lines for algorithmically discovered Optimal Passages (Directos + optional Condicionales)
      if (isReal && state.passagesMode && state.optimalPassages.length) {
        for (const pas of getActivePassages()) {
          const isSelPas = pas.id === state.selectedPassageId;
          const isCorner = pas.axis === 'Esquinas';
          const isCond = pas.tier === 'condicional';
          const pts = pas.pathPts.map(pt => project(pt[0], 1.5, pt[1], basis)).filter(Boolean);
          if (pts.length >= 2) {
            ctx.strokeStyle = isSelPas ? '#facc15' : (isCond ? '#8b5cf6' : (isCorner ? '#f59e0b' : '#10b981'));
            ctx.lineWidth = isSelPas ? 5 : 3.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.stroke();
          }
          const mid = project(pas.cx, 10, pas.cz, basis);
          if (mid && mid.x > 0 && mid.x < W && mid.y > 0 && mid.y < H) {
            const lbl = isCond ? `◇ ${pas.streets}` : (isCorner ? `◆ ${pas.streets}` : `★ ${pas.streets}`);
            ctx.font = '700 10px system-ui, sans-serif';
            const tw = ctx.measureText(lbl).width;
            ctx.fillStyle = isSelPas ? 'rgba(202,138,4,0.95)' : (isCond ? 'rgba(109,40,217,0.92)' : (isCorner ? 'rgba(180,83,9,0.92)' : 'rgba(5,122,85,0.92)'));
            ctx.beginPath();
            ctx.roundRect(mid.x - tw / 2 - 6, mid.y - 9, tw + 12, 18, 5);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(lbl, mid.x, mid.y);
          }
        }
      }

      if (isReal && state.realStreetLines) {
        for (const s of state.realStreetLines.ns) {
          drawStreetBadge(s.name, s.x, 405);
        }
        for (const s of state.realStreetLines.ew) {
          drawStreetBadge(s.name, -575, s.z);
        }
        drawStreetBadge('Obelisco', obX, obZ - 18);
        drawStreetBadge('Diagonal Norte', obX + 110, obZ + 90);
        if (state.realStreetLines.galerias) {
          drawStreetBadge('Galerías Pacífico (APH)', state.realStreetLines.galerias[0], state.realStreetLines.galerias[1]);
        }
        drawStreetBadge('→ Catalinas / CCK / Luna Park', 575, 0);
      } else {
        // North-South streets (Av. 9 de Julio -> Av. L. N. Alem)
        for (let i = 0; i <= GRID_COLS; i++) {
          const sx = startX + i * CELL_PITCH - STREET_WIDTH / 2;
          drawStreetBadge(NS_STREETS[i], sx, totalD / 2 + 16);
        }
        // East-West streets (Av. Córdoba -> Sarmiento)
        for (let j = 0; j <= GRID_ROWS; j++) {
          const sz = startZ + j * CELL_PITCH - STREET_WIDTH / 2;
          drawStreetBadge(EW_STREETS[j], -totalW / 2 - 26, sz);
        }
        // Recognizable Buenos Aires landmarks & boundary cues
        drawStreetBadge('Obelisco', obX - 8, obZ - 16);
        drawStreetBadge('Diagonal Norte', obX + 95, obZ + 82);
        const galBlock = state.blocks.find(b => b.isGalerias);
        if (galBlock) drawStreetBadge('Galerías Pacífico (APH)', galBlock.cx, galBlock.cz);
        drawStreetBadge('→ Catalinas / CCK / Luna Park', totalW / 2 + 60, 0);
      }
    }

    requestAnimationFrame(renderFrame);
  }
  requestAnimationFrame(renderFrame);

  // =========================================================================
  // 5. POINTER / CAMERA / PICKING INTERACTIONS
  // =========================================================================
  let dragging = false, rightDrag = false, startX = 0, startY = 0, lastX = 0, lastY = 0;
  const demolishHistory = [];

  function setParcelDemolished(p, nextVal) {
    if (!p || p.category === 'patrimonio' || p.demolished === nextVal) return;
    demolishHistory.push({ id: p.id, prev: p.demolished });
    if (demolishHistory.length > 80) demolishHistory.shift();
    state.beforeCompare = false;
    p.demolished = nextVal;
    runSimulation();
    renderUI();
  }

  function undoLastDemolish() {
    while (demolishHistory.length) {
      const entry = demolishHistory.pop();
      const p = state.parcels.find(x => x.id === entry.id);
      if (p) {
        state.beforeCompare = false;
        p.demolished = entry.prev;
        state.selectedParcelId = p.id;
        state.selectedBlockId = p.blockId;
        runSimulation();
        renderUI();
        return;
      }
    }
    renderUI();
  }

  function resetAllDemolitions() {
    demolishHistory.length = 0;
    state.passagesMode = false;
    state.selectedPassageId = null;
    state.beforeCompare = false;
    state.stagePreset = 0;
    for (const p of state.parcels) p.demolished = false;
    for (const b of state.blocks) b.pedestrianStreets = false;
    runSimulation();
    renderUI();
  }

  function pointInPoly(mx, my, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > my) !== (yj > my)) && (mx < ((xj - xi) * (my - yi)) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function pickParcelAt(mx, my) {
    // Iterate front-to-back (reverse of draw order) using exact polygon hit testing so tall neighbors never steal clicks from adjacent demolished lots
    for (let i = lastHitPolys.length - 1; i >= 0; i--) {
      const h = lastHitPolys[i];
      if (mx < h.minX || mx > h.maxX || my < h.minY || my > h.maxY) continue;
      if (h.hull && h.hull.length >= 3) {
        if (pointInPoly(mx, my, h.hull)) return h.p;
      } else {
        return h.p;
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    rightDrag = e.button === 2 || e.shiftKey;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  window.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;

    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      if (state.cameraMode === 'peatonal') {
        fp.yaw -= dx * 0.005;
        fp.pitch = Math.max(-0.4, Math.min(0.6, fp.pitch - dy * 0.004));
      } else if (rightDrag) {
        const panScale = camTarget.dist * 0.0014;
        const cos = Math.cos(camTarget.yaw), sin = Math.sin(camTarget.yaw);
        camTarget.tx -= (dx * cos + dy * sin) * panScale;
        camTarget.tz -= (-dx * sin + dy * cos) * panScale;
      } else {
        camTarget.yaw -= dx * 0.006;
        camTarget.pitch = Math.max(0.18, Math.min(1.42, camTarget.pitch + dy * 0.005));
      }
      document.getElementById('hover-tooltip').classList.add('hidden');
      return;
    }

    if (state.cameraMode === 'orbital' && mx >= 0 && my >= 0 && mx <= W && my <= H) {
      const hit = pickParcelAt(mx, my);
      hoveredParcelId = hit ? hit.id : null;
      const tt = document.getElementById('hover-tooltip');
      if (hit) {
        canvas.style.cursor = 'pointer';
        const st = sim.parcelStates.get(hit.id);
        document.getElementById('tt-street').textContent = hit.name ? `${hit.name} (${hit.streetName})` : hit.streetName;
        const catEl = document.getElementById('tt-cat');
        const aphBadge = hit.aphLevel ? `APH · ${hit.aphLevel}` : 'Patrimonio APH';
        const catMap = {
          baldio: ['Baldío / Estacionamiento (0 m)', 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'],
          candidato: ['Bajo (1–3 pisos) · Candidato', 'bg-orange-500/25 text-orange-200 border border-orange-400/30'],
          medio: ['Condicional (4–7p, sin APH)', 'bg-violet-500/25 text-violet-200 border border-violet-400/40'],
          alto: ['Torre / Alto (8+ pisos)', 'bg-white/15 text-white'],
          patrimonio: [aphBadge, 'bg-sky-500/25 text-sky-200 border border-sky-400/30'],
          oficina_vacia: ['Oficina Vacía', 'bg-amber-500/25 text-amber-200 border border-amber-400/30'],
          oficina_activa: ['Oficina Activa', 'bg-white/15 text-white'],
          consolidado: ['Consolidado', 'bg-white/15 text-white'],
        };
        const cm = hit.demolished
          ? ['Demolida · Plaza / Pasaje', 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/50']
          : (catMap[hit.category] || ['Parcela GCBA', 'bg-white/15 text-white']);
        catEl.textContent = cm[0];
        catEl.className = `px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${cm[1]}`;
        const hTxt = hit.realHeightM != null ? `${hit.realHeightM} m · ` : '';
        const smpTxt = hit.smp ? ` · SMP ${hit.smp}` : '';
        document.getElementById('tt-meta').innerHTML = `
          <div>${hTxt}${hit.floors} pisos (${hit.landM2.toLocaleString('es-AR')} m²)${smpTxt}</div>
          <div>Score apertura: <strong class="text-white">${hit.demolitionScore}/100</strong> · Valor: <strong class="text-white">USD ${(st?.valueAfterM2 ?? 0).toLocaleString('es-AR')}/m²</strong> ${st?.upliftPercent > 0 ? `<span class="text-emerald-400 font-semibold">+${st.upliftPercent}%</span>` : ''}</div>
        `;
        document.getElementById('tt-hint').textContent = hit.demolished
          ? 'Clic izquierdo o derecho para restaurar este polígono'
          : state.toolMode === 'demolish'
            ? (hit.category === 'patrimonio' ? 'Edificio protegido (APH) — clic para inspeccionar' : 'Clic para demoler · Clic derecho para inspeccionar o recuperar')
            : 'Clic para inspeccionar parcela y manzana';
        tt.style.left = Math.min(mx + 14, W - 270) + 'px';
        tt.style.top = Math.max(12, my - 10) + 'px';
        tt.classList.remove('hidden');
      } else {
        canvas.style.cursor = 'grab';
        tt.classList.add('hidden');
      }
    }
  });

  window.addEventListener('pointerup', (e) => {
    const wasRight = rightDrag || e.button === 2;
    const moved = Math.hypot(e.clientX - startX, e.clientY - startY);
    dragging = false;
    rightDrag = false;
    if (moved > 6 || state.cameraMode !== 'orbital') return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    if (mx < 0 || my < 0 || mx > W || my > H) return;
    const hit = pickParcelAt(mx, my);
    if (hit) {
      state.selectedParcelId = hit.id;
      state.selectedBlockId = hit.blockId;
      if (wasRight) {
        if (hit.demolished) {
          setParcelDemolished(hit, false);
        } else {
          state.activeTab = 'inspector';
          renderUI();
        }
      } else if (state.toolMode === 'demolish' && hit.category !== 'patrimonio') {
        setParcelDemolished(hit, !hit.demolished);
      } else {
        state.activeTab = 'inspector';
        renderUI();
      }
    }
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (state.cameraMode !== 'orbital') return;
    camTarget.dist = Math.max(140, Math.min(1150, camTarget.dist * (e.deltaY > 0 ? 1.1 : 0.91)));
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      const simView = document.getElementById('sim-view');
      if (simView && !simView.classList.contains('hidden')) {
        e.preventDefault();
        undoLastDemolish();
        return;
      }
    }
    keys.add(e.key.toLowerCase());
  });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  // =========================================================================
  // 6. UI RENDERING (PANEL, TOOLBAR, RENDER STUDIO, PITCH MODE)
  // =========================================================================
  function fmtUSD(v) {
    if (v >= 1e9) return `USD ${(v / 1e9).toFixed(2)}B`;
    if (v >= 1e6) return `USD ${(v / 1e6).toFixed(1)}M`;
    if (v >= 1e3) return `USD ${(v / 1e3).toFixed(0)}k`;
    return `USD ${Math.round(v)}`;
  }

  function renderPanel() {
    const el = document.getElementById('panel-content');
    const m = sim.m;

    const stages = [
      { v: 0, l: 'Actual', y: 'Año 0' },
      { v: 1, l: 'Piloto 4', y: 'Año 1–2' },
      { v: 2, l: 'Corredor 15', y: 'Año 3–5' },
      { v: 3, l: 'Red 50', y: 'Año 6–10' },
    ];

    const stageBlockHTML = `
      <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-bold text-xs">Etapabilidad (Efecto Dominó)</h3>
          <span class="font-mono text-[11px] text-[var(--foreground)]/80">${m.openPulmones}/50 pulmones</span>
        </div>
        <div class="grid grid-cols-4 gap-1.5">
          ${stages.map(s => `
            <button data-stage="${s.v}" class="stage-btn py-1.5 px-1 rounded-lg border text-center transition ${state.stagePreset === s.v ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--card)] border-[var(--border)] hover:border-[var(--foreground)]'}">
              <div class="font-bold text-[11px]">${s.l}</div>
              <div class="text-[10px] opacity-80">${s.y}</div>
            </button>
          `).join('')}
        </div>
        <p class="mt-2 text-[11px] text-[var(--foreground)]/85 leading-relaxed">
          ${m.selfFund >= 1
            ? `Autofinanciamiento proyectado: <strong class="text-emerald-700 dark:text-emerald-400">${Math.round(m.selfFund * 100)}%</strong> — la plusvalía capturada en esta etapa financia la siguiente.`
            : 'Activá la Etapa 1 o hacé clic sobre edificios candidatos para medir el efecto dominó.'}
        </p>
      </section>
    `;

    if (state.activeTab === 'economico') {
      el.innerHTML = `
        ${stageBlockHTML}

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-bold text-xs">Plusvalía en Tiempo Real</h3>
            ${m.avgUplift > 0 ? `<span class="px-2 py-0.5 rounded-full bg-emerald-600/15 text-emerald-700 dark:text-emerald-400 font-mono font-semibold text-[11px]">+${m.avgUplift}%</span>` : ''}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Valor promedio m²</div>
              <div class="font-mono text-base font-bold mt-0.5">USD ${m.avgAfter.toLocaleString('es-AR')}</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">Antes: USD ${m.avgBefore.toLocaleString('es-AR')}</div>
            </div>
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Plusvalía creada</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">${fmtUSD(m.plusvalia)}</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">ROI neto: ${m.roi > 0 ? '+' + m.roi + '%' : '—'}</div>
            </div>
          </div>
          <div class="mt-2.5 pt-2.5 border-t border-[var(--border)] space-y-1 text-[11.5px]">
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Edificios demolidos</span><strong class="font-mono">${m.demolishedCount} (${m.demolishedBuiltM2.toLocaleString('es-AR')} m²)</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Inversión bruta</span><strong class="font-mono">${fmtUSD(m.grossInv)}</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Ahorro Transf. Cap. Constructiva</span><strong class="font-mono text-emerald-700 dark:text-emerald-400">-${fmtUSD(m.tccSave)}</strong></div>
            <div class="flex justify-between pt-1 border-t border-dashed border-[var(--border)] font-semibold"><span>Inversión neta requerida</span><strong class="font-mono">${fmtUSD(m.netInv)}</strong></div>
          </div>
        </section>

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-bold text-xs">Reconversión de Oficinas Vacías</h3>
            <span class="text-[10.5px] font-medium text-[var(--foreground)]/80">Vivienda / Hostal</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Torres viables</div>
              <div class="font-mono text-base font-bold mt-0.5">${m.convCount}</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">${(m.convM2 / 1000).toFixed(1)}k m² reciclables</div>
            </div>
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Nuevas unidades</div>
              <div class="font-mono text-base font-bold mt-0.5">${m.newUnits.toLocaleString('es-AR')}</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">~${m.newResidents.toLocaleString('es-AR')} residentes</div>
            </div>
          </div>
          <div class="flex justify-between mt-2 text-[11.5px]">
            <span class="text-[var(--foreground)]/85">Nuevos locales en pulmones (bares, estudio)</span>
            <strong class="font-mono">+${m.newVenues}</strong>
          </div>
        </section>

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3 space-y-2.5">
          <h3 class="font-bold text-xs">Supuestos del Modelo</h3>
          <label class="block">
            <div class="flex justify-between text-[11px] mb-1"><span class="text-[var(--foreground)]/85">Valor base Microcentro</span><strong class="font-mono">USD ${state.simParams.basePriceM2}/m²</strong></div>
            <input id="sl-base-price" type="range" min="1200" max="2800" step="50" value="${state.simParams.basePriceM2}" class="w-full accent-[var(--primary)]" />
          </label>
          <label class="block">
            <div class="flex justify-between text-[11px] mb-1"><span class="text-[var(--foreground)]/85">Transferencia Cap. Constructiva</span><strong class="font-mono">${Math.round(state.simParams.tccRatio * 100)}%</strong></div>
            <input id="sl-tcc" type="range" min="0" max="70" step="5" value="${Math.round(state.simParams.tccRatio * 100)}" class="w-full accent-[var(--primary)]" />
          </label>
        </section>
      `;

      el.querySelectorAll('.stage-btn').forEach(btn => {
        btn.addEventListener('click', () => { applyStage(Number(btn.dataset.stage)); runSimulation(); renderUI(); });
      });
      document.getElementById('sl-base-price').addEventListener('input', (e) => {
        state.simParams.basePriceM2 = Number(e.target.value); runSimulation(); renderPanel();
      });
      document.getElementById('sl-tcc').addEventListener('input', (e) => {
        state.simParams.tccRatio = Number(e.target.value) / 100; runSimulation(); renderPanel();
      });
    } else if (state.activeTab === 'clima') {
      el.innerHTML = `
        ${stageBlockHTML}

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <h3 class="font-bold text-xs mb-2">Microclima e Isla de Calor</h3>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Reducción verano</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">-${m.tempRed.toFixed(1)} °C</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">Mitigación térmica</div>
            </div>
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Árboles nativos</div>
              <div class="font-mono text-base font-bold mt-0.5">${m.trees.toLocaleString('es-AR')}</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">Jacarandá, lapacho, tipa</div>
            </div>
          </div>
          <div class="mt-2.5 pt-2.5 border-t border-[var(--border)] space-y-1 text-[11.5px]">
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Espacio verde ganado</span><strong class="font-mono">${(m.greenM2 / 10000).toFixed(2)} hectáreas</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Suelo permeable</span><strong class="font-mono">${m.permM2.toLocaleString('es-AR')} m²</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Retención de lluvia</span><strong class="font-mono">${(m.rainLiters / 1e6).toFixed(2)}M litros</strong></div>
          </div>
        </section>

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <h3 class="font-bold text-xs mb-2">Escala Humana (Regla 3-30-300)</h3>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Distancia al verde</div>
              <div class="font-mono text-base font-bold mt-0.5">${m.distAfter} m</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">Antes: 460 m</div>
            </div>
            <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2.5">
              <div class="text-[11px] font-medium text-[var(--foreground)]/85">Luz natural PB</div>
              <div class="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">+${m.daylightGain}%</div>
              <div class="text-[10.5px] text-[var(--foreground)]/75">Asoleamiento interior</div>
            </div>
          </div>
          <div class="mt-2.5 pt-2.5 border-t border-[var(--border)] space-y-1 text-[11.5px]">
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Nuevas fachadas activas</span><strong class="font-mono">${m.activeFacades.toLocaleString('es-AR')} m lineales</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Edificios con vista a verde</span><strong class="font-mono">${m.greenViewPct}%</strong></div>
            <div class="flex justify-between"><span class="text-[var(--foreground)]/85">Pulmones conectados (0°/90°)</span><strong class="font-mono">${m.connectedPulmones} manzanas</strong></div>
          </div>
        </section>

        ${state.dataMode === 'real' && state.realMeta ? `
          <section class="rounded-xl bg-[var(--background)] border border-emerald-600/30 p-3 space-y-2">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-xs text-emerald-700">Patrimonio Real (GCBA + OSM)</h3>
              <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 font-mono text-[10px] font-semibold">Fase 2</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2">
                <div class="text-[10.5px] text-[var(--muted-foreground)]">Árboles censados</div>
                <div class="font-mono text-sm font-bold">${state.realMeta.treeCount}</div>
                <div class="text-[10px] text-amber-700 font-semibold">${state.realMeta.monumentalTreeCount} monumentales ★</div>
              </div>
              <div class="rounded-lg bg-[var(--card)] border border-[var(--border)] p-2">
                <div class="text-[10.5px] text-[var(--muted-foreground)]">Edificios APH</div>
                <div class="font-mono text-sm font-bold text-sky-700">${state.realMeta.aphCount}</div>
                <div class="text-[10px] text-[var(--muted-foreground)]">${state.realMeta.buildingCount} parcelas OSM</div>
              </div>
            </div>
            <p class="text-[10.5px] text-[var(--muted-foreground)] leading-snug">
              Tipas, gomeros, jacarandás, magnolias y palos borrachos añosos destacados con aro dorado de protección.
            </p>
          </section>
        ` : ''}
      `;

      el.querySelectorAll('.stage-btn').forEach(btn => {
        btn.addEventListener('click', () => { applyStage(Number(btn.dataset.stage)); runSimulation(); renderUI(); });
      });
    } else {
      if (state.dataMode === 'real' && state.passagesMode && state.optimalPassages.length) {
        const directOps = state.optimalPassages.filter(p => p.tier !== 'condicional');
        const condOps = state.optimalPassages.filter(p => p.tier === 'condicional');
        const activeOps = getActivePassages();
        const totalArea = activeOps.reduce((acc, pas) => acc + (state.expandPlazas ? (pas.plazaAreaM2 || pas.passageAreaM2 || 0) : (pas.passageAreaM2 || 0)), 0);
        const totalParcels = activeOps.reduce((acc, pas) => acc + (state.expandPlazas ? (pas.plazaParcelCount || pas.parcelCount) : pas.parcelCount), 0);
        const cornerCount = directOps.filter(p => p.axis === 'Esquinas').length;
        const passCount = directOps.length - cornerCount;

        const renderPasBtn = (pas, idx) => {
          const isCorner = pas.axis === 'Esquinas';
          const isCond = pas.tier === 'condicional';
          const pCnt = state.expandPlazas ? (pas.plazaParcelCount || pas.parcelCount) : pas.parcelCount;
          const pArea = state.expandPlazas ? (pas.plazaAreaM2 || pas.passageAreaM2 || 0) : (pas.passageAreaM2 || 0);
          const gained = (pas.plazaParcelCount || pas.parcelCount) - pas.parcelCount;
          const badgeCls = isCond
            ? 'bg-violet-600/15 text-violet-700'
            : isCorner
              ? 'bg-amber-500/20 text-amber-800'
              : 'bg-emerald-600/15 text-emerald-700';
          const badgeTxt = isCond ? `◇ ${pas.axis}` : (isCorner ? '◆ Esquinas' : pas.axis);
          const mixTxt = isCond
            ? `<span class="text-violet-700 font-semibold">${pas.demolibleCount} dem. + ${pas.conditionalCount} cond.</span> · `
            : '';
          return `
          <button data-pas-id="${pas.id}" class="pas-btn w-full text-left p-2.5 rounded-lg border transition ${state.selectedPassageId === pas.id ? 'bg-[var(--card)] border-amber-500 ring-1 ring-amber-500' : 'bg-[var(--card)] border-[var(--border)] hover:border-emerald-600'}">
            <div class="flex items-center justify-between gap-1">
              <strong class="text-[11.5px] text-[var(--foreground)]">${idx}. ${pas.streets}</strong>
              <span class="px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${badgeCls}">${badgeTxt}</span>
            </div>
            <div class="text-[10.5px] text-[var(--muted-foreground)] mt-0.5">
              ${mixTxt}${pCnt} parcelas${state.expandPlazas && gained > 0 ? ` <span class="text-emerald-700 font-semibold">(+${gained} plaza)</span>` : ''} · <strong>${pArea.toLocaleString('es-AR')} m²</strong> verdes · ${pas.maxFloors === 0 ? 'baldíos' : `máx ${pas.maxFloors}p`}
            </div>
          </button>`;
        };

        el.innerHTML = `
          <section class="rounded-xl bg-[var(--background)] border border-emerald-600/35 p-3 space-y-2.5">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-xs text-emerald-700">★ ${passCount} Pasajes + ${cornerCount} Esquinas${state.includeConditional ? ` + ${condOps.length} Cond.` : ''}</h3>
              <span class="font-mono text-[10px] text-emerald-700 font-semibold">${totalArea.toLocaleString('es-AR')} m²</span>
            </div>

            <div class="grid grid-cols-2 gap-1 bg-[var(--card)] border border-[var(--border)] rounded-lg p-0.5 text-[11px]">
              <button id="pas-mode-min" class="py-1 px-2 rounded-md transition ${!state.expandPlazas ? 'bg-emerald-700 text-white font-semibold shadow' : 'text-[var(--muted-foreground)]'}">Pasaje mínimo</button>
              <button id="pas-mode-plaza" class="py-1 px-2 rounded-md transition ${state.expandPlazas ? 'bg-emerald-700 text-white font-semibold shadow' : 'text-[var(--muted-foreground)]'}">+ Plazas Internas</button>
            </div>

            <div class="grid grid-cols-2 gap-1 bg-[var(--card)] border border-[var(--border)] rounded-lg p-0.5 text-[11px]">
              <button id="pas-tier-direct" class="py-1 px-2 rounded-md transition ${!state.includeConditional ? 'bg-emerald-700 text-white font-semibold shadow' : 'text-[var(--muted-foreground)]'}">Solo Demolibles (${directOps.length})</button>
              <button id="pas-tier-cond" class="py-1 px-2 rounded-md transition ${state.includeConditional ? 'bg-violet-700 text-white font-semibold shadow' : 'text-violet-700 font-medium'}">+ Condicionales 4–7p (+${condOps.length})</button>
            </div>

            <p class="text-[11px] text-[var(--muted-foreground)] leading-snug">
              ${state.includeConditional
                ? `Capa 1 (demolibles 0–3p) + Capa 2 (<strong>calles internas condicionales</strong> apareando al menos 1 demolible con edificios 4–7p sin APH): <strong>${totalParcels} parcelas (${totalArea.toLocaleString('es-AR')} m²)</strong>.`
                : `Capa 1 estricta: solo baldíos, lotes bajos (1–3p) y esquinas bajas enfrentadas (<strong>${totalParcels} parcelas, 0 APH</strong>). Activá <strong>+ Condicionales</strong> para sumar calles internas con 4–7p.`}
            </p>

            <div class="space-y-1.5">
              <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 pt-1">Capa 1 · Demolibles directos (0–3 pisos)</div>
              ${directOps.map((pas, i) => renderPasBtn(pas, i + 1)).join('')}
            </div>

            ${state.includeConditional && condOps.length ? `
              <div class="space-y-1.5 pt-2 border-t border-violet-500/25">
                <div class="text-[10px] font-bold uppercase tracking-wider text-violet-700">Capa 2 · Calles Internas Condicionales (demolible + 4–7p, sin APH)</div>
                ${condOps.map((pas, i) => renderPasBtn(pas, directOps.length + i + 1)).join('')}
              </div>
            ` : ''}
          </section>
        `;
        document.getElementById('pas-mode-min')?.addEventListener('click', () => {
          state.expandPlazas = false; applyOptimalPassagesSelection(); runSimulation(); renderUI();
        });
        document.getElementById('pas-mode-plaza')?.addEventListener('click', () => {
          state.expandPlazas = true; applyOptimalPassagesSelection(); runSimulation(); renderUI();
        });
        document.getElementById('pas-tier-direct')?.addEventListener('click', () => {
          state.includeConditional = false; applyOptimalPassagesSelection(); runSimulation(); renderUI();
        });
        document.getElementById('pas-tier-cond')?.addEventListener('click', () => {
          state.includeConditional = true; applyOptimalPassagesSelection(); runSimulation(); renderUI();
        });
        el.querySelectorAll('.pas-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const pas = state.optimalPassages.find(x => x.id === btn.dataset.pasId);
            if (!pas) return;
            state.selectedPassageId = pas.id;
            state.cameraMode = 'orbital';
            Object.assign(camTarget, { yaw: -0.45, pitch: 0.78, dist: 210, tx: pas.cx, tz: pas.cz });
            renderUI();
          });
        });
        return;
      }
      const b = state.blocks.find(x => x.id === state.selectedBlockId);
      const p = state.parcels.find(x => x.id === state.selectedParcelId);
      if (!b) {
        el.innerHTML = `<div class="p-6 text-center text-[var(--muted-foreground)]">Hacé clic en cualquier edificio o manzana del mapa 3D para inspeccionarlo.</div>`;
        return;
      }
      const isOpen = sim.openBlockIds.has(b.id);
      el.innerHTML = `
        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <div class="flex items-center justify-between mb-1">
            <h3 class="font-bold text-xs">Manzana ${b.id}</h3>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${isOpen ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-400' : 'bg-neutral-500/15 text-[var(--muted-foreground)]'}">${isOpen ? 'Pulmón Abierto' : 'Pulmón Cerrado'}</span>
          </div>
          <p class="text-[11px] text-[var(--muted-foreground)] mb-2.5">${b.northStreet} / ${b.southStreet} · ${b.westStreet} / ${b.eastStreet}</p>
          <div class="space-y-1.5">
            <button id="insp-walk" class="w-full py-2 rounded-lg bg-emerald-700 text-white font-semibold hover:opacity-90">Caminar por este pulmón (1ª Persona)</button>
            <button id="insp-ped" class="w-full py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] font-medium">${b.pedestrianStreets ? 'Calles laterales: Peatonales ✓' : 'Peatonalizar calles laterales'}</button>
          </div>
        </section>

        ${p ? `
          <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
            <div class="flex items-center justify-between mb-1">
              <h3 class="font-bold text-xs">Parcela Seleccionada</h3>
              <span class="font-mono text-[11px] text-[var(--muted-foreground)]">${p.floors} pisos</span>
            </div>
            <p class="text-[11px] text-[var(--muted-foreground)] mb-2">${p.streetName} · Año ${p.yearBuilt} · ${p.builtM2.toLocaleString('es-AR')} m²</p>
            ${p.category === 'patrimonio'
              ? `<div class="p-2 rounded-lg bg-sky-600/15 text-sky-700 dark:text-sky-300 text-[11px]">Edificio protegido (APH). El modelo preserva patrimonio histórico.</div>`
              : `<button id="insp-demo" class="w-full py-2 rounded-lg font-semibold ${p.demolished ? 'bg-[var(--card)] border border-[var(--border)]' : 'bg-orange-700 text-white'}">${p.demolished ? 'Restaurar edificio' : 'Demoler virtualmente (abrir pasaje)'}</button>`
            }
          </section>
        ` : ''}

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <h3 class="font-bold text-xs mb-2">Kit Programático del Pulmón</h3>
          <div class="space-y-1.5">
            ${Object.entries(KITS).map(([k, meta]) => `
              <button data-kit="${k}" class="kit-btn w-full text-left p-2 rounded-lg border flex items-start gap-2 transition ${b.kit === k ? 'bg-[var(--card)] border-emerald-600 ring-1 ring-emerald-600' : 'bg-[var(--card)]/50 border-[var(--border)]'}">
                <span class="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style="background:${meta.color}"></span>
                <div><div class="font-semibold text-[11.5px]">${meta.label}</div><div class="text-[10.5px] text-[var(--muted-foreground)]">${meta.desc}</div></div>
              </button>
            `).join('')}
          </div>
        </section>

        <section class="rounded-xl bg-[var(--background)] border border-[var(--border)] p-3">
          <h3 class="font-bold text-xs mb-2">Tratamiento de Medianeras</h3>
          <div class="space-y-1.5">
            ${Object.entries(MEDIANERAS).map(([k, meta]) => `
              <button data-med="${k}" class="med-btn w-full text-left p-2 rounded-lg border transition ${b.medianera === k ? 'bg-[var(--card)] border-emerald-600 ring-1 ring-emerald-600' : 'bg-[var(--card)]/50 border-[var(--border)]'}">
                <div class="font-semibold text-[11.5px]">${meta.label}</div>
                <div class="text-[10.5px] text-[var(--muted-foreground)]">${meta.desc}</div>
              </button>
            `).join('')}
          </div>
        </section>
      `;

      document.getElementById('insp-walk').addEventListener('click', () => {
        state.cameraMode = 'peatonal';
        fp.x = b.cx; fp.z = b.cz + 24; fp.yaw = 0; fp.pitch = 0.05;
        renderUI();
      });
      document.getElementById('insp-ped').addEventListener('click', () => {
        b.pedestrianStreets = !b.pedestrianStreets; runSimulation(); renderUI();
      });
      document.getElementById('insp-demo')?.addEventListener('click', () => {
        setParcelDemolished(p, !p.demolished);
      });
      el.querySelectorAll('.kit-btn').forEach(btn => btn.addEventListener('click', () => {
        b.kit = btn.dataset.kit; runSimulation(); renderUI();
      }));
      el.querySelectorAll('.med-btn').forEach(btn => btn.addEventListener('click', () => {
        b.medianera = btn.dataset.med; renderUI();
      }));
    }
  }

  function renderUI() {
    // Tool buttons
    const dBtn = document.getElementById('btn-tool-demolish');
    const iBtn = document.getElementById('btn-tool-inspect');
    dBtn.className = `px-2.5 py-1 rounded-md font-medium transition ${state.toolMode === 'demolish' ? 'bg-[var(--card)] shadow text-[var(--foreground)] font-semibold' : 'text-[var(--muted-foreground)]'}`;
    iBtn.className = `px-2.5 py-1 rounded-md font-medium transition ${state.toolMode === 'inspect' ? 'bg-[var(--card)] shadow text-[var(--foreground)] font-semibold' : 'text-[var(--muted-foreground)]'}`;

    // Overlay buttons
    document.querySelectorAll('.overlay-btn').forEach(btn => {
      const act = btn.dataset.overlay === state.overlay;
      btn.className = `overlay-btn px-2 py-1 rounded-md font-medium transition ${act ? 'bg-[var(--card)] shadow text-[var(--foreground)] font-semibold' : 'text-[var(--muted-foreground)]'}`;
    });

    // Camera mode button & HUD
    const camBtn = document.getElementById('btn-cam-mode');
    camBtn.textContent = state.cameraMode === 'peatonal' ? 'Vista Aérea' : 'Caminar 1ª Persona';
    camBtn.className = `px-2.5 py-1.5 rounded-lg border text-xs font-medium transition whitespace-nowrap ${state.cameraMode === 'peatonal' ? 'bg-emerald-700 text-white border-emerald-700' : 'border-[var(--border)] bg-[var(--background)]'}`;
    document.getElementById('pedestrian-hud').classList.toggle('hidden', state.cameraMode !== 'peatonal');

    // Before/After button
    const baBtn = document.getElementById('btn-before-after');
    baBtn.textContent = state.beforeCompare ? 'Viendo: Antes' : 'Antes / Después';
    baBtn.className = `px-2.5 py-1.5 rounded-lg border text-xs font-medium transition whitespace-nowrap ${state.beforeCompare ? 'bg-amber-600 text-white border-amber-600' : 'border-[var(--border)] bg-[var(--background)]'}`;

    // Night & solar dock
    const nBtn = document.getElementById('btn-night');
    nBtn.textContent = state.nightMode ? 'Noche' : 'Día';
    nBtn.className = `px-2.5 py-1 rounded-lg font-semibold transition ${state.nightMode ? 'bg-slate-800 text-amber-300' : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'}`;
    document.getElementById('sun-slider-box').classList.toggle('hidden', state.nightMode);
    document.getElementById('sun-readout').textContent = `Sol BA (-34.6°) · ${Math.floor(state.sunHour)}:${state.sunHour % 1 >= 0.5 ? '30' : '00'}`;
    document.getElementById('solar-dock').classList.toggle('hidden', state.pitchActive);

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const act = btn.dataset.tab === state.activeTab;
      btn.className = `tab-btn py-2 font-semibold border-b-2 transition ${act ? 'border-emerald-600 text-[var(--foreground)]' : 'border-transparent text-[var(--muted-foreground)]'}`;
    });

    // Pitch button & overlay
    document.getElementById('btn-pitch-mode').textContent = state.pitchActive ? 'Salir Pitch' : 'Pitch Mode';
    document.getElementById('pitch-overlay').classList.toggle('hidden', !state.pitchActive);

    // Floating Map Legend
    const legWrap = document.getElementById('map-legend');
    legWrap.classList.toggle('hidden', state.cameraMode === 'peatonal');
    const legTitle = document.getElementById('legend-title');
    const legItems = document.getElementById('legend-items');
    const row = (color, text, badge = '') =>
      `<div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0 flex items-center justify-center text-[8px] font-bold text-white" style="background:${color}">${badge}</span><span>${text}</span></div>`;

    if (state.overlay === 'aph') {
      legTitle.textContent = 'Protección Patrimonial (APH)';
      legItems.innerHTML =
        row('#1d4ed8', 'Catalogación Integral (GCBA)', '◆') +
        row('#2563eb', 'Catalogación Estructural (GCBA)', '◆') +
        row('#0891b2', 'Catalogación Cautelar / APH', '◆') +
        row('#a8a49d', 'Sin protección patrimonial');
    } else if (state.overlay === 'potencial') {
      legTitle.textContent = 'Alturas Reales y Potencial';
      legItems.innerHTML =
        row('#eab308', 'Baldío / Estacionamiento (0 m)') +
        row('#d94420', 'Demolible 1–3 pisos (clic demoler)', '×') +
        row('#de974e', 'Condicional 4–7 pisos (sin APH)') +
        row('#3b74a6', 'Patrimonio protegido APH (GCBA)') +
        row('#aba7a0', 'Torre / Alto (8+ pisos)');
    } else if (state.overlay === 'plusvalia') {
      legTitle.textContent = 'Plusvalía USD/m²';
      legItems.innerHTML =
        row('#2a855e', 'Alta (+22% a +35% frente a verde)') +
        row('#78a665', 'Media (+12% a +22%)') +
        row('#d1a258', 'Derrame (+3% a +12%)') +
        row('#8d8a84', 'Sin cambio (0%)');
    } else if (state.overlay === 'reconversion') {
      legTitle.textContent = 'Reconversión de Oficinas';
      legItems.innerHTML =
        row('#2d9b70', 'Oficina vacía viable → Vivienda/Hostal') +
        row('#c99347', 'Oficina vacía (esperando pulmón)') +
        row('#9a9892', 'Otros usos');
    } else {
      legTitle.textContent = 'Vista Maqueta';
      legItems.innerHTML =
        row('#d94420', 'Marca × = candidato a demoler', '×') +
        row('#5c9152', 'Pulmón rescatado + árboles nativos') +
        row('#eab308', 'Aro dorado = árbol añoso monumental');
    }

    // Data source & trees buttons
    const dsBtn = document.getElementById('btn-data-source');
    if (dsBtn) {
      const isR = state.dataMode === 'real';
      dsBtn.textContent = isR ? 'Parcelario Real GCBA (1.005)' : 'Grilla 45M (Esquemática)';
      dsBtn.className = `px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition whitespace-nowrap ${
        isR ? 'border-emerald-600/40 bg-emerald-600/15 text-emerald-700' : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'
      }`;
    }
    const trBtn = document.getElementById('btn-trees-toggle');
    if (trBtn) {
      trBtn.classList.toggle('hidden', state.dataMode !== 'real');
      trBtn.className = `px-2 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap transition ${
        state.showRealTrees ? 'border-emerald-600/35 bg-emerald-600/15 text-emerald-700' : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'
      } ${state.dataMode !== 'real' ? 'hidden' : ''}`;
    }

    const pasBtn = document.getElementById('btn-optimal-passages');
    if (pasBtn) {
      const cnt = getActivePassages().length;
      pasBtn.textContent = state.passagesMode ? `✓ Pasajes y Plazas (${cnt})` : `★ Pasajes y Plazas (${cnt})`;
      pasBtn.className = `px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition whitespace-nowrap ${
        state.passagesMode
          ? 'bg-emerald-700 text-white border-emerald-700 shadow'
          : 'border-amber-500/50 bg-amber-500/15 text-amber-800 hover:bg-amber-500/25'
      } ${state.dataMode !== 'real' ? 'hidden' : ''}`;
    }

    const undoBtn = document.getElementById('btn-undo-demo');
    if (undoBtn) {
      undoBtn.disabled = demolishHistory.length === 0;
      undoBtn.textContent = demolishHistory.length > 0 ? `↶ Deshacer (${demolishHistory.length})` : '↶ Deshacer';
    }

    renderPanel();
  }

  // =========================================================================
  // 7. EVENT WIRING (TOOLBAR, RENDER STUDIO, PITCH MODE)
  // =========================================================================
  document.getElementById('btn-data-source')?.addEventListener('click', () => {
    switchDataMode(state.dataMode === 'real' ? 'parametric' : 'real');
  });
  document.getElementById('btn-optimal-passages')?.addEventListener('click', toggleOptimalPassages);
  document.getElementById('btn-trees-toggle')?.addEventListener('click', () => {
    state.showRealTrees = !state.showRealTrees;
    renderUI();
  });
  document.getElementById('btn-tool-demolish').addEventListener('click', () => { state.toolMode = 'demolish'; renderUI(); });
  document.getElementById('btn-tool-inspect').addEventListener('click', () => { state.toolMode = 'inspect'; renderUI(); });
  document.getElementById('btn-undo-demo')?.addEventListener('click', undoLastDemolish);
  document.getElementById('btn-reset-all')?.addEventListener('click', resetAllDemolitions);
  document.querySelectorAll('.overlay-btn').forEach(btn => btn.addEventListener('click', () => { state.overlay = btn.dataset.overlay; renderUI(); }));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => { state.activeTab = btn.dataset.tab; renderUI(); }));

  document.getElementById('btn-zoom-pilot').addEventListener('click', () => {
    state.cameraMode = 'orbital';
    Object.assign(camTarget, { yaw: -0.55, pitch: 0.68, dist: 270, tx: 0, tz: -10 });
    renderUI();
  });

  document.getElementById('btn-cam-mode').addEventListener('click', () => {
    if (state.cameraMode === 'orbital') {
      const b = state.blocks.find(x => x.id === state.selectedBlockId) || state.blocks[24];
      state.cameraMode = 'peatonal';
      fp.x = b.cx; fp.z = b.cz + 24; fp.yaw = 0; fp.pitch = 0.05;
    } else {
      state.cameraMode = 'orbital';
    }
    renderUI();
  });

  document.getElementById('btn-before-after').addEventListener('click', () => {
    state.beforeCompare = !state.beforeCompare; runSimulation(); renderUI();
  });

  document.getElementById('btn-night').addEventListener('click', () => { state.nightMode = !state.nightMode; renderUI(); });
  document.getElementById('sun-slider').addEventListener('input', (e) => { state.sunHour = Number(e.target.value); renderUI(); });
  document.getElementById('btn-reset-cam').addEventListener('click', () => {
    state.cameraMode = 'orbital';
    Object.assign(camTarget, { yaw: -0.58, pitch: 0.66, dist: 390, tx: 0, tz: -10 });
    renderUI();
  });

  // Render Studio Modal
  function updateRenderModal() {
    const b = state.blocks.find(x => x.id === state.selectedBlockId);
    const imgSrc = getRenderUrl(state.rmKit, state.rmAtmo);
    document.getElementById('rm-render-img').src = imgSrc;

    const kitWrap = document.getElementById('rm-kit-chips');
    kitWrap.innerHTML = Object.entries(KITS).map(([k, meta]) => `
      <button data-rk="${k}" class="px-2.5 py-1 rounded-full border text-[11px] font-medium ${state.rmKit === k ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--background)] border-[var(--border)]'}">${meta.short}</button>
    `).join('');
    kitWrap.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => { state.rmKit = btn.dataset.rk; updateRenderModal(); }));

    const atmoWrap = document.getElementById('rm-atmo-chips');
    const atmos = [['manana', 'Mañana soleada'], ['atardecer', 'Atardecer porteño'], ['noche', 'Noche (Ojos en la calle)']];
    atmoWrap.innerHTML = atmos.map(([k, l]) => `
      <button data-ra="${k}" class="px-2.5 py-1 rounded-full border text-[11px] font-medium ${state.rmAtmo === k ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--background)] border-[var(--border)]'}">${l}</button>
    `).join('');
    atmoWrap.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => { state.rmAtmo = btn.dataset.ra; updateRenderModal(); }));

    const streetCtx = b ? `en la manzana de ${b.westStreet} y ${b.northStreet}, Microcentro de Buenos Aires` : 'en el Microcentro de Buenos Aires';
    const medLabel = MEDIANERAS[b?.medianera ?? 'jardin_vertical'].label;
    const lightTxt = state.rmAtmo === 'noche' ? 'iluminación nocturna cálida, guirnaldas y ventanas encendidas ("ojos en la calle")' : state.rmAtmo === 'manana' ? 'luz rasante de mañana entrando al pulmón' : 'atardecer dorado porteño con sombras largas';
    document.getElementById('rm-prompt-text').textContent =
      `Visualización arquitectónica fotorrealista de un pulmón de manzana rescatado ${streetCtx}. Demolición selectiva de edificio intermedio abriendo pasaje peatonal verde. Programa: ${KITS[state.rmKit].label} (${KITS[state.rmKit].desc}). Tratamiento de medianeras expuestas: ${medLabel}. Vegetación nativa rioplatense (jacarandá, lapacho, tipa), patrimonio porteño y oficinas recicladas a viviendas/hostales. Atmósfera: ${lightTxt}. Fotografía 35mm.`;
  }

  document.getElementById('btn-render-studio').addEventListener('click', () => {
    const b = state.blocks.find(x => x.id === state.selectedBlockId);
    state.rmKit = b?.kit ?? 'gastronomico';
    state.rmAtmo = state.nightMode ? 'noche' : 'atardecer';
    document.getElementById('rm-shot-img').src = canvas.toDataURL('image/png');
    updateRenderModal();
    document.getElementById('render-modal').classList.remove('hidden');
  });
  document.getElementById('close-render-modal').addEventListener('click', () => document.getElementById('render-modal').classList.add('hidden'));
  document.getElementById('rm-compare-range').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    document.getElementById('rm-shot-wrap').style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    document.getElementById('rm-divider').style.left = `${v}%`;
  });
  document.getElementById('rm-copy-prompt').addEventListener('click', (e) => {
    navigator.clipboard?.writeText(document.getElementById('rm-prompt-text').textContent);
    e.target.textContent = '¡Copiado!';
    setTimeout(() => { e.target.textContent = 'Copiar prompt'; }, 1800);
  });

  // Pitch Mode
  function applyPitch(idx) {
    state.pitchIdx = idx;
    const sc = PITCH_SCENES[idx];
    state.cameraMode = 'orbital';
    state.overlay = sc.overlay;
    state.nightMode = sc.night;
    state.sunHour = sc.sun;
    applyStage(sc.stage);
    runSimulation();
    Object.assign(camTarget, sc.cam);

    document.getElementById('pitch-step').textContent = `Escena ${sc.step} de ${PITCH_SCENES.length}`;
    document.getElementById('pitch-title').textContent = sc.title;
    document.getElementById('pitch-sub').textContent = sc.sub;
    document.getElementById('pitch-body').textContent = sc.body;
    document.getElementById('pitch-prev').disabled = idx === 0;
    document.getElementById('pitch-next').disabled = idx === PITCH_SCENES.length - 1;
    document.getElementById('pitch-play').textContent = state.pitchPlaying ? 'Pausar' : 'Reproducir';
    document.getElementById('pitch-dots').innerHTML = PITCH_SCENES.map((_, i) =>
      `<span class="h-2 rounded-full transition-all ${i === idx ? 'w-5 bg-emerald-600' : 'w-2 bg-[var(--border)]'}"></span>`
    ).join('');

    const rc = document.getElementById('pitch-render-card');
    if (sc.render) {
      document.getElementById('pitch-render-img').src = getRenderUrl(sc.render === 'noche' ? 'gastronomico' : sc.render, sc.render === 'noche' ? 'noche' : 'atardecer');
      document.getElementById('pitch-render-caption').textContent = sc.renderCap;
      rc.classList.remove('hidden');
    } else {
      rc.classList.add('hidden');
    }
    renderUI();
  }

  function resetPitchTimer() {
    if (state.pitchTimer) clearInterval(state.pitchTimer);
    if (!state.pitchActive || !state.pitchPlaying) return;
    state.pitchTimer = setInterval(() => {
      if (state.pitchIdx + 1 >= PITCH_SCENES.length) {
        state.pitchPlaying = false; clearInterval(state.pitchTimer);
        document.getElementById('pitch-play').textContent = 'Reproducir';
        return;
      }
      applyPitch(state.pitchIdx + 1);
    }, 6500);
  }

  function exitPitch() {
    if (!state.pitchActive) return;
    state.pitchActive = false; state.pitchPlaying = false; clearInterval(state.pitchTimer); renderUI();
  }

  document.getElementById('btn-pitch-mode').addEventListener('click', () => {
    if (state.pitchActive) {
      exitPitch();
    } else {
      window.OxigenoApp?.setMode('sim');
      state.pitchActive = true; state.pitchPlaying = true; applyPitch(0); resetPitchTimer();
    }
  });
  document.getElementById('pitch-exit').addEventListener('click', exitPitch);
  document.getElementById('pitch-prev').addEventListener('click', () => { if (state.pitchIdx > 0) { applyPitch(state.pitchIdx - 1); resetPitchTimer(); } });
  document.getElementById('pitch-next').addEventListener('click', () => { if (state.pitchIdx < PITCH_SCENES.length - 1) { applyPitch(state.pitchIdx + 1); resetPitchTimer(); } });
  document.getElementById('pitch-play').addEventListener('click', () => {
    state.pitchPlaying = !state.pitchPlaying;
    document.getElementById('pitch-play').textContent = state.pitchPlaying ? 'Pausar' : 'Reproducir';
    resetPitchTimer();
  });

  window.OxigenoSim = {
    focusBlock(blockId, options = {}) {
      const b = state.blocks.find(x => x.id === blockId) || state.blocks[24];
      if (!b) return;
      exitPitch();
      if (options.stage !== undefined) applyStage(options.stage);
      if (options.kit) b.kit = options.kit;
      if (options.night !== undefined) state.nightMode = options.night;
      state.selectedBlockId = b.id;
      state.activeTab = 'inspector';
      state.cameraMode = options.peatonal ? 'peatonal' : 'orbital';
      if (options.peatonal) {
        fp.x = b.cx; fp.z = b.cz + 24; fp.yaw = 0; fp.pitch = 0.05;
      } else {
        Object.assign(camTarget, { yaw: -0.52, pitch: 0.62, dist: 210, tx: b.cx, tz: b.cz });
      }
      runSimulation();
      renderUI();
    },
    exitPitch,
  };

  renderUI();
})();
