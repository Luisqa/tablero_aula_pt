# 3. Privacidad estricta, almacenamiento local y exportación anonimizada

- **Fecha:** 2026-11-27
- **Estado:** Aceptada
- **Autoría:** Luisqa / Asistente IA (Antigravity)

## Contexto y problema
La aplicación gestiona nombres, rutinas, fotos personales y ritmos de trabajo de alumnado con necesidades educativas especiales (TEA / PT). La legislación de protección de datos (RGPD) y las directrices de vibe coding responsable prohíben enviar datos de menores a servidores externos o servicios de analítica.

## Alternativas consideradas
1. **Base de datos remota en la nube:** Descartada por completo por riesgos de privacidad, requerimiento de autenticación y potenciales brechas de seguridad.
2. **Almacenamiento exclusivo en el navegador (`localStorage`):** Seleccionada. Ningún dato sale del dispositivo local.

## Decisión
- Guardar la información únicamente en `window.localStorage` del navegador.
- Cero bibliotecas de telemetría, analítica, cookies de terceros o rastreadores.
- Implementar dos modalidades de exportación:
  1. *Copia Completa:* para el propio docente que usa el equipo.
  2. *Copia Anónima:* reemplaza nombres reales por identificadores genéricos («Alumno 1..6») y elimina fotografías, permitiendo compartir configuraciones del aula sin exponer datos personales.

## Comprobación
Inspeccionada la pestaña de red (Network) en las herramientas de desarrollo: solo se realizan peticiones GET a la API abierta y CDN de ARASAAC para obtener imágenes públicas de pictogramas; nunca se envían datos del alumnado.
