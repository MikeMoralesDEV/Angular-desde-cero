# Angular desde cero

Curso de iniciación a Angular para 2º de DAW. Cada práctica tiene dos partes: un **ejemplo guiado**, una aplicación ya hecha con el código comentado que puedes ejecutar y estudiar, y un **entregable** que tendrás que resolver tú aplicando los mismos conceptos.

> Versión utilizada: **Angular 22** con componentes *standalone*, TypeScript 6 y pruebas con Vitest.

---

## Índice de prácticas

| Nº | Carpeta | Ejemplo guiado | Entregable | Conceptos |
|----|---------|----------------|------------|-----------|
| 1 | [`p1angular`](p1angular) | Formulario de nombre → pantalla de saludo | [¡Dragones contra Robots!](p1angular/enunciados.md): un marcador entre dos equipos | Componentes, interpolación `{{ }}`, `[(ngModel)]`, eventos, rutas y parámetros de ruta, *signals*, `@if` |
| 2 | [`p2angular`](p2angular) | Laboratorio de *signals*, lista de habilidades y demostración de *pipes* | [La Arena de Combate](p2angular/enunciados.md): combatientes que atacan, se curan y se retiran | `computed` y `effect`, `@for` con `track` y `@empty`, `@switch`, componentes padre-hijo con `@Input`/`@Output`, *pipes* |
| 3 | [`p3angular`](p3angular) | Centro de mando de misiones: panel, alta y detalle | [El Gremio de Cazarrecompensas](p3angular/enunciados.md): inscribir, consultar y gestionar héroes | Servicios con estado global e `inject()`, formularios reactivos y validación, `<ng-content>`, rutas con parámetros |

*Las próximas prácticas se irán añadiendo a esta tabla.*

---

## Requisitos previos

- **Node.js 26 LTS**, la versión LTS más reciente. Descárgala desde [nodejs.org](https://nodejs.org). Angular 22 también funciona con Node 22 y 24; puedes consultarlo en la [tabla de versiones de Angular](https://angular.dev/reference/versions).
- **npm**, que se instala junto con Node.js.
- **Git**, para clonar el repositorio.
- Un editor. Se recomienda **Visual Studio Code** con la extensión [Angular Language Service](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template); el proyecto la sugiere automáticamente al abrirlo.

Para comprobar lo que tienes instalado:

```bash
node --version
npm --version
git --version
```

---

## Puesta en marcha

```bash
# 1. Clona el repositorio
git clone https://github.com/MikeMoralesDEV/Angular-desde-cero.git
cd Angular-desde-cero

# 2. Entra en la carpeta de la práctica (la ruta de cada una está en la tabla de arriba)
cd p1angular

# 3. Instala las dependencias (solo la primera vez)
npm install

# 4. Arranca el servidor de desarrollo
npm start
```

Abre <http://localhost:4200/> en el navegador. Cada vez que guardes un archivo, la aplicación se recompila y la página se actualiza sola.

### Pasar de una práctica a otra

Cada práctica es un **proyecto independiente**, con sus propias dependencias:

1. Para el servidor de la práctica anterior con `Ctrl+C` (todas usan el puerto 4200).
2. Entra en la carpeta de la nueva práctica y ejecuta `npm install` la primera vez.
3. Arráncala con `npm start` y abre su carpeta en VS Code (*Archivo → Abrir carpeta…*).

### Comandos de cada práctica

| Comando | Para qué sirve |
|---------|----------------|
| `npm start` | Inicia el servidor de desarrollo. Es el que usarás en clase. |
| `npm test` | Ejecuta las pruebas automáticas. |
| `npm run build` | Genera la versión de producción en `dist/`. No abre ningún servidor. |

---

## Cómo trabajar cada práctica

1. Lee el `README.md` de la carpeta de la práctica y recorre el ejemplo guiado en el navegador.
2. Abre el código y lee sus comentarios, que explican qué hace cada parte y por qué.
3. Lee el `enunciados.md` del entregable.
4. Implementa el reto en el componente de la pantalla `/reto`: `src/app/challenge/` en las prácticas 1 y 2, y `src/app/features/challenge/` en la práctica 3.
5. Antes de entregar, comprueba que `npm start` funciona sin errores y prueba en el navegador todos los requisitos del enunciado.

> 💡 Intenta resolver el reto por tu cuenta antes de mirar las pistas del enunciado. Si te atascas, la documentación oficial de [angular.dev](https://angular.dev) es tu mejor aliada.

---

## Estructura de una práctica

```text
pXangular/
├── enunciados.md         ← el reto que hay que entregar
├── README.md             ← explicación de la práctica y sus conceptos
├── package.json          ← dependencias y comandos npm
├── angular.json          ← configuración del proyecto Angular
└── src/
    ├── main.ts           ← punto de entrada de la aplicación
    ├── index.html
    ├── styles.css        ← estilos globales
    └── app/
        ├── app.routes.ts ← rutas de la aplicación
        ├── app...ts      ← componente raíz
        ├── challenge/    ← el reto (pantalla /reto)
        └── ...           ← componentes, modelos, servicios y pipes de cada práctica
```

Cada componente tiene su clase (`.ts`), su plantilla (`.html`) y sus estilos (`.css`). Las prácticas más avanzadas organizan además el código en carpetas como `components/`, `models/`, `core/`, `shared/` o `features/`: el `README.md` de cada práctica explica su estructura.

---

## Recursos

Toda la documentación oficial está en [angular.dev](https://angular.dev). Si prefieres aprender practicando en el navegador, prueba el [tutorial interactivo](https://angular.dev/tutorials).

Guías oficiales de cada concepto, ordenadas según aparecen en el curso:

**Práctica 1**
- [Componentes](https://angular.dev/guide/components): clase, plantilla y estilos.
- [Plantillas](https://angular.dev/guide/templates): interpolación `{{ }}`, enlace de propiedades y eventos como `(click)`.
- [*Signals*](https://angular.dev/guide/signals): `signal`, `set`, `update` y también `computed` y `effect`, que usarás en la práctica 2.
- [Control de flujo](https://angular.dev/guide/templates/control-flow): `@if`, `@for` con `track` y `@empty`, y `@switch`.
- [Rutas](https://angular.dev/guide/routing): navegación entre pantallas y parámetros de ruta.

**Práctica 2**
- [Entradas de un componente](https://angular.dev/guide/components/inputs): pasar datos de padre a hijo.
- [Salidas de un componente](https://angular.dev/guide/components/outputs): avisar al padre con eventos.
- [*Pipes*](https://angular.dev/guide/templates/pipes): transformar datos en la plantilla y crear *pipes* propios.

**Práctica 3**
- [Inyección de dependencias y servicios](https://angular.dev/guide/di): compartir datos entre componentes con `inject()`.
- [Formularios reactivos](https://angular.dev/guide/forms/reactive-forms): `FormGroup`, `FormBuilder` y validadores.
- [Proyección de contenido](https://angular.dev/guide/components/content-projection): `<ng-content>` para componentes reutilizables.
