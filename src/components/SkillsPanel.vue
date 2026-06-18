<script setup>
import { computed } from 'vue'
import { useCharacter } from '../composables/useCharacter.js'
import { SKILLS_BY_GROUP, ATTRIBUTE_NAMES, GROUP_NAMES } from '../data/characterSchema.js'

const { character, isEditing } = useCharacter()

const groups = computed(() => {
  return Object.entries(SKILLS_BY_GROUP).map(([groupKey, skills]) => ({
    key: groupKey,
    name: GROUP_NAMES[groupKey],
    skills: skills.map((skill) => {
      const attrValue = character.value.attributes[skill.attr]
      const base = character.value.skills[skill.key] || 0
      const talentBonus = character.value.skillBonuses[skill.key] || 0
      return {
        ...skill,
        attrName: ATTRIBUTE_NAMES[skill.attr],
        attrValue,
        base,
        talentBonus,
        total: attrValue + base + talentBonus,
      }
    }),
  }))
})

const updateSkill = (key, value) => {
  character.value.skills[key] = Number(value) || 0
}

const updateSkillBonus = (key, value) => {
  character.value.skillBonuses[key] = Number(value) || 0
}
</script>

<template>
  <div class="skills-panel">
    <div v-for="group in groups" :key="group.key" class="skill-group">
      <div class="group-title">{{ group.name }}</div>
      <div class="skills-list">
        <template v-if="!isEditing">
          <div v-for="skill in group.skills" :key="skill.key" class="skill-row-view">
            <div class="skill-info">
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-attr">{{ skill.attrName }}</span>
            </div>
            <div class="skill-total-box">
              <span class="total-value">{{ skill.total }}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <div v-for="skill in group.skills" :key="skill.key" class="skill-row">
            <div class="skill-info">
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-attr">{{ skill.attrName }}</span>
            </div>
            <div class="skill-values">
              <div class="skill-input-group">
                <label class="skill-input-label">Grados</label>
                <input
                  :value="skill.base"
                  @input="updateSkill(skill.key, $event.target.value)"
                  type="number"
                  class="skill-input"
                  min="0"
                  max="6"
                />
              </div>
              <div class="skill-input-group">
                <label class="skill-input-label">Talento</label>
                <input
                  :value="skill.talentBonus"
                  @input="updateSkillBonus(skill.key, $event.target.value)"
                  type="number"
                  class="skill-input talent-input"
                  min="0"
                  max="6"
                />
              </div>
              <div class="skill-total-box">
                <span class="total-value">{{ skill.total }}</span>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
    <div v-if="isEditing" class="skills-note">
      Total = Atributo + Grados + Talento. Ej: con Fue 3 + Armamento Pesado 2 + Talento 1 = 6.
    </div>
  </div>
</template>

<style scoped>
.skills-panel {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skill-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.group-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--accent-color);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.skill-row-view {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.5rem 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-row {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 0.6rem 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.skill-info {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}

.skill-name {
  font-size: 0.85rem;
  font-weight: 600;
}

.skill-attr {
  font-size: 0.65rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.skill-values {
  display: flex;
  align-items: flex-end;
  gap: 0.35rem;
}

.skill-input-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.skill-input-label {
  font-size: 0.55rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.skill-input {
  width: 100%;
  text-align: center;
  font-weight: 600;
  padding: 0.3rem;
  font-size: 0.85rem;
}

.talent-input {
  border-color: rgba(196, 163, 90, 0.3);
}

.skill-total-box {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 34px;
  background: var(--accent-color);
  border-radius: var(--border-radius);
}

.total-value {
  font-size: 0.95rem;
  font-weight: 800;
  color: #0f1118;
}

.skills-note {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-style: italic;
  padding: 0.5rem;
  background: var(--bg-card);
  border-radius: var(--border-radius);
  border-left: 3px solid var(--accent-color);
}
</style>
