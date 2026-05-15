<template>
  <div class="receta-rapida">
    <header class="header-principal">
      <h1>Receta rápida</h1>
    </header>

    <div class="seccion">
      
      <!-- SECCIÓN TIEMPO -->
      <div class="tiempo-seccion">
        <h2 class="sub-header">¿Cuánto tiempo tienes disponible?</h2>
        
        <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'tiempo' }">
          <div class="icono-principal icono-tiempo" @click="toggle('tiempo')">
            <img src="../assets/icon_tiempo.png" alt="Tiempo">
            <span>Tiempo</span>
          </div>
          
          <div class="sub-burbujas">
            <div class="burbuja"><span>15m</span></div>
            <div class="burbuja"><span>30m</span></div>
            <div class="burbuja"><span>1h</span></div>
            <div class="burbuja"><span>2h+</span></div>
          </div>
        </div>
      </div>

      <!-- CONTENEDOR DE INGREDIENTES -->
      <div class="ingredientes-container">
        <h2 class="sub-header">¿Qué ingredientes tienes?</h2>
        
        <div class="categorias-flex">
          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'verdura' }">
            <div class="icono-principal" @click="toggle('verdura')">
              <img src="../assets/icon_verdura.png" alt="Verdura">
              <span>Verdura</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/zanahoria.png"></div>
              <div class="burbuja"><img src="../assets/pimiento.png"></div>
              <div class="burbuja"><img src="../assets/tomate.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>

          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'carne' }">
            <div class="icono-principal" @click="toggle('carne')">
              <img src="../assets/icon_carne.png" alt="Carne">
              <span>Carne</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/vaca.png"></div>
              <div class="burbuja"><img src="../assets/pollo.png"></div>
              <div class="burbuja"><img src="../assets/pavo.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>

          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'lacteos' }">
            <div class="icono-principal" @click="toggle('lacteos')">
              <img src="../assets/icon_lacteos.png" alt="Lácteos">
              <span>Lácteos</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/leche.png"></div>
              <div class="burbuja"><img src="../assets/queso.png"></div>
              <div class="burbuja"><img src="../assets/yogur.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- CONTENEDOR DE EXTRAS (NUEVO) -->
      <div class="ingredientes-container extras-container">
        <h2 class="sub-header">¿Te falta algo más?</h2>
        
        <div class="categorias-flex">
          <!-- Trastos -->
          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'trastos' }">
            <div class="icono-principal" @click="toggle('trastos')">
              <img src="../assets/icon_trastos.png" alt="Trastos">
              <span>Trastos</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/horno.png"></div>
              <div class="burbuja"><img src="../assets/batidora.png"></div>
              <div class="burbuja"><img src="../assets/sarten.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>

          <!-- Ingredientes Raros -->
          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'raros' }">
            <div class="icono-principal" @click="toggle('raros')">
              <img src="../assets/icon_raros.png" alt="Raros">
              <span>Raros</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/especia1.png"></div>
              <div class="burbuja"><img src="../assets/especia2.png"></div>
              <div class="burbuja"><img src="../assets/salsa.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>

          <!-- Otros -->
          <div class="categoria-wrapper" :class="{ 'is-open': abierta === 'otros_cat' }">
            <div class="icono-principal" @click="toggle('otros_cat')">
              <img src="../assets/icon_otros.png" alt="Otros">
              <span>Otros</span>
            </div>
            <div class="sub-burbujas">
              <div class="burbuja"><img src="../assets/huevo.png"></div>
              <div class="burbuja"><img src="../assets/pan.png"></div>
              <div class="burbuja"><img src="../assets/aceite.png"></div>
              <div class="burbuja"><img src="../assets/otros.png"></div>
            </div>
          </div>
        </div>

        <div class="footer-acciones">
            <button @click="irAReceta" class="btn-ver-receta">
            Ver receta
            </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Definimos los eventos que este componente puede enviar al padre (App.vue)
const emit = defineEmits(['volver', 'ver-receta']);

const abierta = ref(null);

const toggle = (categoria) => {
  abierta.value = abierta.value === categoria ? null : categoria;
};

const irAReceta = () => {
  emit('ver-receta');
};
</script>

<style scoped>
/* Agrega estos nuevos estilos al principio */
.receta-rapida {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header-principal {
  width: 100%;
  text-align: left;
  margin-bottom: 50px;
  padding-left: 5%;
}

.header-principal h1 {
  font-size: 2.5rem;
  margin: 0;
}

/* Modifica .seccion para quitar el margin-top porque ya lo compensa el header-principal */
.seccion {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.tiempo-seccion {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 50px;
}

.ingredientes-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  max-width: 800px;
  margin-bottom: 40px; /* Separación entre contenedores */
}

.sub-header {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
}

.categorias-flex {
  display: flex;
  justify-content: center;
  gap: 50px; 
}

.categoria-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 110px;
}

.icono-principal {
  width: 100px;
  height: 100px;
  border: 2px solid black;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: white;
  z-index: 10;
  transition: transform 0.2s;
}

.icono-tiempo {
  border-color: #333;
}

.icono-principal:active { transform: scale(0.95); }
.icono-principal img { width: 45px; }
.icono-principal span { font-size: 0.9rem; font-weight: bold; }

.sub-burbujas {
  position: absolute;
  top: 110px;
  left: 50%;
  transform: translateX(-50%) translateY(-20px);
  display: flex;
  gap: 12px;
  padding: 10px;
  opacity: 0;
  pointer-events: none;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  white-space: nowrap;
}

.is-open .sub-burbujas {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}

.burbuja {
  width: 55px;
  height: 55px;
  background: white;
  border: 2px solid #ccc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.3s ease;
}

.burbuja span {
  font-size: 0.8rem;
  font-weight: bold;
}

.burbuja:hover {
  border-color: #000000;
  background-color: #f0f8ff;
}

.burbuja img { width: 30px; }

/* Estilos para el botón final */
.footer-acciones {
  margin: 40px 0 60px 0;
  display: flex;
  justify-content: center;
}

.btn-ver-receta {
  background-color: #000;
  color: white;
  padding: 15px 45px;
  border-radius: 30px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  border: none;
  transition: transform 0.2s, background-color 0.2s;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.btn-ver-receta:hover {
  background-color: #333;
  transform: scale(1.05);
}

.btn-ver-receta:active {
  transform: scale(0.95);
}
</style>

