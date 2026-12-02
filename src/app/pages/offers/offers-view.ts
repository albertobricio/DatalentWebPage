import { Contract, Offer, OfferSalary, Schedule, Workplace } from '../../shared/content/offers';

const WORKPLACE: Record<Workplace, string> = {
  onsite: 'Presencial',
  hybrid: 'Híbrida',
  remote: 'En remoto',
};

const CONTRACT: Record<Contract, string> = {
  indefinite: 'Indefinido',
  temporary: 'Temporal',
  'fixed-discontinuous': 'Fijo discontinuo',
  training: 'Formativo',
};

const PERIOD: Record<OfferSalary['period'], string> = {
  year: 'al año',
  month: 'al mes',
  hour: 'la hora',
};

const euros = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 });
const longDate = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

export function workplaceLabel(offer: Offer): string {
  return WORKPLACE[offer.workplace];
}

export function scheduleLabel(offer: Offer): string {
  const base = offer.schedule === 'full-time' ? 'Jornada completa' : 'Jornada parcial';
  return offer.weeklyHours ? `${base}, ${offer.weeklyHours} h a la semana` : base;
}

export function contractLabel(offer: Offer): string {
  return CONTRACT[offer.contract];
}

export function placeLabel(offer: Offer): string {
  return offer.location.city === offer.location.region
    ? offer.location.city
    : `${offer.location.city} (${offer.location.region})`;
}

/** «De 21.000 a 23.000 € brutos al año» o «9,5 € brutos la hora». */
export function salaryLabel(salary: OfferSalary): string {
  const period = PERIOD[salary.period];
  return salary.max && salary.max !== salary.min
    ? `De ${euros.format(salary.min)} a ${euros.format(salary.max)} € brutos ${period}`
    : `${euros.format(salary.min)} € brutos ${period}`;
}

/** «31 de diciembre de 2026», a partir de AAAA-MM-DD y sin desfase horario. */
export function dateLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return longDate.format(new Date(y, m - 1, d));
}

const EMPLOYMENT_TYPE: Record<Schedule, string> = { 'full-time': 'FULL_TIME', 'part-time': 'PART_TIME' };
const UNIT: Record<OfferSalary['period'], string> = { year: 'YEAR', month: 'MONTH', hour: 'HOUR' };

const list = (title: string, items: readonly string[] | undefined) =>
  items?.length ? `<h3>${title}</h3><ul>${items.map((i) => `<li>${escape(i)}</li>`).join('')}</ul>` : '';

function escape(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Datos estructurados JobPosting, con lo mismo que enseña la ficha y nada
 * más. Sin nombre de empresa no se emiten: Google pide en `hiringOrganization`
 * el nombre de quien contrata.
 */
export function jobPostingJsonLd(offer: Offer): Record<string, unknown> | undefined {
  if (!offer.employer.name) {
    return undefined;
  }
  const types = [EMPLOYMENT_TYPE[offer.schedule]];
  if (offer.contract === 'temporary') types.push('TEMPORARY');
  if (offer.contract === 'training') types.push('INTERN');

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: offer.title,
    description:
      `<p>${escape(offer.summary)}</p>` +
      `<p>${escape(offer.employer.about)}</p>` +
      list('Qué harás', offer.tasks) +
      list('Imprescindible', offer.required) +
      list('Valorable', offer.niceToHave) +
      list('Qué vamos a valorar', offer.criteria) +
      `<p>Convenio aplicable: ${escape(offer.agreement)}</p>`,
    identifier: { '@type': 'PropertyValue', name: 'Datalent Solutions', value: offer.id },
    datePosted: offer.published,
    validThrough: offer.closes,
    employmentType: types,
    hiringOrganization: { '@type': 'Organization', name: offer.employer.name },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: offer.location.city,
        addressRegion: offer.location.region,
        addressCountry: 'ES',
      },
    },
    ...(offer.workplace === 'remote'
      ? {
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: { '@type': 'Country', name: 'España' },
        }
      : {}),
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'EUR',
      value: {
        '@type': 'QuantitativeValue',
        ...(offer.salary.max && offer.salary.max !== offer.salary.min
          ? { minValue: offer.salary.min, maxValue: offer.salary.max }
          : { value: offer.salary.min }),
        unitText: UNIT[offer.salary.period],
      },
    },
    directApply: false,
  };
}
