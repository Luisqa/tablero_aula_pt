# 4. Accesibilidad WCAG 2.1 AA adaptada a TEA y Pizarra Digital Interactiva

- **Fecha:** 2026-11-27
- **Estado:** Aceptada
- **Autoría:** Luisqa / Asistente IA (Antigravity)

## Contexto y problema
Los sistemas aumentativos y alternativos de comunicación (SAAC) para alumnado con autismo deben evitar la sobrecarga sensorial, garantizar áreas táctiles generosas (Ley de Fitts) y ser completamente operables tanto mediante tacto en la pizarra como mediante teclado o pulsadores para alumnado con dificultades motrices.

## Decisión
1. **Navegación total por teclado:** Todos los elementos interactivos (pictogramas, tarjetas de alumnos, tareas) cuentan con `tabindex="0"`, `role="button"`, etiquetas `aria-label` descriptivas y respuesta a teclas `Enter` y `Espacio`. La tecla `Escape` cierra modales abiertos.
2. **Foco visible:** Regla `:focus-visible` con contorno de alto contraste (azul #2563EB de 3.5px) y desplazamiento visible.
3. **Contraste y código de color:** Claves de color TEACCH (naranja para rutinas, azul para emociones, verde para necesidades, morado para peticiones). No se depende exclusivamente del color: los estados completados incluyen texto explícito («¡Completada!») e icono gráfico («✓»).
4. **Respuesta auditiva y habla:** Uso de Web Speech API en español con velocidad pausada y Web Audio API sintetizado para chimes musicales suaves no estresantes.

## Comprobación
Validación manual con teclado (Tab, Shift+Tab, Enter, Espacio, Escape) en todas las pantallas y modales.
