<template>
  <div class="tarjeta">
    <p class="dia-texto">{{ dia }}</p>
    
    <div 
      class="tarjeta-box" 
      v-if="receta"
      :class="{
        'trastos-pocos': receta.trastos === 'pocos',
        'trastos-medios': receta.trastos === 'medios',
        'trastos-muchos': receta.trastos === 'muchos'
      }"
    >
      
      <!-- Chincheta: fija la tarjeta -->
      <div class="btn-guardar" @click="$emit('fijar')">
        <img 
          :src="fijada ? imgChinchetaNegra : imgChincheta" 
          alt="Pin" 
          class="icono-chincheta"
          title= "Fijar receta para este día"
        >
      </div>

      <!-- Marcapáginas: guarda en perfil -->
      <img
        :src="guardada ? iconMarcapaginaNegro : iconMarcapagina"
        alt="Guardar en perfil"
        class="marcapagina-tarjeta"
        @click.stop="$emit('guardar-perfil')"
        title="Guardar en perfil"
      >
      
      <div class="img-receta-container">
        <img :src="obtenerRutaImagen(receta.imagen)" :alt="receta.nombre" class="img-comida">
      </div>

      <div class="info-receta">
        <h3>{{ receta.nombre }}</h3>
        <p>{{ receta.descripcion }}</p>
        <div class="ver-mas-container">
          <span class="btn-ver-mas" @click="$emit('ver-detalle', receta)">Ver más ➔</span>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import imgChincheta from '../assets/chincheta.png';
import imgChinchetaNegra from '../assets/chincheta_negra.png';
import iconMarcapagina from '../assets/marcapagina.png'
import iconMarcapaginaNegro from '../assets/marcapagina_negro.png'

defineEmits(['fijar', 'ver-detalle', 'guardar-perfil'])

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
  },
  guardada: {
    type: Boolean,
    required: false,
    default: false
  }
});

// Función para cargar imágenes dinámicas de la base de datos (Requisito 1)
const obtenerRutaImagen = (nombreArchivo) => {
  // Soporte para Vite/Webpack. Asume que las fotos están en src/assets/
  return new URL(`../assets/${nombreArchivo}`, import.meta.url).href;
};
</script>

<style scoped>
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
  transition: background-color 0.3s ease;
}

.trastos-pocos {
  background-color: #e2f0d9 !important;
}

.trastos-medios {
  background-color: #fff3cd !important;
}

.trastos-muchos {
  background-color: #fce4e4 !important;
}

.btn-guardar {
  position: absolute;
  top: 0;
  left: 15px;
  background: white;
  padding: 8px 10px 12px 10px; /* Ajustado para las imágenes */
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Estilos para la imagen de la chincheta (Requisito 2) */
.icono-chincheta {
  width: 25px; /* Ajusta tamaño según necesites */
  height: auto;
}

.marcapagina-tarjeta {
  position: absolute;
  top: -2%;
  right: 10px;
  width: 35px;
  height: auto;
  cursor: pointer;
  z-index: 10;
  transition: transform 0.2s;
}

.marcapagina-tarjeta:hover {
  transform: scale(1.1);
}

.img-receta-container {
  background-color: rgba(0, 0, 0, 0.05); 
  height: 180px;
  width: 100%;
  overflow: hidden; /* Corta si la imagen no es proporcional */
}

.img-comida {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Ajusta la foto cubriendo el área sin deformarse */
  display: block;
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
  color: #1a1a1a;
}

.info-receta p {
  color: #444;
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
  color: #1a1a1a;
}
</style>