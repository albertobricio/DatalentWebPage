/**
 * Vídeo en el que la fundadora presenta Datalent Solutions (2 dic. 2026).
 *
 * El texto es literal: sale de los subtítulos del vídeo que pasó Gema. Si se
 * cambia el vídeo, hay que cambiar también este texto, que es lo que leen
 * quienes no pueden o no quieren reproducirlo.
 *
 * El vídeo está hecho con IA (lo confirmó Gema el 2 dic. 2026). Muestra a una
 * persona real, así que es una «ultrasuplantación» en el sentido del art. 3.60
 * del Reglamento (UE) 2024/1689, y su art. 50.4 obliga a decir que es
 * artificial, de forma clara y a más tardar al verlo (art. 50.5). Se aplica
 * desde el 2 de agosto de 2026 (art. 113); el Ómnibus digital, Reglamento (UE)
 * 2026/1744, no lo cambia. Leído en el BOE (DOUE-L-2024-81079 y
 * DOUE-L-2026-81147) el 2 dic. 2026. El aviso va siempre a la vista, junto al
 * vídeo, nunca dentro del desplegable.
 */
export const FOUNDER_VIDEO = {
  heading: 'Conoce a Gema Morales, la fundadora',
  intro: 'En menos de un minuto te cuenta qué hace cada servicio y con quién vas a hablar.',
  name: 'Gema Morales presenta Datalent Solutions',
  description:
    'Gema Morales, fundadora de Datalent Solutions, cuenta en menos de un minuto qué hace cada servicio y con quién vas a hablar. Vídeo hecho con inteligencia artificial.',
  aiNotice: 'Hecho con IA',
  src: 'assets/video/presentacion-fundadora.mp4',
  poster: 'assets/video/presentacion-fundadora.jpg',
  /**
   * Duración en formato ISO 8601, para los datos estructurados (49,2 s).
   * Incluye el logo de Datalent al principio (2 s, con fundido de 0,5 s hacia
   * Gema) y al final (2,5 s, en los que se queda el vídeo al acabar). Los dos
   * los pidió Gema el 3 dic. 2026.
   */
  duration: 'PT49S',
  uploadDate: '2026-12-02',
  transcript: [
    'Hola, soy Gema Morales, la creadora de este proyecto, y me alegra mucho que estés en Datalent Solutions.',
    'Soy psicóloga y llevo seis años ayudando a empresas a encontrar a las personas que necesitan. Sé que en muchas pymes no hay nadie que se ocupe de los recursos humanos, y por eso he creado tres servicios pensados para ti.',
    'Con Nexum te ayudo a acertar al contratar: definimos juntos el puesto y te explico por qué te propongo a cada persona.',
    'Con Praxis formo a tu equipo para entrevistar mejor, entender las cifras y usar la inteligencia artificial con cabeza.',
    'Con Norma ponemos en orden los datos de tu plantilla y te aclaro qué te pide la ley.',
    'Puedes contratarlos juntos o por separado, y siempre hablarás conmigo. ¿Me cuentas tu caso? La primera charla dura media hora y es gratuita.',
  ],
} as const;

const ORIGIN = 'https://datalentsolutions.com';

/** VideoObject de schema.org para la página que muestra el vídeo. */
export function founderVideoJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: FOUNDER_VIDEO.name,
    description: FOUNDER_VIDEO.description,
    thumbnailUrl: `${ORIGIN}/${FOUNDER_VIDEO.poster}`,
    contentUrl: `${ORIGIN}/${FOUNDER_VIDEO.src}`,
    uploadDate: FOUNDER_VIDEO.uploadDate,
    duration: FOUNDER_VIDEO.duration,
    inLanguage: 'es-ES',
    transcript: FOUNDER_VIDEO.transcript.join(' '),
  };
}
