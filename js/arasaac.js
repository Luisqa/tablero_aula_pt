// SPDX-License-Identifier: AGPL-3.0-or-later
// ====================================================================
// SERVICIO DE INTEGRACIÓN CON ARASAAC (https://beta.arasaac.org)
// Conexión directa a la API oficial abierta de ARASAAC y CDN static
// ====================================================================

const ArasaacService = {
  API_BASE: 'https://api.arasaac.org/api',
  STATIC_BASE: 'https://static.arasaac.org/pictograms',
  cache: new Map(),

  // Devuelve la URL de la imagen del pictograma en alta resolución (o tamaño adaptado)
  getPictogramUrl(arasaacId, resolution = 500) {
    if (!arasaacId) return '';
    return `${this.STATIC_BASE}/${arasaacId}/${arasaacId}_${resolution}.png`;
  },

  // Busca pictogramas en español en ARASAAC
  async search(query) {
    const cleanQuery = (query || '').trim().toLowerCase();
    if (!cleanQuery) return [];

    // Verificar caché
    if (this.cache.has(cleanQuery)) {
      return this.cache.get(cleanQuery);
    }

    try {
      // 1. Intentar primero con bestsearch (los resultados más relevantes y exactos)
      const bestUrl = `${this.API_BASE}/pictograms/es/bestsearch/${encodeURIComponent(cleanQuery)}`;
      const resp = await fetch(bestUrl);
      let results = [];
      if (resp.ok) {
        results = await resp.json();
      }

      // 2. Si hay pocos resultados (menos de 6), consultar también búsqueda general para ofrecer más variantes
      if (!results || results.length < 6) {
        const generalUrl = `${this.API_BASE}/pictograms/es/search/${encodeURIComponent(cleanQuery)}`;
        const respGen = await fetch(generalUrl);
        if (respGen.ok) {
          const generalResults = await respGen.json();
          // Unir evitando duplicados
          const existingIds = new Set(results.map(r => r._id));
          for (const item of generalResults) {
            if (!existingIds.has(item._id)) {
              results.push(item);
              existingIds.add(item._id);
            }
          }
        }
      }

      // Procesar formato limpio
      const formatted = results.map(item => {
        const primaryKeyword = (item.keywords && item.keywords[0]) ? item.keywords[0].keyword : cleanQuery;
        const allKeywords = (item.keywords || []).map(k => k.keyword);
        return {
          id: item._id,
          title: primaryKeyword.charAt(0).toUpperCase() + primaryKeyword.slice(1),
          keywords: allKeywords,
          imageUrl: this.getPictogramUrl(item._id, 300),
          fullImageUrl: this.getPictogramUrl(item._id, 500),
          categories: item.categories || []
        };
      });

      this.cache.set(cleanQuery, formatted);
      return formatted;
    } catch (err) {
      console.warn('Error al buscar en la API de ARASAAC:', err);
      return [];
    }
  },

  // Extrae un ID de ARASAAC si el usuario pega una URL de beta.arasaac.org o static.arasaac.org
  parseInputForId(input) {
    if (!input) return null;
    const str = String(input).trim();

    // Si es solo número
    if (/^\d+$/.test(str)) {
      return parseInt(str, 10);
    }

    // Si es URL de ARASAAC (ej: https://beta.arasaac.org/pictograms/search/32446 o static.arasaac.org/pictograms/32446/...)
    const match = str.match(/(?:pictograms(?:\/search)?\/)(\d+)/i);
    if (match && match[1]) {
      return parseInt(match[1], 10);
    }

    return null;
  }
};
