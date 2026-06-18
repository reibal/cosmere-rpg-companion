<script setup>
import { computed, ref, onUnmounted } from 'vue'
import { useCharacter } from '../composables/useCharacter.js'
import { useChangeLog } from '../composables/useChangeLog.js'
import { GROUPS, ATTRIBUTE_NAMES } from '../data/characterSchema.js'

const { character, isEditing } = useCharacter()
const { addLogEntry } = useChangeLog()

const pendingHealth = ref(null)
const pendingConcentration = ref(null)
const healthTimer = ref(null)
const concentrationTimer = ref(null)

const displayedHealth = computed(() =>
  pendingHealth.value !== null ? pendingHealth.value : character.value.stats.health.current
)
const displayedConcentration = computed(() =>
  pendingConcentration.value !== null ? pendingConcentration.value : character.value.stats.concentration.current
)

const applyHealthChange = () => {
  if (pendingHealth.value === null) return
  const old = character.value.stats.health.current
  const newVal = Math.max(0, Math.min(pendingHealth.value, character.value.stats.health.max))
  character.value.stats.health.current = newVal
  const delta = newVal - old
  if (delta !== 0) addLogEntry('health', old, newVal, delta)
  pendingHealth.value = null
}

const applyConcentrationChange = () => {
  if (pendingConcentration.value === null) return
  const old = character.value.stats.concentration.current
  const newVal = Math.max(0, Math.min(pendingConcentration.value, character.value.stats.concentration.max))
  character.value.stats.concentration.current = newVal
  const delta = newVal - old
  if (delta !== 0) addLogEntry('concentration', old, newVal, delta)
  pendingConcentration.value = null
}

const adjustHealth = (delta) => {
  const current = pendingHealth.value !== null ? pendingHealth.value : character.value.stats.health.current
  pendingHealth.value = Math.max(0, Math.min(current + delta, character.value.stats.health.max))
  clearTimeout(healthTimer.value)
  healthTimer.value = setTimeout(applyHealthChange, 2000)
}

const adjustConcentration = (delta) => {
  const current = pendingConcentration.value !== null ? pendingConcentration.value : character.value.stats.concentration.current
  pendingConcentration.value = Math.max(0, Math.min(current + delta, character.value.stats.concentration.max))
  clearTimeout(concentrationTimer.value)
  concentrationTimer.value = setTimeout(applyConcentrationChange, 2000)
}

onUnmounted(() => {
  clearTimeout(healthTimer.value)
  clearTimeout(concentrationTimer.value)
})

const healthPercent = computed(() => {
  const max = character.value.stats.health.max
  return max > 0 ? (displayedHealth.value / max) * 100 : 0
})

const healthColor = computed(() => {
  const pct = healthPercent.value
  if (pct > 50) return 'linear-gradient(90deg, #16a34a, #22c55e)'
  if (pct > 25) return 'linear-gradient(90deg, #ca8a04, #eab308)'
  return 'linear-gradient(90deg, #dc2626, #ef4444)'
})

const concentrationPercent = computed(() => {
  const max = character.value.stats.concentration.max
  return max > 0 ? (displayedConcentration.value / max) * 100 : 0
})
</script>

<template>
  <div class="stats-panel">
    <template v-if="!isEditing">
      <div v-for="(group, groupKey) in GROUPS" :key="groupKey" class="card attr-group-view">
        <div class="group-label">{{ group.name }}</div>
        <div class="attrs-view">
          <div v-for="attrKey in group.attrs" :key="attrKey" class="attr-view-item">
            <span class="attr-view-label">{{ ATTRIBUTE_NAMES[attrKey] }}</span>
            <span class="attr-view-value">{{ character.attributes[attrKey] }}</span>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div v-for="(group, groupKey) in GROUPS" :key="groupKey" class="card attr-group">
        <div class="card-title">{{ group.name }}</div>
        <div class="attrs-grid">
          <div v-for="attrKey in group.attrs" :key="attrKey" class="attr-item">
            <label class="attr-label">{{ ATTRIBUTE_NAMES[attrKey] }}</label>
            <input
              :value="character.attributes[attrKey]"
              @input="character.attributes[attrKey] = Number($event.target.value) || 0"
              type="number"
              class="attr-input"
              min="0"
              max="6"
            />
          </div>
        </div>
      </div>
    </template>

    <div class="stat-card health-card">
      <div class="stat-card-title">Salud</div>
      <div class="stat-bar">
        <div class="stat-bar-fill" :style="{ width: healthPercent + '%', background: healthColor }"></div>
        <span class="stat-bar-text">{{ displayedHealth }} / {{ character.stats.health.max }}</span>
      </div>
      <div class="stat-controls">
        <button class="btn btn-icon btn-adjust minus" @click="adjustHealth(-1)">−</button>
        <div class="stat-preview">
          <span v-if="pendingHealth !== null" class="pending-change" :class="pendingHealth - character.stats.health.current > 0 ? 'positive' : 'negative'">
            {{ pendingHealth - character.stats.health.current > 0 ? '+' : '' }}{{ pendingHealth - character.stats.health.current }}
          </span>
        </div>
        <button class="btn btn-icon btn-adjust plus" @click="adjustHealth(1)">+</button>
      </div>
    </div>

    <div class="stat-card concentration-card">
      <div class="stat-card-title">Concentración</div>
      <div class="stat-bar">
        <div class="stat-bar-fill concentration-bar" :style="{ width: concentrationPercent + '%' }"></div>
        <span class="stat-bar-text">{{ displayedConcentration }} / {{ character.stats.concentration.max }}</span>
      </div>
      <div class="stat-controls">
        <button class="btn btn-icon btn-adjust minus" @click="adjustConcentration(-1)">−</button>
        <div class="stat-preview">
          <span v-if="pendingConcentration !== null" class="pending-change" :class="pendingConcentration - character.stats.concentration.current > 0 ? 'positive' : 'negative'">
            {{ pendingConcentration - character.stats.concentration.current > 0 ? '+' : '' }}{{ pendingConcentration - character.stats.concentration.current }}
          </span>
        </div>
        <button class="btn btn-icon btn-adjust plus" @click="adjustConcentration(1)">+</button>
      </div>
    </div>

    <div class="secondary-stats">
      <div class="secondary-stat">
        <span class="secondary-label">Movimiento</span>
        <span class="secondary-value-label">{{ character.stats.movement }} casillas</span>
      </div>
      <div class="secondary-stat">
        <span class="secondary-label">Dados de recuperación</span>
        <span class="secondary-value-label">{{ character.stats.recoveryDice }}</span>
      </div>
      <div class="secondary-stat">
        <span class="secondary-label">Alcance de sentidos</span>
        <span class="secondary-value-label">{{ character.stats.sensoryRange }} casillas</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.attr-group-view {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.group-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent-color);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.attrs-view {
  display: flex;
  gap: 0.75rem;
}

.attr-view-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
}

.attr-view-label {
  font-size: 0.65rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.attr-view-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.attr-group {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.attrs-grid {
  display: flex;
  gap: 0.75rem;
}

.attr-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  flex: 1;
}

.attr-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  white-space: nowrap;
}

.attr-input {
  width: 100%;
  max-width: 70px;
  text-align: center;
  font-weight: 700;
  font-size: 1.25rem;
  padding: 0.35rem;
}

.stat-card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 1rem;
}

.stat-card-title {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.stat-bar {
  position: relative;
  height: 44px;
  background: var(--bg-input);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-bar-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  border-radius: 10px;
  transition: width 0.3s ease;
}

.stat-bar-text {
  position: relative;
  z-index: 1;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 4px rgba(0,0,0,0.6);
}

.concentration-bar {
  background: linear-gradient(90deg, #2563eb, #3b82f6);
}

.stat-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.btn-adjust {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  font-size: 1.4rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, transform 0.1s;
  border: none;
  cursor: pointer;
}

.btn-adjust:active {
  transform: scale(0.92);
}

.btn-adjust.minus {
  background: rgba(239, 68, 68, 0.15);
  color: var(--danger-color);
}

.btn-adjust.plus {
  background: rgba(34, 197, 94, 0.15);
  color: var(--success-color);
}

.stat-preview {
  min-width: 50px;
  text-align: center;
}

.pending-change {
  font-size: 1rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  animation: fadeIn 0.2s;
}

.pending-change.positive { color: var(--success-color); }
.pending-change.negative { color: var(--danger-color); }

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}

.secondary-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.secondary-stat {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.65rem 0.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}

.secondary-label {
  font-size: 0.6rem;
  color: var(--text-muted);
  text-transform: uppercase;
  white-space: nowrap;
}

.secondary-value-label {
  font-size: 0.95rem;
  font-weight: 700;
}

@media (max-width: 420px) {
  .secondary-stats {
    grid-template-columns: 1fr;
  }
}
</style>
