# 📋 Lista de Comprobaciones y Pruebas • Tablero Aula PT

Este protocolo recoge las comprobaciones sistemáticas que deben realizarse tras cada cambio en la aplicación, de acuerdo con la guía de *Vibe coding responsable*.

---

## 1. Recorridos Principales (Flujos habituales)

| Nº | Recorrido | Acción a realizar | Resultado esperado |
|:---|:---|:---|:---|
| 1 | **Pronunciación individual** | Pulsar sobre cualquier pictograma del tablero. | El pictograma emite un suave sonido de clic, se añade a la tira superior y la voz pronuncia la frase en español. |
| 2 | **Tira de frase** | Tocar 2 o 3 pictogramas (ej: *Yo quiero* + *Agua*) y pulsar «🔊 Hablar frase». | La voz pronuncia la frase completa en secuencia. Al pulsar «🧹 Borrar», la tira se vacía. |
| 3 | **Filtros de categoría** | Cambiar entre *Rutinas*, *Emociones*, *Necesidades*, *Comunicación* y *Todos*. | La rejilla actualiza los pictogramas mostrados inmediatamente y el botón activo se resalta con su color TEACCH correspondiente. |
| 4 | **Apertura de horario de alumno** | Pulsar sobre la tarjeta o foto de cualquiera de los 6 alumnos en la barra derecha. | Se despliega el modal con la foto, nombre, porcentaje de progreso y la lista de tareas en formato checklist. |
| 5 | **Marcado de tareas en checklist** | Tocar una tarea pendiente. | La tarea se resalta en verde, el texto se tacha, el botón cambia a «¡Completada! ✓», suena el chime de refuerzo y la voz anuncia la tarea completada. La barra lateral actualiza el progreso (ej: *1/7*). |
| 6 | **Celebración fin de día** | Marcar todas las tareas de un alumno. | Al marcar la última tarea, suena una fanfarria alegre, la voz felicita al alumno por su nombre y la pantalla se llena de confeti festivo. La tarjeta del alumno en la barra derecha muestra la insignia «¡HECHO! ✓». |
| 7 | **Búsqueda en ARASAAC** | Abrir «➕ Añadir pictograma» o «🔎 Catálogo ARASAAC», escribir «manzana» y pulsar «Buscar». | Aparecen los pictogramas oficiales de ARASAAC con sus miniaturas. Al pulsar uno, se autocompleta el formulario. |
| 8 | **Nuevo día escolar** | Pulsar «🔄 Nuevo día» en la cabecera de la barra lateral. | Tras confirmar, todas las tareas de los 6 alumnos se desmarcan y el progreso vuelve a 0/X para empezar la jornada. |

---

## 2. Casos Extremos y Resiliencia

| Nº | Situación extrema | Prueba a realizar | Comportamiento verificado |
|:---|:---|:---|:---|
| 9 | **Sin conexión a internet (Offline)** | Desconectar el Wi-Fi o activar modo avión y recargar la aplicación. | La aplicación sigue funcionando por completo. Los pictogramas cargan sus iconos vectoriales SVG locales de respaldo sin mostrar imágenes rotas. |
| 10 | **Término sin resultados en ARASAAC** | Buscar «xyzabc999» en el buscador de ARASAAC. | Muestra un mensaje amigable explicando que no se encontraron coincidencias y ofreciendo enlace a la web de ARASAAC. |
| 11 | **Entrada manual de ID de ARASAAC** | Escribir un ID numérico conocido (ej: `32446`) y pulsar «Cargar ID». | Descarga y previsualiza de inmediato el pictograma correspondiente (colegio). |
| 12 | **Importación de archivo corrupto** | Intentar restaurar un archivo `.txt` o JSON inválido en Ajustes. | Muestra una alerta controlada de error sin colgar la aplicación ni perder los datos actuales. |
| 13 | **Nombres muy largos** | Asignar a un alumno o tarea un nombre de más de 40 caracteres. | El diseño no se desborda; el texto se trunca con puntos suspensivos en la tarjeta y se muestra completo en el modal. |

---

## 3. Accesibilidad y Manejo por Teclado (WCAG 2.1 AA)

| Nº | Criterio WCAG | Comprobación | Estado |
|:---|:---|:---|:---|
| 14 | **Operable por teclado** | Navegar con tecla `Tab` por todo el tablero. | El foco avanza de manera lógica: controles superiores -> tira de frase -> categorías -> pictogramas -> lista de 6 alumnos. |
| 15 | **Foco visible** | Observar el elemento enfocado. | Aparece un recuadro azul de alto contraste (`3.5px solid #2563EB`) con desplazamiento claro. |
| 16 | **Activación sin ratón** | Pulsar `Enter` o `Espacio` sobre un pictograma, alumno o tarea. | Se activa la misma acción que con el toque en pantalla o clic de ratón. |
| 17 | **Escape para cerrar** | Abrir cualquier modal y pulsar la tecla `Escape`. | El modal se cierra al instante regresando el foco a la aplicación. |
| 18 | **No dependencia del color** | Comprobar tareas completadas en escala de grises. | Son identificables por el texto «¡Completada!», el icono «✓» y el tachado, no únicamente por el color verde. |

---

## 4. Privacidad y Protección de Datos

| Nº | Verificación de datos | Procedimiento | Resultado |
|:---|:---|:---|:---|
| 19 | **Ausencia de telemetría** | Abrir Inspector -> pestaña *Red (Network)* y filtrar por peticiones salientes. | Cero peticiones a dominios de analítica, cookies de terceros o servidores ajenos. Solo llamadas a `api.arasaac.org` y `static.arasaac.org`. |
| 20 | **Copia de seguridad anónima** | En Ajustes, pulsar «🔒 Descargar Copia Anónima» y abrir el archivo `.json` descargado. | Los nombres figuran como `Alumno 1`, `Alumno 2`, etc., y el campo `customPhoto` está en `null`. Libre de datos personales identificables. |

---

## 5. Qué debe comprobar el Docente antes del uso en el aula

1. **Adecuación de los pictogramas:** Verificar que el vocabulario de las rutinas coincide con la terminología habitual de su aula (ej: *Asamblea* vs *Círculo*, *Almuerzo* vs *Merienda*).
2. **Volumen y síntesis de voz:** Probar los altavoces de la pizarra digital interactiva para ajustar la velocidad de pronunciación en *Ajustes* si algún alumno requiere un ritmo más pausado.
3. **Fotos de los alumnos:** Si se decide incorporar fotos reales del alumnado, recordar que se almacenan únicamente en ese navegador; si se comparte el archivo de respaldo con otros docentes o familias, usar siempre el botón de **Copia Anónima**.
