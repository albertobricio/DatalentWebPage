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
import { PRIVACY_LINK } from '../../shared/content/legal';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/components/breadcrumb/breadcrumb.component';
import { environment } from '../../../environments/environment';
import { CONTACT_LIMITS, EmailService } from '../../providers/email.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { CALENDAR_LINK } from '../../shared/content/pending';
import { SERVICES } from '../../shared/content/services';
import { SeoService } from '../../shared/seo.service';

/** Soluciones retiradas en dic. 2026: los enlaces antiguos siguen llegando bien. */
const MOTIVO_ANTIGUO: Readonly<Record<string, string>> = {
  match: 'nexum',
  radar: 'norma',
  shield: 'norma',
};

/**
 * Desde dónde llega cada visita (?motivo=). Se ve como etiqueta sobre el
 * formulario y viaja en el correo. El formulario pide nombre, correo, empresa,
 * número de empleados y mensaje.
 */
const MOTIVO_LABELS: Readonly<Record<string, string>> = {
  ...Object.fromEntries(SERVICES.map((service) => [service.id, `${service.need} (${service.name})`])),
  diagnostico: 'Primera conversación de 30 minutos',
  briefing: 'Primera conversación de 30 minutos',
};

/**
 * Número de empleados, opcional (vuelve el 22 dic. 2026 a petición de Gema).
 * Los tramos son los de la definición europea de pyme (Recomendación
 * 2003/361/CE: micro, pequeña, mediana y grande por número de personas).
 */
const COMPANY_SIZES: readonly string[] = [
  '',
  'Menos de 10',
  'De 10 a 49',
  'De 50 a 249',
  '250 o más',
];

/**
 * Menos de esto entre abrir la página y enviar no lo hace una persona: hay
 * tres campos obligatorios y una casilla. Los bots que rellenan formularios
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

  protected readonly showPending = environment.showPending;
  protected readonly calendarLink = CALENDAR_LINK;
  protected readonly limits = CONTACT_LIMITS;
  protected readonly companySizes = COMPANY_SIZES;
  /**
   * Destinatario del formulario (EmailJS) y correo visible junto a él. Gema
   * decidió el 15 dic. 2026 que en Contacto se vea este y no el genérico
   * privacidad@, que queda para las páginas legales (content/legal.ts).
   */
  private readonly contactEmail = environment.contactEmail;
  protected readonly publicEmail = environment.contactEmail;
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
    empresa: ['', [Validators.maxLength(CONTACT_LIMITS.empresa)]],
    empleados: [''],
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

    const result = await this.emailService.sendMail({
      from_name: value.nombre,
      from_email: value.email,
      company: value.empresa,
      service_interest: this.contextLabel() ?? 'Sin indicar',
      // Va al principio del mensaje para que llegue sin tocar la plantilla de EmailJS.
      message: value.empleados
        ? `Número de empleados: ${value.empleados}\n\n${value.mensaje}`
        : value.mensaje,
      to_email: this.contactEmail,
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
      .querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')
      ?.focus();
  }

  private applyMotivo(motivo: string): void {
    this.contextLabel.set(MOTIVO_LABELS[MOTIVO_ANTIGUO[motivo] ?? motivo] ?? null);
  }
}
