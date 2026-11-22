# 🛸 Misión 03: Arquitectura Desacoplada, Estado Global en Memoria y Formularios Reactivos

> **Guía técnica y práctica de desarrollo frontend**  
> Versión: **Angular 19+ (Signals Store, Standalone, Reactive Forms)**

---

## 🎯 1. ¿Por qué este proyecto ANTES de introducir Persistencia?

Un error habitual en el aprendizaje de Angular es saltar a `HttpClient`, APIs REST o `localStorage` sin haber consolidado los dos pilares de la arquitectura frontend:
1. **Separación de Responsabilidades y Gestión de Estado**: Los datos no deben pertenecer a las vistas. Deben vivir en un servicio centralizado (*Store*) accesible por cualquier componente mediante Inyección de Dependencias.
2. **Formularios Reactivos Robustos**: Captura, validación y saneamiento síncrono de datos antes de considerar enviarlos a un servidor.

`p3angular` enseña a construir una aplicación compleja (un **Centro de Mando de Misiones**) con estado reactivo persistente durante la sesión en memoria, navegación desacoplada y validación profesional.

---

## 🗂️ 2. Estructura de Carpetas Profesional

```text
src/app/
├── core/                               # Núcleo de la aplicación (Singleton / Global)
│   ├── models/
│   │   └── mission.model.ts            # Entidades, Unions y DTOs tipados estrictamente
│   └── services/
│       └── mission.service.ts          # Store reactivo en memoria (Signals + Computed)
├── shared/                             # Elementos transversales y componentes de UI
│   ├── components/
│   │   ├── stat-card/                  # Proyección de contenido (<ng-content>)
│   │   └── priority-badge/             # Signal Inputs y flujo @switch
│   └── pipes/
│       └── time-remaining.pipe.ts      # Pipe puro de cálculo temporal
├── features/                           # Módulos de funcionalidad / Vistas enrutadas
│   ├── dashboard/                      # Panel principal (métricas, filtros y lista reactiva)
│   ├── mission-create/                 # Formulario Reactivo con ReactiveFormsModule
│   └── mission-detail/                 # Vista detalle con parámetros de ruta (:id)
├── app.routes.ts                       # Enrutamiento con títulos y parámetros dinámicos
├── app.config.ts                       # Configuración Standalone y Component Input Binding
├── app.component.ts                    # Shell / Carcasa con <router-outlet />
├── app.component.html                  # Navbar persistente y navegación activa
└── app.component.css
```

---

## 💡 3. Conceptos Técnicos Fundamentales

### 3.1. Store Reactivo en Memoria (`MissionService`)
- **`@Injectable({ providedIn: 'root' })`**: Implementa el patrón **Singleton**. Angular instancia una única copia del servicio para toda la aplicación.
- **Encapsulación con campos privados `#missions`**: El array `signal<Mission[]>` no se exporta directamente como modificable, protegiendo al estado de mutaciones descontroladas desde las vistas.
- **Mutaciones Inmutables**:
  ```typescript
  // Alta inmutable
  this.#missions.update(current => [newMission, ...current]);

  // Actualización inmutable
  this.#missions.update(current =>
    current.map(m => m.id === id ? { ...m, status: newStatus } : m)
  );

  // Borrado inmutable
  this.#missions.update(current => current.filter(m => m.id !== id));
  ```
- **Señales Computadas Multi-Criterio**: El computed `filteredMissions` reacciona automáticamente a cambios en el término de búsqueda, en la prioridad o en el estado.

---

### 3.2. Proyección de Contenido (`<ng-content>`)
En `StatCardComponent` se utiliza **Multi-slot Content Projection**:
```html
<!-- stat-card.component.html -->
<div class="stat-card">
  <div class="stat-header">
    <ng-content select="[card-icon]" />
  </div>
  <div class="stat-content">
    <ng-content /> <!-- Slot por defecto -->
  </div>
</div>
```
Esto permite al consumidor inyectar cualquier estructura HTML o icono sin acoplar la tarjeta a un modelo rígido.

---

### 3.3. Formularios Reactivos (`ReactiveFormsModule`)
A diferencia de los formularios dirigidos por plantilla (`ngModel`), los formularios reactivos ofrecen:
- **Modelo de datos explícito e inmutable** en TypeScript (`FormGroup`, `FormControl`).
- **Validadores síncronos**: `Validators.required`, `Validators.minLength`, `Validators.min`, etc.
- **Control de estados**:
  - `invalid`: ¿Cumple las reglas de validación?
  - `touched`: ¿El usuario ha entrado y salido del campo?
  - `dirty`: ¿El usuario ha modificado el valor inicial?

```typescript
readonly form: FormGroup = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(5)]],
  rewardCredits: [500, [Validators.required, Validators.min(50)]],
});
```

---

### 3.4. Enrutamiento Desacoplado y Navegación
- **Ruta con parámetro dinámico**: `{ path: 'mision/:id', component: MissionDetailComponent }`.
- **`RouterLinkActive`**: Aplica automáticamente estilos visuales a la pestaña activa en la barra de navegación sin escribir lógica en TypeScript.
- **Navegación Programática**:
  ```typescript
  void this.router.navigate(['/']);
  ```

---

## 🚀 4. Puesta en Marcha

```bash
# Entrar al directorio
cd p3angular

# Compilar para producción
npm run build

# Iniciar servidor de desarrollo en http://localhost:4200
npm start
```

---

## 🎯 5. Preguntas de Autoevaluación

1. **¿Por qué es preferible centralizar los datos en un Servicio Singleton con Signals en lugar de usar variables en `AppComponent`?**  
   Porque desacopla el estado de la jerarquía visual de componentes. Múltiples páginas enrutadas pueden leer y modificar los mismos datos sin necesidad de anidar componentes ni pasar propiedades a través de intermediarios (*prop drilling*).
2. **¿Qué diferencia técnica hay entre `ngModel` (Template-Driven) y `FormGroup` (Reactive Forms)?**  
   En Template-Driven la lógica de validación se declara en el HTML y Angular crea los controles de forma asíncrona e implícita. En Reactive Forms, el árbol de controles y sus validadores se definen de forma síncrona y tipada en TypeScript, facilitando pruebas unitarias y validaciones complejas.
3. **¿Para qué sirve `<ng-content>` en Angular?**  
   Sirve para proyectar contenido HTML externo dentro de la plantilla de un componente reutilizable, similar a la etiqueta nativa `<slot>` de Web Components.
