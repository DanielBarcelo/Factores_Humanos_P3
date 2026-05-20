<template>
  <div class="categoria-wrapper">
    <div 
      class="icono-principal" 
      :class="{ 'is-selected': seleccionado }"
      @click="$emit('seleccionar', valor)"
    >
      <img :src="`../assets/icon_${valor}.png`" :alt="valor">
      <span>{{ valor }}</span>
    </div>
  </div>
</template>

<script setup>
// Validación de Props (
defineProps({
  valor: {
    type: String,
    required: true
  },
  seleccionado: {
    type: Boolean,
    required: true,
    default: false
  }
});

// Definimos el evento que este hijo envía al padre
defineEmits(['seleccionar']);
</script>

<style scoped>
.categoria-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 120px;
}

.icono-principal {
  width: 110px;
  height: 110px;
  border: 2px solid black;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: white;
  transition: all 0.2s ease;
}

.icono-principal:active {
  transform: scale(0.95);
}

.icono-principal:hover {
  background-color: #f9f9f9;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.icono-principal img {
  width: 50px;
  margin-bottom: 5px;
}

.icono-principal span {
  font-size: 0.85rem;
  font-weight: bold;
  text-align: center;
}

/* Clases dinámicas */
.icono-principal.is-selected {
  background-color: black !important;
  color: white !important;
}

.icono-principal.is-selected img {
  filter: brightness(0) invert(1);
}
</style>