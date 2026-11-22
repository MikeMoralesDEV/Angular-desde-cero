import { Component, OnInit, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MissionService } from '../../core/services/mission.service';
import { Mission, MissionStatus } from '../../core/models/mission.model';
import { PriorityBadgeComponent } from '../../shared/components/priority-badge/priority-badge.component';
import { TimeRemainingPipe } from '../../shared/pipes/time-remaining.pipe';

/**
 * Pantalla de Inspección de Misión en Detalle.
 * 
 * ENSEÑANZAS PARA 2º DAW:
 * 1. Lectura de parámetros de ruta (`:id`) vía ActivatedRoute.
 * 2. Consulta al servicio en memoria para recuperar la entidad correspondiente.
 * 3. Manipulación de estado mediante métodos del servicio.
 */
@Component({
  selector: 'app-mission-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, PriorityBadgeComponent, TimeRemainingPipe],
  templateUrl: './mission-detail.component.html',
  styleUrl: './mission-detail.component.css',
})
export class MissionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly missionService = inject(MissionService);

  mission: Mission | undefined;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.mission = this.missionService.getMissionById(id);
    }
  }

  setStatus(newStatus: MissionStatus): void {
    if (!this.mission) return;
    this.missionService.updateStatus(this.mission.id, newStatus);
    // Refrescamos la referencia local
    this.mission = this.missionService.getMissionById(this.mission.id);
  }

  deleteAndReturn(): void {
    if (!this.mission) return;
    this.missionService.deleteMission(this.mission.id);
    void this.router.navigate(['/']);
  }
}
