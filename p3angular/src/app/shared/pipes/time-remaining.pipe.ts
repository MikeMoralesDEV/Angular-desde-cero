import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personalizado para calcular el tiempo restante hasta la fecha límite de la misión.
 * Demuestra:
 * - Implementación de PipeTransform.
 * - Cálculo puro sin efectos colaterales.
 * - Manejo robusto de entradas vacías o inválidas.
 */
@Pipe({
  name: 'timeRemaining',
  standalone: true,
})
export class TimeRemainingPipe implements PipeTransform {
  transform(dueDateStr: string | null | undefined): string {
    if (!dueDateStr) return 'Sin fecha';

    const targetDate = new Date(dueDateStr);
    const today = new Date();
    // Normalizamos a medianoche para cálculo en días enteros
    targetDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `Venció hace ${Math.abs(diffDays)}d`;
    }
    if (diffDays === 0) {
      return 'Vence hoy';
    }
    if (diffDays === 1) {
      return 'Vence mañana';
    }
    return `En ${diffDays} días`;
  }
}
