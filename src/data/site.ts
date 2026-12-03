/**
 * Datos de la landing de Matrículas 2027. Copiados del sitio institucional (src/data/site.ts);
 * si cambian allá, actualícelos aquí. No publique cifras, testimonios ni datos que el colegio no haya confirmado.
 */
export const SITE = {
  name: 'Liceo Lunita de Chía',
  url: 'https://liceolunita.edu.co',
  slogan: 'El Arte, la Educación y la Cultura son el Reflejo de un Pueblo',
  foundingYears: 25,
  phone: '+573134320295',
  phoneDisplay: '313 432 0295',
  whatsapp: '573134320295',
  email: 'liceoinfantillunita@hotmail.com',
  city: 'Chía, Cundinamarca',
  social: {
    facebook: 'https://www.facebook.com/Liceo-Lunita-de-Ch%C3%ADa-1760547990660817/',
    instagram: 'https://www.instagram.com/liceo_lunita_de_chia/',
  },
  siga: 'https://siga.liceolunita.edu.co/inicio/matricula/',
} as const;

export const ENROLLMENT = {
  dates: '1 al 17 de diciembre de 2026',
  hours: 'Jornada continua de 8:00 a. m. a 3:00 p. m.',
  classes: '6:45 a. m. a 3:00 p. m.',
  /** Apertura y cierre (hora de Colombia, UTC-5) para la cuenta regresiva. */
  opens: '2026-12-01T08:00:00-05:00',
  closes: '2026-12-17T15:00:00-05:00',
};

/** Prensa (titulares reales enlazados desde el sitio institucional). */
export const PRESS = [
  { outlet: 'Semana', title: 'La mujer que llevó a sus estudiantes de Chía a la NASA', url: 'https://www.semana.com/mejor-colombia/articulo/la-mujer-que-llevo-a-sus-estudiantes-de-chia-a-la-nasa/202505/' },
  { outlet: 'Cambio', title: '“Captura la imaginación de los jóvenes”: Michio Kaku elogió al Liceo Lunita de Chía', url: 'https://cambiocolombia.com/pais/captura-la-imaginacion-de-lo-jovenes-michio-kaku-elogio-al-liceo-lunita-de-chia' },
];

/** Mensaje prellenado de WhatsApp. */
export const waLink = (text = 'Hola, quiero información sobre las Matrículas 2027 en el Liceo Lunita de Chía.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Costos 2027 publicados en SIGA (https://siga.liceolunita.edu.co/inicio/matricula/, consultado el 30-11-2026). */
export const COSTS = {
  year: 2027,
  formNew: 125000,
  formOld: 100000,
  /** Último momento del 5 % en la matrícula: "pagando antes del 17 de diciembre de 2026". */
  earlyUntil: '2026-12-17T00:00:00-05:00',
  earlyLabel: 'antes del 17 de diciembre',
  levels: [
    { name: 'Prejardín a Transición', theme: 'orange', enroll: 745000, early: 707750, tuition: 440000, year: 3960000 },
    { name: 'Primero a Cuarto', theme: 'green', enroll: 790000, early: 750500, tuition: 475000, year: 4275000 },
    { name: 'Quinto a Noveno', theme: 'sky', enroll: 830000, early: 788500, tuition: 505000, year: 4545000 },
    { name: 'Décimo a Undécimo', theme: 'purple', enroll: 830000, early: 788500, tuition: 550000, year: 4950000 },
  ],
  otherCash: 1746000,
  otherInstallments: 2000000,
  otherItems: 'Cuadernos, piscina (una vez al mes), salidas pedagógicas, materiales de clase, agenda y carné.',
};
export const cop = (n: number) => `$${n.toLocaleString('es-CO')}`;

export const STATS = [
  { value: 180, suffix: '+', label: 'Bachilleres graduados' },
  { value: 12, suffix: '', label: 'Promociones' },
  { value: 4, suffix: '.°', label: 'Puesto municipal' },
  { value: 13, suffix: '.°', label: 'Puesto departamental' },
  { value: 120, suffix: '.°', label: 'Puesto nacional' },
];

export const STHEAMI = [
  { k: 'S', name: 'Ciencia', color: '#1cb0f6', text: 'Preguntar, observar y experimentar: del laboratorio al NASA Space Apps Challenge.' },
  { k: 'T', name: 'Tecnología', color: '#ce82ff', text: 'Robótica, programación y digitalización para crear, no solo consumir.' },
  { k: 'H', name: 'Humanidades', color: '#ff9600', text: 'Lectura, palabra e identidad muisca para pensar críticamente el territorio.' },
  { k: 'E', name: 'Ingeniería', color: '#58cc02', text: 'Proyectos que resuelven problemas reales con diseño y prototipos.' },
  { k: 'A', name: 'Artes', color: '#ff86d0', text: 'Banda marcial, música y expresión: el arte como reflejo de un pueblo.' },
  { k: 'M', name: 'Matemáticas', color: '#ffc800', text: 'Pensamiento lógico con resultados destacados en pruebas nacionales.' },
  { k: 'I', name: 'Inclusión', color: '#ff4b4b', text: 'Una escuela para todos, con enfoque humano, cultural e inclusivo.' },
];

export const LEVELS = [
  { id: 'preescolar', theme: 'orange', name: 'Preescolar', grades: 'Prejardín, Jardín y Transición', text: 'Aprender jugando: exploración, lenguaje, arte y movimiento en un ambiente lúdico y seguro.', photo: 'preescolar' },
  { id: 'primaria', theme: 'green', name: 'Primaria', grades: 'Primero a Quinto', text: 'Proyectos STHEAMI, lectura, ciencia y música que despiertan la curiosidad y la autonomía.', photo: 'primaria' },
  { id: 'bachillerato', theme: 'sky', name: 'Bachillerato', grades: 'Sexto a Once', text: 'Rigor académico, PREICFES, tecnología e intercambios internacionales, con convenio de bachillerato internacional.', photo: 'bachillerato' },
] as const;

/** Grados para el formulario. */
export const GRADES = ['Prejardín', 'Jardín', 'Transición', 'Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo', 'Octavo', 'Noveno', 'Décimo', 'Undécimo'];

/** Destinos de los viajes de promoción (confirmados por el colegio). */
export const TRIPS = [
  { name: 'Canadá', color: 'red' },
  { name: 'Europa', color: 'blue' },
  { name: 'Reino Unido', color: 'purple' },
  { name: 'China', color: 'orange' },
  { name: 'NASA', color: 'green' },
] as const;

/** Pasos y documentos publicados en SIGA para 2027. */
export const ADMISSION_STEPS = [
  { title: 'Crea tu acceso', text: 'En SIGA eliges si eres familia nueva o si tu hijo ya estudia en el colegio.' },
  { title: 'Paga el formulario', text: 'Por Nequi, Daviplata, Bre-B o en la caja del colegio.' },
  { title: 'Diligencia la solicitud', text: 'Datos del estudiante, la familia y salud. Puedes guardar y seguir después.' },
  { title: 'Firma y envía', text: 'Subes los documentos y firmas con el mouse o con el dedo.' },
  { title: 'Aprobación y pagos', text: 'El colegio revisa, te avisa por correo y pagas la matrícula.' },
];

export const ADMISSION_DOCS = [
  'Registro civil o tarjeta de identidad del estudiante',
  'Fotografía del estudiante de frente, con fondo claro',
  'Certificado médico, certificado de EPS y carné de vacunas',
  'Último boletín escolar (de primero a undécimo)',
  'Certificado del RUI - SISBÉN (se descarga en ventanillasocial.dnp.gov.co)',
  'Cédulas del acudiente, de los padres y del responsable económico',
  'Certificado laboral o de ingresos del responsable económico',
  'Diagnóstico o historia clínica, solo si requiere apoyo de inclusión',
  'Si viene de otro colegio: paz y salvo y copia del observador',
];

export const FAQ = [
  { q: '¿Qué niveles ofrece el Liceo Lunita de Chía?', a: 'De Jardín a Bachillerato: Preescolar (Prejardín, Jardín y Transición), Primaria (primero a quinto) y Bachillerato (sexto a once), con el enfoque pedagógico STHEAMI.' },
  { q: '¿Cuándo son las matrículas 2027?', a: 'Del 1 al 17 de diciembre de 2026. El proceso se realiza en línea en la plataforma SIGA y atendemos en jornada continua de 8:00 a. m. a 3:00 p. m.' },
  { q: '¿Cuánto cuestan la matrícula y la pensión?', a: 'En 2027 la matrícula es de $745.000 (Prejardín a Transición), $790.000 (primero a cuarto) y $830.000 (quinto a undécimo), con 5 % de descuento pagando antes del 17 de diciembre de 2026. La pensión mensual va de $440.000 a $550.000 según el grado (10 meses), con 10 % de descuento al pagar el año completo. El formulario de inscripción cuesta $125.000 para estudiantes nuevos y $100.000 para antiguos.' },
  { q: '¿Cuál es el horario de clases?', a: 'La jornada de clases es de 6:45 a. m. a 3:00 p. m.' },
  { q: '¿Qué es el enfoque STHEAMI?', a: 'Es nuestro enfoque pedagógico propio: integra Ciencia, Tecnología, Humanidades, Ingeniería, Artes, Matemáticas e Inclusión en proyectos interdisciplinarios, junto con la heutagogía, en la que el estudiante gestiona su propio aprendizaje.' },
  { q: '¿El colegio tiene convenios internacionales?', a: 'Sí. Tenemos convenio de bachillerato internacional con Florida Global University, además de intercambios culturales y viajes pedagógicos. Cada promoción vive su propio viaje de promoción, a destinos como Canadá, Europa, Reino Unido, China y la NASA.' },
  { q: '¿El colegio tiene banda marcial?', a: 'Sí. La Banda Marcial del Liceo Lunita de Chía participa en festivales nacionales e internacionales, y desde 2023 el colegio organiza el Festival Internacional de Bandas Marciales "Ciudad de la Luna".' },
  { q: '¿Cómo apoyan el bienestar de los estudiantes?', a: 'Con un equipo interdisciplinar de psicología, fonoaudiología, terapias de lenguaje, terapias físicas y acompañamiento a procesos de inclusión, además de rutas de atención para la convivencia escolar.' },
  { q: '¿El colegio tiene piscina?', a: 'Sí. Contamos con piscina e instructores para que los niños aprendan a nadar con seguridad y confianza.' },
  { q: '¿Cómo preparan a los estudiantes para el ICFES?', a: 'Somos un colegio de alta intensidad académica y nuestros estudiantes reciben entrenamiento PREICFES con Instruimos, junto con la Universidad Nacional.' },
  { q: '¿Qué hacen en tecnología?', a: 'Desarrollamos proyectos de realidad virtual y tecnologías emergentes, robótica y programación, y hemos participado en el NASA Space Apps Challenge (Chía 2024 y Neiva 2025).' },
  { q: '¿Dónde queda el colegio?', a: 'Estamos en Chía, Cundinamarca. Escríbenos por WhatsApp y te enviamos la ubicación para que agendes tu visita.' },
];
