import { Component, input } from '@angular/core';

/**
 * Componente Contenedor con Proyección de Contenido (<ng-content>).
 * 
 * En 2º DAW este patrón enseña:
 * - Creación de tarjetas reutilizables con encabezados fijos y cuerpos dinámicos.
 * - Signal Inputs modernos (input<string>() en vez de @Input()).
 * - Multi-slot projection con selectores: <ng-content select="[card-icon]" /> y <ng-content />.
 */
@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.css',
})
export class StatCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
