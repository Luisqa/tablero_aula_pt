// SPDX-License-Identifier: AGPL-3.0-or-later
// Librería de pictogramas vectoriales SVG de alta definición (estilo SAAC / ARASAAC)
// Completamente autocontenida y offline para pizarra digital interactiva

const SVG_ICONS = {
  // --- EMOCIONES ---
  'feliz': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#FEE140" stroke="#F39C12" stroke-width="4"/>
    <circle cx="35" cy="40" r="6" fill="#2C3E50"/>
    <circle cx="65" cy="40" r="6" fill="#2C3E50"/>
    <path d="M 30 58 Q 50 82 70 58" fill="none" stroke="#2C3E50" stroke-width="5" stroke-linecap="round"/>
    <circle cx="26" cy="52" r="5" fill="#FA8072" opacity="0.6"/>
    <circle cx="74" cy="52" r="5" fill="#FA8072" opacity="0.6"/>
  </svg>`,

  'triste': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#A0C4FF" stroke="#3A86FF" stroke-width="4"/>
    <circle cx="35" cy="44" r="5" fill="#1D3557"/>
    <circle cx="65" cy="44" r="5" fill="#1D3557"/>
    <path d="M 28 36 Q 35 32 42 36" fill="none" stroke="#1D3557" stroke-width="3" stroke-linecap="round"/>
    <path d="M 58 36 Q 65 32 72 36" fill="none" stroke="#1D3557" stroke-width="3" stroke-linecap="round"/>
    <path d="M 32 72 Q 50 54 68 72" fill="none" stroke="#1D3557" stroke-width="5" stroke-linecap="round"/>
    <path d="M 68 50 C 66 58 74 62 72 65 C 70 62 67 58 68 50 Z" fill="#00B4D8"/>
  </svg>`,

  'enfadado': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#FF8A8A" stroke="#E63946" stroke-width="4"/>
    <path d="M 26 34 L 44 42" stroke="#4A0E17" stroke-width="5" stroke-linecap="round"/>
    <path d="M 74 34 L 56 42" stroke="#4A0E17" stroke-width="5" stroke-linecap="round"/>
    <circle cx="36" cy="48" r="5" fill="#4A0E17"/>
    <circle cx="64" cy="48" r="5" fill="#4A0E17"/>
    <path d="M 34 72 Q 50 60 66 72" fill="none" stroke="#4A0E17" stroke-width="6" stroke-linecap="round"/>
  </svg>`,

  'tranquilo': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#C7F9CC" stroke="#57CC99" stroke-width="4"/>
    <path d="M 28 42 Q 35 48 42 42" fill="none" stroke="#22577A" stroke-width="4" stroke-linecap="round"/>
    <path d="M 58 42 Q 65 48 72 42" fill="none" stroke="#22577A" stroke-width="4" stroke-linecap="round"/>
    <path d="M 36 62 Q 50 72 64 62" fill="none" stroke="#22577A" stroke-width="4" stroke-linecap="round"/>
    <circle cx="28" cy="56" r="4" fill="#80ED99" opacity="0.7"/>
    <circle cx="72" cy="56" r="4" fill="#80ED99" opacity="0.7"/>
  </svg>`,

  'asustado': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#D8BBFF" stroke="#7B2CBF" stroke-width="4"/>
    <circle cx="34" cy="40" r="8" fill="#FFF" stroke="#240046" stroke-width="3"/>
    <circle cx="66" cy="40" r="8" fill="#FFF" stroke="#240046" stroke-width="3"/>
    <circle cx="34" cy="40" r="3" fill="#240046"/>
    <circle cx="66" cy="40" r="3" fill="#240046"/>
    <path d="M 26 28 L 40 32" stroke="#240046" stroke-width="3" stroke-linecap="round"/>
    <path d="M 74 28 L 60 32" stroke="#240046" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="68" rx="10" ry="14" fill="#240046"/>
  </svg>`,

  'cansado': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#E2E8F0" stroke="#94A3B8" stroke-width="4"/>
    <path d="M 28 44 L 42 44" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <path d="M 58 44 L 72 44" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="50" cy="65" rx="8" ry="10" fill="#334155"/>
    <text x="66" y="32" font-size="16" font-weight="bold" fill="#64748B">Z</text>
    <text x="76" y="24" font-size="12" font-weight="bold" fill="#94A3B8">z</text>
  </svg>`,

  'nervioso': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#FFF3BF" stroke="#FAB005" stroke-width="4"/>
    <circle cx="34" cy="42" r="6" fill="#333"/>
    <circle cx="66" cy="42" r="6" fill="#333"/>
    <path d="M 30 68 Q 38 62 46 68 T 62 68 T 72 68" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/>
    <path d="M 74 38 Q 80 44 76 50" fill="none" stroke="#228BE6" stroke-width="3"/>
    <path d="M 26 38 Q 20 44 24 50" fill="none" stroke="#228BE6" stroke-width="3"/>
  </svg>`,

  'sorprendido': `<svg viewBox="0 0 100 100" class="picto-svg">
    <circle cx="50" cy="50" r="44" fill="#FFDEEB" stroke="#F783AC" stroke-width="4"/>
    <circle cx="34" cy="38" r="7" fill="#333"/>
    <circle cx="66" cy="38" r="7" fill="#333"/>
    <path d="M 28 26 Q 34 20 40 26" fill="none" stroke="#333" stroke-width="3"/>
    <path d="M 60 26 Q 66 20 72 26" fill="none" stroke="#333" stroke-width="3"/>
    <ellipse cx="50" cy="66" rx="11" ry="15" fill="#333"/>
  </svg>`,

  // --- RUTINAS ---
  'saludo': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF4E6" stroke="#FD7E14" stroke-width="3"/>
    <circle cx="36" cy="38" r="16" fill="#FFD8A8" stroke="#E8590C" stroke-width="3"/>
    <path d="M 30 35 A 2 2 0 1 1 30 36" stroke="#495057" stroke-width="3"/>
    <path d="M 42 35 A 2 2 0 1 1 42 36" stroke="#495057" stroke-width="3"/>
    <path d="M 31 43 Q 36 49 41 43" stroke="#495057" stroke-width="2.5" fill="none"/>
    <path d="M 20 78 C 20 58 52 58 52 78" fill="#4DABF7" stroke="#1971C2" stroke-width="3"/>
    <path d="M 52 52 Q 68 28 76 34 Q 84 40 68 62" fill="#FFD8A8" stroke="#E8590C" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 72 22 L 72 16 M 80 26 L 86 22 M 62 26 L 58 20" stroke="#FD7E14" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  'asamblea': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#EBFBEE" stroke="#40C057" stroke-width="3"/>
    <circle cx="50" cy="50" r="28" fill="#D3F9D8" stroke="#2F9E44" stroke-width="3" stroke-dasharray="6,4"/>
    <circle cx="50" cy="18" r="8" fill="#FFD43B" stroke="#F08C00" stroke-width="2.5"/>
    <circle cx="80" cy="46" r="8" fill="#74C0FC" stroke="#1C7ED6" stroke-width="2.5"/>
    <circle cx="68" cy="78" r="8" fill="#FFA8A8" stroke="#E03131" stroke-width="2.5"/>
    <circle cx="32" cy="78" r="8" fill="#B197FC" stroke="#7048E8" stroke-width="2.5"/>
    <circle cx="20" cy="46" r="8" fill="#69DB7C" stroke="#2B8A3E" stroke-width="2.5"/>
  </svg>`,

  'trabajo': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F8F9FA" stroke="#495057" stroke-width="3"/>
    <rect x="18" y="52" width="64" height="10" rx="3" fill="#CED4DA" stroke="#343A40" stroke-width="3"/>
    <line x1="28" y1="62" x2="24" y2="84" stroke="#343A40" stroke-width="4" stroke-linecap="round"/>
    <line x1="72" y1="62" x2="76" y2="84" stroke="#343A40" stroke-width="4" stroke-linecap="round"/>
    <rect x="36" y="24" width="28" height="28" rx="3" fill="#FFF" stroke="#343A40" stroke-width="2.5"/>
    <line x1="42" y1="32" x2="58" y2="32" stroke="#495057" stroke-width="2" stroke-linecap="round"/>
    <line x1="42" y1="38" x2="58" y2="38" stroke="#495057" stroke-width="2" stroke-linecap="round"/>
    <line x1="42" y1="44" x2="52" y2="44" stroke="#495057" stroke-width="2" stroke-linecap="round"/>
    <path d="M 64 16 L 72 24 L 54 42 L 46 42 L 46 34 Z" fill="#FFD43B" stroke="#E67700" stroke-width="2"/>
  </svg>`,

  'almuerzo': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF9DB" stroke="#F59F00" stroke-width="3"/>
    <circle cx="50" cy="52" r="30" fill="#FFF" stroke="#ADB5BD" stroke-width="3"/>
    <circle cx="50" cy="52" r="22" fill="#FFE8CC" stroke="#FF922B" stroke-width="2"/>
    <path d="M 40 46 C 46 38 54 38 60 46 C 60 56 40 56 40 46 Z" fill="#51CF66" stroke="#2B8A3E" stroke-width="2"/>
    <circle cx="50" cy="54" r="5" fill="#FF6B6B"/>
    <path d="M 12 36 L 12 68 M 8 36 L 16 36" stroke="#868E96" stroke-width="3" stroke-linecap="round"/>
    <path d="M 88 36 L 88 68 M 84 36 Q 88 44 92 36" stroke="#868E96" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  'recreo': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E7F5FF" stroke="#339AF0" stroke-width="3"/>
    <circle cx="48" cy="48" r="26" fill="#FF6B6B" stroke="#C92A2A" stroke-width="3"/>
    <path d="M 28 34 Q 48 48 68 34" fill="none" stroke="#FFF" stroke-width="3"/>
    <path d="M 28 62 Q 48 48 68 62" fill="none" stroke="#FFF" stroke-width="3"/>
    <circle cx="78" cy="22" r="10" fill="#FFD43B" stroke="#F59F00" stroke-width="2.5"/>
    <line x1="78" y1="8" x2="78" y2="4" stroke="#F59F00" stroke-width="3" stroke-linecap="round"/>
    <line x1="90" y1="16" x2="94" y2="14" stroke="#F59F00" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  'relajacion': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F3F0FF" stroke="#845EF7" stroke-width="3"/>
    <path d="M 20 66 Q 50 38 80 66" fill="#D0BFFF" stroke="#7048E8" stroke-width="3"/>
    <circle cx="50" cy="38" r="12" fill="#E599F7" stroke="#AE3EC9" stroke-width="2"/>
    <path d="M 50 20 L 50 26 M 34 26 L 38 30 M 66 26 L 62 30" stroke="#9775FA" stroke-width="3" stroke-linecap="round"/>
    <path d="M 28 78 Q 50 72 72 78" stroke="#5C7CFA" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  'logopedia': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E8F9FF" stroke="#0CA678" stroke-width="3"/>
    <circle cx="40" cy="50" r="24" fill="#FFD8A8" stroke="#D9480F" stroke-width="3"/>
    <ellipse cx="40" cy="56" rx="9" ry="6" fill="#C92A2A"/>
    <path d="M 35 44 A 2 2 0 1 1 35 45" stroke="#333" stroke-width="2.5"/>
    <path d="M 58 38 Q 66 48 58 58" fill="none" stroke="#228BE6" stroke-width="4" stroke-linecap="round"/>
    <path d="M 68 30 Q 80 48 68 66" fill="none" stroke="#228BE6" stroke-width="4" stroke-linecap="round"/>
    <path d="M 78 22 Q 94 48 78 74" fill="none" stroke="#228BE6" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  'lavarse-manos': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E3FAFC" stroke="#15AABF" stroke-width="3"/>
    <path d="M 38 20 C 38 14 50 14 50 20 L 50 32 L 38 32 Z" fill="#868E96" stroke="#495057" stroke-width="2.5"/>
    <path d="M 44 32 C 44 42 41 46 44 48 C 47 46 44 42 44 32" fill="#4DABF7"/>
    <path d="M 26 62 Q 38 52 50 62 Q 62 52 74 62 L 70 80 L 30 80 Z" fill="#FFE8CC" stroke="#E8590C" stroke-width="3"/>
    <circle cx="36" cy="46" r="5" fill="#A5D8FF" opacity="0.8"/>
    <circle cx="62" cy="44" r="4" fill="#A5D8FF" opacity="0.8"/>
    <circle cx="50" cy="40" r="3" fill="#A5D8FF" opacity="0.8"/>
  </svg>`,

  'recoger': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF3BF" stroke="#FAB005" stroke-width="3"/>
    <rect x="22" y="44" width="56" height="42" rx="4" fill="#FFE066" stroke="#E67700" stroke-width="3"/>
    <path d="M 34 44 L 34 32 L 66 32 L 66 44" fill="none" stroke="#E67700" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="38" cy="64" r="8" fill="#FF6B6B"/>
    <rect x="52" y="56" width="16" height="16" fill="#4DABF7"/>
    <path d="M 50 14 L 50 26 M 44 20 L 50 26 L 56 20" stroke="#E67700" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  'cuento': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F8F0FC" stroke="#BE4BDB" stroke-width="3"/>
    <path d="M 50 30 C 40 22 22 24 16 28 L 16 72 C 22 68 40 66 50 74 C 60 66 78 68 84 72 L 84 28 C 78 24 60 22 50 30 Z" fill="#FFF" stroke="#862E9C" stroke-width="3"/>
    <line x1="50" y1="30" x2="50" y2="74" stroke="#862E9C" stroke-width="3"/>
    <circle cx="32" cy="44" r="6" fill="#FFD43B"/>
    <line x1="24" y1="58" x2="42" y2="58" stroke="#ADB5BD" stroke-width="2"/>
    <line x1="58" y1="42" x2="76" y2="42" stroke="#ADB5BD" stroke-width="2"/>
    <line x1="58" y1="50" x2="76" y2="50" stroke="#ADB5BD" stroke-width="2"/>
    <line x1="58" y1="58" x2="70" y2="58" stroke="#ADB5BD" stroke-width="2"/>
  </svg>`,

  'musica': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF0F6" stroke="#F06595" stroke-width="3"/>
    <circle cx="34" cy="68" r="10" fill="#E64980"/>
    <circle cx="68" cy="56" r="10" fill="#E64980"/>
    <path d="M 44 68 L 44 26 L 78 16 L 78 56" fill="none" stroke="#C2255C" stroke-width="5" stroke-linejoin="round"/>
    <line x1="44" y1="36" x2="78" y2="26" stroke="#C2255C" stroke-width="4"/>
  </svg>`,

  'casa': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF4E6" stroke="#FF922B" stroke-width="3"/>
    <path d="M 16 46 L 50 18 L 84 46" fill="none" stroke="#D9480F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="26" y="44" width="48" height="42" fill="#FFE8CC" stroke="#D9480F" stroke-width="3"/>
    <rect x="42" y="58" width="16" height="28" fill="#FF6B6B" stroke="#C92A2A" stroke-width="2.5"/>
    <circle cx="53" cy="72" r="2" fill="#FFF"/>
  </svg>`,

  // --- NECESIDADES FÍSICAS ---
  'agua': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E7F5FF" stroke="#339AF0" stroke-width="3"/>
    <path d="M 28 26 L 34 82 L 66 82 L 72 26 Z" fill="#FFF" stroke="#1971C2" stroke-width="3"/>
    <path d="M 31 46 Q 50 40 69 46 L 66 82 L 34 82 Z" fill="#74C0FC" opacity="0.8"/>
    <path d="M 50 12 C 45 20 55 24 50 28 C 45 24 55 20 50 12 Z" fill="#339AF0"/>
  </svg>`,

  'bano': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F1F3F5" stroke="#495057" stroke-width="3"/>
    <rect x="22" y="24" width="22" height="34" rx="4" fill="#FFF" stroke="#495057" stroke-width="3"/>
    <path d="M 32 58 L 32 80 L 46 80 L 46 72" stroke="#495057" stroke-width="3" fill="none"/>
    <path d="M 36 50 C 44 50 68 50 74 50 C 78 66 64 74 44 74 L 40 74" fill="#FFF" stroke="#495057" stroke-width="3"/>
    <path d="M 44 38 Q 66 36 70 48" stroke="#495057" stroke-width="3" fill="none"/>
    <circle cx="28" cy="32" r="3" fill="#868E96"/>
  </svg>`,

  'hambre': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF9DB" stroke="#F59F00" stroke-width="3"/>
    <circle cx="50" cy="50" r="32" fill="#FFD8A8" stroke="#E8590C" stroke-width="3"/>
    <path d="M 34 38 C 34 34 40 34 40 38" stroke="#495057" stroke-width="3"/>
    <path d="M 60 38 C 60 34 66 34 66 38" stroke="#495057" stroke-width="3"/>
    <path d="M 36 60 Q 50 78 64 60 Z" fill="#C92A2A" stroke="#495057" stroke-width="3"/>
    <path d="M 46 68 Q 50 74 54 68" stroke="#FFF" stroke-width="2.5" fill="none"/>
    <path d="M 72 20 Q 82 28 78 38" stroke="#F59F00" stroke-width="3" stroke-linecap="round" fill="none"/>
  </svg>`,

  'dolor': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF5F5" stroke="#FF6B6B" stroke-width="3"/>
    <circle cx="50" cy="50" r="28" fill="#FFD8A8" stroke="#E03131" stroke-width="3"/>
    <path d="M 36 42 L 44 46 M 44 42 L 36 46" stroke="#C92A2A" stroke-width="3" stroke-linecap="round"/>
    <path d="M 56 42 L 64 46 M 64 42 L 56 46" stroke="#C92A2A" stroke-width="3" stroke-linecap="round"/>
    <path d="M 38 68 Q 50 54 62 68" fill="none" stroke="#C92A2A" stroke-width="4" stroke-linecap="round"/>
    <path d="M 50 10 L 53 22 L 64 16 L 58 26 L 70 30 L 58 35 L 50 30 L 42 35 L 30 30 L 42 26 L 36 16 L 47 22 Z" fill="#FFE066" stroke="#F59F00" stroke-width="2"/>
  </svg>`,

  'ayuda': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E8F7FF" stroke="#1C7ED6" stroke-width="3"/>
    <path d="M 34 76 L 34 50 C 34 44 42 44 42 50 L 42 66" fill="#FFD8A8" stroke="#D9480F" stroke-width="3"/>
    <path d="M 66 76 L 66 40 C 66 32 54 32 54 40 L 54 66" fill="#FFC078" stroke="#D9480F" stroke-width="3"/>
    <path d="M 40 40 L 40 24 C 40 18 50 18 50 24 L 50 46" fill="#FFD8A8" stroke="#D9480F" stroke-width="3"/>
    <text x="50" y="86" text-anchor="middle" font-size="12" font-weight="900" fill="#1C7ED6">SOS</text>
  </svg>`,

  'descanso': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F3F0FF" stroke="#7950F2" stroke-width="3"/>
    <rect x="18" y="48" width="64" height="26" rx="6" fill="#D0BFFF" stroke="#5F3DC4" stroke-width="3"/>
    <rect x="18" y="38" width="18" height="24" rx="4" fill="#B197FC" stroke="#5F3DC4" stroke-width="3"/>
    <circle cx="36" cy="32" r="10" fill="#FFD8A8" stroke="#D9480F" stroke-width="2.5"/>
    <path d="M 32 32 L 36 32" stroke="#333" stroke-width="2"/>
    <path d="M 60 22 L 68 22 L 60 30 L 68 30" stroke="#7950F2" stroke-width="2.5" fill="none"/>
    <path d="M 72 14 L 78 14 L 72 20 L 78 20" stroke="#9775FA" stroke-width="2" fill="none"/>
  </svg>`,

  'ruido': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF5F5" stroke="#FA5252" stroke-width="3"/>
    <circle cx="50" cy="52" r="22" fill="#FFD8A8" stroke="#D9480F" stroke-width="3"/>
    <path d="M 42 46 L 46 48 M 46 46 L 42 48" stroke="#333" stroke-width="2"/>
    <path d="M 54 46 L 58 48 M 58 46 L 54 48" stroke="#333" stroke-width="2"/>
    <path d="M 44 62 Q 50 56 56 62" stroke="#C92A2A" stroke-width="3" fill="none"/>
    <path d="M 24 50 C 24 38 28 32 30 52 C 28 62 24 58 24 50 Z" fill="#FA5252" stroke="#C92A2A" stroke-width="2"/>
    <path d="M 76 50 C 76 38 72 32 70 52 C 72 62 76 58 76 50 Z" fill="#FA5252" stroke="#C92A2A" stroke-width="2"/>
    <path d="M 30 36 C 36 22 64 22 70 36" stroke="#495057" stroke-width="4" fill="none"/>
    <line x1="14" y1="34" x2="20" y2="40" stroke="#FA5252" stroke-width="3"/>
    <line x1="86" y1="34" x2="80" y2="40" stroke="#FA5252" stroke-width="3"/>
  </svg>`,

  'frio': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E7F5FF" stroke="#228BE6" stroke-width="3"/>
    <circle cx="50" cy="50" r="24" fill="#A5D8FF" stroke="#1864AB" stroke-width="3"/>
    <path d="M 40 44 L 44 44 M 56 44 L 60 44" stroke="#1864AB" stroke-width="3" stroke-linecap="round"/>
    <path d="M 42 60 Q 46 56 50 60 Q 54 64 58 60" stroke="#1864AB" stroke-width="3" fill="none"/>
    <path d="M 30 76 Q 50 68 70 76 L 70 86 L 30 86 Z" fill="#4DABF7" stroke="#1864AB" stroke-width="2.5"/>
    <line x1="50" y1="12" x2="50" y2="24" stroke="#1864AB" stroke-width="3"/>
    <line x1="44" y1="16" x2="56" y2="20" stroke="#1864AB" stroke-width="2"/>
  </svg>`,

  'calor': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF4E6" stroke="#FD7E14" stroke-width="3"/>
    <circle cx="50" cy="50" r="24" fill="#FFC9C9" stroke="#E03131" stroke-width="3"/>
    <path d="M 40 46 L 44 48 M 60 46 L 56 48" stroke="#495057" stroke-width="3" stroke-linecap="round"/>
    <path d="M 44 64 Q 50 58 56 64" stroke="#C92A2A" stroke-width="3" fill="none"/>
    <circle cx="70" cy="38" r="4" fill="#339AF0"/>
    <circle cx="78" cy="20" r="14" fill="#FFD43B" stroke="#F76707" stroke-width="3"/>
    <line x1="78" y1="2" x2="78" y2="6" stroke="#F76707" stroke-width="3"/>
    <line x1="94" y1="20" x2="90" y2="20" stroke="#F76707" stroke-width="3"/>
  </svg>`,

  // --- FRASES Y COMUNICADORES ---
  'quiero': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF9DB" stroke="#FAB005" stroke-width="3"/>
    <circle cx="50" cy="34" r="14" fill="#FFD8A8" stroke="#E8590C" stroke-width="2.5"/>
    <path d="M 28 80 C 28 58 44 54 50 54 C 56 54 72 58 72 80" fill="#4DABF7" stroke="#1971C2" stroke-width="3"/>
    <path d="M 50 64 L 74 54 L 80 62 L 56 72 Z" fill="#FFD8A8" stroke="#E8590C" stroke-width="2.5"/>
    <circle cx="82" cy="46" r="6" fill="#FF6B6B"/>
  </svg>`,

  'si': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#EBFBEE" stroke="#40C057" stroke-width="3"/>
    <circle cx="50" cy="50" r="32" fill="#51CF66"/>
    <path d="M 34 50 L 46 62 L 68 38" fill="none" stroke="#FFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  'no': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#FFF5F5" stroke="#FA5252" stroke-width="3"/>
    <circle cx="50" cy="50" r="32" fill="#FF6B6B"/>
    <line x1="36" y1="36" x2="64" y2="64" stroke="#FFF" stroke-width="8" stroke-linecap="round"/>
    <line x1="64" y1="36" x2="36" y2="64" stroke="#FFF" stroke-width="8" stroke-linecap="round"/>
  </svg>`,

  'mas': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#E8F7FF" stroke="#339AF0" stroke-width="3"/>
    <circle cx="50" cy="50" r="32" fill="#339AF0"/>
    <line x1="50" y1="30" x2="50" y2="70" stroke="#FFF" stroke-width="8" stroke-linecap="round"/>
    <line x1="30" y1="50" x2="70" y2="50" stroke="#FFF" stroke-width="8" stroke-linecap="round"/>
  </svg>`,

  'terminado': `<svg viewBox="0 0 100 100" class="picto-svg">
    <rect x="6" y="6" width="88" height="88" rx="16" fill="#F8F9FA" stroke="#495057" stroke-width="3"/>
    <circle cx="50" cy="50" r="34" fill="#868E96"/>
    <path d="M 34 50 L 46 62 L 68 38" fill="none" stroke="#FFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 24 24 L 76 76" stroke="#FF6B6B" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // --- AVATARES ALUMNOS ---
  'avatar-1': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#E3FAFC" stroke="#15AABF" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#FFD8A8"/>
    <path d="M 28 36 C 28 20 72 20 72 36 C 72 24 28 24 28 36 Z" fill="#845EC2"/>
    <circle cx="42" cy="44" r="3" fill="#2C3E50"/>
    <circle cx="58" cy="44" r="3" fill="#2C3E50"/>
    <path d="M 44 54 Q 50 58 56 54" stroke="#2C3E50" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#20C997"/>
  </svg>`,

  'avatar-2': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#FFF0F6" stroke="#F06595" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#FFE8CC"/>
    <path d="M 26 40 C 26 22 74 22 74 40 C 78 52 70 60 70 60 C 70 60 66 36 66 36 C 66 36 34 36 34 36 C 34 36 30 60 30 60 C 30 60 22 52 26 40 Z" fill="#D9480F"/>
    <circle cx="42" cy="44" r="3" fill="#2C3E50"/>
    <circle cx="58" cy="44" r="3" fill="#2C3E50"/>
    <path d="M 44 54 Q 50 60 56 54" stroke="#C92A2A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#FF922B"/>
  </svg>`,

  'avatar-3': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#F4FCE3" stroke="#82C91E" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#E9D8A6"/>
    <path d="M 28 32 C 32 18 68 18 72 32 Z" fill="#495057"/>
    <rect x="34" y="38" width="14" height="10" rx="3" fill="none" stroke="#228BE6" stroke-width="2.5"/>
    <rect x="52" y="38" width="14" height="10" rx="3" fill="none" stroke="#228BE6" stroke-width="2.5"/>
    <line x1="48" y1="43" x2="52" y2="43" stroke="#228BE6" stroke-width="2"/>
    <circle cx="41" cy="43" r="2.5" fill="#2C3E50"/>
    <circle cx="59" cy="43" r="2.5" fill="#2C3E50"/>
    <path d="M 45 54 Q 50 58 55 54" stroke="#2C3E50" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#4DABF7"/>
  </svg>`,

  'avatar-4': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#FFF9DB" stroke="#FAB005" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#FFD8A8"/>
    <path d="M 26 36 C 26 18 74 18 74 36 C 76 46 72 52 72 52 L 28 52 C 28 52 24 46 26 36 Z" fill="#F59F00"/>
    <circle cx="26" cy="30" r="7" fill="#F59F00"/>
    <circle cx="74" cy="30" r="7" fill="#F59F00"/>
    <circle cx="42" cy="44" r="3" fill="#2C3E50"/>
    <circle cx="58" cy="44" r="3" fill="#2C3E50"/>
    <path d="M 44 54 Q 50 59 56 54" stroke="#C92A2A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#AE3EC9"/>
  </svg>`,

  'avatar-5': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#E8F7FF" stroke="#339AF0" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#DDB892"/>
    <path d="M 30 32 C 34 22 66 22 70 32 Z" fill="#343A40"/>
    <circle cx="42" cy="44" r="3" fill="#2C3E50"/>
    <circle cx="58" cy="44" r="3" fill="#2C3E50"/>
    <path d="M 44 54 Q 50 58 56 54" stroke="#2C3E50" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#FA5252"/>
  </svg>`,

  'avatar-6': `<svg viewBox="0 0 100 100" class="student-avatar-svg">
    <circle cx="50" cy="50" r="46" fill="#F3F0FF" stroke="#7950F2" stroke-width="3"/>
    <circle cx="50" cy="44" r="22" fill="#FFE8CC"/>
    <path d="M 26 36 C 26 20 74 20 74 36 C 74 48 70 54 70 54 L 30 54 Z" fill="#845EC2"/>
    <circle cx="42" cy="44" r="3" fill="#2C3E50"/>
    <circle cx="58" cy="44" r="3" fill="#2C3E50"/>
    <path d="M 44 54 Q 50 59 56 54" stroke="#C92A2A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M 24 88 C 24 70 40 66 50 66 C 60 66 76 70 76 88 Z" fill="#FCC419"/>
  </svg>`
};

// Función para obtener imagen (ARASAAC oficial, imagen subida o SVG vectorial de respaldo)
function getIconHtml(iconId, customImage, arasaacId) {
  // 1. Si tiene ID de ARASAAC oficial
  if (arasaacId) {
    const arasaacUrl = `https://static.arasaac.org/pictograms/${arasaacId}/${arasaacId}_500.png`;
    const fallbackSvg = (iconId && SVG_ICONS[iconId]) ? iconId : 'trabajo';
    return `<img src="${arasaacUrl}" alt="${iconId || arasaacId}" class="picto-img arasaac-picto" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML=SVG_ICONS['${fallbackSvg}'];" />`;
  }

  // 2. Si tiene imagen personalizada subida por el usuario o data URL
  if (customImage && (customImage.startsWith('data:') || customImage.startsWith('http') || customImage.startsWith('./'))) {
    const fallbackSvg = (iconId && SVG_ICONS[iconId]) ? iconId : 'trabajo';
    return `<img src="${customImage}" alt="${iconId || 'pictograma'}" class="picto-img" loading="lazy" onerror="this.onerror=null; this.parentElement.innerHTML=SVG_ICONS['${fallbackSvg}'];" />`;
  }

  // 3. Fallback a gráfico vectorial SVG de respaldo
  return SVG_ICONS[iconId] || SVG_ICONS['trabajo'];
}
