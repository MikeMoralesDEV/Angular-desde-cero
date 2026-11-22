import { Component, input } from '@angular/core';
import { Priority } from '../../../core/models/mission.model';

/**
 * Componente Presentacional pequeño (Badge de Prioridad).
 * Utiliza Signal Input (input.required<Priority>()) y control de flujo @switch en plantilla.
 */
@Component({
  selector: 'app-priority-badge',
  standalone: true,
  templateUrl: './priority-badge.component.html',
  styleUrl: './priority-badge.component.css',
})
export class PriorityBadgeComponent {
  readonly priority = input.required<Priority>();
}
