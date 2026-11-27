# 5. Integración con el catálogo oficial ARASAAC y sistema de reserva SVG

- **Fecha:** 2026-11-27
- **Estado:** Aceptada
- **Autoría:** Luisqa / Asistente IA (Antigravity)

## Contexto y problema
El usuario solicitó trabajar específicamente con los pictogramas oficiales de ARASAAC (https://beta.arasaac.org/pictograms/search). Se requiere permitir buscar entre más de 15.000 pictogramas sin obligar al usuario a descargarlos manualmente, pero garantizando que la aplicación siga funcionando si se desconecta de la red.

## Decisión
1. **API y CDN de ARASAAC:** Conectar directamente con `https://api.arasaac.org/api/pictograms/es/bestsearch/{query}` y servir imágenes desde `https://static.arasaac.org/pictograms/{id}/{id}_500.png`.
2. **Caché en cliente:** La clase `ArasaacService` almacena en memoria los resultados de búsqueda para reducir latencia y tráfico.
3. **Reserva offline por SVG:** Cada pictograma predeterminado mantiene un identificador vectorial `iconId`. Si la imagen de ARASAAC falla al cargar (evento `onerror` de la etiqueta `<img>`), se inyecta automáticamente el SVG vectorial local correspondiente sin romper la interfaz.
4. **Atribución de licencia:** Se incluye la atribución explícita exigida por la licencia Creative Commons BY-NC-SA del Gobierno de Aragón.

## Comprobación
Prueba de consulta con CORS a `api.arasaac.org` y verificación de fallback al desconectar la red.
