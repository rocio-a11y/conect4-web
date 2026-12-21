export type Item = { t: string; d: string; href?: string };
export type Curso = { n: string; t: string; d: string; url?: string };
export type Pilar = {
  slug: string; n: string; nombre: string; verbo: string;
  color: string; ink: string; pregunta: string; intro: string;
  temas: string[]; herramientas: Item[]; contenidos: Item[]; curso: Curso;
};

// Cada pilar tiene su propia personalidad (color, verbo y pregunta).
// color = tono pastel de fondo; ink = tinta de contraste para textos (deben coincidir
// con --num/--mente/--cuerpo/--espiritu en src/styles/global.css).
// pero todos llevan al mismo objetivo: conectar contigo y transformar tu entorno.
export const pilares: Pilar[] = [
  {
    slug: 'numerologia', n: '01', nombre: 'Numerología', verbo: 'Conócete',
    color: '#F9E6D7', ink: '#8A4B22',
    pregunta: '¿Quién soy y qué aspectos de mí quiero explorar?',
    intro: 'La numerología es la puerta de entrada: una exploración simbólica de tu identidad que invita al autoconocimiento y la introspección.',
    temas: ['Camino de vida', 'Número de expresión', 'Año personal', 'Números maestros', 'Compatibilidad'],
    herramientas: [
      { t: 'Compatibilidad numerológica', d: 'Calcula dos caminos de vida y descubre cómo se combinan, con el cálculo a la vista.', href: '/herramientas/compatibilidad' },
      { t: 'Tu año personal', d: 'Qué etapa vives este año y qué te invita a explorar.' },
    ],
    contenidos: [
      { t: 'Qué es tu camino de vida y cómo se calcula', d: 'El número central de la numerología pitagórica, paso a paso.' },
      { t: 'Los números maestros 11, 22 y 33', d: 'Qué los hace distintos y cómo leerlos sin exagerar.' },
      { t: 'Tu año personal y tus relaciones', d: 'Cómo cambia lo que buscas en los demás según tu ciclo.' },
    ],
    curso: { n: 'CURSO 01 · NUMEROLOGÍA', t: 'El código de tu vida', d: 'Introducción a la numerología, camino de vida, ciclos personales, fortalezas y ejercicios de autoconocimiento simbólico.' },
  },
  {
    slug: 'mente', n: '02', nombre: 'Mente', verbo: 'Compréndete',
    color: '#DCEEF1', ink: '#1F5F6B',
    pregunta: '¿Cómo influyen mis pensamientos en mis relaciones?',
    intro: 'Lo que piensas y sientes moldea cómo te relacionas. Aquí trabajas tu mundo interior para relacionarte con más claridad.',
    temas: ['Inteligencia emocional', 'Creencias limitantes', 'Autoestima', 'Comunicación', 'Hábitos', 'Límites personales', 'Gestión de emociones'],
    herramientas: [
      { t: 'Diálogo interno', d: 'Identifica los tres patrones que más repites en tus relaciones y un ejercicio para cada uno.' },
      { t: 'Termómetro de límites', d: 'Descubre en qué relaciones te cuesta decir que no.' },
    ],
    contenidos: [
      { t: 'Creencias que te frenan', d: 'Cómo reconocer las ideas heredadas que deciden por ti.' },
      { t: 'Límites que sí se respetan', d: 'Decir que no sin culpa y sin romper la relación.' },
      { t: 'Comunicar sin pelear', d: 'Una guía práctica para conversaciones difíciles.' },
    ],
    curso: { n: 'CURSO 02 · MENTE', t: 'Reprograma tus patrones', d: 'Creencias, inteligencia emocional, autoestima, límites, comunicación y patrones en las relaciones.' },
  },
  {
    slug: 'cuerpo', n: '03', nombre: 'Cuerpo', verbo: 'Cuídate',
    color: '#DDECE3', ink: '#2F6347',
    pregunta: '¿Cómo puedo cuidar el vehículo que me permite vivir y conectar?',
    intro: 'Tu cuerpo es el vehículo con el que vives y te conectas. Con energía y descanso, te relacionas desde un lugar más sano.',
    temas: ['Movimiento', 'Descanso', 'Alimentación consciente', 'Energía cotidiana', 'Autocuidado', 'Hábitos saludables'],
    herramientas: [
      { t: 'Chequeo de energía', d: 'Qué convivencias y hábitos te recargan y cuáles te desgastan.' },
      { t: 'Rueda de autocuidado', d: 'Un mapa rápido de cómo estás en descanso, movimiento y alimentación.' },
    ],
    contenidos: [
      { t: 'La energía que te dejan las personas', d: 'Cómo notar qué convivencias te recargan y cuáles te cansan.' },
      { t: 'Descanso y convivencia', d: 'Por qué dormir bien también mejora tus relaciones.' },
      { t: 'Hábitos que se contagian', d: 'Cómo tu entorno influye en lo que comes, cuánto te mueves y cómo descansas.' },
    ],
    curso: { n: 'CURSO 03 · CUERPO', t: 'Tu cuerpo, tu equilibrio', d: 'Hábitos sostenibles, descanso, movimiento, autocuidado y bienestar cotidiano.' },
  },
  {
    slug: 'espiritu', n: '04', nombre: 'Espíritu', verbo: 'Trasciende',
    color: '#F1E6FA', ink: '#674A8C',
    pregunta: '¿Para qué quiero crecer y qué quiero aportar al mundo?',
    intro: 'Crecer cobra sentido cuando sabes para qué. Aquí exploras tu propósito, tus valores y lo que quieres aportar a los demás.',
    temas: ['Propósito de vida', 'Valores', 'Gratitud', 'Meditación', 'Conciencia', 'Sentido de pertenencia', 'Contribución a los demás'],
    herramientas: [
      { t: 'Brújula de propósito', d: 'Define tus valores y el tipo de personas que quieres cerca.' },
      { t: 'Diario de gratitud de 7 días', d: 'Un ejercicio guiado para mirar tus relaciones con otros ojos.' },
    ],
    contenidos: [
      { t: 'Valores compartidos', d: 'Por qué las relaciones que duran se apoyan en lo que ambos valoran.' },
      { t: 'La persona impulso', d: 'Mentores, pares y gente que va un paso adelante.' },
      { t: 'Pertenecer y aportar', d: 'Cómo encontrar comunidades donde puedas contribuir.' },
    ],
    curso: { n: 'CURSO 04 · ESPÍRITU', t: 'Encuentra tu propósito', d: 'Valores, meditación, gratitud, significado personal y contribución.' },
  },
];

// Programa insignia: integra los 4 pilares. Agrega la url de Hotmart cuando exista.
export const insignia = {
  n: 'PROGRAMA INSIGNIA',
  t: 'Método Conect4',
  sub: 'Transforma tu círculo, transforma tu vida',
  d: 'Un programa de cuatro a ocho semanas que integra los cuatro pilares y culmina en un plan personal de crecimiento y relaciones conscientes.',
  url: undefined as string | undefined,
};
