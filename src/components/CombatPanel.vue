<script setup>
import { computed, ref, onUnmounted } from 'vue'
import { useCharacter } from '../composables/useCharacter.js'
import { useChangeLog } from '../composables/useChangeLog.js'
import WeaponsPanel from './WeaponsPanel.vue'
import TalentsPanel from './TalentsPanel.vue'

const { character } = useCharacter()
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

const actionSections = [
  {
    title: 'Acciones',
    actions: [
      { name: 'Acometida', cost: 1, desc: 'Ataque contra Defensa física. Varias/turno (una por mano). Mano secundaria: 2 CON.' },
      { name: 'Destrabarse', cost: 1, desc: 'Te alejas 1,5 m sin provocar Acometidas reactivas.' },
      { name: 'Interactuar', cost: 1, desc: 'Abrir puertas, coger/envainar armas, etc. Varias/turno.' },
      { name: 'Moverse', cost: 1, desc: 'Te mueves hasta tu Movimiento. Arrastrarse/trepar/nadar te Ralentiza. Varias/turno.' },
      { name: 'Obtener ventaja', cost: 1, desc: 'Prueba de habilidad vs defensa enemiga. Éxito = ventaja en tu próxima prueba con otra habilidad contra ese enemigo.' },
      { name: 'Prevenirse', cost: 1, desc: 'Te escondes tras cobertura a ≤1,5 m. Ataques contra ti con desventaja. Si atacas o te mueves, termina.' },
      { name: 'Usar una habilidad', cost: 1, desc: 'Prueba de habilidad para tareas en combate (Percepción, Sigilo, Medicina, etc.).' },
      { name: 'Agarrar', cost: 2, desc: 'Atletismo vs Defensa física. Objetivo Inmovilizado hasta que sueltes, quedes Inc. o se aleje.' },
      { name: 'Empujar', cost: 2, desc: 'Atletismo vs Defensa física. Empujas/tiras 1,5 m. Rompe agarres.' },
      { name: 'Prepararse', cost: '1*', desc: 'Elige detonante + acción. Si ocurre antes de tu turno, la usas como respuesta. Cuesta 1 + coste de la acción.' },
      { name: 'Recuperarse', cost: 2, desc: 'Tira dado de recuperación para recuperar salud y/o concentración. Una vez por escena.' },
    ],
  },
  {
    title: 'Acciones gratuitas',
    actions: [
      { name: 'Charlar', cost: 0, desc: 'Hablar libremente en tu turno. La DJ puede limitar a un par de frases.' },
      { name: 'Soltar', cost: 0, desc: 'Dejas caer cualquier objeto que tengas en las manos.' },
    ],
  },
  {
    title: 'Reacciones (turno ajeno)',
    actions: [
      { name: 'Acometida reactiva', cost: 'r', desc: 'Cuando un enemigo sale de tu cercanía, ataque cuerpo a cuerpo vs Defensa física. Gasta 1 CON.' },
      { name: 'Ayudar', cost: 'r', desc: 'Antes de que un aliado haga una prueba, gastas 1 CON para darle ventaja.' },
      { name: 'Esquivar', cost: 'r', desc: 'Antes de que te ataquen, gastas 1 CON para que el ataque tenga desventaja.' },
      { name: 'Evitar peligro', cost: 'r', desc: 'Agilidad para evitar peligro (roca que cae, empujón, etc.). CD = resultado de la prueba o 15.' },
    ],
  },
]
</script>

<template>
  <div class="combat-panel">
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

    <WeaponsPanel />
    <TalentsPanel />

    <div class="actions-card">
      <div class="card-title">Acciones de combate</div>
      <div v-for="section in actionSections" :key="section.title" class="action-section">
        <div class="section-subtitle">{{ section.title }}</div>
        <div class="actions-list">
          <div v-for="action in section.actions" :key="action.name" class="action-row">
            <div class="action-top">
              <span class="action-cost">
                <template v-if="typeof action.cost === 'number' && action.cost > 0">
                  <span v-for="n in action.cost" :key="n" class="cost-dot">▶</span>
                </template>
                <span v-else-if="action.cost === 0" class="cost-dot cost-free">▷</span>
                <span v-else-if="action.cost === '1*'" class="cost-dot">▶*</span>
                <span v-else-if="action.cost === 'r'" class="cost-dot cost-react">↩</span>
              </span>
              <span class="action-name">{{ action.name }}</span>
            </div>
            <span class="action-desc">{{ action.desc }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.combat-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 1rem;
}

.stat-card-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.5rem;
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

.actions-card {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 1rem;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.actions-card .card-title {
  margin-bottom: 0;
}

.action-section {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.section-subtitle {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.actions-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.action-row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.5rem;
  background: var(--bg-input);
  border-radius: var(--border-radius);
}

.action-top {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.action-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-color);
}

.action-cost {
  display: inline-flex;
  align-items: center;
  gap: 0;
}

.cost-dot {
  font-size: 0.65rem;
  color: var(--accent-color);
  opacity: 0.8;
  line-height: 1;
}

.cost-free {
  opacity: 0.45;
}

.cost-react {
  font-size: 0.75rem;
}

.action-desc {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.3;
}
</style>
