import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OWNER, PRIVACY_LINK } from '../../shared/content/legal';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { environment } from '../../../environments/environment';
import { CONTACT_LIMITS, EmailService } from '../../providers/email.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { SERVICES } from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';

interface ServiceOption {
  readonly value: string;
  /** Lo que ve el visitante y lo que llega en el email: el problema y el servicio. */
  readonly label: string;
}

/**
 * Los tres servicios, contados como los cuenta quien escribe, más «todavía no
 * lo sé». El value coincide con el id del servicio, así que
 * /contacto?motivo=norma llega con Norma ya elegido (ver applyMotivo).
 */
const SERVICE_OPTIONS: readonly ServiceOption[] = [
  ...SERVICES.map((service) => ({
    value: service.id,
    label: `${service.need} (${service.name})`,
  })),
  { value: 'general', label: 'Todavía no lo sé' },
];

/** Soluciones retiradas en dic. 2026: los enlaces antiguos siguen llegando bien. */
const MOTIVO_ANTIGUO: Readonly<Record<string, string>> = {
  match: 'nexum',
  flow: 'general',
  radar: 'norma',
  shield: 'norma',
  otro: 'general',
};

/**
 * Tamaño de empresa, opcional. Los tramos son los de la definición europea de
 * pyme (Recomendación 2003/361/CE: micro, pequeña, mediana y grande por
 * número de personas), que es como se segmenta este mercado. Sirve para
 * preparar el diagnóstico antes de la llamada en lugar de preguntarlo en ella.
 */
const COMPANY_SIZES: readonly { readonly value: string; readonly label: string }[] = [
  { value: '', label: 'Prefiero no indicarlo' },
  { value: 'micro', label: 'Menos de 10 personas' },
  { value: 'pequena', label: 'De 10 a 49 personas' },
  { value: 'mediana', label: 'De 50 a 249 personas' },
  { value: 'grande', label: '250 personas o más' },
];

// 'briefing' ya no lo genera ningún botón; se mantiene para que los enlaces
// antiguos con ?motivo=briefing sigan llegando al formulario.
const MOTIVO_LABELS: Readonly<Record<string, string>> = {
  diagnostico: 'Videollamada inicial de 30 minutos',
  briefing: 'Videollamada inicial de 30 minutos',
};

const MOTIVO_DEFAULT_SERVICE: Readonly<Record<string, string>> = {
  diagnostico: 'general',
  briefing: 'general',
};

/**
 * Menos de esto entre abrir la página y enviar no lo hace una persona: hay
 * cuatro campos obligatorios y una casilla. Los bots que rellenan formularios
 * envían en milisegundos.
 */
const MIN_FILL_MS = 3000;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent, BadgeComponent, BreadcrumbComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly emailService = inject(EmailService);
  private readonly seo = inject(SeoService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly confirmation = viewChild<ElementRef<HTMLElement>>('confirmation');
  private readonly openedAt = Date.now();

  protected readonly serviceOptions = SERVICE_OPTIONS;
  protected readonly companySizes = COMPANY_SIZES;
  protected readonly limits = CONTACT_LIMITS;
  /**
   * Destinatario del formulario (EmailJS). No se muestra: desde el 15 dic.
   * 2026 el correo visible es el genérico de content/legal.ts (decisión de
   * Gema, auditoría del 15 dic.).
   */
  private readonly contactEmail = environment.contactEmail;

  /** El correo visible junto al formulario: el del aviso legal (content/legal.ts). */
  protected readonly publicEmail = OWNER.email;
  protected readonly privacyLink = PRIVACY_LINK;

  /** Migas visibles, como en el resto de páginas (auditoría del 15 dic. 2026). */
  protected readonly breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Contacto' },
  ];

  protected readonly submitting = signal(false);
  /** Enviado con éxito: el formulario se sustituye por la confirmación. */
  protected readonly sent = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly contextLabel = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(CONTACT_LIMITS.nombre)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(CONTACT_LIMITS.email)]],
    telefono: [
      '',
      [Validators.pattern(/^[0-9+() .-]{6,}$/), Validators.maxLength(CONTACT_LIMITS.telefono)],
    ],
    empresa: ['', [Validators.maxLength(CONTACT_LIMITS.empresa)]],
    tamano: [''],
    servicio: ['general', [Validators.required]],
    mensaje: ['', [Validators.required, Validators.maxLength(CONTACT_LIMITS.mensaje)]],
    privacidad: [false, [Validators.requiredTrue]],
    // Campo trampa: invisible para una persona, irresistible para un bot que
    // rellena todo lo que encuentra. Ver el comentario en la plantilla.
    referencia: [''],
  });

  constructor() {
    this.seo.set({
      title: 'Contacto: cuéntanos tu caso | Datalent Solutions',
      description:
        'Cuéntanos qué te está costando en selección, formación o cumplimiento de RR. HH. Te respondemos en menos de 24 horas y hacemos una videollamada de 30 minutos.',
      path: '/contacto',
      breadcrumbs: this.breadcrumbItems,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contacto | Datalent Solutions',
        about: {
          '@type': 'Organization',
          '@id': 'https://datalentsolutions.com/#organization',
          name: 'Datalent Solutions',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tarancón',
            addressRegion: 'Cuenca',
            addressCountry: 'ES',
          },
        },
      },
    });

    const motivo = this.route.snapshot.queryParamMap.get('motivo');
    if (motivo) {
      this.applyMotivo(motivo);
    }
  }

  protected async onSubmit(): Promise<void> {
    if (this.submitting()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    const value = this.form.getRawValue();
    const fallback = 'No hemos podido enviar tu solicitud. Vuelve a intentarlo en unos minutos.';

    // Trampa rellenada o envío instantáneo: casi seguro un bot. Se responde
    // con el mismo mensaje de error que un fallo de red, para no decirle al
    // bot qué ha fallado. Desde dic. 2026 la web no publica ningún correo
    // (decisión de Gema, por seguridad): el mensaje no ofrece otra vía.
    if (value.referencia || Date.now() - this.openedAt < MIN_FILL_MS) {
      this.errorMessage.set(fallback);
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    const option = this.serviceOptions.find((item) => item.value === value.servicio);
    const serviceLabel = option ? option.label : value.servicio;
    const sizeLabel = this.companySizes.find((item) => item.value === value.tamano && item.value)?.label ?? '';

    // Los dos datos de cualificación van también al principio del mensaje:
    // la plantilla de EmailJS no los conoce todavía como variables propias.
    const extras = [
      sizeLabel ? `Tamaño de la empresa: ${sizeLabel}` : '',
      value.telefono ? `Teléfono: ${value.telefono}` : '',
    ].filter(Boolean);
    const message = extras.length ? `${extras.join('\n')}\n\n${value.mensaje}` : value.mensaje;

    const result = await this.emailService.sendMail({
      from_name: value.nombre,
      from_email: value.email,
      company: value.empresa,
      service_interest: serviceLabel,
      message,
      to_email: this.contactEmail,
      company_size: sizeLabel,
      phone: value.telefono,
    });
    this.submitting.set(false);

    switch (result) {
      case 'ok':
        this.sent.set(true);
        // La confirmación sustituye al formulario. Sin mover el foco, quien
        // navega con teclado o lector de pantalla se queda en un botón que
        // ya no existe y no se entera de que el envío ha salido bien.
        setTimeout(() => this.confirmation()?.nativeElement.focus(), 0);
        break;
      case 'cooldown':
        this.errorMessage.set(
          'Acabas de enviar una solicitud y ya la tenemos. Te respondemos en menos de 24 horas.',
        );
        break;
      case 'invalid':
        this.errorMessage.set(
          'Hay algún dato que no podemos enviar tal como está. Revísalo y vuelve a intentarlo.',
        );
        break;
      default:
        this.errorMessage.set(fallback);
    }
  }

  /** Lleva el foco al primer campo con error, en el orden del formulario. */
  private focusFirstInvalid(): void {
    this.host.nativeElement
      .querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid, textarea.ng-invalid')
      ?.focus();
  }

  private applyMotivo(motivo: string): void {
    const id = MOTIVO_ANTIGUO[motivo] ?? motivo;
    const matchedService = this.serviceOptions.find((option) => option.value === id);
    if (matchedService) {
      this.form.controls.servicio.setValue(matchedService.value);
      this.contextLabel.set(matchedService.label);
      return;
    }

    const label = MOTIVO_LABELS[motivo];
    const defaultService = MOTIVO_DEFAULT_SERVICE[motivo];
    if (label && defaultService) {
      this.form.controls.servicio.setValue(defaultService);
      this.contextLabel.set(label);
    }
  }
}
