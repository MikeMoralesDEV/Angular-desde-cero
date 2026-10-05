# Entregable 1: ¡Dragones contra Robots!

## Objetivo

Construye un marcador sencillo para un enfrentamiento entre **Dragones 🐉** y **Robots 🤖**. Al pulsar los botones, los equipos suman puntos y el marcador muestra quién va ganando.

El objetivo del ejercicio es practicar en Angular los datos que se muestran en una plantilla y cómo cambia la pantalla cuando el usuario interactúa con ella. El diseño es libre: puedes usar los estilos que quieras o dejar una interfaz sencilla.

## Organización

Implementa el marcador y el resultado del duelo en **un solo componente y una sola pantalla**. No necesitas crear un componente aparte para mostrar quién va ganando: el mensaje puede actualizarse en la misma vista que las puntuaciones.

## Requisitos

1. Muestra los nombres de los dos equipos: **Dragones 🐉** y **Robots 🤖**.
2. Ambos equipos empiezan con **0 puntos**.
3. Incluye un botón para sumar un punto a Dragones y otro para sumar un punto a Robots.
4. Muestra el marcador actualizado al pulsar cada botón.
5. Indica cuál de los equipos va ganando. Si tienen la misma puntuación, muestra **«¡Empate!»**.
6. Incluye un botón para empezar otra partida: al pulsarlo, ambas puntuaciones vuelven a cero.

El resultado debe poder llegar a verse así:

> 🐉 Dragones 5 — 2 Robots 🤖  
> ¡Dragones van ganando!

## Emojis y presentación

Usa **🐉** para Dragones y **🤖** para Robots. Puedes añadir emojis decorativos si te ayudan a darle personalidad al marcador, por ejemplo:

- **🏆** para destacar al equipo ganador.
- **⚔️** para representar el enfrentamiento.
- **✨** o **🎉** para celebrar un punto.
- **🔄** para acompañar el botón de reinicio.

Los emojis se escriben directamente en el HTML como texto; no hace falta descargar imágenes ni instalar nada. También puedes elegir colores, títulos y distribución. **La parte visual es opcional**: se valorará que el marcador funcione y se entienda antes que el diseño.

## Pistas opcionales

Intenta resolver el reto primero por tu cuenta. Si te atascas, usa estas pistas como orientación; no hace falta seguirlas como una receta paso a paso.

- Para guardar puntuaciones que actualicen la vista, puedes investigar `signal`.
- Para cambiar el valor de una puntuación, busca cómo funcionan `update` y `set`.
- Para responder a los botones, revisa el evento `(click)` de Angular.
- Para mostrar mensajes distintos según quién vaya ganando, puedes explorar `@if`.
- Comprueba el empate al inicio y después de reiniciar, además de probar que cada botón suma puntos al equipo correcto.

## Para entregar

Entrega el proyecto Angular con el marcador funcionando. Comprueba que puedes sumar puntos a cada equipo, que el resultado y el mensaje de ganador se actualizan, y que el botón de reinicio deja una partida nueva lista para empezar.
