# 🧩 Tablero de Comunicación Aumentativa y Horarios Visuales • Aula PT (ARASAAC)

Material educativo abierto diseñado para la **Pizarra Digital Interactiva** del Aula de Pedagogía Terapéutica (PT) y alumnado con Trastorno del Espectro Autista (TEA). Integra el catálogo oficial de pictogramas de **[ARASAAC](https://beta.arasaac.org/pictograms/search)** y sigue las directrices de la guía **[«Vibe coding responsable»](https://vibe-coding-educativo.github.io/vibe-responsable/)**.

---

## 👤 Autoría y Publicación

- **Autoría:** [Luisqa](https://github.com/Luisqa)
- **Repositorio oficial:** [https://github.com/Luisqa/tablero_aula_pt](https://github.com/Luisqa/tablero_aula_pt)
- **Despliegue web:** Preparado para ejecutarse en GitHub Pages y en local sin dependencias.

---

## 📄 Licencias

Este proyecto se distribuye bajo un esquema de licenciamiento libre y abierto:
- **Código fuente:** [GNU Affero General Public License v3.0 (AGPL-3.0-or-later)](./LICENSE).
- **Contenidos educativos y documentación:** [Creative Commons Reconocimiento-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)](./LICENSE-CONTENT).
- **Símbolos pictográficos:** Pertenecen a [ARASAAC](https://beta.arasaac.org), son propiedad del Gobierno de Aragón y han sido creados por Sergio Palao bajo licencia **Creative Commons Reconocimiento-NoComercial-CompartirIgual (CC BY-NC-SA)**.

Cada archivo de código incluye su correspondiente cabecera normalizada `SPDX-License-Identifier`.

---

## 🤖 Declaración de Uso de Inteligencia Artificial

Este material educativo ha sido desarrollado con la asistencia técnica de Inteligencia Artificial utilizando **Antigravity (Google DeepMind / Gemini)** en **Noviembre de 2026**. 
La autoría docente ([Luisqa](https://github.com/Luisqa)) ha definido los requisitos pedagógicos, la estructura del aula, el diseño de horarios y ha verificado la corrección de los contenidos, la accesibilidad y el funcionamiento en la pizarra digital.

---

## 🌟 Integración con ARASAAC (https://beta.arasaac.org)

1. **Pictogramas Oficiales en Alta Resolución:**
   - Rutinas, emociones, necesidades físicas y tareas de horarios utilizan los identificadores oficiales del catálogo de ARASAAC servidos desde `static.arasaac.org`.
2. **Funcionamiento sin Internet (Offline-First):**
   - *Si abres la aplicación sin internet*, los pictogramas de ARASAAC se sustituyen automáticamente por la biblioteca vectorial SVG de respaldo incluida en el proyecto, garantizando que el aula nunca se quede sin comunicación visual.
3. **Buscador en Directo Integrado:**
   - Botón **«🔎 Catálogo ARASAAC»** en la barra superior y buscador en el modal de añadir pictograma, con consulta directa a la API oficial de ARASAAC en español.
   - Enlace directo a [beta.arasaac.org/pictograms/search](https://beta.arasaac.org/pictograms/search) y compatibilidad para pegar enlaces o IDs numéricos directos.

---

## 🛡️ Privacidad y Protección de Datos

- **100% Local:** Todos los datos (nombres de alumnos, horarios, fotos y personalizaciones) se guardan exclusivamente en el `localStorage` del navegador del dispositivo.
- **Sin servidores externos:** La aplicación no recopila datos, no usa cookies de seguimiento ni incluye herramientas de analítica o telemetría.
- **Copia de seguridad anonimizada:** En *Ajustes*, además de la copia completa, se ofrece el botón **«🔒 Descargar Copia Anónima»**, que reemplaza los nombres por «Alumno 1..6» y descarta fotografías reales antes de generar el archivo JSON, permitiendo compartir configuraciones educativas de forma segura.

---

## ♿ Accesibilidad (WCAG 2.1 AA)

- **Manejable por teclado:** Navegación secuencial lógica (`Tab`), activación de pictogramas, tarjetas y tareas mediante teclas `Enter` y `Espacio`, y cierre de modales con `Escape`.
- **Foco visible:** Indicador de foco de alto contraste (`:focus-visible` azul de 3.5px) en todos los elementos interactivos.
- **No dependencia del color:** Los estados de las tareas se distinguen por texto («¡Completada!»), icono («✓») y tachado, además del color verde.
- **Sensibilidad sensorial:** Paleta TEACCH accesible de bajo impacto sensorial y volumen regulable con voz pausada.

---

## 📚 Documentación del Proyecto

- **[ESTRUCTURA.md](./ESTRUCTURA.md):** Explicación detallada de cómo está organizado el proyecto y qué función cumple cada archivo.
- **[COMPROBACIONES.md](./COMPROBACIONES.md):** Protocolo de pruebas con flujos principales, casos extremos y verificación docente a repetir tras cada cambio.
- **[Registro de Decisiones (ADR)](./docs/decisiones/):** Registro de las 5 decisiones de arquitectura tomadas (Offline-first, Licencias, Privacidad, Accesibilidad e Integración ARASAAC).

---

## 🚀 Cómo Iniciar la Aplicación

1. Haz doble clic sobre [iniciar_tablero.command](./iniciar_tablero.command) o abre directamente [index.html](./index.html) en tu navegador habitual (Google Chrome, Safari, Firefox, Edge).
2. Para usar en pizarra digital, pulsa el botón **⛶** (Pantalla Completa) en la barra superior.
