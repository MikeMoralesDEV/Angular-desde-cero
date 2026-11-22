export type HeroFaction = 'dragon' | 'robot' | 'mercenario';
export type GuildRank = 'cadete' | 'veterano' | 'maestro';

/**
 * Entidad de dominio que modela un héroe en el Gremio de Cazarrecompensas.
 * Preparada para el Entregable 03 (Store en memoria y Formularios Reactivos).
 */
export interface GuildHero {
  readonly id: string;
  name: string;
  faction: HeroFaction;
  rank: GuildRank;
  powerScore: number;
  tacticalEmail: string;
  bountiesCompleted: number;
  joinedAt: Date;
}

/**
 * DTO para el formulario reactivo de inscripción al gremio.
 */
export type CreateHeroDto = Omit<GuildHero, 'id' | 'bountiesCompleted' | 'joinedAt'>;
