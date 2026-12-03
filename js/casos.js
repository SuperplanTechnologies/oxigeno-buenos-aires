/* ============================================================================
 * Oxígeno, Buenos Aires! — Casos Reales (Hoy): 15 Relevamientos Street View
 * Real Microcentro low-rise, vacant, shuttered & obsolete mid-block parcels
 * spotted on Google Street View, with interactive Before (Today) / After
 * (Biocentro) comparison slider and direct Google Street View links.
 * ============================================================================ */
(() => {
  const CASOS = [
    {
      id: 'C01',
      num: 1,
      title: 'Local de chapa 2 pisos a mitad de cuadra',
      address: 'Suipacha 330 (entre Corrientes y Sarmiento)',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Fachada precaria de chapa acanalada de 2 niveles con aire acondicionado expuesto entre locales bajos ("Crosswise" / "Sedería Duek"). FOT muy subutilizado.',
      proposal: 'Demolición de los tres frentes bajos ("Sedería Duek", "Crosswise" y local lindero) para abrir una plaza arbolada al pulmón y vidriar las medianeras vecinas (café/academia en PB + oficinas/viviendas arriba).',
      afterRender: './public/casos/caso-01-after.jpg?v=20261203d',
      photo: './public/casos/caso-01.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=F3V4H5Ev1mr2GMVGMiSQNw&viewpoint=-34.6044426,-58.3794091&heading=263.1&pitch=10.4',
    },
    {
      id: 'C02',
      num: 2,
      title: 'Baldío / tapial abierto al cielo (Rock Nacional)',
      address: 'Suipacha entre Corrientes y Sarmiento (frente Este)',
      type: 'vacio',
      typeLabel: 'Baldío / Cerrado',
      today: 'Lote ya demolido y cercado con paredón grafiteado frente a medianeras desnudas. Hoy es una herida urbana que ya recibe sol directo todo el día.',
      proposal: 'Acceso inmediato (costo de demolición casi nulo) para abrir una plaza de bolsillo con jardín vertical en ambas medianeras.',
      afterRender: './public/casos/caso-02-after.jpg',
      photo: './public/casos/caso-02.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=F3V4H5Ev1mr2GMVGMiSQNw&viewpoint=-34.6044426,-58.3794091&heading=65.8&pitch=8.2',
    },
    {
      id: 'C03',
      num: 3,
      title: 'Lote bajo en venta con persiana cerrada',
      address: 'Suipacha entre Corrientes y Sarmiento',
      type: 'vacio',
      typeLabel: 'Baldío / Cerrado',
      today: 'Edificación deteriorada de 2 pisos con cartel "VENDE" y persianas metálicas grafiteadas junto a una torre vidriada.',
      proposal: 'Adquisición directa en mercado para abrir pasaje peatonal a 0° y dar frente verde a la torre vecina.',
      afterRender: './public/casos/caso-03-after.jpg',
      photo: './public/casos/caso-03.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=TKxwS_CwJAhCsh8B7awdtQ&viewpoint=-34.6041617,-58.379423&heading=55.4&pitch=12.5',
    },
    {
      id: 'C04',
      num: 4,
      title: 'Pieza baja con cielo abierto detrás (Quaystone)',
      address: 'Suipacha entre Lavalle y Corrientes (Este)',
      type: 'portal',
      typeLabel: 'Portal / Galería',
      today: 'Local bajo de 2 niveles donde ya se ve el cielo abierto sobre la cubierta; al lado, una fachada histórica con arcos que se puede preservar intacta.',
      proposal: 'Demolición del cuerpo liso derecho preservando el frente histórico con arcos, abriendo un portal soleado hacia el pulmón.',
      afterRender: './public/casos/caso-04-after.jpg',
      photo: './public/casos/caso-04.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=68h3nuZUcY0tPBmiRulIRw&viewpoint=-34.6032086,-58.3794899&heading=71.4&pitch=5.9',
    },
    {
      id: 'C05',
      num: 5,
      title: 'Local bajo en alquiler con persiana baja',
      address: 'Suipacha entre Lavalle y Corrientes (Oeste)',
      type: 'vacio',
      typeLabel: 'Baldío / Cerrado',
      today: 'Inmueble de 2 pisos con cartel "ALQUILA" y persiana metálica cerrada justo enfrente del Caso 04.',
      proposal: 'Cruce en espejo con el Caso 04 para lograr una conexión continua a 0° cruzando calle Suipacha de manzana a manzana.',
      afterRender: './public/casos/caso-05-after.jpg',
      photo: './public/casos/caso-05.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=68h3nuZUcY0tPBmiRulIRw&viewpoint=-34.6032086,-58.3794899&heading=249.0&pitch=16.3',
    },
    {
      id: 'C06',
      num: 6,
      title: 'Tira comercial baja de 2 pisos',
      address: 'Suipacha entre Tucumán y Lavalle',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Lotes angostos de 2 niveles (librería + locales chicos) incrustados al lado de edificios vidriados altos.',
      proposal: 'Reubicación comercial hacia el nuevo patio interior (multiplicando metros de vidriera) y apertura del acceso al Claustro de Estudio.',
      afterRender: './public/casos/caso-06-after.jpg',
      photo: './public/casos/caso-06.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=kt0l8JWKjGwA7ydfxORYwA&viewpoint=-34.6022044,-58.3795514&heading=54.7&pitch=9.9',
    },
    {
      id: 'C07',
      num: 7,
      title: 'Galpón comercial 2 pisos con persianas cerradas',
      address: 'Suipacha entre Viamonte y Tucumán',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Frente ancho de 2 plantas con persianas metálicas bajadas ("Todo Mates Bar") pegado a cafés de especialidad ya consolidados ("Negro").',
      proposal: 'Apertura ideal junto a la escena cafetera existente para dar paso al Mercado de Café y Flores de la mañana.',
      afterRender: './public/casos/caso-07-after.jpg',
      photo: './public/casos/caso-07.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=Xjum05nr28ffKP5UDJ6hIw&viewpoint=-34.6009437,-58.3796119&heading=59.0&pitch=12.1',
    },
    {
      id: 'C08',
      num: 8,
      title: 'Locales de 1 sola planta con persiana cerrada',
      address: 'Suipacha entre Av. Córdoba y Viamonte (Oeste)',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Construcción de 1 sola planta (sin pisos superiores) con cochera/local cerrado y mínimo valor constructivo.',
      proposal: 'Demolición de bajísimo costo de toda la tira de 1 planta para abrir plaza verde y frente vidriado integral en la medianera lindera (café/librería en PB y pisos altos renovados).',
      afterRender: './public/casos/caso-08-after.jpg',
      photo: './public/casos/caso-08.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=n-AE7aDuDH5SeBlIQiovMg&viewpoint=-34.5999243,-58.379683&heading=280.1&pitch=0.9',
    },
    {
      id: 'C09',
      num: 9,
      title: 'Local abandonado con chapas y rejas oxidadas',
      address: 'Suipacha entre Av. Córdoba y Viamonte (contiguo al C08)',
      type: 'vacio',
      typeLabel: 'Baldío / Cerrado',
      today: 'Frente completamente tapiado con chapa ondulada y rejas grafiteadas; ya cuenta con un árbol vigoroso en vereda.',
      proposal: 'Remoción del frente tapiado preservando el árbol de vereda existente, abriendo plaza permeable y frente vidriado integral con café/librería y terrazas en la medianera contigua.',
      afterRender: './public/casos/caso-09-after.jpg',
      photo: './public/casos/caso-09.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=XnEGIomDspO1be_xugG_CA&viewpoint=-34.5998321,-58.3796893&heading=278.0&pitch=4.6',
    },
    {
      id: 'C10',
      num: 10,
      title: 'Locales bajos en venta sobre Av. Córdoba',
      address: 'Av. Córdoba entre C. Pellegrini y Suipacha',
      type: 'vacio',
      typeLabel: 'Baldío / Cerrado',
      today: 'Bloque bajo de 2 pisos con persiana cerrada y cartel "VENDE" sobre Av. Córdoba, con un gran árbol añoso justo en la vereda.',
      proposal: 'Gran portal Norte sobre Av. Córdoba integrando el árbol añoso existente + Frente Vidriado Integral en toda la altura de la medianera de la torre vecina (clínicas, oficinas o vivienda reciclada).',
      afterRender: './public/casos/caso-10-after.jpg',
      photo: './public/casos/caso-10.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=OcbrlQkAnWADNBq6VYNDQg&viewpoint=-34.5989612,-58.3805915&heading=5.3&pitch=7.1',
    },
    {
      id: 'C11',
      num: 11,
      title: 'Pinturería baja de 2 pisos entre torres (Colorshop)',
      address: 'Av. Córdoba 872–876 (casi Suipacha)',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Caso de manual: tres locales bajos de 1–2 pisos apretados entre torres altas sobre Av. Córdoba, con árbol maduro en vereda.',
      proposal: 'Apertura soleada a 90° desde Av. Córdoba hacia el pulmón interior + Frente Vidriado Integral en las medianeras vecinas (café/academia en PB y balcones de vivienda/clínicas en altura).',
      afterRender: './public/casos/caso-11-after.jpg',
      photo: './public/casos/caso-11.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=iwACKvtJwVdAS1Zc6uioQQ&viewpoint=-34.5989393,-58.3792305&heading=177.3&pitch=0.6',
    },
    {
      id: 'C12',
      num: 12,
      title: 'Local bajo deteriorado entre torres con jacarandás',
      address: 'Maipú entre Paraguay y Av. Córdoba',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Pieza blanca deteriorada de 2 pisos con reja cerrada encajada entre torres de oficinas; la vereda ya tiene jacarandás y canteros nativos.',
      proposal: 'Continuidad de los jacarandás de vereda hacia una plaza interna + Frente Vidriado Integral en ambas medianeras vecinas (cafés en PB y lofts/oficinas recicladas hasta los pisos altos).',
      afterRender: './public/casos/caso-12-after.jpg',
      photo: './public/casos/caso-12.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=RwBI0OkcHeDwk8xhcKtOvg&viewpoint=-34.5982696,-58.3768623&heading=231.5&pitch=9.7',
    },
    {
      id: 'C13',
      num: 13,
      title: 'Galería del Caminante (estructura baja a cielo abierto)',
      address: 'Florida 844 (entre Paraguay y Av. Córdoba)',
      type: 'portal',
      typeLabel: 'Portal / Galería',
      today: 'Galería comercial de los años 80 de solo 2 pisos con techo liviano metálico y cielo abierto arriba, ya funcionando como pasaje peatonal.',
      proposal: 'Destechado de la cubierta metálica roja y reemplazo por pérgola vegetal a cielo abierto con cafés y frentes vidriados hacia el patio arbolado.',
      afterRender: './public/casos/caso-13-after.jpg',
      photo: './public/casos/caso-13.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=axxAYyLCc-DybdaWzSIKLg&viewpoint=-34.59814,-58.3753521&heading=256.4&pitch=12.5',
    },
    {
      id: 'C14',
      num: 14,
      title: 'Sucursal bancaria baja con arcos patrimoniales',
      address: 'Florida y Viamonte (frente a Galerías Pacífico)',
      type: 'portal',
      typeLabel: 'Portal / Galería',
      today: 'Edificio de 2 niveles con hermosos ventanales en arco en planta alta y sucursal bancaria en planta baja (banca física en retracción).',
      proposal: 'Ejemplo de "fachada-pórtico": se preservan los arcos históricos superiores intactos y se libera toda la planta baja como pasaje verde soleado hacia el pulmón.',
      afterRender: './public/casos/caso-14-after.jpg',
      photo: './public/casos/caso-14.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=yTMpFumi0YldoVAoaM1Z8g&viewpoint=-34.5993076,-58.3753396&heading=251.7&pitch=10.5',
    },
    {
      id: 'C15',
      num: 15,
      title: 'Doble esquina baja enfrentada en calle pacificada',
      address: 'Paraguay y Maipú (mirando al Sur)',
      type: 'bajo',
      typeLabel: 'Bajo 1–2 pisos',
      today: 'Ambas esquinas tienen construcciones bajas de 2 pisos con enormes medianeras ciegas detrás, sobre una calle ya priorizada para peatones.',
      proposal: 'Nodo emblemático de esquinas bajas enfrentadas: apertura en plaza verde permeable con árboles nativos, bancos y nuevos cafés vidriados en las medianeras laterales.',
      afterRender: './public/casos/caso-15-after.jpg',
      photo: './public/casos/caso-15.jpg',
      url: 'https://www.google.com/maps/@?api=1&map_action=pano&pano=qHLBD8Rpu9UPPoZGxlHPwg&viewpoint=-34.5975034,-58.3769105&heading=165.0&pitch=9.2',
    },
  ];

  let activeFilter = 'all';
  let selectedId = 'C01';
  let compareVal = 0; // 0 = 100% Foto Real Hoy, 50 = split, 100 = Propuesta Biocentro

  function getFiltered() {
    if (activeFilter === 'all') return CASOS;
    return CASOS.filter(c => c.type === activeFilter);
  }

  function renderDetail() {
    const c = CASOS.find(x => x.id === selectedId) || CASOS[0];
    document.getElementById('caso-det-badge').textContent = `${c.id} · ${c.typeLabel}`;
    document.getElementById('caso-det-title').textContent = c.title;
    document.getElementById('caso-det-addr').textContent = c.address;
    document.getElementById('caso-det-today').textContent = c.today;
    document.getElementById('caso-det-prop').textContent = c.proposal;
    document.getElementById('caso-det-link').href = c.url;

    document.getElementById('caso-img-today').src = c.photo;
    document.getElementById('caso-img-after').src = c.afterRender;
    updateCompare(compareVal);

    // Highlight active card in grid
    document.querySelectorAll('.caso-card').forEach(card => {
      const act = card.dataset.casoId === c.id;
      card.classList.toggle('ring-2', act);
      card.classList.toggle('ring-emerald-600', act);
      card.classList.toggle('border-emerald-600', act);
    });
  }

  function updateCompare(val) {
    compareVal = val;
    const afterWrap = document.getElementById('caso-after-wrap');
    const div = document.getElementById('caso-divider');
    const lblAfter = document.getElementById('caso-lbl-after');
    if (afterWrap) afterWrap.style.clipPath = `inset(0 0 0 ${100 - val}%)`;
    if (div) {
      div.style.left = `${100 - val}%`;
      div.classList.toggle('hidden', val <= 1 || val >= 99);
    }
    if (lblAfter) lblAfter.classList.toggle('hidden', val < 15);
    const slider = document.getElementById('caso-compare-slider');
    if (slider) slider.value = String(val);
  }

  function renderGrid() {
    const grid = document.getElementById('casos-grid');
    if (!grid) return;
    const list = getFiltered();

    grid.innerHTML = list.map(c => `
      <button data-caso-id="${c.id}" class="caso-card text-left rounded-xl overflow-hidden bg-[var(--card)] border border-[var(--border)] hover:border-emerald-600 transition flex flex-col shadow-sm">
        <div class="relative aspect-[3/2] w-full bg-neutral-900 overflow-hidden">
          <img src="${c.photo}" alt="${c.title}" loading="lazy" class="w-full h-full object-cover">
          <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-neutral-950/80 text-white font-mono text-[10px] font-bold">${c.id}</span>
          <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-600/90 text-white text-[10px] font-semibold">${c.typeLabel}</span>
        </div>
        <div class="p-2.5 space-y-1 flex-1">
          <div class="font-bold text-xs leading-snug text-[var(--foreground)] line-clamp-2">${c.title}</div>
          <div class="text-[10.5px] text-[var(--muted-foreground)] truncate">${c.address}</div>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.caso-card').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.casoId;
        compareVal = 0;
        renderDetail();
        document.getElementById('casos-stage-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    document.querySelectorAll('.caso-filter-btn').forEach(btn => {
      const act = btn.dataset.casoFilter === activeFilter;
      btn.className = `caso-filter-btn px-2.5 py-1 rounded-full text-xs transition ${
        act
          ? 'font-semibold bg-emerald-700 text-white shadow'
          : 'font-medium bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
      }`;
    });

    renderDetail();
  }

  function initCasos() {
    document.querySelectorAll('.caso-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.casoFilter;
        const list = getFiltered();
        if (!list.some(c => c.id === selectedId) && list.length) selectedId = list[0].id;
        renderGrid();
      });
    });

    const slider = document.getElementById('caso-compare-slider');
    if (slider) {
      slider.addEventListener('input', (e) => updateCompare(Number(e.target.value)));
    }
    document.getElementById('caso-btn-today')?.addEventListener('click', () => updateCompare(0));
    document.getElementById('caso-btn-split')?.addEventListener('click', () => updateCompare(50));
    document.getElementById('caso-btn-after')?.addEventListener('click', () => updateCompare(100));

    // Direct mouse/touch dragging on the ↔ handle OR anywhere on the photo stage
    const photoStage = document.getElementById('caso-photo-stage');
    if (photoStage) {
      let draggingCompare = false;
      const setFromClientX = (clientX) => {
        const rect = photoStage.getBoundingClientRect();
        if (!rect.width) return;
        const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        updateCompare(Math.round(100 - xPct));
      };
      photoStage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('input')) return;
        draggingCompare = true;
        photoStage.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      });
      photoStage.addEventListener('pointermove', (e) => {
        if (!draggingCompare) return;
        setFromClientX(e.clientX);
      });
      const stopCompareDrag = () => { draggingCompare = false; };
      photoStage.addEventListener('pointerup', stopCompareDrag);
      photoStage.addEventListener('pointercancel', stopCompareDrag);
    }

    document.getElementById('caso-prev')?.addEventListener('click', () => {
      const list = getFiltered();
      const idx = list.findIndex(c => c.id === selectedId);
      const next = list[(idx - 1 + list.length) % list.length];
      selectedId = next.id;
      compareVal = 0;
      renderDetail();
    });
    document.getElementById('caso-next')?.addEventListener('click', () => {
      const list = getFiltered();
      const idx = list.findIndex(c => c.id === selectedId);
      const next = list[(idx + 1) % list.length];
      selectedId = next.id;
      compareVal = 0;
      renderDetail();
    });

    renderGrid();
  }

  window.OxigenoCasos = { init: initCasos };
})();
