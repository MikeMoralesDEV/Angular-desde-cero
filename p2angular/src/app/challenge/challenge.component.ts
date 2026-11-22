import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Fighter } from '../models/fighter.model';

/**
 * Pantalla del Entregable 02: Arena de Escuadrones (Dragones vs Robots).
 *
 * Punto de partida para el reto práctico evaluable.
 * Aquí el estudiante construirá la arena aplicando:
 * - Writable Signals para la lista de combatientes.
 * - Computed Signals para la fuerza de cada bando.
 * - Control Flow (@for + @empty) para el renderizado del cuadrilátero.
 * - Componente hijo para cada combatiente (@Input / @Output).
 * - Pipe personalizado para el bando o rango.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos semilla de ejemplo listos para ser consumidos en un Signal
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];
}
