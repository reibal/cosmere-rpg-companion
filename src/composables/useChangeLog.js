import { useCharacter } from './useCharacter.js'

export function useChangeLog() {
  const { character } = useCharacter()

  const addLogEntry = (type, oldValue, newValue, amount) => {
    const entry = {
      timestamp: new Date().toISOString(),
      type,
      oldValue,
      newValue,
      amount,
    }
    character.value.changeLog.unshift(entry)
    if (character.value.changeLog.length > 50) {
      character.value.changeLog = character.value.changeLog.slice(0, 50)
    }
  }

  const clearLog = () => {
    character.value.changeLog = []
  }

  return {
    addLogEntry,
    clearLog,
  }
}
