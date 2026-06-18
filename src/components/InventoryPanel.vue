<script setup>
import { useCharacter } from '../composables/useCharacter.js'

const { character, isEditing, addInventoryItem, removeInventoryItem, confirm } = useCharacter()
</script>

<template>
  <div class="inventory-panel">
    <div class="card-header">
      <span class="card-title">Inventario</span>
    </div>

    <div class="currency-section">
      <div class="currency-card">
        <span class="currency-label">Marcos</span>
        <template v-if="isEditing">
          <input v-model.number="character.inventory.marcos" type="number" class="currency-input" min="0" />
        </template>
        <template v-else>
          <span class="currency-display">{{ character.inventory.marcos }}</span>
        </template>
      </div>
    </div>

    <div class="items-section">
      <div class="items-header">
        <span class="section-title">Objetos</span>
        <button v-if="isEditing" class="btn btn-primary btn-sm" @click="addInventoryItem">+ Objeto</button>
      </div>

      <div v-if="character.inventory.items.length === 0" class="empty-state">
        <p v-if="isEditing">Inventario vacío</p>
        <p v-else>Sin objetos</p>
      </div>

      <div v-else class="items-list">
        <div v-for="(item, index) in character.inventory.items" :key="index" class="item-card">
          <template v-if="!isEditing">
            <div class="item-display">
              <span class="item-display-name">{{ item.name }}<span v-if="item.quantity > 1" class="item-qty-badge">×{{ item.quantity }}</span></span>
              <span v-if="item.description" class="item-display-desc">{{ item.description }}</span>
            </div>
          </template>
          <template v-else>
            <div class="item-header">
              <input v-model="item.name" placeholder="Nombre del objeto" class="item-name-input" />
              <div class="item-qty">
                <label class="field-label">Cant.</label>
                <input v-model.number="item.quantity" type="number" class="qty-input" min="1" />
              </div>
              <button class="btn btn-danger btn-sm btn-remove" @click="confirm('¿Eliminar este objeto?') && removeInventoryItem(index)">✕</button>
            </div>
            <div class="field-group">
              <label class="field-label">Descripción</label>
              <textarea v-model="item.description" placeholder="Describe el objeto" rows="2"></textarea>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.inventory-panel {
  background: var(--bg-card);
  border-radius: var(--border-radius);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.currency-section {
  display: flex;
  gap: 0.5rem;
}

.currency-card {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--bg-input);
  border-radius: var(--border-radius);
  padding: 0.5rem 0.75rem;
}

.currency-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.currency-input {
  width: 80px;
  text-align: right;
  font-weight: 700;
  font-size: 1.1rem;
  background: transparent;
  border: none;
  color: var(--accent-color);
}

.currency-input:focus {
  border: none;
  outline: none;
}

.currency-display {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--accent-color);
}

.items-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.item-card {
  background: var(--bg-input);
  border-radius: var(--border-radius);
  padding: 0.75rem;
}

.item-display {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.item-display-name {
  font-size: 0.85rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.item-qty-badge {
  font-size: 0.65rem;
  font-weight: 700;
  background: var(--accent-color);
  color: #0f1118;
  padding: 0.05rem 0.35rem;
  border-radius: 1rem;
}

.item-display-desc {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.item-header {
  display: flex;
  gap: 0.5rem;
  align-items: flex-end;
}

.item-name-input {
  flex: 1;
  font-weight: 600;
}

.item-qty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
}

.qty-input {
  width: 50px;
  text-align: center;
  font-weight: 600;
}

.btn-remove {
  min-width: 36px;
  min-height: 36px;
  font-size: 0.8rem;
}
</style>
