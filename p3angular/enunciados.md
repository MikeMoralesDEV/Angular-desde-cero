# Entregable 3: ¡El Gremio de Cazarrecompensas! (Dragones contra Robots)

## Objetivo

Construye el sistema de gestión del **Gremio de Cazarrecompensas**, donde se inscriben, evalúan y despachan los héroes de cada bando: **Dragones 🐉**, **Robots 🤖** y **Mercenarios 🗡️**.

El objetivo de esta práctica es dominar los pilares de la arquitectura frontend antes de conectar un backend:
1. **Gestión de estado centralizado en un Servicio Singleton con Signals** (los componentes no deben almacenar datos globales).
2. **Formularios Reactivos (`ReactiveFormsModule`)** con validaciones síncronas en tiempo real.
3. **Proyección de contenido (`<ng-content>`)** para componentes contenedores reutilizables.
4. **Navegación desacoplada** entre el catálogo general y el expediente de cada héroe.

## Organización

El modelo de datos `GuildHero` y el DTO `CreateHeroDto` ya están listos en `src/app/core/models/guild-hero.model.ts`.

La solución debe estructurarse siguiendo las buenas prácticas de Angular:
- **Servicio Store (`GuildService`)**: Registrado con `@Injectable({ providedIn: 'root' })`, custodia el estado privado en memoria y expone computados y métodos inmutables.
- **Formulario Reactivo**: Construido con `FormBuilder` y `FormGroup`, con mensajes de error contextuales.
- **Tarjeta contenedora**: Componente presentacional reutilizable con `<ng-content>`.
- **Vistas enrutadas**: Pantalla principal del gremio en `/reto` y ficha detallada en `/reto/expediente/:id` (o modal de inspección).

## Requisitos

1. **Store Reactivo en Servicio (`GuildService`)**:
   - Almacena los héroes en un signal privado `#heroes = signal<GuildHero[]>([...seedData])`.
   - Expone métodos mutadores inmutables:
     - `addHero(dto: CreateHeroDto)`: genera un ID único (`HERO-XXX`) y añade el héroe al principio.
     - `deleteHero(id: string)`: elimina al héroe por su ID.
     - `promoteHero(id: string)`: sube el rango del héroe (de cadete a veterano, o de veterano a maestro).
   - Expone señales computadas (`computed`):
     - Total de héroes en el gremio.
     - Puntuación de poder promedio de todos los miembros.
     - Conteo de miembros por facción (Dragones vs Robots vs Mercenarios).

2. **Formulario Reactivo de Reclutamiento (`ReactiveFormsModule`)**:
   - Campos del formulario con validaciones síncronas estrictas:
     - **Nombre**: obligatorio, mínimo 4 caracteres.
     - **Facción**: obligatoria (`dragon`, `robot` o `mercenario`).
     - **Puntuación de poder**: obligatoria, valor numérico entre 10 y 100.
     - **Correo táctico**: obligatorio, con formato de email válido (`Validators.email`).
   - Los mensajes de error solo deben ser visibles cuando el campo sea inválido y haya sido tocado (`touched && invalid`).
   - El botón de envío debe estar deshabilitado mientras el formulario sea inválido (`form.invalid`).
   - Al enviar, invoca `addHero` en el servicio y limpia los campos con `form.reset()`.

3. **Catálogo de Héroes con Control Flow**:
   - Renderiza las fichas con `@for (hero of guildService.heroes(); track hero.id)`.
   - Incluye el bloque `@empty`: si se expulsan todos los héroes, muestra la pancarta:  
     > *«El salón del gremio está en silencio. No quedan aventureros registrados.»*
   - Filtro reactivo rápido para consultar solo Dragones o solo Robots.

4. **Componente Contenedor con Proyección de Contenido (`<ng-content>`)**:
   - Diseña un componente de tarjeta que proyecte el icono/emblema en un slot específico (`select="[hero-badge]"`) y la información detallada en el slot principal.

## Emojis y presentación

- **🐉** para Dragones, **🤖** para Robots, **🗡️** para Mercenarios.
- **⚡** para el nivel de poder.
- **📜** o **🪪** para el expediente y datos tácticos.
- **⭐** para el rango (Cadete, Veterano, Maestro).
- **🛡️** para el emblema del Gremio.
- **🗑️** para dar de baja a un aventurero.

## Pistas opcionales

- Inyecta el servicio en tus componentes usando la función `inject()`:
  ```typescript
  readonly guildService = inject(GuildService);
  ```
- Para calcular el poder medio en una señal computada:
  ```typescript
  readonly avgPower = computed(() => {
    const list = this.#heroes();
    if (list.length === 0) return 0;
    const total = list.reduce((acc, h) => acc + h.powerScore, 0);
    return Math.round(total / list.length);
  });
  ```
- No olvides importar `ReactiveFormsModule` en el array `imports` del componente que contenga el formulario.

## Para entregar

Comprueba que la aplicación permite inscribir un nuevo dragón o robot mediante el formulario reactivo, que los errores de validación aparecen si se escriben datos incompletos, que el servicio centraliza la información y actualiza el poder medio en tiempo real, y que las fichas se renderizan correctamente.
