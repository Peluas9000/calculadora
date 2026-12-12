---
name: Buenas prácticas de Frontend
description: Usar al crear o modificar componentes, plantillas, estilos Tailwind, estado o tests de la interfaz. Cubre accesibilidad, HTML semántico, Tailwind CSS, rendimiento, TypeScript y revisión de calidad en Angular con componentes standalone.
---

# Buenas prácticas de Frontend

Aplica estas reglas en todo cambio de interfaz de este proyecto (calculadora Angular, componentes standalone, Tailwind CSS, keypad con CSS Grid). El objetivo es código legible, accesible, responsive y fácil de testear, sin librerías de componentes externas.

## Flujo de trabajo

1. Lee `AGENTS.md` y el código existente del componente antes de tocarlo. Sigue el estilo ya presente (nombres, orden de miembros, formato) por encima de preferencias personales.
2. Identifica el alcance: ¿solo estilos, plantilla, lógica de componente o estado compartido? Cambia lo mínimo necesario.
3. Implementa siguiendo las secciones de abajo.
4. Verifica con los comandos del proyecto (`npm start`, `npm run build`, `npm test`) y recorre el checklist final.
5. Si un requisito choca con una regla, prioriza: accesibilidad > corrección > claridad > rendimiento prematuro.

## Componentes y arquitectura

- Un componente = una responsabilidad. Separa lógica de cálculo (funciones puras, testeables) de la presentación.
- Usa `standalone: true` (por defecto en Angular moderno) e importa solo lo que la plantilla usa.
- Prefiere `input()` / `output()` y `signal()`/`computed()` frente a decoradores y getters con lógica pesada.
- Estado derivado con `computed()`; no dupliques estado que se pueda calcular.
- Mantén la lógica de negocio fuera de la plantilla: la plantilla solo lee y emite eventos.
- Nombres descriptivos en inglés o español de forma consistente con el resto del repo; evita abreviaturas opacas (`btn`, `val`, `tmp`).

## Plantillas y HTML

- HTML semántico primero: `<button>` para acciones, `<output>` para el resultado, `<form>` si hay envío. No uses `<div>` clicable.
- Todo control interactivo debe ser alcanzable y operable con teclado (Tab, Enter, Espacio, Escape si aplica).
- Textos visibles claros; añade `aria-label` solo cuando el texto o el icono no sea suficiente.
- Para el display de la calculadora, usa `aria-live="polite"` de forma que no interrumpa al usuario en cada pulsación.
- Evita `innerHTML` con datos del usuario; usa interpolación. Nada de `eval` ni `Function`.
- Usa `@if` / `@for` (con `track`) / `@switch` en lugar de `*ngIf` / `*ngFor`.
- No dejes texto placeholder, `TODO` ni botones sin funcionalidad en código entregado.

## Estilos con Tailwind

- Estiliza en la plantilla con utilidades; `src/styles.css` solo contiene `@import "tailwindcss";` y, si hacen falta, tokens en `@theme`.
- Mobile-first: utilidades base y variantes `sm:`, `md:` para ampliar.
- Keypad con CSS Grid vía utilidades (`grid grid-cols-4 gap-*`). Nada de tablas ni posicionamiento absoluto para la cuadrícula.
- Mantén el glass coherente: `bg-white/20`, `border-white/40`, `backdrop-blur-2xl`, `ring-white/30`, `shadow-*-/40`.
- Usa variantes para los estados (`hover:`, `active:`, `focus-visible:`, `disabled:`, `motion-reduce:`) en lugar de CSS propio.
- Sin `@apply` ni `tailwind.config.*` (v4 es CSS-first). Usa la escala existente antes que valores arbitrarios (`rounded-4xl`, no `rounded-[2rem]`).
- Reserva el `.css` del componente para lo que las utilidades no cubren: keyframes, selectores complejos.
- Asegura contraste AA (4.5:1) y áreas táctiles de ~44px (`h-11` o más).
- No comuniques información solo con color.
- Verifica que el layout no se rompa con textos largos, números grandes ni zoom al 200%.

## TypeScript y calidad

- Mantén el modo estricto de Angular; no uses `any` (prefiere tipos concretos, uniones o `unknown` + narrowing).
- Funciones puras para el motor de cálculo; sin efectos secundarios ocultos.
- Maneja los casos límite: división por cero, desbordamiento de dígitos, decimales, operaciones encadenadas y borrado.
- `readonly` en propiedades que no cambian; evita mutar arrays/objetos compartidos.
- Sin `console.log` en código entregado. Sin código muerto ni imports sin usar.

## Rendimiento

- `ChangeDetectionStrategy.OnPush` en componentes de presentación.
- No ejecutes cálculos costosos en la plantilla ni en getters; usa `computed()`.
- Mide antes de optimizar. Evita micro-optimizaciones que oscurezcan el código.

## Testing

- Testea la lógica de cálculo con casos normales, límites y errores.
- Testea interacción del componente por comportamiento visible (texto del display, estado de botones), no por detalles internos.
- Un test debe fallar por una razón clara y describir el comportamiento esperado en su nombre.

## Checklist final

Antes de dar por terminado un cambio de UI:

- [ ] Funciona con teclado y el foco es visible en todo momento.
- [ ] HTML semántico y `aria-label`/`aria-live` donde aportan.
- [ ] Layout correcto en móvil, escritorio y zoom 200%.
- [ ] Contraste y tamaños táctiles aceptables.
- [ ] Keypad implementado con CSS Grid.
- [ ] Sin `any`, `console.log`, `!important` injustificado ni código muerto.
- [ ] Estados `hover`/`active`/`focus-visible`/`disabled` definidos.
- [ ] `npm run build` y `npm test` pasan.
