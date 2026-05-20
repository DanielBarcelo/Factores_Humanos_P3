<template>
  <div class="tarjeta">
    <p class="dia-texto">{{ dia }}</p>
    
    <div class="tarjeta-box" v-if="receta">
      
      <div class="btn-guardar" @click="$emit('fijar')">
        <span class="icono-lazo" :class="{ 'fijado': fijada }">
          {{ fijada ? '⬛' : '⬜' }}
        </span>
      </div>
      
      <div class="img-placeholder">
        <span>🍲</span>
      </div>

      <div class="info-receta">
        <h3>{{ receta.nombre }}</h3>
        <p>{{ receta.descripcion }}</p>
        <div class="ver-mas-container">
          <span class="btn-ver-mas" @click="$emit('ver-detalle',receta)">Ver más ➔</span>
        </div>
      </div>
      

    </div>
  </div>
</template>

<script setup>
// Validación estricta de Props como marca la teoría (Parte 3, Pág 17)
defineProps({
  dia: {
    type: String,
    required: true
  },
  receta: {
    type: Object,
    required: false,
    default: null
  },
  fijada: {
    type: Boolean,
    required: true,
    default: false
  }
});

// Definimos el evento que este hijo envía al padre
defineEmits(['fijar','ver-detalle']);
</script>

<style scoped>
/* Todo el CSS exclusivo de la tarjeta se muda aquí */
.tarjeta {
  flex: 0 0 280px; 
  display: flex;
  flex-direction: column;
}

.dia-texto {
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 10px;
  color: #1a1a1a;
}

.tarjeta-box {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.btn-guardar {
  position: absolute;
  top: 0;
  left: 15px;
  background: white;
  padding: 10px 10px 15px 10px;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.icono-lazo {
  font-size: 1.5rem;
}

.icono-lazo.fijado {
  color: black;
}

.img-placeholder {
  background-color: #f1c40f; 
  height: 180px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-receta {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1; 
}

.info-receta h3 {
  margin: 0 0 10px 0;
  font-size: 1.2rem;
}

.info-receta p {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.4;
  margin-bottom: 20px;
}

.ver-mas-container {
  margin-top: auto; 
}

.btn-ver-mas {
  font-weight: bold;
  font-size: 0.9rem;
  text-decoration: underline;
  cursor: pointer;
}
</style>