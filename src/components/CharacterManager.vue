<script setup>
import { useCharacter } from '../composables/useCharacter.js'
import { RECOVERY_DICE_OPTIONS } from '../data/characterSchema.js'

const { character, isEditing } = useCharacter()
</script>

<template>
  <div class="manager-panel">
    <div class="card">
      <div class="card-title">Datos del personaje</div>
      <template v-if="!isEditing">
        <div class="display-field">
          <span class="field-label">Nombre</span>
          <span class="display-value">{{ character.name || '—' }}</span>
        </div>
        <div class="display-row">
          <div class="display-field">
            <span class="field-label">Nivel</span>
            <span class="display-value">{{ character.level }}</span>
          </div>
          <div class="display-field">
            <span class="field-label">Movimiento</span>
            <span class="display-value">{{ character.stats.movement }} casillas</span>
          </div>
        </div>
        <div class="display-row">
          <div class="display-field">
            <span class="field-label">Salud máx.</span>
            <span class="display-value">{{ character.stats.health.max }}</span>
          </div>
          <div class="display-field">
            <span class="field-label">Concentración máx.</span>
            <span class="display-value">{{ character.stats.concentration.max }}</span>
          </div>
        </div>
        <div class="display-row">
          <div class="display-field">
            <span class="field-label">Dados de recuperación</span>
            <span class="display-value">{{ character.stats.recoveryDice }}</span>
          </div>
          <div class="display-field">
            <span class="field-label">Sentidos</span>
            <span class="display-value">{{ character.stats.sensoryRange }} casillas</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="field-group">
          <label class="field-label">Nombre</label>
          <input v-model="character.name" placeholder="Nombre del personaje" />
        </div>
        <div class="inline-fields">
          <div class="field-group">
            <label class="field-label">Nivel</label>
            <input v-model.number="character.level" type="number" min="1" max="20" />
          </div>
          <div class="field-group">
            <label class="field-label">Movimiento (casillas)</label>
            <input v-model.number="character.stats.movement" type="number" min="0" />
          </div>
        </div>
        <div class="inline-fields">
          <div class="field-group">
            <label class="field-label">Salud máxima</label>
            <input v-model.number="character.stats.health.max" type="number" min="0" />
          </div>
          <div class="field-group">
            <label class="field-label">Concentración máxima</label>
            <input v-model.number="character.stats.concentration.max" type="number" min="0" />
          </div>
        </div>
        <div class="inline-fields">
          <div class="field-group">
            <label class="field-label">Dados de recuperación</label>
            <select v-model="character.stats.recoveryDice">
              <option v-for="d in RECOVERY_DICE_OPTIONS" :key="d" :value="d">{{ d }}</option>
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">Alcance de sentidos (casillas)</label>
            <input v-model.number="character.stats.sensoryRange" type="number" min="0" />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.manager-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.display-field {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.display-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.display-value {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}
</style>
