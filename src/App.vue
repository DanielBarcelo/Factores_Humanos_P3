<script setup>
import { ref } from 'vue'
import HomeView from './components/HomeView.vue'
import RecetaRapidaView from './components/RecetaRapidaView.vue'
import LowEffortView from './components/LowEffortView.vue'
import PlanificarMenuView from './components/PlanificarMenuView.vue'
import ModoConcentracionView from './components/ModoConcentracionView.vue'
import LibroRecetasView from './components/LibroRecetasView.vue'

const pantallaActual = ref('home')
const historial = ref(['home'])

const datosPlanificacion = ref(null)

// Variables para el Libro de Recetas
const recetaSeleccionada = ref(null)
const modoLibro = ref('detalle') 
const planCompletoFinal = ref([]) // Guardará el menú entero de toda la semana

const irAPantalla = (nombre) => {
  pantallaActual.value = nombre
  historial.value.push(nombre)
}

const volverAtras = () => {
  if (historial.value.length > 1) {
    historial.value.pop() 
    pantallaActual.value = historial.value[historial.value.length - 1] 
  }
}

const irAHome = () => {
  pantallaActual.value = 'home'
  historial.value = ['home']
}

const irAConcentracionConDatos = (datosRecibidos) => {
  datosPlanificacion.value = datosRecibidos 
  irAPantalla('modo-concentracion')         
}

// NUEVO: Funciones para abrir el libro en sus dos modos
const abrirLibroDetalle = (receta) => {
  recetaSeleccionada.value = receta;
  modoLibro.value = 'detalle';
  irAPantalla('libro-recetas');
};

const abrirLibroRevision = (planCompleto) => {
  planCompletoFinal.value = planCompleto;
  modoLibro.value = 'revision';
  irAPantalla('libro-recetas');
};
</script>

<template>
  <div id="app-container">
    <!-- BARRA DE NAVEGACIÓN (Solo si NO es home) -->
    <nav v-if="pantallaActual !== 'home'" class="navbar-global">
      <div class="nav-left">
        <button @click="volverAtras" class="nav-btn">
          <i class="fas fa-arrow-left"></i> <!-- Usando FontAwesome o texto -->
          <span>←</span>
        </button>
        <button @click="irAHome" class="nav-btn">
          <span>🏠</span>
        </button>
      </div>
      <div class="nav-right">
        <button class="nav-btn profile-btn">
          <span>👤</span>
        </button>
      </div>
    </nav>

    <!-- VISTAS -->
    <HomeView 
      v-if="pantallaActual === 'home'" 
      @irRecetaRapida="irAPantalla('receta-rapida')" 
      @irPlanificarMenu="irAPantalla('planificar-menu')" 
    />
    
    <RecetaRapidaView 
      v-if="pantallaActual === 'receta-rapida'" 
      @volver="volverAtras"
      @ver-receta="irAPantalla('low-effort')" 
    />

    <LowEffortView v-if="pantallaActual === 'low-effort'" />

    <PlanificarMenuView 
      v-if="pantallaActual === 'planificar-menu'" 
      @volver="volverAtras" 
      @ver-recetas="irAConcentracionConDatos" 
    />

<ModoConcentracionView 
      v-show="pantallaActual === 'modo-concentracion'" 
      :datos="datosPlanificacion"
      @ver-detalle="abrirLibroDetalle"
      @finalizar-plan="abrirLibroRevision"
    />

    <LibroRecetasView 
      v-if="pantallaActual === 'libro-recetas'" 
      :receta="recetaSeleccionada"
      :modo="modoLibro" 
      :plan-completo="planCompletoFinal"
      :datos-config="datosPlanificacion"
    />

  </div>
</template>

<style>
body {
  margin: 0;
  font-family: sans-serif;
  background-color: #fdf6e9; /* El color crema de tu imagen */
}

.navbar-global {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: #fdf6e9;
}

.nav-left {
  display: flex;
  gap: 15px;
}

.nav-btn {
  background: black;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.2rem;
}

.profile-btn {
  /* Estilo específico si lo necesitas */
}
</style>