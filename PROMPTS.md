# Bitácora de Prompts — Pomodoro Modo Plan

## Prompt 1 — Planificación e Implementación

Se solicitó diseñar y planificar la aplicación Pomodoro Timer antes de escribir código. El plan definió:

- Arquitectura general y estructura de archivos (`index.html`, `styles.css`, `app.js`).
- Estructura semántica del HTML con `lang="es"`, `role="timer"`, `aria-live` y `aria-label`.
- Estados del temporizador: `timeLeft`, `isRunning`, `isWork`, `cycles`, `intervalId`.
- Flujo automático Trabajo → Descanso → Trabajo con cambio de fase al llegar a 0.
- Contador de Pomodoros completados.
- Notificación sonora con Web Audio API y notificación visual con Notifications API.
- Diseño responsive con media query para 480px.
- Accesibilidad: `focus-visible`, `prefers-reduced-motion`, navegación por teclado.
- Estrategia de pruebas y validación contra requisitos.

Con base en este plan se implementaron los tres archivos de código:

- **`index.html`**: Estructura semántica con `<main>`, `<section>`, botones de Iniciar/Pausar y Reiniciar, displays de modo y temporizador, y contador de pomodoros.
- **`styles.css`**: Variables CSS, layout centrado con flexbox, indicador de progreso circular con `conic-gradient`, responsive y accesibilidad.
- **`app.js`**: Lógica encapsulada en IIFE con funciones `toggleStart`, `reset`, `tick`, `setMode`, `onPhaseEnd`, `playBeep` y `sendNotification`.

Toda la implementación se realizó con HTML5, CSS3 y JavaScript Vanilla, sin frameworks ni librerías externas.

## Prompt 2 — Documentación: PLAN.md

Se solicitó crear el archivo `PLAN.md` en la raíz del proyecto para documentar el plan de arquitectura utilizado antes de la implementación. El archivo debía incluir: objetivo, restricciones técnicas, estructura de archivos, estructura semántica HTML, arquitectura JS, estados del temporizador, flujo Work→Break, contador de pomodoros, sistema de notificaciones, responsive y accesibilidad, estrategia de pruebas, validación contra requisitos y orden de implementación.

## Prompt 3 — Documentación: README.md

Se solicitó crear el archivo `README.md` para documentar el proyecto desarrollado con la metodología Modo Plan. El README incluye: descripción, metodología, tecnologías, funcionalidades implementadas, estructura del proyecto, arquitectura, instrucciones de ejecución, lista de pruebas, tabla de requisitos cumplidos, referencia a `PLAN.md` y bitácora de prompts.

## Prompt 4 — Documentación: PROMPTS.md

Se solicitó crear el archivo `PROMPTS.md` para documentar la bitácora real de prompts utilizados durante el desarrollo del proyecto, desde la planificación hasta la implementación y documentación.

## Resultado

Los prompts guiaron el desarrollo completo del proyecto siguiendo la metodología Modo Plan: primero se planificó la arquitectura, luego se implementó el código según el plan establecido, y finalmente se documentó el proceso con `PLAN.md`, `README.md` y este archivo `PROMPTS.md`. Cada prompt se construyó sobre el resultado del anterior, manteniendo coherencia entre el plan, la implementación y la documentación.
