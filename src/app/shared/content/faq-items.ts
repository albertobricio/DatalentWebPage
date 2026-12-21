import { FaqItem } from '../components/faq-accordion/faq-accordion.component';

/**
 * Las preguntas frecuentes del sitio, en un único sitio.
 *
 * Aura contesta con estas mismas respuestas y las busca por su posición
 * (FAQ_OFRECIDAS en aura-flow.ts), igual que la página de cada servicio (el
 * campo `faq` de cada servicio en services.ts): al insertar o reordenar, hay
 * que revisar los índices en los dos sitios. Cualquier cambio aquí se propaga
 * a /faq, a las páginas de servicio y a Aura a la vez.
 *
 * Reescritas en dic. 2026 para Nexum, Praxis y Norma. La respuesta sobre
 * transparencia retributiva recoge el Real Decreto-ley 39/2026 tal como se
 * publicó en el BOE del 18 de noviembre de 2026 (BOE-A-2026-24121), leído el
 * 1 de diciembre. Si se tramita como ley puede cambiar: revisarla entonces.
 */
export const SITE_FAQ_ITEMS: readonly FaqItem[] = [
  // 0
  {
    question: '¿Qué hace exactamente Datalent Solutions?',
    answer:
      '<p>Ayudamos a pymes a gestionar mejor a las personas, tengan o no departamento de RR. HH., con tres servicios: <strong>Nexum</strong> (selección de personal con criterio), <strong>Praxis</strong> (formación aplicada en personas, datos e IA) y <strong>Norma</strong> (orden de datos, IA y cumplimiento en RR. HH.). Puedes contratar uno solo.</p>',
  },
  // 1
  {
    question: '¿Vendéis algún programa?',
    answer:
      '<p>No. No vendemos programas ni sistemas de IA. Trabajamos con las herramientas que ya tienes.</p>',
  },
  // 2
  {
    question: '¿Quién hace el trabajo?',
    answer:
      '<p>La misma persona con la que hablas. Datalent la dirige y la atiende una sola profesional, con formación en Psicología y Recursos Humanos, especializada en People Analytics y Gestión del Talento Digital, y con fundamentos en gobierno y gestión de datos (enfoque DAMA). Cuando un encargo excede esa capacidad, lo decimos antes de aceptarlo.</p>',
  },
  // 3
  {
    question: '¿Usáis IA para elegir a las personas candidatas?',
    answer:
      '<p>Si en algún paso de <strong>Nexum</strong> se usa IA, te avisamos antes. El Reglamento europeo de IA clasifica como de alto riesgo los sistemas que filtran o evalúan candidaturas (anexo III, punto 4 del Reglamento (UE) 2024/1689), con obligaciones que se aplican desde el 2 de diciembre de 2027. Sin esperar a esa fecha, una persona revisa cada caso antes de descartar o proponer a nadie, y la contratación la decides tú.</p>',
  },
  // 4
  {
    question: '¿Qué hacéis con los datos de mi plantilla y de las candidaturas?',
    answer:
      '<p>Pedimos solo los que hacen falta y acordamos contigo por escrito para qué se usan, quién los ve y cuánto tiempo se guardan, de acuerdo con el RGPD. En las formaciones de <strong>Praxis</strong> trabajamos con datos ficticios o anonimizados.</p>',
  },
  // 5
  {
    question: '¿Cómo cuidáis los sesgos en la selección?',
    answer:
      '<p>Los criterios se fijan antes de ver candidaturas, todas las personas responden a las mismas preguntas y cada propuesta va con sus motivos por escrito. Eso reduce el margen para el prejuicio. No prometemos una selección sin sesgos, porque nadie puede garantizarla.</p>',
  },
  // 6
  {
    question: '¿Qué me exige la ley en transparencia retributiva si soy una pyme?',
    answer:
      '<p>Varias obligaciones se aplican a cualquier empresa, sea cual sea su tamaño:</p><ul><li>Tener un registro retributivo (art. 28.2 del Estatuto de los Trabajadores y art. 5.1 del RD 902/2020).</li><li>Indicar en las ofertas de empleo la retribución inicial y el convenio aplicable, con una denominación neutra del puesto, y no preguntar a las personas candidatas por su historial salarial (Real Decreto-ley 39/2026, en vigor desde el 19 de noviembre de 2026).</li><li>Poner a disposición de la plantilla los criterios con los que se fijan los sueldos, y responder en dos meses a quien pida información sobre su retribución y las medias por sexo de su grupo (arts. 3 y 10 del RD 902/2020, en su redacción actual).</li></ul><p>Otras dependen del número de personas: por ejemplo, desde 50 hay que informar también de los criterios de progresión salarial, si existen, y desde 100 basta una diferencia media del 5 % entre hombres y mujeres para tener que justificarla en el registro (art. 28.3 del Estatuto de los Trabajadores). <strong>Norma</strong> te ayuda a ver qué tienes y qué te falta.</p>',
  },
  // 7
  {
    question: '¿Norma sustituye a mi asesoría laboral o a mi delegado de protección de datos?',
    answer:
      '<p>No. <strong>Norma</strong> ordena la información y señala lo que falta. La interpretación legal es de tu asesoría y, si lo tienes, de tu delegado de protección de datos, que reciben el trabajo ordenado.</p>',
  },
  // 8
  {
    question: '¿Necesito algún programa de RR. HH. para trabajar con vosotros?',
    answer:
      '<p>No. Trabajamos con lo que ya tengas: las nóminas que lleva tu gestoría, hojas de cálculo o tu programa de gestión de personal, si usas uno. No te pedimos cambiarlo.</p>',
  },
  // 9
  {
    question: '¿Cómo empiezo?',
    answer:
      '<p>Cuéntanos tu caso en el formulario. Te responde la persona que haría el trabajo, en menos de 24 horas, y si quieres hacemos una videollamada inicial de 30 minutos. Te decimos por dónde empezar, o que no podemos ayudarte si es lo que vemos.</p>',
  },
  // 10
  {
    question: '¿Cuánto cuesta?',
    answer:
      '<p>Cada proyecto tiene un precio y un plazo cerrados, que conoces antes de empezar. Nunca cobramos por horas. La videollamada inicial de 30 minutos no tiene coste ni te compromete a nada.</p>',
  },
  // 11
  {
    question: '¿Imponéis permanencia o contratos largos?',
    answer:
      '<p>No. Cada servicio funciona por separado y con un alcance cerrado. Si después quieres seguir, es una decisión aparte.</p>',
  },
  // 12
  {
    question: '¿Trabajáis con empresas pequeñas o sin departamento de RR. HH.?',
    answer:
      '<p>Sí. Trabajamos con pymes, y no hace falta tener departamento de RR. HH. ni los datos ordenados. Si vemos que todavía no te compensa, te lo decimos.</p>',
  },
  // 13
  {
    question: 'Ya tenemos departamento de RR. HH. ¿En qué nos podéis ayudar?',
    answer:
      '<p>En el paso a trabajar con datos e IA. Ponemos en orden los datos de personal (Norma), formamos al equipo para leerlos y para usar la IA con criterio (Praxis) y, si lo necesitáis, os ayudamos a tener un método de selección común y documentado (Nexum).</p><p>No vendemos ni implantamos programas: trabajamos con las herramientas que ya usáis. Si alguna filtra o evalúa candidaturas, es de alto riesgo según el Reglamento europeo de IA (anexo III, punto 4, del Reglamento (UE) 2024/1689) y una persona tiene que revisar cada caso.</p>',
  },
];
