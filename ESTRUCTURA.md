# 📁 Estructura del Proyecto • Tablero Aula PT

Este documento describe la arquitectura de archivos del proyecto, su propósito y cómo interactúan entre sí, siguiendo la guía de *Vibe coding responsable*.

---

## Árbol de archivos y directorios

```text
tablero_aula_pt/
├── LICENSE                                # Licencia de código (GNU AGPL v3.0)
├── LICENSE-CONTENT                        # Licencia de contenidos (CC BY-SA 4.0) y atribución ARASAAC
├── README.md                              # Guía principal de uso, autoría y publicación
├── ESTRUCTURA.md                          # Este documento: mapa y funciones de cada archivo
├── COMPROBACIONES.md                      # Batería de pruebas y comprobaciones periódicas
├── instrucciones-vibe-responsable.md      # Instrucciones de referencia del marco de trabajo
├── iniciar_tablero.command                # Lanzador ejecutable con doble clic para macOS
├── index.html                             # Página principal única (Single Page App accesible)
├── css/
│   └── app.css                            # Estilos de interfaz, contraste, foco y diseño táctil
├── js/
│   ├── arasaac.js                         # Cliente para la API y CDN de ARASAAC (beta.arasaac.org)
│   ├── icons.js                           # Gráficos vectoriales SVG de reserva offline
│   ├── data.js                            # Catálogo inicial de pictogramas y los 6 alumnos
│   ├── audio.js                           # Síntesis de voz (Web Speech) y efectos sonoros (Web Audio)
│   ├── storage.js                         # Persistencia en localStorage y exportación anónima
│   └── app.js                             # Controlador de eventos, estado y modales interactivos
└── docs/
    └── decisiones/                        # Registro de Decisiones de Arquitectura (ADR)
        ├── 0001-arquitectura-web-autonoma-y-offline-first.md
        ├── 0002-licenciamiento-agpl-v3-y-cc-by-sa-4.md
        ├── 0003-privacidad-y-almacenamiento-local-alumnado.md
        ├── 0004-accesibilidad-wcag-tea-pizarra.md
        └── 0005-integracion-arasaac-reserva-offline.md
```

---

## Descripción detallada de cada archivo

### Núcleo de la Aplicación
- **`index.html`**: Estructura semántica HTML5 con roles ARIA, atajos, contenedores del tablero, tira de frase, barra lateral de los 6 alumnos, modales accesibles y pie de página con créditos, licencias y declaración de uso de IA.
- **`css/app.css`**: Hoja de estilos con variables CSS de color TEACCH, diseño responsivo que garantiza la visualización simultánea de los 6 alumnos sin barras de desplazamiento en pantallas táctiles y pizarras digitales, y reglas `:focus-visible` de alto contraste.

### Módulos JavaScript (en `js/`)
- **`arasaac.js`**: Gestiona la conexión mediante `fetch` con el endpoint oficial abierto `https://api.arasaac.org/api/pictograms/es/bestsearch/` y genera las URLs a `static.arasaac.org`. Incluye caché en memoria y parseo de identificadores y enlaces web.
- **`icons.js`**: Define más de 25 ilustraciones vectoriales SVG puras. Actúa como capa de respaldo si la conexión a internet falla, garantizando que el aula nunca se quede sin pictogramas funcionales.
- **`data.js`**: Almacena el repertorio inicial estructurado en categorías (rutinas, emociones, necesidades, comunicación) con sus IDs oficiales de ARASAAC, y la configuración de los 6 alumnos iniciales con sus tareas horarias asociadas.
- **`audio.js`**: Módulo de audio que inicializa la síntesis de voz en español (`SpeechSynthesisUtterance`) con tono y velocidad ajustados para alumnado TEA, y sintetiza tonos agradables mediante `AudioContext` (Web Audio API) para refuerzo positivo al completar tareas.
- **`storage.js`**: Administrador de `localStorage`. Guarda y recupera datos, gestiona copias de seguridad en JSON completo y ofrece la función de **exportación anonimizada** (sustituyendo nombres por códigos neutrales y descartando imágenes personales).
- **`app.js`**: Lógica central que enlaza la vista con el estado. Controla el filtrado de categorías, la adición a la tira de frase, la apertura del modal checklist de cada alumno, el marcado interactivo de tareas completadas, la animación de confetis y la navegación por teclado.

### Documentación y Licencias
- **`LICENSE`**: Texto legal que regula el código bajo la GNU Affero General Public License v3.0.
- **`LICENSE-CONTENT`**: Términos de Creative Commons Reconocimiento-CompartirIgual 4.0 para el material educativo y la mención expresa a ARASAAC (CC BY-NC-SA).
- **`COMPROBACIONES.md`**: Procedimiento paso a paso para verificar la corrección funcional, accesibilidad y privacidad del software tras cada cambio.
