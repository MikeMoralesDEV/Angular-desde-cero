import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GuildHero } from '../../core/models/guild-hero.model';

/**
 * Pantalla del Entregable 03: Gremio de Cazarrecompensas (Dragones vs Robots).
 * 
 * En este reto el estudiante aplicará:
 * 1. Un servicio Singleton (GuildService) con Store en memoria usando Signals.
 * 2. Un formulario reactivo (ReactiveFormsModule) para inscribir héroes con validaciones.
 * 3. Rutas y navegación desacoplada.
 * 4. Proyección de contenido con <ng-content> para las fichas de aventureros.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos semilla de ejemplo listos para alimentar el Store del servicio
  readonly seedHeroes: GuildHero[] = [
    {
      id: 'HERO-01',
      name: 'Fulgur el Escupe-Plasma',
      faction: 'dragon',
      rank: 'veterano',
      powerScore: 88,
      tacticalEmail: 'fulgur@dragons.space',
      bountiesCompleted: 14,
      joinedAt: new Date(2026, 9, 12),
    },
    {
      id: 'HERO-02',
      name: 'Optimus-Unit 7',
      faction: 'robot',
      rank: 'maestro',
      powerScore: 95,
      tacticalEmail: 'unit7@cybertron.dev',
      bountiesCompleted: 23,
      joinedAt: new Date(2026, 8, 20),
    },
    {
      id: 'HERO-03',
      name: 'Sombra Estelar',
      faction: 'mercenario',
      rank: 'cadete',
      powerScore: 62,
      tacticalEmail: 'shadow@nebula.net',
      bountiesCompleted: 3,
      joinedAt: new Date(2026, 10, 5),
    },
  ];
}
