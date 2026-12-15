import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Dibujo de la cabecera de Inicio (15 dic. 2026, idea elegida por Gema): un
 * equipo con una persona destacada, la que encaja. Sustituye a la red de
 * puntos, que no contaba nada y competía con el botón.
 *
 * SVG en línea con los colores de la web: el azul marino solo en la persona
 * destacada, el resto en los grises del papel. Decorativo: aria-hidden. Al
 * entrar, el aro se dibuja una vez; con prefers-reduced-motion sale quieto.
 */
@Component({
  selector: 'app-team-illustration',
  standalone: true,
  template: `
    <svg class="team" viewBox="0 0 480 400" aria-hidden="true" focusable="false">
      <!-- Fila de atrás -->
      <g class="team__back">
        <circle cx="92" cy="118" r="20" />
        <path d="M60 196 Q60 152 92 152 Q124 152 124 196 Z" />
        <circle cx="188" cy="96" r="20" />
        <path d="M156 174 Q156 130 188 130 Q220 130 220 174 Z" />
        <circle cx="292" cy="96" r="20" />
        <path d="M260 174 Q260 130 292 130 Q324 130 324 174 Z" />
        <circle cx="388" cy="118" r="20" />
        <path d="M356 196 Q356 152 388 152 Q420 152 420 196 Z" />
      </g>

      <!-- Fila de delante -->
      <g class="team__front">
        <circle cx="96" cy="250" r="25" />
        <path d="M56 348 Q56 292 96 292 Q136 292 136 348 Z" />
        <circle cx="384" cy="250" r="25" />
        <path d="M344 348 Q344 292 384 292 Q424 292 424 348 Z" />
      </g>

      <!-- La persona que encaja -->
      <circle class="team__ring" cx="240" cy="226" r="104" pathLength="100" />
      <g class="team__match">
        <circle cx="240" cy="186" r="32" />
        <path d="M188 314 Q188 240 240 240 Q292 240 292 314 Z" />
      </g>
      <g class="team__badge">
        <circle cx="314" cy="152" r="18" />
        <path d="M305 152 L311 158 L323 146" />
      </g>
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }

    .team {
      display: block;
      width: 100%;
      height: 100%;
    }

    .team__back {
      fill: #e3ded2;
    }

    .team__front {
      fill: #d3ccbc;
    }

    .team__match {
      fill: var(--color-signal);
    }

    .team__ring {
      fill: none;
      stroke: var(--color-signal-on-dark);
      stroke-width: 3;
      stroke-dasharray: 2 2.2;
      animation: team-ring 1.4s ease-out both;
    }

    .team__badge circle {
      fill: var(--color-signal-on-dark);
    }

    .team__badge path {
      fill: none;
      stroke: var(--color-signal);
      stroke-width: 3.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @keyframes team-ring {
      from {
        opacity: 0;
        transform: rotate(-90deg);
      }
    }

    .team__ring {
      transform-origin: 240px 226px;
    }

    @media (prefers-reduced-motion: reduce) {
      .team__ring {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamIllustrationComponent {}
