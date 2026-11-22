/**
 * Prioridad de la misión. Usamos un union type estricto en lugar de strings libres.
 */
export type Priority = 'baja' | 'media' | 'alta' | 'critica';

/**
 * Estados del ciclo de vida de una misión en el Centro de Mando.
 */
export type MissionStatus = 'pendiente' | 'en_progreso' | 'completada';

/**
 * Entidad principal que modela una misión espacial de la academia.
 */
export interface Mission {
  readonly id: string;
  title: string;
  description: string;
  priority: Priority;
  status: MissionStatus;
  rewardCredits: number;
  assignedHero: string;
  dueDate: string; // Formato YYYY-MM-DD
  createdAt: Date;
}

/**
 * DTO (Data Transfer Object) para el formulario de creación.
 * Omite campos generados automáticamente por el servicio (id, createdAt, status).
 */
export type CreateMissionDto = Omit<Mission, 'id' | 'createdAt' | 'status'>;
