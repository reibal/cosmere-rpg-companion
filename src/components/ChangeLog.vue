<script setup>
import { useCharacter } from '../composables/useCharacter.js'
import { useChangeLog } from '../composables/useChangeLog.js'

const { character } = useCharacter()
const { clearLog } = useChangeLog()

const formatTime = (iso) => {
  const d = new Date(iso)
  return d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

const formatDate = (iso) => {
  const d = new Date(iso)
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })
}

const typeLabel = (type) => {
  return type === 'health' ? 'Salud' : 'Concentración'
}

const changeClass = (amount) => {
  return amount > 0 ? 'positive' : 'negative'
}
</script>

<template>
  <div class="changelog-panel">
    <div class="card-header">
      <span class="card-title">Historial de cambios</span>
      <button
        v-if="character.changeLog.length > 0"
        class="btn btn-ghost btn-sm"
        @click="clearLog"
      >
        Limpiar
      </button>
    </div>

    <div v-if="character.changeLog.length === 0" class="empty-state">
      <p>Sin cambios registrados</p>
    </div>

    <div v-else class="log-list">
      <div v-for="(entry, index) in character.changeLog" :key="index" class="log-entry">
        <div class="log-meta">
          <span class="log-type">{{ typeLabel(entry.type) }}</span>
          <span class="log-time">{{ formatDate(entry.timestamp) }} {{ formatTime(entry.timestamp) }}</span>
        </div>
        <div class="log-change">
          <span class="log-old">{{ entry.oldValue }}</span>
          <span class="log-arrow">→</span>
          <span class="log-new">{{ entry.newValue }}</span>
          <span class="log-delta" :class="changeClass(entry.amount)">
            ({{ entry.amount > 0 ? '+' : '' }}{{ entry.amount }})
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.changelog-panel {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.log-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  max-height: 300px;
  overflow-y: auto;
}

.log-entry {
  background: var(--bg-input);
  border-radius: var(--border-radius);
  padding: 0.5rem 0.75rem;
}

.log-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.2rem;
}

.log-type {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--accent-color);
  text-transform: uppercase;
}

.log-time {
  font-size: 0.65rem;
  color: var(--text-muted);
}

.log-change {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-variant-numeric: tabular-nums;
}

.log-old {
  color: var(--text-muted);
}

.log-arrow {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.log-new {
  font-weight: 600;
}

.log-delta {
  font-size: 0.8rem;
  font-weight: 600;
}

.log-delta.positive {
  color: var(--success-color);
}

.log-delta.negative {
  color: var(--danger-color);
}
</style>
