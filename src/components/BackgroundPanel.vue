<script setup>
import { useCharacter } from '../composables/useCharacter.js'

const { character, isEditing, addGoal, removeGoal, confirm } = useCharacter()

const advanceProgress = (goal, segIndex) => {
  const clicked = segIndex + 1
  if (clicked === goal.progress) {
    goal.progress = clicked - 1
  } else {
    goal.progress = clicked
  }
}
</script>

<template>
  <div class="background-panel">
    <div class="card">
      <div class="card-title">Propósito</div>
      <template v-if="isEditing">
        <textarea v-model="character.background.purpose" placeholder="¿Cuál es el propósito de tu personaje?" rows="3"></textarea>
      </template>
      <template v-else>
        <p class="text-display">{{ character.background.purpose || '—' }}</p>
      </template>
    </div>

    <div class="card">
      <div class="card-title">Obstáculo</div>
      <template v-if="isEditing">
        <textarea v-model="character.background.obstacle" placeholder="¿Qué se interpone en su camino?" rows="3"></textarea>
      </template>
      <template v-else>
        <p class="text-display">{{ character.background.obstacle || '—' }}</p>
      </template>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Metas</span>
        <button v-if="isEditing" class="btn btn-primary btn-sm" @click="addGoal">+ Meta</button>
      </div>

      <div v-if="character.background.goals.length === 0" class="empty-state">
        <p>Sin metas</p>
      </div>

      <div v-else class="goals-list">
        <template v-if="!isEditing">
          <div v-for="(goal, index) in character.background.goals" :key="index" class="goal-display">
            <span class="goal-text">{{ goal.text }}</span>
            <div class="goal-progress">
              <span class="seg" :class="{ filled: goal.progress >= 1 }" @click="advanceProgress(goal, 0)"></span>
              <span class="seg" :class="{ filled: goal.progress >= 2 }" @click="advanceProgress(goal, 1)"></span>
              <span class="seg" :class="{ filled: goal.progress >= 3 }" @click="advanceProgress(goal, 2)"></span>
            </div>
          </div>
        </template>
        <template v-else>
          <div v-for="(goal, index) in character.background.goals" :key="index" class="goal-edit-row">
            <input v-model="goal.text" placeholder="Describe una meta" class="goal-input" />
            <div class="goal-progress">
              <span class="seg" :class="{ filled: goal.progress >= 1 }" @click="advanceProgress(goal, 0)"></span>
              <span class="seg" :class="{ filled: goal.progress >= 2 }" @click="advanceProgress(goal, 1)"></span>
              <span class="seg" :class="{ filled: goal.progress >= 3 }" @click="advanceProgress(goal, 2)"></span>
            </div>
            <button class="btn btn-danger btn-sm btn-remove" @click="confirm('¿Eliminar esta meta?') && removeGoal(index)">✕</button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.background-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.text-display {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

.goal-display {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
}

.goal-display:last-child {
  border-bottom: none;
}

.goal-text {
  flex: 1;
  line-height: 1.4;
}

.goal-progress {
  display: flex;
  gap: 3px;
  flex-shrink: 0;
}

.seg {
  width: 18px;
  height: 8px;
  border-radius: 2px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.seg.filled {
  background: var(--accent-color);
  border-color: var(--accent-color);
  box-shadow: 0 0 6px rgba(196, 163, 90, 0.35);
}

.goal-edit-row {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.goal-input {
  flex: 1;
}

.btn-remove {
  min-width: 36px;
  min-height: 36px;
  font-size: 0.8rem;
  flex-shrink: 0;
}
</style>
