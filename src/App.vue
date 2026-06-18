<script setup>
import { ref } from 'vue'
import { useCharacter } from './composables/useCharacter.js'
import CharacterHeader from './components/CharacterHeader.vue'
import StatsPanel from './components/StatsPanel.vue'
import SkillsPanel from './components/SkillsPanel.vue'
import CombatPanel from './components/CombatPanel.vue'
import BackgroundPanel from './components/BackgroundPanel.vue'
import InventoryPanel from './components/InventoryPanel.vue'
import ChangeLog from './components/ChangeLog.vue'
import CharacterManager from './components/CharacterManager.vue'

const { isEditing, saveChanges, cancelEdit } = useCharacter()
const activeTab = ref('stats')

const tabs = [
  { id: 'stats', label: 'Stats', icon: '&#9829;' },
  { id: 'skills', label: 'Habilidades', icon: '&#9733;' },
  { id: 'combat', label: 'Combate', icon: '&#9876;' },
  { id: 'background', label: 'Trasfondo', icon: '&#9998;' },
  { id: 'more', label: 'M\u00E1s', icon: '&#8943;' },
]
</script>

<template>
  <div class="app-container">
    <div v-if="isEditing" class="edit-bar">
      <span class="edit-bar-label">Modo edición</span>
      <div class="edit-bar-actions">
        <button class="btn btn-ghost btn-sm" @click="cancelEdit">Cancelar</button>
        <button class="btn btn-primary btn-sm" @click="saveChanges">Guardar cambios</button>
      </div>
    </div>
    <CharacterHeader />
    <main class="main-content">
      <StatsPanel v-if="activeTab === 'stats'" />
      <SkillsPanel v-if="activeTab === 'skills'" />
      <CombatPanel v-if="activeTab === 'combat'" />
      <BackgroundPanel v-if="activeTab === 'background'" />
      <div v-if="activeTab === 'more'" class="tab-stack">
        <InventoryPanel />
        <CharacterManager />
        <ChangeLog />
      </div>
    </main>
    <nav class="bottom-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['tab-btn', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        <span class="tab-icon" v-html="tab.icon"></span>
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.app-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
}

.main-content {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 1rem;
  padding-bottom: calc(4rem + env(safe-area-inset-bottom, 0.5rem));
}

.tab-stack {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.bottom-tabs {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 0.4rem 0;
  padding-bottom: env(safe-area-inset-bottom, 0.4rem);
  z-index: 100;
}

.tab-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.4rem 0.25rem;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.tab-btn.active {
  color: var(--accent-color);
}

.tab-icon {
  font-size: 1.35rem;
  line-height: 1;
}

.tab-label {
  font-size: 0.7rem;
  font-weight: 500;
}

.edit-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--accent-color);
  color: #0f1118;
  font-size: 0.85rem;
  font-weight: 600;
}

.edit-bar-label {
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.edit-bar-actions {
  display: flex;
  gap: 0.5rem;
}

.edit-bar-actions .btn-ghost {
  border-color: rgba(15, 17, 24, 0.3);
  color: #0f1118;
}

.edit-bar-actions .btn-primary {
  background: #0f1118;
  color: var(--accent-color);
}

@media (min-width: 768px) {
  .main-content {
    padding: 1.5rem;
    padding-bottom: calc(4rem + env(safe-area-inset-bottom, 0.5rem));
  }
}

@media (min-width: 1024px) {
  .main-content {
    padding: 2rem 4rem;
    padding-bottom: calc(4rem + env(safe-area-inset-bottom, 0.5rem));
  }
}
</style>
