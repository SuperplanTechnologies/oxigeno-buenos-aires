/* ============================================================================
 * Oxígeno, Buenos Aires! — Recorrido Street View Peatonal (10 Situaciones)
 * Orden cronológico del día (01 Mañana → 10 Noche) con bifurcaciones:
 *   01 Mañana Café/Flores          -> ./public/renders/01-manana-cafe-flores.jpg
 *   02 Umbral Calle Florida        -> ./public/renders/02-umbral-calle-florida.jpg
 *   03 Patio Gastronómico          -> ./public/renders/03-patio-gastronomico.jpg
 *   04 Cruce Calle Lavalle 0°      -> ./public/renders/04-cruce-calle-lavalle-0.jpg
 *   05 Casa Maipú Reconversión     -> ./public/renders/05-casa-maipu-reconversion.jpg
 *   06 Claustro de Estudio         -> ./public/renders/06-claustro-estudio.jpg
 *   07 Hub Movilidad Cubierta Verde-> ./public/renders/07-hub-movilidad-cubierta-verde.jpg
 *   08 Giro 90° Medianeras         -> ./public/renders/08-giro-90-medianeras.jpg
 *   09 Anfiteatro Cultural         -> ./public/renders/09-anfiteatro-cultural.jpg
 *   10 Noche "Ojos en la Calle"    -> ./public/renders/10-noche-ojos-en-la-calle.jpg
 * ============================================================================ */
(() => {
  const SITUATIONS = [
    {
      id: 'S01',
      num: 1,
      title: '01 · Mañana: Mercado de Café y Flores',
      subtitle: 'El Biocentro despierta a las 08:30 hs con puestos de flores, café de especialidad y sol rasante',
      location: 'Viamonte y Florida · Manzana M-2-6',
      blockId: 'M-2-6',
      kit: 'gastronomico',
      sceneType: 'gastronomico',
      photo: './public/renders/01-manana-cafe-flores.jpg',
      defaultAtmo: 'manana',
      tag: '08:30 hs · Mañana',
      mapPos: [10, 50],
      metrics: { deltaT: '-2.2 °C', permeable: '68%', plusvalia: '+26%', horario: '07–21 hs' },
      flora: 'Jacarandá · Jazmín del país · Puestos de flora nativa',
      narrative:
        'A primera hora de la mañana el pulmón de manzana se llena de aromas de café recién molido y puestos de flores porteñas. La luz rasante entra donde antes había un contrafrente oscuro y activa el comercio barrial desde las 7:30 hs.',
      branches: [
        { to: 'S02', label: 'Umbral Calle Florida', dir: '↖', dist: '45 m', pos: { x: 30, y: 74 }, note: 'Transición desde la peatonal hacia el pulmón' },
        { to: 'S03', label: 'Patio Gastronómico Porteño', dir: '↗', dist: '55 m', pos: { x: 70, y: 74 }, note: 'Pérgolas de madera, bistrós y jacarandás' },
      ],
    },
    {
      id: 'S02',
      num: 2,
      title: '02 · Umbral Calle Florida',
      subtitle: 'Demolición quirúrgica a mitad de cuadra preservando fachadas patrimoniales (APH)',
      location: 'Florida y Tucumán · Manzana M-2-6',
      blockId: 'M-2-6',
      kit: 'plaza_nativa',
      sceneType: 'umbral',
      photo: './public/renders/02-umbral-calle-florida.jpg?v=20261204e',
      defaultAtmo: 'manana',
      tag: '10:00 hs · Umbral',
      mapPos: [25, 22],
      metrics: { deltaT: '-2.1 °C', permeable: '66%', plusvalia: '+22%', horario: '07–00 hs' },
      flora: 'Jacarandá mimosifolia · Helechos nativos',
      narrative:
        'Sobre la tradicional calle Florida, la remoción selectiva de una pieza baja y obsoleta abre un umbral sereno entre edificios patrimoniales protegidos. En diez pasos el tránsito comercial cede lugar a piedra permeable, sombra y frescor.',
      branches: [
        { to: 'S03', label: 'Patio Gastronómico Porteño', dir: '↗', dist: '48 m', pos: { x: 74, y: 72 }, note: 'Corazón de manzana gastronómico' },
        { to: 'S13', label: 'Puertita → Plaza Viamonte–Florida', dir: '↑', dist: '40 m', pos: { x: 50, y: 66 }, note: '★ Plaza interna GCBA descubierta (0 APH)' },
        { to: 'S04', label: 'Cruce Calle Lavalle 0°', dir: '↖', dist: '60 m', pos: { x: 26, y: 72 }, note: 'Continuidad lineal de la Red Paralela' },
        { to: 'S01', label: 'Volver a Mañana Café/Flores', dir: '↙', dist: '45 m', pos: { x: 14, y: 86 }, note: 'Inicio del recorrido matutino', isBack: true },
      ],
    },
    {
      id: 'S03',
      num: 3,
      title: '03 · Patio Gastronómico Porteño',
      subtitle: 'Mediodía vivo bajo pérgolas de madera, mesas de bistró y jacarandás en flor',
      location: 'Tucumán y San Martín · Manzana M-2-7',
      blockId: 'M-2-7',
      kit: 'gastronomico',
      sceneType: 'gastronomico',
      photo: './public/renders/03-patio-gastronomico.jpg',
      defaultAtmo: 'manana',
      tag: '12:30 hs · Gastronomía',
      mapPos: [28, 76],
      metrics: { deltaT: '-2.9 °C', permeable: '64%', plusvalia: '+31%', horario: '08–01 hs' },
      flora: 'Jacarandá · Lavandas · Jardín vertical en medianera',
      narrative:
        'Donde antes existía un galpón de cocheras, el corazón de manzana se convierte en un patio gastronómico arbolado con fachadas activas hacia el interior, elevando la plusvalía de toda la manzana (+31%).',
      branches: [
        { to: 'S04', label: 'Cruce Calle Lavalle 0°', dir: '↖', dist: '52 m', pos: { x: 30, y: 72 }, note: 'Avenida pacificada + conexión 0°' },
        { to: 'S05', label: 'Casa Maipú · Reconversión', dir: '↗', dist: '65 m', pos: { x: 70, y: 72 }, note: 'Oficinas recicladas en lofts y hostal' },
        { to: 'S02', label: 'Volver al Umbral Florida', dir: '↙', dist: '48 m', pos: { x: 14, y: 86 }, note: 'Hacia calle Florida', isBack: true },
      ],
    },
    {
      id: 'S04',
      num: 4,
      title: '04 · Cruce Calle Lavalle 0°',
      subtitle: 'Continuidad peatonal de manzana a manzana a través de calle lateral pacificada',
      location: 'Lavalle y Maipú · Cruce M-3-5 / M-4-5',
      blockId: 'M-3-5',
      kit: 'plaza_nativa',
      sceneType: 'cruce',
      photo: './public/renders/04-cruce-calle-lavalle-0.jpg',
      defaultAtmo: 'manana',
      tag: '13:30 hs · Red 0°',
      mapPos: [44, 24],
      metrics: { deltaT: '-3.0 °C', permeable: '70%', plusvalia: '+29%', horario: '24 hs' },
      flora: 'Lapacho rosado · Jacarandá · Arbolado lineal',
      narrative:
        'Al escalar el modelo de 4 a 50 manzanas, los pulmones se encadenan a 0° cruzando calles laterales a nivel con prioridad peatonal y ciclovía integrada, cosiendo una red verde continua dentro del Microcentro.',
      branches: [
        { to: 'S05', label: 'Casa Maipú · Reconversión', dir: '↗', dist: '50 m', pos: { x: 70, y: 72 }, note: 'Lofts y hostales mirando al pulmón' },
        { to: 'S06', label: 'Claustro de Estudio', dir: '↖', dist: '58 m', pos: { x: 30, y: 72 }, note: 'Espejo de agua, librerías y aulas' },
        { to: 'S03', label: 'Volver al Patio Gastronómico', dir: '↙', dist: '52 m', pos: { x: 14, y: 86 }, note: 'Hacia Tucumán y San Martín', isBack: true },
      ],
    },
    {
      id: 'S05',
      num: 5,
      title: '05 · Casa Maipú: Reconversión en Lofts y Hostal',
      subtitle: 'Antigua torre de oficinas vacías reciclada con terrazas verdes y balcones al pulmón',
      location: 'Maipú y Sarmiento · Manzana M-5-5',
      blockId: 'M-5-5',
      kit: 'gastronomico',
      sceneType: 'vivienda',
      photo: './public/renders/05-casa-maipu-reconversion.jpg',
      defaultAtmo: 'atardecer',
      tag: '15:00 hs · Reconversión',
      mapPos: [48, 76],
      metrics: { deltaT: '-2.7 °C', permeable: '66%', plusvalia: '+33%', horario: '24 hs' },
      flora: 'Balcones productivos · Enredaderas · Tipa blanca',
      narrative:
        'Con sol, silencio y vista verde garantizados por el nuevo pulmón interior, reciclar oficinas vacías en vivienda joven, lofts y hostales boutique se vuelve financieramente rentable y repuebla el centro porteño.',
      branches: [
        { to: 'S06', label: 'Claustro de Estudio', dir: '↖', dist: '55 m', pos: { x: 30, y: 72 }, note: 'Coworking universitario y espejo de agua' },
        { to: 'S07', label: 'Hub Movilidad Cubierta Verde', dir: '↗', dist: '72 m', pos: { x: 70, y: 72 }, note: 'E-bikes + parque elevado' },
        { to: 'S04', label: 'Volver a Cruce Lavalle 0°', dir: '↙', dist: '50 m', pos: { x: 14, y: 86 }, note: 'Hacia Lavalle y Maipú', isBack: true },
      ],
    },
    {
      id: 'S06',
      num: 6,
      title: '06 · Claustro de Estudio y Academias',
      subtitle: 'Silencio urbano, espejo de agua de lluvia, librerías y coworking bajo tipas',
      location: 'Viamonte y Esmeralda · Manzana M-2-4',
      blockId: 'M-2-4',
      kit: 'estudio',
      sceneType: 'estudio',
      photo: './public/renders/06-claustro-estudio.jpg',
      defaultAtmo: 'atardecer',
      tag: '16:00 hs · Estudio',
      mapPos: [62, 26],
      metrics: { deltaT: '-3.1 °C', permeable: '74%', plusvalia: '+24%', horario: '08–22 hs' },
      flora: 'Tipa blanca · Totora · Cortadera rioplatense',
      narrative:
        'Un claustro contemporáneo alrededor de un espejo de agua que refresca el microclima. Las plantas bajas recicladas albergan librerías independientes, salas de lectura y academias abiertas al jardín.',
      branches: [
        { to: 'S07', label: 'Hub Movilidad Cubierta Verde', dir: '↖', dist: '64 m', pos: { x: 30, y: 72 }, note: 'Intercambio multimodal + terraza verde' },
        { to: 'S08', label: 'Giro 90° · Medianeras Verdes', dir: '↗', dist: '56 m', pos: { x: 70, y: 72 }, note: 'Quiebre perpendicular de la red peatonal' },
        { to: 'S05', label: 'Volver a Casa Maipú', dir: '↙', dist: '55 m', pos: { x: 14, y: 86 }, note: 'Hacia Maipú y Sarmiento', isBack: true },
      ],
    },
    {
      id: 'S07',
      num: 7,
      title: '07 · Hub de Movilidad + Cubierta Verde',
      subtitle: 'Estacionamiento subterráneo y e-bikes coronados por una plaza verde elevada',
      location: 'Av. 9 de Julio y C. Pellegrini · Manzana M-3-1',
      blockId: 'M-3-1',
      kit: 'movilidad',
      sceneType: 'movilidad',
      photo: './public/renders/07-hub-movilidad-cubierta-verde.jpg',
      defaultAtmo: 'atardecer',
      tag: '17:15 hs · Movilidad',
      mapPos: [68, 74],
      metrics: { deltaT: '-2.5 °C', permeable: '62%', plusvalia: '+21%', horario: '24 hs' },
      flora: 'Cubierta verde nativa · Jacarandá · Gramíneas',
      narrative:
        'En el borde del polígono, un hub de movilidad absorbe vehículos en subsuelo y ofrece carga de bicicletas eléctricas bajo una cubierta verde transitable que extiende el parque por encima del nivel calle.',
      branches: [
        { to: 'S08', label: 'Giro 90° · Medianeras Verdes', dir: '↖', dist: '60 m', pos: { x: 30, y: 72 }, note: 'Pasaje transversal arbolado' },
        { to: 'S09', label: 'Anfiteatro y Patio Cultural', dir: '↗', dist: '68 m', pos: { x: 70, y: 72 }, note: 'Gradas acústicas y muralismo porteño' },
        { to: 'S06', label: 'Volver al Claustro de Estudio', dir: '↙', dist: '64 m', pos: { x: 14, y: 86 }, note: 'Hacia Viamonte y Esmeralda', isBack: true },
      ],
    },
    {
      id: 'S08',
      num: 8,
      title: '08 · Giro 90°: Pasaje de Medianeras Verdes',
      subtitle: 'Conexión perpendicular a 90° entre medianeras vegetadas y nuevos balcones',
      location: 'Esmeralda y Tucumán · Manzana M-2-4',
      blockId: 'M-2-4',
      kit: 'plaza_nativa',
      sceneType: 'medianeras',
      photo: './public/renders/08-giro-90-medianeras.jpg',
      defaultAtmo: 'atardecer',
      tag: '18:30 hs · Giro 90°',
      mapPos: [80, 26],
      metrics: { deltaT: '-3.4 °C', permeable: '78%', plusvalia: '+28%', horario: '24 hs' },
      flora: 'Jardines verticales · Pasiflora · Lapacho · Tipa',
      narrative:
        'Al girar 90° dentro de la manzana, la red paralela revela su escala poética: antiguas medianeras ciegas cubiertas de vegetación nativa y balcones abiertos por servidumbre de luz encuadran la luz dorada del atardecer.',
      branches: [
        { to: 'S09', label: 'Anfiteatro y Patio Cultural', dir: '↖', dist: '54 m', pos: { x: 32, y: 72 }, note: 'Música acústica y arte al caer el sol' },
        { to: 'S10', label: 'Noche: "Ojos en la Calle"', dir: '↗', dist: '62 m', pos: { x: 70, y: 72 }, note: 'El Biocentro iluminado a las 22:00 hs' },
        { to: 'S07', label: 'Volver al Hub de Movilidad', dir: '↙', dist: '60 m', pos: { x: 14, y: 86 }, note: 'Hacia Av. 9 de Julio', isBack: true },
      ],
    },
    {
      id: 'S09',
      num: 9,
      title: '09 · Anfiteatro y Patio Cultural',
      subtitle: 'Gradas bajas de madera y ladrillo, muralismo porteño y música acústica al atardecer',
      location: 'Lavalle y Reconquista · Manzana M-3-8',
      blockId: 'M-3-8',
      kit: 'cultural',
      sceneType: 'cultural',
      photo: './public/renders/09-anfiteatro-cultural.jpg',
      defaultAtmo: 'atardecer',
      tag: '19:45 hs · Cultura',
      mapPos: [82, 74],
      metrics: { deltaT: '-2.8 °C', permeable: '65%', plusvalia: '+27%', horario: '10–23 hs' },
      flora: 'Jacarandá · Santa Rita · Gramíneas nativas',
      narrative:
        'Cuando el Microcentro tradicional se vaciaba a las 19 hs, el Biocentro cobra vida en sus patios culturales: gradas íntimas, murales botánicos en medianeras y programación acústica abierta al barrio.',
      branches: [
        { to: 'S10', label: 'Noche: "Ojos en la Calle"', dir: '↑', dist: '48 m', pos: { x: 52, y: 72 }, note: 'Cierre nocturno iluminado (22:00 hs)' },
        { to: 'S03', label: 'Volver al Patio Gastronómico', dir: '↖', dist: '75 m', pos: { x: 24, y: 76 }, note: 'Cenar bajo las pérgolas' },
        { to: 'S08', label: 'Volver a Giro 90° Medianeras', dir: '↙', dist: '54 m', pos: { x: 14, y: 86 }, note: 'Hacia Esmeralda y Tucumán', isBack: true },
      ],
    },
    {
      id: 'S10',
      num: 10,
      title: '10 · Noche: "Ojos en la Calle" (22:00 hs)',
      subtitle: 'Pasajes cálidamente iluminados, bares abiertos y ventanas residenciales hasta medianoche',
      location: 'San Martín y Lavalle · Manzana M-3-7',
      blockId: 'M-3-7',
      kit: 'gastronomico',
      sceneType: 'noche',
      photo: './public/renders/10-noche-ojos-en-la-calle.jpg',
      defaultAtmo: 'noche',
      tag: '22:00 hs · Noche',
      mapPos: [92, 50],
      metrics: { deltaT: '-3.5 °C', permeable: '71%', plusvalia: '+34%', horario: 'Hasta 02 hs' },
      flora: 'Jacarandás iluminados · Medianera verde con luz rasante',
      narrative:
        'A las diez de la noche el Biocentro respira: guirnaldas cálidas entre jacarandás, librerías y bistrós abiertos, y cientos de ventanas residenciales iluminadas sobre el pulmón generan seguridad natural ("ojos en la calle").',
      branches: [
        { to: 'S11', label: 'Plaza Interna Tucumán–Suipacha', dir: '↑', dist: '38 m', pos: { x: 50, y: 66 }, note: '★ 2 baldíos reales → bosque de bolsillo (0 m² demolidos)' },
        { to: 'S01', label: 'Reiniciar el día · Mañana Café/Flores', dir: '↺', dist: '08:30 hs', pos: { x: 28, y: 76 }, note: 'Volver al amanecer del recorrido' },
        { to: 'S12', label: 'Pasaje y Plaza Esmeralda–Maipú', dir: '↗', dist: '55 m', pos: { x: 74, y: 76 }, note: '★ Cruce recto 0° real entre torres' },
      ],
    },
    {
      id: 'S11',
      num: 11,
      title: '11 · Plaza Interna Tucumán ↰ Suipacha',
      subtitle: '★ Hallazgo GCBA: 2 baldíos contiguos reales (0 m² demolidos) transformados en bosque de bolsillo',
      location: 'Tucumán y Suipacha · Manzana GCBA 001-006',
      blockId: '001-006',
      kit: 'plaza_nativa',
      sceneType: 'plaza_nativa',
      photo: './public/renders/11-plaza-tucuman-suipacha.jpg?v=20261204e',
      defaultAtmo: 'atardecer',
      tag: '★ Plaza Interna',
      mapPos: [18, 86],
      metrics: { deltaT: '-3.4 °C', permeable: '84%', plusvalia: '+32%', horario: '24 hs' },
      flora: 'Lapacho rosado · Jacarandá · Jardín de lluvia · Medianeras verdes',
      narrative:
        'Detectada algorítmicamente sobre el tejido real del GCBA: dos baldíos existentes pegados en la manzana de Tucumán y Suipacha permiten abrir una plaza interna arbolada de costo de demolición casi nulo, cubriendo con verde las medianeras expuestas.',
      branches: [
        { to: 'S12', label: 'Pasaje y Plaza Esmeralda ↔ Maipú', dir: '↗', dist: '90 m', pos: { x: 70, y: 72 }, note: '★ Cruce recto 0° entre torres' },
        { to: 'S13', label: 'Puertita → Plaza Viamonte–Florida', dir: '↖', dist: '110 m', pos: { x: 30, y: 72 }, note: '★ Acceso íntimo a gran plaza soleada' },
        { to: 'S06', label: 'Ir al Claustro de Estudio', dir: '↙', dist: '65 m', pos: { x: 14, y: 86 }, note: 'Conectar con Viamonte y Esmeralda', isBack: true },
      ],
    },
    {
      id: 'S12',
      num: 12,
      title: '12 · Pasaje y Plaza Esmeralda ↔ Maipú',
      subtitle: '★ Hallazgo GCBA: cruce recto a 0° en solo 2 parcelas bajas (≤3 pisos, 0 APH) expandido a plaza',
      location: 'Esmeralda entre Tucumán y Lavalle ↔ Maipú · Manzana 001-015',
      blockId: '001-015',
      kit: 'gastronomico',
      sceneType: 'gastronomico',
      photo: './public/renders/12-pasaje-esmeralda-maipu.jpg',
      defaultAtmo: 'atardecer',
      tag: '★ Pasaje 0° + Plaza',
      mapPos: [40, 88],
      metrics: { deltaT: '-3.1 °C', permeable: '72%', plusvalia: '+34%', horario: '08–00 hs' },
      flora: 'Jacarandá mimosifolia · Tipa · Canteros permeables',
      narrative:
        'Un cruce directo de calle a calle descubierto sobre las alturas fotogramétricas reales del GCBA: al sumar los lotes bajos linderos, el pasaje se ensancha en una plaza soleada con librerías, cafés y sombra de jacarandás entre torres históricas y modernas.',
      branches: [
        { to: 'S14', label: 'Plaza Interna Lavalle ↲ Maipú', dir: '↗', dist: '85 m', pos: { x: 70, y: 72 }, note: '★ Plaza expandida con gradas y jardín de lluvia' },
        { to: 'S13', label: 'Puertita → Plaza Viamonte–Florida', dir: '↖', dist: '95 m', pos: { x: 30, y: 72 }, note: '★ Umbral angosto que se abre en oasis' },
        { to: 'S11', label: 'Volver a Plaza Tucumán–Suipacha', dir: '↙', dist: '90 m', pos: { x: 14, y: 86 }, note: '★ Plaza de 2 baldíos reales', isBack: true },
      ],
    },
    {
      id: 'S13',
      num: 13,
      title: '13 · Puertita de Pasaje → Plaza Viamonte ↳ Florida',
      subtitle: '★ Hallazgo GCBA: un acceso mínimo entre dos edificios que se abre de golpe en una gran plaza soleada',
      location: 'Viamonte y Florida · Manzana GCBA 001-024',
      blockId: '001-024',
      kit: 'plaza_nativa',
      sceneType: 'umbral',
      photo: './public/renders/13-puertita-plaza-viamonte.jpg',
      defaultAtmo: 'manana',
      tag: '★ Puertita → Plaza',
      mapPos: [62, 88],
      metrics: { deltaT: '-3.3 °C', permeable: '78%', plusvalia: '+35%', horario: '07–23 hs' },
      flora: 'Tipas monumentales · Jacarandás · Balcones vegetados',
      narrative:
        'El efecto sorpresa más poético del Biocentro: basta una "puertita" de pasaje entre dos fachadas históricas para atravesar la cáscara densa del Microcentro y desembocar en una plaza interna luminosa, silenciosa y rodeada de balcones con plantas.',
      branches: [
        { to: 'S14', label: 'Plaza Interna Lavalle ↲ Maipú', dir: '↗', dist: '105 m', pos: { x: 70, y: 72 }, note: '★ Plaza expandida con anfiteatro' },
        { to: 'S02', label: 'Salir al Umbral Calle Florida', dir: '↖', dist: '40 m', pos: { x: 30, y: 72 }, note: 'Conexión directa con peatonal Florida' },
        { to: 'S12', label: 'Volver a Pasaje Esmeralda–Maipú', dir: '↙', dist: '95 m', pos: { x: 14, y: 86 }, note: '★ Cruce recto 0°', isBack: true },
      ],
    },
    {
      id: 'S14',
      num: 14,
      title: '14 · Plaza Interna Lavalle ↲ Maipú',
      subtitle: '★ Hallazgo GCBA: pasaje a 90° expandido con lotes bajos linderos en plaza con gradas y jardín de lluvia',
      location: 'Lavalle y Maipú · Manzana GCBA 001-022',
      blockId: '001-022',
      kit: 'cultural',
      sceneType: 'cultural',
      photo: './public/renders/14-plaza-lavalle-maipu.jpg',
      defaultAtmo: 'atardecer',
      tag: '★ Plaza Expandida',
      mapPos: [84, 88],
      metrics: { deltaT: '-3.5 °C', permeable: '80%', plusvalia: '+33%', horario: '08–00 hs' },
      flora: 'Tipa blanca · Gramíneas nativas · Muralismo botánico en medianeras',
      narrative:
        'Al anexar los edificios bajos vecinos al pasaje a 90° de Lavalle y Maipú, la operación deja de ser un simple corredor y se convierte en una plaza barrial con gradas de madera, jardín de lluvia absorbente y nuevos balcones residenciales mirando al centro verde.',
      branches: [
        { to: 'S15', label: 'Plaza del Gomero Centenario', dir: '↑', dist: '75 m', pos: { x: 50, y: 66 }, note: '★ Árbol añoso monumental revelado en pulmón' },
        { to: 'S10', label: 'Ver de noche · "Ojos en la Calle"', dir: '↗', dist: '22:00 hs', pos: { x: 76, y: 74 }, note: 'Cómo vive la plaza iluminada a la noche' },
        { to: 'S11', label: 'Plaza Interna Tucumán–Suipacha', dir: '↖', dist: '120 m', pos: { x: 24, y: 74 }, note: '★ Plaza de 2 baldíos reales' },
      ],
    },
    {
      id: 'S15',
      num: 15,
      title: '15 · Calle-Plaza y Ensanche de Cuadra',
      subtitle: '★ Hallazgo GCBA: remoción de galpón bajo en esquina + pacificación integral en plaza peatonal arbolada',
      location: 'Lavalle ↰ Av. 9 de Julio · Manzana GCBA 005-071',
      blockId: '005-071',
      kit: 'plaza_nativa',
      sceneType: 'plaza_nativa',
      photo: './public/renders/15-plaza-gomero-centenario.jpg?v=20261204f',
      defaultAtmo: 'manana',
      tag: '★ Calle-Plaza',
      mapPos: [14, 14],
      metrics: { deltaT: '-3.4 °C', permeable: '78%', plusvalia: '+34%', horario: '24 hs' },
      flora: 'Jacarandás y tipas jóvenes · Jardines de lluvia · Cafés en PB',
      narrative:
        'Al demoler el galpón negro bajo de la derecha y pacificar la calzada sin autos, los mismos edificios consolidados de ladrillo y balcones ganan una plaza peatonal soleada con nuevos árboles nativos, piedra permeable y plantas bajas abiertas en cafés y librerías.',
      branches: [
        { to: 'S16', label: 'Plaza de Juegos y Familias', dir: '↗', dist: '95 m', pos: { x: 70, y: 72 }, note: '★ Vuelven las familias y chicos al Microcentro' },
        { to: 'S17', label: 'Galería Destechada y Pérgola Botánica', dir: '↖', dist: '110 m', pos: { x: 30, y: 72 }, note: '★ Vieja galería reconvertida a cielo abierto' },
        { to: 'S14', label: 'Volver a Plaza Lavalle–Maipú', dir: '↙', dist: '75 m', pos: { x: 14, y: 86 }, note: '★ Plaza con gradas y jardín de lluvia', isBack: true },
      ],
    },
    {
      id: 'S16',
      num: 16,
      title: '16 · Plaza de Juegos y Familias',
      subtitle: '★ Hallazgo GCBA: plaza interior libre de autos donde vuelven los chicos y las familias al centro',
      location: 'Viamonte ↲ C. Pellegrini · Manzana GCBA 001-008',
      blockId: '001-008',
      kit: 'plaza_nativa',
      sceneType: 'plaza_nativa',
      photo: './public/renders/16-plaza-familias-juegos.jpg',
      defaultAtmo: 'atardecer',
      tag: '★ Barrio y Familias',
      mapPos: [38, 10],
      metrics: { deltaT: '-3.3 °C', permeable: '80%', plusvalia: '+32%', horario: '08–21 hs' },
      flora: 'Jacarandá · Lapacho rosado · Suelo blando permeable de chips y pasto',
      narrative:
        'La prueba definitiva de que el Microcentro puede volver a ser un barrio vivido: una plaza interna segura y sin autos, con juegos escultóricos de madera natural y familias tomando mate bajo jacarandás rodeados de balcones residenciales.',
      branches: [
        { to: 'S17', label: 'Galería Destechada y Pérgola Botánica', dir: '↗', dist: '88 m', pos: { x: 70, y: 72 }, note: '★ Diseño independiente bajo jazmines y santa rita' },
        { to: 'S18', label: 'Plaza de Lluvia y Jardines Absorbentes', dir: '↖', dist: '105 m', pos: { x: 30, y: 72 }, note: '★ Cómo funciona el Biocentro bajo lluvia' },
        { to: 'S15', label: 'Volver al Gomero Centenario', dir: '↙', dist: '95 m', pos: { x: 14, y: 86 }, note: '★ Árbol monumental', isBack: true },
      ],
    },
    {
      id: 'S17',
      num: 17,
      title: '17 · Galería Destechada y Pérgola Botánica',
      subtitle: '★ Hallazgo GCBA: vieja galería comercial oscura abierta al cielo con pérgola de jazmines y santa rita',
      location: 'Tucumán ↲ Reconquista · Manzana GCBA 001-046',
      blockId: '001-046',
      kit: 'cultural',
      sceneType: 'gastronomico',
      photo: './public/renders/17-galeria-destechada.jpg',
      defaultAtmo: 'manana',
      tag: '★ Galería Abierta',
      mapPos: [64, 10],
      metrics: { deltaT: '-2.9 °C', permeable: '68%', plusvalia: '+36%', horario: '09–23 hs' },
      flora: 'Jazmín del país · Santa Rita (Bougainvillea) · Arbolado de patio',
      narrative:
        'Inspirada en galerías bajas reales como la del Caminante: al retirar el techo opaco y reemplazarlo por una pérgola liviana de acero y madera cubierta de enredaderas, el pasaje se llena de luz natural y revitaliza todos los locales de diseño y café.',
      branches: [
        { to: 'S18', label: 'Plaza de Lluvia y Jardines Absorbentes', dir: '↗', dist: '92 m', pos: { x: 70, y: 72 }, note: '★ Retención pluvial y cafés bajo alero' },
        { to: 'S13', label: 'Puertita → Plaza Viamonte–Florida', dir: '↖', dist: '80 m', pos: { x: 30, y: 72 }, note: '★ Umbral secreto hacia gran plaza' },
        { to: 'S16', label: 'Volver a Plaza de Familias', dir: '↙', dist: '88 m', pos: { x: 14, y: 86 }, note: '★ Juegos de madera y balcones', isBack: true },
      ],
    },
    {
      id: 'S18',
      num: 18,
      title: '18 · Plaza de Lluvia y Jardines Absorbentes',
      subtitle: '★ Hallazgo GCBA: resiliencia hídrica — jardines de lluvia absorbiendo tormentas y cafés cálidos bajo alero',
      location: 'Lavalle ↱ Esmeralda · Manzana GCBA 001-005',
      blockId: '001-005',
      kit: 'estudio',
      sceneType: 'estudio',
      photo: './public/renders/18-plaza-de-lluvia.jpg?v=20261204e',
      defaultAtmo: 'atardecer',
      tag: '★ Día de Lluvia',
      mapPos: [86, 14],
      metrics: { deltaT: '-3.0 °C', permeable: '86%', plusvalia: '+31%', horario: '08–00 hs' },
      flora: 'Bioswales nativos · Helechos · Cortaderas · Tipas bajo lluvia',
      narrative:
        'El Biocentro también funciona en los días de lluvia porteños: los jardines absorbentes retienen millones de litros de agua pluvial evitando inundaciones en el bajo, mientras los aleros profundos de madera resguardan librerías y cafés cálidamente iluminados.',
      branches: [
        { to: 'S10', label: 'Ver de noche · "Ojos en la Calle"', dir: '↗', dist: '22:00 hs', pos: { x: 70, y: 72 }, note: 'Cierre nocturno del Biocentro' },
        { to: 'S01', label: 'Volver al Amanecer · Café y Flores', dir: '↺', dist: '08:30 hs', pos: { x: 30, y: 72 }, note: 'Reiniciar el día completo' },
        { to: 'S17', label: 'Volver a Galería Destechada', dir: '↙', dist: '92 m', pos: { x: 14, y: 86 }, note: '★ Pérgola de jazmines', isBack: true },
      ],
    },
  ];

  const svState = {
    currentId: 'S01',
    visited: new Set(['S01']),
    atmo: 'manana',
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

    // Helper to draw an image onto a canvas with identical zoom/pan framing (100% pixel-aligned Before/After)
    const drawFramed = (ctx, img) => {
      const imgRatio = img.naturalWidth / img.naturalHeight;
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
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, ox, oy, drawW, drawH);
    };

    // 1. Render "Después" (Biocentro): definitive photorealistic render
    const ctxAfter = afterCanvas.getContext('2d');
    const photoImg = sit.photo ? loadPhoto(sit.photo, drawScene) : null;
    if (photoImg) {
      drawFramed(ctxAfter, photoImg);

      // Only grade photo if user explicitly picks a different atmosphere from its natural lighting
      if (svState.atmo !== sit.defaultAtmo) {
        if (svState.atmo === 'noche') {
          ctxAfter.fillStyle = 'rgba(10, 22, 48, 0.52)';
          ctxAfter.fillRect(0, 0, w, h);
        } else if (svState.atmo === 'atardecer') {
          ctxAfter.fillStyle = 'rgba(255, 168, 88, 0.16)';
          ctxAfter.fillRect(0, 0, w, h);
        } else if (svState.atmo === 'manana') {
          ctxAfter.fillStyle = 'rgba(215, 240, 255, 0.14)';
          ctxAfter.fillRect(0, 0, w, h);
        }
      }
    } else if (window.OxigenoRenderer) {
      window.OxigenoRenderer.renderToCanvas(afterCanvas, sit.sceneType, {
        atmoKey: svState.atmo,
        isBefore: false,
        panOffset: svState.panX,
        seed: 7000 + sit.num * 137,
      });
    }

    // 2. Render "Antes" (pixel-aligned real Microcentro Today photo for this exact scene) when compare slider > 0
    if (svState.comparePct > 0) {
      const cleanPhoto = sit.photo ? sit.photo.split('?')[0] : null;
      const beforeSrc = sit.beforePhoto || (cleanPhoto ? cleanPhoto.replace('/renders/', '/renders/before/') + '?v=20261204d' : null);
      const beforeImg = beforeSrc ? loadPhoto(beforeSrc, drawScene) : null;
      if (beforeImg) {
        const ctxBefore = beforeCanvas.getContext('2d');
        drawFramed(ctxBefore, beforeImg);
      } else if (window.OxigenoRenderer) {
        window.OxigenoRenderer.renderToCanvas(beforeCanvas, sit.sceneType, {
          atmoKey: svState.atmo,
          isBefore: true,
          panOffset: svState.panX,
          seed: 9000 + sit.num * 73,
        });
      }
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

    // Preload current before line-art & connected branch photos for instant transitions
    if (sit.photo) loadPhoto(sit.photo.replace('/renders/', '/renders/before/'), () => {});
    sit.branches.forEach(br => {
      const target = getSit(br.to);
      if (target.photo) {
        loadPhoto(target.photo, () => {});
        loadPhoto(target.photo.replace('/renders/', '/renders/before/'), () => {});
      }
    });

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
          <title>${s.title}</title>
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

    document.getElementById('sv-badge-num').textContent = `${sit.id} · ${sit.num}/${SITUATIONS.length}`;
    document.getElementById('sv-badge-tag').textContent = sit.tag;
    document.getElementById('sv-badge-photo').classList.toggle('hidden', !sit.photo);
    document.getElementById('sv-title').textContent = sit.title;
    document.getElementById('sv-location').textContent = sit.location;

    document.querySelectorAll('.sv-atmo-btn').forEach(btn => {
      const act = btn.dataset.svAtmo === svState.atmo;
      btn.className = `sv-atmo-btn px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${act ? 'bg-emerald-600 text-white shadow' : 'text-white/80 hover:text-white'}`;
    });

    const hotspotsWrap = document.getElementById('sv-hotspots');
    hotspotsWrap.innerHTML = sit.branches.map((br) => {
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

    document.getElementById('sv-progress-txt').textContent = `${svState.visited.size}/${SITUATIONS.length} exploradas`;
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

    document.querySelectorAll('.sv-atmo-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        svState.atmo = btn.dataset.svAtmo;
        renderStreetViewUI();
        drawScene();
      });
    });

    const cmpSlider = document.getElementById('sv-compare-slider');
    const cmpToggle = document.getElementById('sv-compare-toggle');
    const svDivider = document.getElementById('sv-divider');
    if (cmpSlider) {
      cmpSlider.addEventListener('input', (e) => {
        svState.comparePct = Number(e.target.value);
        drawScene();
      });
    }
    if (svDivider) {
      let draggingDiv = false;
      const setDivFromClientX = (clientX) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width) return;
        const pct = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
        svState.comparePct = pct;
        if (cmpSlider) cmpSlider.value = String(pct);
        if (cmpToggle) cmpToggle.textContent = pct > 0 ? 'Ocultar Antes' : 'Comparar Antes/Después';
        drawScene();
      };
      svDivider.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        draggingDiv = true;
        svDivider.setPointerCapture(e.pointerId);
        setDivFromClientX(e.clientX);
      });
      svDivider.addEventListener('pointermove', (e) => {
        if (!draggingDiv) return;
        e.stopPropagation();
        setDivFromClientX(e.clientX);
      });
      const endDivDrag = (e) => {
        if (!draggingDiv) return;
        e.stopPropagation();
        draggingDiv = false;
      };
      svDivider.addEventListener('pointerup', endDivDrag);
      svDivider.addEventListener('pointercancel', endDivDrag);
    }
    if (cmpToggle) {
      cmpToggle.addEventListener('click', () => {
        svState.comparePct = svState.comparePct > 0 ? 0 : 50;
        if (cmpSlider) cmpSlider.value = String(svState.comparePct);
        cmpToggle.textContent = svState.comparePct > 0 ? 'Ocultar Antes' : 'Comparar Antes/Después';
        drawScene();
      });
    }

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

    // Preload S02 & S03 in background
    loadPhoto(getSit('S02').photo, () => {});
    loadPhoto(getSit('S03').photo, () => {});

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
