<script setup>
import { computed } from 'vue'
import { useCharacter } from '../composables/useCharacter.js'
import { SKILLS, DAMAGE_TYPES, PERICIAS } from '../data/characterSchema.js'

const { character, isEditing, addWeapon, removeWeapon, confirm } = useCharacter()

const modValues = computed(() => {
  return character.value.weapons.map((weapon) => {
    const getModValue = (skillKey) => {
      const skillInfo = SKILLS.find(s => s.key === skillKey)
      if (!skillInfo) return 0
      const attrValue = character.value.attributes[skillInfo.attr] || 0
      const base = character.value.skills[skillKey] || 0
      const talentBonus = character.value.skillBonuses[skillKey] || 0
      return attrValue + base + talentBonus
    }
    return {
      modifierValue: getModValue(weapon.modifier),
      ligeroVal: getModValue('armamento_ligero'),
      pesadoVal: getModValue('armamento_pesado'),
    }
  })
})

const typeLabel = (key) => {
  const t = DAMAGE_TYPES.find(d => d.toLowerCase() === key)
  return t || key
}
</script>

<template>
  <div class="weapons-panel">
    <div class="card-header">
      <span class="card-title">Armas</span>
      <button v-if="isEditing" class="btn btn-primary btn-sm" @click="addWeapon">+ Arma</button>
    </div>

    <div v-if="character.weapons.length === 0" class="empty-state">
      <p v-if="isEditing">No tienes armas registradas</p>
      <p v-else>Sin armas</p>
    </div>

    <div v-else class="weapons-list">
      <div v-for="(weapon, index) in character.weapons" :key="index" class="weapon-card">
        <template v-if="!isEditing">
          <div class="weapon-display">
            <div class="weapon-display-name">{{ weapon.name }}</div>
            <div class="weapon-summary">
              Ataque: 1d20 + {{ modValues[index]?.modifierValue }}. Daño: {{ weapon.damageBase || '?' }} + {{ modValues[index]?.modifierValue }}.
            </div>
            <div class="weapon-display-details">
              <span>{{ weapon.damageBase }} {{ typeLabel(weapon.type) }}</span>
              <span v-if="weapon.range"> · {{ weapon.range }}</span>
              <span> · {{ weapon.modifier === 'armamento_ligero' ? 'Arm. Ligero' : 'Arm. Pesado' }}</span>
            </div>
            <div v-if="weapon.hasPericia && weapon.pericia && weapon.pericia !== 'ninguna'" class="weapon-pericia-display">
              <span class="pericia-name">{{ PERICIAS.find(p => p.key === weapon.pericia)?.name }}</span>
              <span class="pericia-desc">{{ PERICIAS.find(p => p.key === weapon.pericia)?.description }}</span>
            </div>
            <div v-if="weapon.attackNote" class="weapon-display-note">{{ weapon.attackNote }}</div>
          </div>
        </template>
        <template v-else>
          <div class="weapon-header">
            <div class="weapon-name-block">
              <input v-model="weapon.name" placeholder="Nombre del arma" class="weapon-name-input" />
              <div v-if="weapon.name" class="weapon-summary">
                Ataque: 1d20 + {{ modValues[index]?.modifierValue }}. Daño: {{ weapon.damageBase || '?' }} + {{ modValues[index]?.modifierValue }}.
              </div>
            </div>
            <button class="btn btn-danger btn-sm btn-remove" @click="confirm('¿Eliminar esta arma?') && removeWeapon(index)">✕</button>
          </div>
          <div class="weapon-fields">
            <div class="field-group">
              <label class="field-label">Daño base</label>
              <input v-model="weapon.damageBase" placeholder="Ej: 1d8" />
            </div>
            <div class="field-group">
              <label class="field-label">Tipo</label>
              <select v-model="weapon.type">
                <option v-for="t in DAMAGE_TYPES" :key="t" :value="t.toLowerCase()">{{ t }}</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label">Alcance</label>
              <input v-model="weapon.range" placeholder="Ej: Corto" />
            </div>
            <div class="field-group">
              <label class="field-label">Modificador</label>
              <select v-model="weapon.modifier">
                <option value="armamento_ligero">Armamento Ligero (+{{ modValues[index]?.ligeroVal }})</option>
                <option value="armamento_pesado">Armamento Pesado (+{{ modValues[index]?.pesadoVal }})</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label">Pericia</label>
              <label class="pericia-checkbox">
                <input type="checkbox" v-model="weapon.hasPericia" />
                <span class="pericia-toggle"></span>
                ¿Posee pericia?
              </label>
            </div>
            <div v-if="weapon.hasPericia" class="field-group">
              <label class="field-label">Tipo de pericia</label>
              <select v-model="weapon.pericia">
                <option v-for="p in PERICIAS" :key="p.key" :value="p.key">{{ p.name }}</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label">Nota de ataque</label>
            <textarea v-model="weapon.attackNote" placeholder="Descripción o efecto especial del ataque" rows="2"></textarea>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.weapons-panel {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.weapons-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.weapon-card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.75rem;
}

.weapon-display {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.weapon-display-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
}

.weapon-summary {
  font-size: 0.75rem;
  color: var(--accent-color);
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  background: rgba(196, 163, 90, 0.1);
  border-radius: var(--border-radius);
  margin: 0.2rem 0;
}

.weapon-display-details {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.weapon-display-note {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-style: italic;
  margin-top: 0.15rem;
}

.weapon-pericia-display {
  margin-top: 0.3rem;
  padding: 0.3rem 0.5rem;
  background: rgba(196, 163, 90, 0.08);
  border-radius: var(--border-radius);
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.pericia-name {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent-color);
}

.pericia-desc {
  font-size: 0.7rem;
  color: var(--text-secondary);
  line-height: 1.3;
}

.weapon-header {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
}

.weapon-name-block {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.weapon-name-input {
  font-weight: 600;
  font-size: 0.95rem;
}

.pericia-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--text-secondary);
  cursor: pointer;
  padding-top: 0.25rem;
  user-select: none;
}

.pericia-checkbox input {
  display: none;
}

.pericia-toggle {
  position: relative;
  width: 36px;
  height: 20px;
  flex-shrink: 0;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  transition: background 0.25s, border-color 0.25s;
}

.pericia-checkbox input:checked + .pericia-toggle {
  background: var(--accent-color);
  border-color: var(--accent-color);
}

.pericia-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  background: var(--text-primary);
  border-radius: 50%;
  transition: transform 0.25s;
}

.pericia-checkbox input:checked + .pericia-toggle::after {
  transform: translateX(16px);
  background: #0f1118;
}

.btn-remove {
  min-width: 36px;
  min-height: 36px;
  font-size: 0.8rem;
  flex-shrink: 0;
}

.weapon-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

@media (max-width: 400px) {
  .weapon-fields {
    grid-template-columns: 1fr;
  }
}

.weapon-fields + .field-group {
  margin-top: 0.5rem;
}
</style>
