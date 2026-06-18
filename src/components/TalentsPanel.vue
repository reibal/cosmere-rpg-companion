<script setup>
import { useCharacter } from '../composables/useCharacter.js'

const { character, isEditing, addTalent, removeTalent, confirm } = useCharacter()

const talentTypes = [
  { value: '', label: 'General' },
  { value: 'cognitive', label: 'Cognitivo' },
  { value: 'physical', label: 'Físico' },
  { value: 'spiritual', label: 'Espiritual' },
  { value: 'combat', label: 'Combate' },
]

const typeLabel = (val) => {
  const t = talentTypes.find(tt => tt.value === val)
  return t ? t.label : 'General'
}
</script>

<template>
  <div class="talents-panel">
    <div class="card-header">
      <span class="card-title">Talentos</span>
      <button v-if="isEditing" class="btn btn-primary btn-sm" @click="addTalent">+ Talento</button>
    </div>

    <div v-if="character.talents.length === 0" class="empty-state">
      <p v-if="isEditing">No tienes talentos registrados</p>
      <p v-else>Sin talentos</p>
    </div>

    <div v-else class="talents-list">
      <div v-for="(talent, index) in character.talents" :key="index" class="talent-card">
        <template v-if="!isEditing">
          <div class="talent-display">
            <div class="talent-display-name">
              {{ talent.name }}
              <span class="talent-type-badge">{{ typeLabel(talent.type) }}</span>
            </div>
            <div v-if="talent.description" class="talent-display-desc">{{ talent.description }}</div>
          </div>
        </template>
        <template v-else>
          <div class="talent-header">
            <input v-model="talent.name" placeholder="Nombre del talento" class="talent-name-input" />
            <button class="btn btn-danger btn-sm btn-remove" @click="confirm('¿Eliminar este talento?') && removeTalent(index)">✕</button>
          </div>
          <div class="talent-fields">
            <div class="field-group">
              <label class="field-label">Tipo</label>
              <select v-model="talent.type">
                <option v-for="t in talentTypes" :key="t.value" :value="t.value">{{ t.label }}</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">Descripción</label>
            <textarea v-model="talent.description" placeholder="Describe el efecto del talento" rows="2"></textarea>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.talents-panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.talents-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.talent-card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.75rem;
}

.talent-display {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.talent-display-name {
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.talent-type-badge {
  font-size: 0.6rem;
  font-weight: 600;
  background: rgba(196, 163, 90, 0.15);
  color: var(--accent-color);
  padding: 0.1rem 0.35rem;
  border-radius: 1rem;
  text-transform: uppercase;
}

.talent-display-desc {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.3;
}

.talent-header {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.talent-name-input {
  flex: 1;
  font-weight: 600;
  font-size: 0.95rem;
}

.btn-remove {
  min-width: 36px;
  min-height: 36px;
  font-size: 0.8rem;
}

.talent-fields {
  max-width: 200px;
}
</style>
