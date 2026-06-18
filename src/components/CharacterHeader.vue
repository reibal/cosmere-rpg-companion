<script setup>
import { useCharacter } from '../composables/useCharacter.js'

const { character, isEditing, enterEditMode } = useCharacter()
</script>

<template>
  <header class="character-header">
    <div class="header-content">
      <h1 class="character-name">{{ character.name || 'Sin nombre' }}</h1>
      <div class="header-meta">
        <span class="level-badge">Nv. {{ character.level }}</span>
        <button v-if="!isEditing" class="btn btn-ghost btn-sm edit-btn" @click="enterEditMode">
          ✏️
        </button>
      </div>
    </div>
    <div class="quick-stats">
      <div class="quick-stat">
        <span class="quick-stat-value">{{ character.stats.health.current }}</span>
        <span class="quick-stat-label">HP</span>
      </div>
      <div class="quick-stat">
        <span class="quick-stat-value">{{ character.stats.concentration.current }}</span>
        <span class="quick-stat-label">CON</span>
      </div>
      <div class="quick-stat">
        <span class="quick-stat-value">{{ character.stats.movement }}</span>
        <span class="quick-stat-label">Mov</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.character-header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: 0.75rem 1rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.character-name {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--accent-color);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.header-meta {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
}

.level-badge {
  font-size: 0.8rem;
  font-weight: 600;
  background: var(--bg-card);
  color: var(--text-secondary);
  padding: 0.2rem 0.5rem;
  border-radius: 1rem;
  white-space: nowrap;
}

.edit-btn {
  min-width: 32px;
  min-height: 32px;
  padding: 0;
  font-size: 1rem;
  border-radius: var(--border-radius);
}

.quick-stats {
  display: flex;
  gap: 1rem;
}

.quick-stat {
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
}

.quick-stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.quick-stat-label {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

@media (min-width: 768px) {
  .character-header {
    padding: 0.75rem 2rem;
  }
}

@media (min-width: 1024px) {
  .character-header {
    padding: 0.75rem 4rem;
  }
}
</style>
