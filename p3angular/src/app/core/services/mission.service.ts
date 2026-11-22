import { Injectable, computed, signal } from '@angular/core';
import { CreateMissionDto, Mission, MissionStatus, Priority } from '../models/mission.model';

/**
 * Servicio Gestor de Misiones (Store Reactivo en Memoria).
 * 
 * ARQUITECTURA FRONTEND PARA 2º DAW:
 * - En aplicaciones profesionales antes de conectar con un backend / HttpClient,
 *   el estado NUNCA debe vivir confinado en un componente.
 * - `@Injectable({ providedIn: 'root' })` registra este servicio como un SINGLETON en el inyector raíz.
 * - Cualquier componente que inyecte este servicio compartirá exactamente la misma instancia y los mismos datos.
 * - Usamos el patrón "Reactive Store con Signals": estado privado (#missions) y computados públicos.
 */
@Injectable({
  providedIn: 'root',
})
export class MissionService {
  /**
   * Estado privado con campo de clase privado ECMAScript (#missions).
   * Evita que componentes externos hagan mutaciones incontroladas.
   */
  readonly #missions = signal<Mission[]>([
    {
      id: 'MIS-101',
      title: 'Explorar Nebulosa de Andrómeda',
      description: 'Cartografiar rutas seguras para sondas automáticas en el cuadrante Gamma.',
      priority: 'alta',
      status: 'en_progreso',
      rewardCredits: 1200,
      assignedHero: 'Comandante Nova',
      dueDate: '2026-12-15',
      createdAt: new Date(2026, 10, 10),
    },
    {
      id: 'MIS-102',
      title: 'Reparar Antena de Relé Quantum',
      description: 'Reemplazar el oscilador hiperespacial dañado por micro-meteoritos.',
      priority: 'critica',
      status: 'pendiente',
      rewardCredits: 2500,
      assignedHero: 'Ingeniera Vane',
      dueDate: '2026-11-28',
      createdAt: new Date(2026, 10, 15),
    },
    {
      id: 'MIS-103',
      title: 'Recolectar Muestras de Hielo Marciano',
      description: 'Extracción de núcleos de permafrost en los casquetes polares para bioanálisis.',
      priority: 'media',
      status: 'completada',
      rewardCredits: 850,
      assignedHero: 'Dr. Helios',
      dueDate: '2026-11-18',
      createdAt: new Date(2026, 10, 1),
    },
    {
      id: 'MIS-104',
      title: 'Patrullar Sector Alfa 4',
      description: 'Ronda de reconocimiento preventivo y vigilancia de tráfico espacial.',
      priority: 'baja',
      status: 'pendiente',
      rewardCredits: 400,
      assignedHero: 'Cadete Orión',
      dueDate: '2026-12-01',
      createdAt: new Date(2026, 10, 20),
    },
  ]);

  // Señales de filtrado reactivo
  readonly searchFilter = signal<string>('');
  readonly priorityFilter = signal<Priority | 'todas'>('todas');
  readonly statusFilter = signal<MissionStatus | 'todos'>('todos');

  // =========================================================================
  // SEÑALES COMPUTADAS (Derivadas del estado)
  // =========================================================================

  /**
   * Lista reactiva de misiones filtradas.
   * Se recalcula automáticamente si cambia la lista (#missions) o cualquiera de los filtros.
   */
  readonly filteredMissions = computed(() => {
    const term = this.searchFilter().trim().toLowerCase();
    const priority = this.priorityFilter();
    const status = this.statusFilter();

    return this.#missions().filter((m) => {
      const matchesTerm =
        !term ||
        m.title.toLowerCase().includes(term) ||
        m.description.toLowerCase().includes(term) ||
        m.assignedHero.toLowerCase().includes(term) ||
        m.id.toLowerCase().includes(term);

      const matchesPriority = priority === 'todas' || m.priority === priority;
      const matchesStatus = status === 'todos' || m.status === status;

      return matchesTerm && matchesPriority && matchesStatus;
    });
  });

  /** Métricas en memoria */
  readonly totalMissions = computed(() => this.#missions().length);

  readonly completedMissions = computed(
    () => this.#missions().filter((m) => m.status === 'completada').length
  );

  readonly pendingMissions = computed(
    () => this.#missions().filter((m) => m.status === 'pendiente').length
  );

  readonly inProgressMissions = computed(
    () => this.#missions().filter((m) => m.status === 'en_progreso').length
  );

  readonly totalRewardAvailable = computed(() =>
    this.#missions()
      .filter((m) => m.status !== 'completada')
      .reduce((sum, m) => sum + m.rewardCredits, 0)
  );

  readonly completionRate = computed(() => {
    const total = this.totalMissions();
    if (total === 0) return 0;
    return Math.round((this.completedMissions() / total) * 100);
  });

  // =========================================================================
  // OPERACIONES CRUD EN MEMORIA (Inmutabilidad Estricta)
  // =========================================================================

  /**
   * Obtiene una misión por su ID.
   */
  getMissionById(id: string): Mission | undefined {
    return this.#missions().find((m) => m.id === id);
  }

  /**
   * Da de alta una misión con ID generado e inmutabilidad.
   */
  addMission(dto: CreateMissionDto): Mission {
    const newMission: Mission = {
      ...dto,
      id: `MIS-${Math.floor(100 + Math.random() * 900)}`,
      status: 'pendiente',
      createdAt: new Date(),
    };

    // Actualizamos el signal creando un nuevo array inmutable
    this.#missions.update((current) => [newMission, ...current]);
    return newMission;
  }

  /**
   * Actualiza el estado de una misión existente.
   */
  updateStatus(id: string, newStatus: MissionStatus): void {
    this.#missions.update((current) =>
      current.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
    );
  }

  /**
   * Elimina una misión del almacén en memoria.
   */
  deleteMission(id: string): void {
    this.#missions.update((current) => current.filter((m) => m.id !== id));
  }

  /**
   * Restaura los datos semilla iniciales.
   */
  restoreDefaultSeed(): void {
    this.#missions.set([
      {
        id: 'MIS-101',
        title: 'Explorar Nebulosa de Andrómeda',
        description: 'Cartografiar rutas seguras para sondas automáticas en el cuadrante Gamma.',
        priority: 'alta',
        status: 'en_progreso',
        rewardCredits: 1200,
        assignedHero: 'Comandante Nova',
        dueDate: '2026-12-15',
        createdAt: new Date(),
      },
      {
        id: 'MIS-102',
        title: 'Reparar Antena de Relé Quantum',
        description: 'Reemplazar el oscilador hiperespacial dañado por micro-meteoritos.',
        priority: 'critica',
        status: 'pendiente',
        rewardCredits: 2500,
        assignedHero: 'Ingeniera Vane',
        dueDate: '2026-11-28',
        createdAt: new Date(),
      },
      {
        id: 'MIS-103',
        title: 'Recolectar Muestras de Hielo Marciano',
        description: 'Extracción de núcleos de permafrost en los casquetes polares para bioanálisis.',
        priority: 'media',
        status: 'completada',
        rewardCredits: 850,
        assignedHero: 'Dr. Helios',
        dueDate: '2026-11-18',
        createdAt: new Date(),
      },
    ]);
  }
}
