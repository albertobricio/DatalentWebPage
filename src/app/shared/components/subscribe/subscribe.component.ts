import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { CONTACT_LIMITS, EmailService } from '../../../providers/email.service';
import { PRIVACY_LINK } from '../../content/legal';

const EMAIL = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;

/**
 * «Recibe las guías de Datalent» (22 dic. 2026). Llega como un correo más al
 * buzón de contacto: no hay herramienta de envíos detrás, así que apuntar,
 * avisar y dar de baja lo hace Gema a mano. La base legal es el
 * consentimiento (legal.ts, Política de privacidad).
 */
@Component({
  selector: 'app-subscribe',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './subscribe.component.html',
  styleUrl: './subscribe.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubscribeComponent {
  /** Distingue los id: en Inicio hay uno en la página y otro en el pie. */
  readonly place = input.required<'inicio' | 'pie'>();

  private readonly email = inject(EmailService);
  protected readonly privacy = PRIVACY_LINK;
  protected readonly maxLength = CONTACT_LIMITS.email;
  protected readonly state = signal<'idle' | 'sending' | 'ok' | 'invalid' | 'cooldown' | 'error'>('idle');

  protected async submit(event: Event, address: HTMLInputElement, trap: HTMLInputElement): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') return;
    const value = address.value.trim();
    if (!EMAIL.test(value)) {
      this.state.set('invalid');
      address.focus();
      return;
    }
    if (trap.value) {
      this.state.set('error');
      return;
    }
    this.state.set('sending');
    this.state.set(
      await this.email.sendMail({
        from_name: 'Suscripción a las guías',
        from_email: value,
        company: '',
        service_interest: 'Suscripción a las guías',
        message: `${value} quiere recibir un correo cuando se publique una guía nueva.`,
        to_email: environment.contactEmail,
      }),
    );
  }
}
