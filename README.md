# Pomodoro Timer — Modo Plan

## 1. Descripción

Pomodoro Timer es una aplicación web de gestión de tiempo basada en la técnica Pomodoro. Permite organizar sesiones de trabajo de 25 minutos alternadas con descansos de 5 minutos, mostrando un contador de pomodoros completados y proporcionando notificaciones sonoras y visuales al finalizar cada fase. Fue desarrollada con HTML5, CSS3 y JavaScript Vanilla, sin frameworks ni dependencias externas.

## 2. Metodología

Este proyecto fue desarrollado mediante el enfoque **Modo Plan**:

1. Primero se elaboró un **plan de arquitectura y descomposición** del proyecto en-capas.
2. El plan fue documentado en **PLAN.md** como fuente de referencia.
3. Después se implementaron ordenadamente **HTML**, **CSS** y **JavaScript**, siguiendo el plan establecido.
4. Finalmente se realizarán **pruebas y correcciones** para validar el cumplimiento de los requisitos.

## 3. Tecnologías

- **HTML5** — estructura semántica y accesible.
- **CSS3** — estilos responsive, variables CSS, transiciones y `conic-gradient`.
- **JavaScript Vanilla** — lógica del temporizador, estados, contador y notificaciones.
- **Web Audio API** — generación de beep de notificación sonora.
- **Notifications API** — notificación visual del escritorio.

No se utilizan frameworks, librerías externas, preprocesadores ni empaquetadores.

## 4. Funcionalidades

| # | Funcionalidad |
|---|---------------|
| 1 | Temporizador de trabajo de 25 minutos. |
| 2 | Temporizador de descanso corto de 5 minutos. |
| 3 | Botón Iniciar / Pausar. |
| 4 | Botón Reiniciar. |
| 5 | Cambio automático entre Trabajo y Descanso al finalizar una fase. |
| 6 | Contador de Pomodoros completados. |
| 7 | Notificación sonora mediante Web Audio API. |
| 8 | Notificación visual mediante Notifications API cuando está disponible. |
| 9 | Interfaz responsive. |
| 10 | HTML semántico y características de accesibilidad. |

**Nota importante:** Después de finalizar una fase, el temporizador cambia automáticamente a la siguiente fase pero **no comienza a correr**. El usuario debe pulsar el botón **Iniciar** para comenzar cada nueva fase.

## 5. Estructura del proyecto

```
pomodoro-modo-plan/
├── index.html
├── styles.css
├── app.js
├── PLAN.md
└── README.md
```

| Archivo | Función |
|---------|---------|
| `index.html` | Estructura semántica y accesible de la aplicación. |
| `styles.css` | Estilos visuales, responsive, accesibilidad y animaciones. |
| `app.js` | Lógica del temporizador, estados, contador y notificaciones. |
| `PLAN.md` | Documento de planificación y arquitectura del proyecto. |
| `README.md` | Documentación general del proyecto, instrucciones y bitácora. |

## 6. Arquitectura

La arquitectura fue definida en `PLAN.md` antes de la implementación:

- **HTML semántico:** Elemento `<main>`, `<section>`, `<p>` para el label de modo. Atributos `role="timer"`, `aria-live="polite"`, `aria-atomic="true"` y `aria-label` en controles y botones.
- **CSS responsive y accesible:** Variables CSS para colores, media query para `max-width: 480px`, soporte para `prefers-reduced-motion`, `focus-visible` para navegación por teclado, y `conic-gradient` para el indicador de progreso circular.
- **Estado del temporizador en JavaScript:** Variables `timeLeft`, `isRunning`, `isWork`, `cycles` e `intervalId` encapsuladas en una IIFE.
- **Flujo Trabajo → Descanso → Trabajo:** Al llegar a `timeLeft === 0`, `onPhaseEnd()` invoca `setMode()` para cambiar de fase.
- **Contador de ciclos:** Se incrementa cada vez que se completa una fase de Trabajo.
- **Notificaciones:** `playBeep()` con Web Audio API (oscilador sinusoidal 880 Hz, 0.5 s) y `sendNotification()` con Notifications API.

## 7. Ejecución

La aplicación funciona como **archivos estáticos**. No requiere servidor ni instalación.

1. Abrir `index.html` en un navegador moderno (Chrome, Firefox, Edge, Safari).
2. Se mostrará el temporizador de 25:00 en modo Trabajo.
3. Pulsar **Iniciar** para comenzar.

## 8. Pruebas

| # | Prueba | Resultado esperado |
|---|--------|--------------------|
| 1 | Abrir la aplicación | Se muestra la interfaz con 25:00 y label "Trabajo". |
| 2 | Iniciar el temporizador | El cronómetro comienza a decrementar cada segundo. |
| 3 | Pausar | El cronómetro se detiene en el valor actual. |
| 4 | Reanudar | El cronómetro continúa desde donde se pausó. |
| 5 | Reiniciar | El cronómetro vuelve a 25:00 y el label a "Trabajo". |
| 6 | Finalización de Trabajo | Se escucha beep, se muestra notificación, el label cambia a "Descanso" y el timer muestra 05:00. |
| 7 | Finalización de Descanso | Se escucha beep, se muestra notificación, el label cambia a "Trabajo" y el timer muestra 25:00. |
| 8 | Contador de Pomodoros | Se incrementa en 1 tras completar cada fase de Trabajo. |
| 9 | Notificación sonora | Se emite un beep al finalizar cada fase. |
| 10 | Notificación visual | Se muestra una notificación del navegador al finalizar cada fase (si el permiso fue concedido). |
| 11 | Responsive | La interfaz se adapta correctamente en pantallas menores a 480px. |
| 12 | Navegación por teclado | Los botones muestran `focus-visible` al navegar con Tab y pueden activarse con Enter/Espacio. |

## 9. Requisitos cumplidos

| Requisito | Implementación | Estado |
|-----------|----------------|--------|
| Temporizador de trabajo de 25 min | `WORK_SECONDS = 25 * 60` en `app.js:4` | Cumplido |
| Temporizador de descanso de 5 min | `BREAK_SECONDS = 5 * 60` en `app.js:5` | Cumplido |
| Botón Iniciar/Pausar | `toggleStart()` en `app.js:106` | Cumplido |
| Botón Reiniciar | `reset()` en `app.js:122` | Cumplido |
| Cambio automático entre fases | `onPhaseEnd()` → `setMode()` en `app.js:79` | Cumplido |
| Contador de Pomodoros | Variable `cycles` incrementada en `app.js:82` | Cumplido |
| Notificación sonora | `playBeep()` con Web Audio API en `app.js:49` | Cumplido |
| Notificación visual | `sendNotification()` con Notifications API en `app.js:65` | Cumplido |
| Interfaz responsive | Media query `@media (max-width: 480px)` en `styles.css:173` | Cumplido |
| Accesibilidad | `role="timer"`, `aria-live`, `aria-label`, `focus-visible`, `prefers-reduced-motion` | Cumplido |

## 10. Documentación del proceso

El archivo **PLAN.md** contiene el plan de arquitectura completo que fue elaborado antes de la implementación del código. Incluye la estructura de archivos, la descomposición semántica del HTML, la arquitectura de JavaScript, los estados del temporizador, el flujo entre fases, el sistema de notificaciones, la estrategia responsive y de accesibilidad, y la validación contra los requisitos.

## 11. Bitácora de prompts

El archivo **PROMPTS.md** contiene los prompts principales utilizados durante el desarrollo del proyecto, documentando las interacciones que condujeron a la implementación de cada componente.
