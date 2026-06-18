# TTRPG Companion — Stormlight Archive

Hoja de personaje mobile-first para el RPG de *The Stormlight Archive*, pensada para usar durante partidas presenciales. Sin backend, sin registro, todo se guarda en localStorage.

## Funcionalidades

- **Estadísticas**: atributos (Físico, Cognitivo, Espiritual), barras de Salud y Concentración con botones +/− y debounce de 2s, datos secundarios (movimiento, dado de recuperación, alcance sensorial)
- **Habilidades**: 17 habilidades con Grados y Talento, total calculado automáticamente (Atributo + Grados + Talento)
- **Combate**: barras de Salud/Concentración, armas con modificador (Arm. Ligero/Pesado), talentos, tabla de acciones de combate con indicadores de coste (▶ ▷ ↩)
- **Inventario**: monedas (Marcos) y lista de objetos
- **Trasfondo**: Propósito, Obstáculo y metas con barra de progreso segmentada (3 partes, estilo estrella)
- **Registro de cambios**: historial con marcas de tiempo de cambios en Salud y Concentración
- **Modo edición**: editor de personaje completo con confirmación al guardar/cancelar; activación por botón ✏️ en la cabecera
- **Persistencia**: guardado automático en localStorage al hacer cambios
- **Tema oscuro**: interfaz oscura con acentos dorados, optimizada para móvil

## Uso

```bash
npm install
npm run dev
```

Para construir para producción:

```bash
npm run build
```

## Tecnologías

- Vue 3 (Composition API, `<script setup>`)
- Vite
- CSS (dark theme, mobile-first responsive)
- localStorage

## Estructura

```
src/
├── App.vue                  # Layout principal, tabs, modo edición
├── main.js                  # Punto de entrada
├── style.css                # Variables y estilos globales
├── data/
│   └── characterSchema.js   # Esquema del personaje, constantes
├── composables/
│   ├── useCharacter.js      # Estado reactivo, persistencia, edición
│   └── useChangeLog.js      # Registro de cambios
└── components/
    ├── CharacterHeader.vue  # Cabecera sticky con nombre, nivel, stats
    ├── StatsPanel.vue       # Atributos, salud, concentración, stats secundarios
    ├── SkillsPanel.vue      # Lista de habilidades con grados/talento
    ├── CombatPanel.vue      # Combate: stats, armas, talentos, acciones
    ├── WeaponsPanel.vue     # Armas con pericias y modificador
    ├── TalentsPanel.vue     # Lista de talentos
    ├── InventoryPanel.vue   # Inventario: marcos y objetos
    ├── BackgroundPanel.vue  # Trasfondo: propósito, obstáculo, metas
    ├── CharacterManager.vue # Editor de nombre/nivel/stats base
    └── ChangeLog.vue        # Historial de cambios
```
