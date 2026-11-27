// SPDX-License-Identifier: AGPL-3.0-or-later
// Datos por defecto para el Aula de PT (Pedagogía Terapéutica)
// Vinculados con los identificadores oficiales del catálogo ARASAAC (https://beta.arasaac.org)

const DEFAULT_CATEGORIES = [
  { id: 'todas', label: 'Todos', icon: '⭐', color: '#4A5568' },
  { id: 'rutinas', label: 'Rutinas', icon: '⏰', color: '#FD7E14' },
  { id: 'emociones', label: 'Emociones', icon: '😊', color: '#3A86FF' },
  { id: 'necesidades', label: 'Necesidades', icon: '🚾', color: '#2B8A3E' },
  { id: 'comunicacion', label: 'Comunicación', icon: '💬', color: '#845EC2' }
];

const DEFAULT_PICTOGRAMS = [
  // --- EMOCIONES ---
  {
    id: 'p-feliz',
    category: 'emociones',
    title: 'Feliz / Contento',
    speakText: 'Estoy contento',
    arasaacId: 9907,
    iconId: 'feliz',
    customImage: null,
    order: 1
  },
  {
    id: 'p-triste',
    category: 'emociones',
    title: 'Triste',
    speakText: 'Estoy triste',
    arasaacId: 35545,
    iconId: 'triste',
    customImage: null,
    order: 2
  },
  {
    id: 'p-enfadado',
    category: 'emociones',
    title: 'Enfadado',
    speakText: 'Estoy enfadado',
    arasaacId: 35539,
    iconId: 'enfadado',
    customImage: null,
    order: 3
  },
  {
    id: 'p-tranquilo',
    category: 'emociones',
    title: 'Tranquilo',
    speakText: 'Estoy tranquilo',
    arasaacId: 31310,
    iconId: 'tranquilo',
    customImage: null,
    order: 4
  },
  {
    id: 'p-asustado',
    category: 'emociones',
    title: 'Asustado',
    speakText: 'Tengo miedo',
    arasaacId: 10261,
    iconId: 'asustado',
    customImage: null,
    order: 5
  },
  {
    id: 'p-cansado',
    category: 'emociones',
    title: 'Cansado',
    speakText: 'Estoy cansado, tengo sueño',
    arasaacId: 35537,
    iconId: 'cansado',
    customImage: null,
    order: 6
  },
  {
    id: 'p-nervioso',
    category: 'emociones',
    title: 'Nervioso',
    speakText: 'Estoy nervioso',
    arasaacId: 30391,
    iconId: 'nervioso',
    customImage: null,
    order: 7
  },
  {
    id: 'p-sorprendido',
    category: 'emociones',
    title: 'Sorprendido',
    speakText: '¡Qué sorpresa!',
    arasaacId: 35529,
    iconId: 'sorprendido',
    customImage: null,
    order: 8
  },

  // --- RUTINAS ---
  {
    id: 'p-saludo',
    category: 'rutinas',
    title: 'Saludo / Hola',
    speakText: 'Hola, buenos días',
    arasaacId: 4740,
    iconId: 'saludo',
    customImage: null,
    order: 10
  },
  {
    id: 'p-asamblea',
    category: 'rutinas',
    title: 'Asamblea',
    speakText: 'Vamos a la asamblea',
    arasaacId: 27574,
    iconId: 'asamblea',
    customImage: null,
    order: 11
  },
  {
    id: 'p-trabajo',
    category: 'rutinas',
    title: 'Trabajo en mesa',
    speakText: 'Toca trabajar en la mesa',
    arasaacId: 6624,
    iconId: 'trabajo',
    customImage: null,
    order: 12
  },
  {
    id: 'p-almuerzo',
    category: 'rutinas',
    title: 'Almuerzo / Comedor',
    speakText: 'Hora del almuerzo',
    arasaacId: 28207,
    iconId: 'almuerzo',
    customImage: null,
    order: 13
  },
  {
    id: 'p-recreo',
    category: 'rutinas',
    title: 'Recreo / Patio',
    speakText: 'Toca salir al recreo a jugar',
    arasaacId: 33064,
    iconId: 'recreo',
    customImage: null,
    order: 14
  },
  {
    id: 'p-logopedia',
    category: 'rutinas',
    title: 'Logopedia',
    speakText: 'Toca sesión de logopedia',
    arasaacId: 32428,
    iconId: 'logopedia',
    customImage: null,
    order: 15
  },
  {
    id: 'p-lavarse-manos',
    category: 'rutinas',
    title: 'Lavarse manos',
    speakText: 'Voy a lavarme las manos',
    arasaacId: 10384,
    iconId: 'lavarse-manos',
    customImage: null,
    order: 16
  },
  {
    id: 'p-relajacion',
    category: 'rutinas',
    title: 'Relajación',
    speakText: 'Momento de relax y calma',
    arasaacId: 38377,
    iconId: 'relajacion',
    customImage: null,
    order: 17
  },
  {
    id: 'p-recoger',
    category: 'rutinas',
    title: 'Recoger material',
    speakText: 'Vamos a recoger todo el material',
    arasaacId: 32663,
    iconId: 'recoger',
    customImage: null,
    order: 18
  },
  {
    id: 'p-cuento',
    category: 'rutinas',
    title: 'Cuento / Lectura',
    speakText: 'Vamos a leer un cuento',
    arasaacId: 2364,
    iconId: 'cuento',
    customImage: null,
    order: 19
  },
  {
    id: 'p-musica',
    category: 'rutinas',
    title: 'Música',
    speakText: 'Toca escuchar música',
    arasaacId: 24791,
    iconId: 'musica',
    customImage: null,
    order: 20
  },
  {
    id: 'p-casa',
    category: 'rutinas',
    title: 'A casa / Adiós',
    speakText: 'Fin de las clases, nos vamos a casa',
    arasaacId: 6964,
    iconId: 'casa',
    customImage: null,
    order: 21
  },

  // --- NECESIDADES FÍSICAS ---
  {
    id: 'p-agua',
    category: 'necesidades',
    title: 'Beber agua',
    speakText: 'Quiero beber agua, tengo sed',
    arasaacId: 32464,
    iconId: 'agua',
    customImage: null,
    order: 30
  },
  {
    id: 'p-bano',
    category: 'necesidades',
    title: 'Ir al baño',
    speakText: 'Necesito ir al baño por favor',
    arasaacId: 2430,
    iconId: 'bano',
    customImage: null,
    order: 31
  },
  {
    id: 'p-hambre',
    category: 'necesidades',
    title: 'Tengo hambre',
    speakText: 'Tengo hambre, quiero comer',
    arasaacId: 35559,
    iconId: 'hambre',
    customImage: null,
    order: 32
  },
  {
    id: 'p-dolor',
    category: 'necesidades',
    title: 'Me duele',
    speakText: 'Me duele, no me encuentro bien',
    arasaacId: 2367,
    iconId: 'dolor',
    customImage: null,
    order: 33
  },
  {
    id: 'p-ayuda',
    category: 'necesidades',
    title: 'Necesito ayuda',
    speakText: 'Por favor, necesito ayuda',
    arasaacId: 12252,
    iconId: 'ayuda',
    customImage: null,
    order: 34
  },
  {
    id: 'p-descanso',
    category: 'necesidades',
    title: 'Pausa / Descanso',
    speakText: 'Necesito una pausa y descansar un momento',
    arasaacId: 16643,
    iconId: 'descanso',
    customImage: null,
    order: 35
  },
  {
    id: 'p-ruido',
    category: 'necesidades',
    title: 'Mucho ruido',
    speakText: 'Hay demasiado ruido, me molestan los oídos',
    arasaacId: 36165,
    iconId: 'ruido',
    customImage: null,
    order: 36
  },
  {
    id: 'p-frio',
    category: 'necesidades',
    title: 'Tengo frío',
    speakText: 'Tengo frío',
    arasaacId: 4652,
    iconId: 'frio',
    customImage: null,
    order: 37
  },
  {
    id: 'p-calor',
    category: 'necesidades',
    title: 'Tengo calor',
    speakText: 'Tengo mucho calor',
    arasaacId: 35561,
    iconId: 'calor',
    customImage: null,
    order: 38
  },

  // --- COMUNICACIÓN Y PETICIONES ---
  {
    id: 'p-quiero',
    category: 'comunicacion',
    title: 'Yo quiero',
    speakText: 'Yo quiero',
    arasaacId: 11538,
    iconId: 'quiero',
    customImage: null,
    order: 40
  },
  {
    id: 'p-si',
    category: 'comunicacion',
    title: 'Sí',
    speakText: 'Sí',
    arasaacId: 5584,
    iconId: 'si',
    customImage: null,
    order: 41
  },
  {
    id: 'p-no',
    category: 'comunicacion',
    title: 'No',
    speakText: 'No',
    arasaacId: 5526,
    iconId: 'no',
    customImage: null,
    order: 42
  },
  {
    id: 'p-mas',
    category: 'comunicacion',
    title: 'Más',
    speakText: 'Quiero más',
    arasaacId: 3220,
    iconId: 'mas',
    customImage: null,
    order: 43
  },
  {
    id: 'p-terminado',
    category: 'comunicacion',
    title: 'Terminado',
    speakText: 'Ya he terminado la tarea',
    arasaacId: 28429,
    iconId: 'terminado',
    customImage: null,
    order: 44
  }
];

// Los 6 alumnos de la clase con sus horarios checklist y pictogramas de ARASAAC
const DEFAULT_STUDENTS = [
  {
    id: 'estudiante-1',
    name: 'Lucas',
    avatarId: 'avatar-1',
    customPhoto: null,
    badgeColor: '#15AABF',
    schedule: [
      { id: 's1-1', time: '09:00', title: 'Llegada y Saludo', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's1-2', time: '09:30', title: 'Asamblea matinal', arasaacId: 27574, iconId: 'asamblea', completed: false },
      { id: 's1-3', time: '10:00', title: 'Trabajo individual', arasaacId: 6624, iconId: 'trabajo', completed: false },
      { id: 's1-4', time: '11:00', title: 'Lavarse manos y Almuerzo', arasaacId: 10384, iconId: 'lavarse-manos', completed: false },
      { id: 's1-5', time: '11:30', title: 'Recreo en el patio', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's1-6', time: '12:30', title: 'Logopedia', arasaacId: 32428, iconId: 'logopedia', completed: false },
      { id: 's1-7', time: '13:30', title: 'Recoger y A casa', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  },
  {
    id: 'estudiante-2',
    name: 'Sofía',
    avatarId: 'avatar-2',
    customPhoto: null,
    badgeColor: '#F06595',
    schedule: [
      { id: 's2-1', time: '09:00', title: 'Llegada y Colgar mochila', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's2-2', time: '09:30', title: 'Asamblea de emociones', arasaacId: 27574, iconId: 'asamblea', completed: false },
      { id: 's2-3', time: '10:00', title: 'Taller de pictogramas', arasaacId: 2364, iconId: 'cuento', completed: false },
      { id: 's2-4', time: '11:00', title: 'Almuerzo saludable', arasaacId: 28207, iconId: 'almuerzo', completed: false },
      { id: 's2-5', time: '11:30', title: 'Recreo', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's2-6', time: '12:30', title: 'Rincón de relajación', arasaacId: 38377, iconId: 'relajacion', completed: false },
      { id: 's2-7', time: '13:30', title: 'Preparar mochila y Despedida', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  },
  {
    id: 'estudiante-3',
    name: 'Mateo',
    avatarId: 'avatar-3',
    customPhoto: null,
    badgeColor: '#82C91E',
    schedule: [
      { id: 's3-1', time: '09:00', title: 'Entrada y Saludo', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's3-2', time: '09:30', title: 'Panel del tiempo y Asamblea', arasaacId: 27574, iconId: 'asamblea', completed: false },
      { id: 's3-3', time: '10:00', title: 'Fichas de atención', arasaacId: 6624, iconId: 'trabajo', completed: false },
      { id: 's3-4', time: '11:00', title: 'Aseo y Almuerzo', arasaacId: 28207, iconId: 'almuerzo', completed: false },
      { id: 's3-5', time: '11:30', title: 'Recreo con juegos', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's3-6', time: '12:30', title: 'Actividad de Música', arasaacId: 24791, iconId: 'musica', completed: false },
      { id: 's3-7', time: '13:30', title: 'Recoger juguetes y A casa', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  },
  {
    id: 'estudiante-4',
    name: 'Emma',
    avatarId: 'avatar-4',
    customPhoto: null,
    badgeColor: '#FAB005',
    schedule: [
      { id: 's4-1', time: '09:00', title: 'Llegada con sonrisa', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's4-2', time: '09:30', title: 'Cuentacuentos con pictogramas', arasaacId: 2364, iconId: 'cuento', completed: false },
      { id: 's4-3', time: '10:00', title: 'Trabajo de autonomía', arasaacId: 6624, iconId: 'trabajo', completed: false },
      { id: 's4-4', time: '11:00', title: 'Manos limpias y Fruta', arasaacId: 10384, iconId: 'lavarse-manos', completed: false },
      { id: 's4-5', time: '11:30', title: 'Recreo al aire libre', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's4-6', time: '12:30', title: 'Sesión de Logopedia', arasaacId: 32428, iconId: 'logopedia', completed: false },
      { id: 's4-7', time: '13:30', title: 'Recogida y A casa', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  },
  {
    id: 'estudiante-5',
    name: 'Daniel',
    avatarId: 'avatar-5',
    customPhoto: null,
    badgeColor: '#339AF0',
    schedule: [
      { id: 's5-1', time: '09:00', title: 'Saludo y Rutina inicial', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's5-2', time: '09:30', title: 'Asamblea y Repaso de tareas', arasaacId: 27574, iconId: 'asamblea', completed: false },
      { id: 's5-3', time: '10:00', title: 'Mesa de estimulación cognitiva', arasaacId: 6624, iconId: 'trabajo', completed: false },
      { id: 's5-4', time: '11:00', title: 'Almuerzo', arasaacId: 28207, iconId: 'almuerzo', completed: false },
      { id: 's5-5', time: '11:30', title: 'Recreo', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's5-6', time: '12:30', title: 'Sensorial y Relajación', arasaacId: 38377, iconId: 'relajacion', completed: false },
      { id: 's5-7', time: '13:30', title: 'Despedida y Mochila', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  },
  {
    id: 'estudiante-6',
    name: 'Valeria',
    avatarId: 'avatar-6',
    customPhoto: null,
    badgeColor: '#7950F2',
    schedule: [
      { id: 's6-1', time: '09:00', title: '¡Buenos días! Saludo', arasaacId: 4740, iconId: 'saludo', completed: false },
      { id: 's6-2', time: '09:30', title: 'Asamblea participativa', arasaacId: 27574, iconId: 'asamblea', completed: false },
      { id: 's6-3', time: '10:00', title: 'Juego de mesa estructurado', arasaacId: 6624, iconId: 'trabajo', completed: false },
      { id: 's6-4', time: '11:00', title: 'Lavarse las manos y Merienda', arasaacId: 10384, iconId: 'lavarse-manos', completed: false },
      { id: 's6-5', time: '11:30', title: 'Recreo divertido', arasaacId: 33064, iconId: 'recreo', completed: false },
      { id: 's6-6', time: '12:30', title: 'Música y psicomotricidad', arasaacId: 24791, iconId: 'musica', completed: false },
      { id: 's6-7', time: '13:30', title: 'Mochila y ¡Hasta mañana!', arasaacId: 6964, iconId: 'casa', completed: false }
    ]
  }
];
