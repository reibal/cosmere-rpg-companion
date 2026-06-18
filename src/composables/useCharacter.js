import { ref, computed, watch } from 'vue'
import { createEmptyCharacter } from '../data/characterSchema.js'

const STORAGE_KEY = 'cosmere-character'
const saved = ref(loadCharacter())
const isEditing = ref(false)
const draftCharacter = ref(null)

const character = computed({
  get: () => isEditing.value ? (draftCharacter.value || saved.value) : saved.value,
  set: (val) => {
    if (isEditing.value) draftCharacter.value = val
    else saved.value = val
  },
})

function loadCharacter() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      const merged = { ...createEmptyCharacter(), ...saved }
      if (Array.isArray(merged.background.goals)) {
        merged.background.goals = merged.background.goals.map((g) =>
          typeof g === 'string' ? { text: g, progress: 0 } : g
        )
      }
      return merged
    }
  } catch (e) {
    console.warn('Failed to load character from localStorage:', e)
  }
  return createEmptyCharacter()
}

watch(saved, (val) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
}, { deep: true })

export function useCharacter() {
  const enterEditMode = () => {
    draftCharacter.value = JSON.parse(JSON.stringify(saved.value))
    isEditing.value = true
  }

  const saveChanges = () => {
    if (!draftCharacter.value) return
    Object.assign(saved.value, draftCharacter.value)
    isEditing.value = false
    draftCharacter.value = null
  }

  const cancelEdit = () => {
    isEditing.value = false
    draftCharacter.value = null
  }

  const updateField = (path, value) => {
    const keys = path.split('.')
    let obj = character.value
    for (let i = 0; i < keys.length - 1; i++) {
      obj = obj[keys[i]]
    }
    obj[keys[keys.length - 1]] = value
  }

  const addTalent = () => {
    character.value.talents.push({ name: '', description: '', type: '' })
  }

  const removeTalent = (index) => {
    character.value.talents.splice(index, 1)
  }

  const addWeapon = () => {
    character.value.weapons.push({
      name: '',
      damageBase: '',
      type: 'golpe',
      range: '',
      modifier: 'armamento_ligero',
      hasPericia: false,
      pericia: 'ninguna',
      attackNote: '',
    })
  }

  const removeWeapon = (index) => {
    character.value.weapons.splice(index, 1)
  }

  const addInventoryItem = () => {
    character.value.inventory.items.push({ name: '', description: '', quantity: 1 })
  }

  const removeInventoryItem = (index) => {
    character.value.inventory.items.splice(index, 1)
  }

  const addGoal = () => {
    character.value.background.goals.push({ text: '', progress: 0 })
  }

  const removeGoal = (index) => {
    character.value.background.goals.splice(index, 1)
  }

  const resetCharacter = () => {
    saved.value = createEmptyCharacter()
    isEditing.value = false
    draftCharacter.value = null
  }

  const confirm = (msg) => window.confirm(msg)

  return {
    character,
    isEditing,
    confirm,
    enterEditMode,
    saveChanges,
    cancelEdit,
    updateField,
    addTalent,
    removeTalent,
    addWeapon,
    removeWeapon,
    addInventoryItem,
    removeInventoryItem,
    addGoal,
    removeGoal,
    resetCharacter,
  }
}
