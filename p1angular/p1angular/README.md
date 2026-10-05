# Angular desde cero: primera misión

Proyecto didáctico para el primer día de Angular. El ejemplo guiado permite escribir un nombre y navegar a otro componente que saluda a esa persona. Desde ahí se puede abrir la consigna del reto del marcador, que queda para completar.

## Recorrido

1. En la pantalla inicial, escribe un nombre y pulsa **¡Vamos!**.
2. La aplicación navega a una ruta como `/saludo/Miguel`; el componente de saludo lee el nombre de la URL y lo muestra.
3. Pulsa **Descubrir el reto** para abrir el componente vacío que servirá de base al entregable 1.

La pantalla del reto es solo un lienzo vacío: no incluye el marcador, un ejemplo del resultado ni instrucciones que resuelvan la actividad. El alumnado implementará ahí el reto que se indique en clase. El diseño del resto de pantallas se puede cambiar o simplificar sin afectar al ejercicio Angular.

## Conceptos que muestra el ejemplo

- **Componentes**: `src/app/welcome`, `src/app/greeting` y `src/app/challenge` separan las pantallas. Cada componente conecta una clase TypeScript con su plantilla HTML y estilos.
- **Enlace de datos**: el formulario enlaza el campo con `name` mediante `[(ngModel)]`; las plantillas usan `{{ ... }}` para mostrar valores.
- **Eventos**: `(ngSubmit)` ejecuta `startAdventure()` cuando se envía el formulario.
- **Navegación**: `src/app/app.routes.ts` relaciona URLs y componentes; `<router-outlet />` muestra la pantalla activa.
- **Parámetros de ruta**: `:name` lleva el nombre en la URL y `ActivatedRoute` lo lee en la pantalla de saludo.
- **Pruebas**: `src/app/app.spec.ts` comprueba que se crea la aplicación y que la ruta muestra el saludo esperado.

Los comentarios están junto al código para que cada archivo se pueda seguir sin necesitar este README. El reto queda sin resolver para que el alumnado pueda construirlo desde ese punto de partida.

## Ejecutar y compilar

Para trabajar y probar la aplicación en el navegador:

```bash
npm start
```

Esto inicia el servidor de desarrollo, normalmente en `http://localhost:4200/`. Angular compila el código para desarrollo mientras trabajas y actualiza el navegador al guardar cambios. Usa este comando durante las clases y el desarrollo diario.

Para generar la versión de producción:

```bash
npm run build
```

Compilar transforma y agrupa TypeScript, plantillas y estilos en archivos que el navegador puede ejecutar. Este comando usa la configuración de producción, optimiza esos archivos y los deja en `dist/p1angular`. No abre la aplicación ni inicia un servidor: se usa para comprobar la compilación y preparar los archivos para publicarlos.

En resumen: `npm start` sirve para desarrollar y ver la aplicación; `npm run build` genera la versión lista para desplegar.

Para ejecutar las pruebas:

```bash
npm test
```
