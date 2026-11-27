# 1. Arquitectura web autónoma y funcionamiento Offline-First

- **Fecha:** 2026-11-27
- **Estado:** Aceptada
- **Autoría:** Luisqa / Asistente IA (Antigravity)

## Contexto y problema
El material educativo está diseñado para usarse en aulas de Pedagogía Terapéutica (PT) sobre pizarras digitales interactivas (PDI) y pantallas táctiles. Las conexiones a internet en centros educativos sufren con frecuencia microcortes o restricciones de cortafuegos. Si la aplicación requiriese un servidor backend complejo, dependencias Node.js locales o conexión continua, no funcionaría con fiabilidad en el aula.

## Alternativas consideradas
1. **Aplicación SPA compilada (React/Vue + Vite):** Descartada porque requiere instalar Node.js, compilar y ejecutar servidores de desarrollo, lo que impide que un docente abra la aplicación con un simple doble clic en un archivo.
2. **Aplicación web cliente pura (HTML5, CSS3, JavaScript modular):** Seleccionada. Funciona de manera autónoma al abrir `index.html` en cualquier navegador moderno sin necesidad de instalación ni compilación.

## Decisión
Desarrollar una aplicación web cliente autónoma dividida en módulos JavaScript legibles y sin empaquetar (`icons.js`, `arasaac.js`, `data.js`, `audio.js`, `storage.js`, `app.js`).

## Consecuencias
- **Positivas:** Máxima portabilidad (funciona abriendo `index.html` o mediante un lanzador `.command`), despliegue inmediato en GitHub Pages, facilidad de inspección del código por otros docentes.
- **Riesgos y mitigaciones:** Sin internet no se pueden consultar búsquedas nuevas en la API de ARASAAC; se mitiga incorporando una biblioteca SVG local de reserva y almacenando en `localStorage` los pictogramas descargados.

## Comprobación
Probado abriendo `index.html` directamente desde el sistema de archivos local (`file://`) en Safari y Chrome, verificando carga y ejecución de audio sin servidor.
