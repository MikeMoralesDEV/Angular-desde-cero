import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MissionService } from '../../core/services/mission.service';
import { MissionStatus, Priority } from '../../core/models/mission.model';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { PriorityBadgeComponent } from '../../shared/components/priority-badge/priority-badge.component';
import { TimeRemainingPipe } from '../../shared/pipes/time-remaining.pipe';
import { CodeFile, CodeModalComponent } from '../../shared/components/code-modal/code-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    StatCardComponent,
    PriorityBadgeComponent,
    TimeRemainingPipe,
    CodeModalComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  readonly missionService = inject(MissionService);

  searchTerm = '';
  selectedPriority: Priority | 'todas' = 'todas';
  selectedStatus: MissionStatus | 'todos' = 'todos';

  readonly showCodeModal = signal<boolean>(false);

  readonly codeFiles: CodeFile[] = [
    {
      name: 'mission.service.ts',
      language: 'typescript',
      code: `@Injectable({ providedIn: 'root' }) // Patrón Singleton
export class MissionService {
  // 1. Estado privado en memoria con Signal
  readonly #missions = signal<Mission[]>([...seedData]);

  // Señales para los filtros reactivos
  readonly searchFilter = signal<string>('');
  readonly priorityFilter = signal<Priority | 'todas'>('todas');

  // 2. Computed multi-criterio: se recalcula al cambiar datos o filtros
  readonly filteredMissions = computed(() => {
    const term = this.searchFilter().toLowerCase();
    const priority = this.priorityFilter();

    return this.#missions().filter(m => {
      const matchTerm = !term || m.title.toLowerCase().includes(term);
      const matchPrio = priority === 'todas' || m.priority === priority;
      return matchTerm && matchPrio;
    });
  });

  // 3. Mutaciones inmutables de estado
  addMission(dto: CreateMissionDto): void {
    const newMission = { ...dto, id: 'MIS-' + Date.now(), createdAt: new Date() };
    this.#missions.update(current => [newMission, ...current]);
  }

  updateStatus(id: string, newStatus: MissionStatus): void {
    this.#missions.update(curr =>
      curr.map(m => m.id === id ? { ...m, status: newStatus } : m)
    );
  }
}`,
    },
    {
      name: 'dashboard.component.ts',
      language: 'typescript',
      code: `@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatCardComponent, RouterLink],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  // Inyección de dependencias moderna con inject()
  readonly missionService = inject(MissionService);

  advanceStatus(id: string, current: MissionStatus): void {
    const next: Record<MissionStatus, MissionStatus> = {
      pendiente: 'en_progreso',
      en_progreso: 'completada',
      completada: 'pendiente',
    };
    this.missionService.updateStatus(id, next[current]);
  }
}`,
    },
    {
      name: 'dashboard.component.html',
      language: 'html',
      code: `<!-- Proyección de contenido (<ng-content>) con tarjetas de estadísticas -->
<app-stat-card title="Misiones Totales">
  <span card-icon>🚀</span>
  <span>{{ missionService.totalMissions() }}</span>
</app-stat-card>

<!-- Iteración reactiva del computed filteredMissions() -->
@for (m of missionService.filteredMissions(); track m.id) {
  <article class="mission-item">
    <h3><a [routerLink]="['/mision', m.id]">{{ m.title }}</a></h3>
    <button (click)="advanceStatus(m.id, m.status)">Avanzar</button>
  </article>
} @empty {
  <div class="empty-state">No hay misiones coincidentes.</div>
}`,
    },
  ];

  onSearchChange(): void {
    this.missionService.searchFilter.set(this.searchTerm);
  }

  onPriorityChange(): void {
    this.missionService.priorityFilter.set(this.selectedPriority);
  }

  onStatusChange(): void {
    this.missionService.statusFilter.set(this.selectedStatus);
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedPriority = 'todas';
    this.selectedStatus = 'todos';
    this.missionService.searchFilter.set('');
    this.missionService.priorityFilter.set('todas');
    this.missionService.statusFilter.set('todos');
  }

  advanceStatus(id: string, currentStatus: MissionStatus): void {
    const nextStatus: Record<MissionStatus, MissionStatus> = {
      pendiente: 'en_progreso',
      en_progreso: 'completada',
      completada: 'pendiente',
    };
    this.missionService.updateStatus(id, nextStatus[currentStatus]);
  }

  deleteMission(id: string): void {
    this.missionService.deleteMission(id);
  }

  restoreSeed(): void {
    this.missionService.restoreDefaultSeed();
  }
}
