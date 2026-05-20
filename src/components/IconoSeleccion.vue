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
  padding: 10px; /* Margen interno para que el texto no toque el borde */
  box-sizing: border-box;
}

.icono-principal:active {
  transform: scale(0.95);
}

.icono-principal:hover {
  background-color: #f9f9f9;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.icono-principal img {
  width: 40px;
  margin-bottom: 5px;
}

.icono-principal span {
  font-size: 0.85rem;
  font-weight: bold;
  text-align: center;
  word-wrap: break-word; /* Obliga a romper palabras gigantes si no caben */
  width: 100%;
  line-height: 1.1;
}

.icono-principal.is-selected {
  background-color: black !important;
  color: white !important;
}

.icono-principal.is-selected img {
  filter: brightness(0) invert(1);
}

/* --- RESPONSIVE MÓVILES --- */
@media (max-width: 768px) {
  .categoria-wrapper {
    width: 90px;
  }
  .icono-principal {
    width: 95px;  
    height: 95px;
    padding: 8px;
  }
  .icono-principal img {
    width: 30px; 
  }
  .icono-principal span {
    font-size: 0.7rem; 
  }
}
</style>