<template>
  <div class="planificar-menu">
    <header class="header-principal">
      <h1>Planificar Menú</h1>
    </header>

    <div class="seccion-necesidades">
      <!-- 1. NECESIDADES (Selección Única) -->
      <h2 class="sub-header">¿Qué necesidades tienes?</h2>
      <div class="categorias-flex">
        <div 
          v-for="tipo in ['ejercicio', 'concentracion', 'ahorrar']" 
          :key="tipo" 
          class="categoria-wrapper"
        >
          <div 
            class="icono-principal" 
            @click="seleccionarNecesidad(tipo)"
            :class="{ 'is-selected': necesidadSeleccionada === tipo }"
          >
            <img :src="`../assets/icon_${tipo}.png`" :alt="tipo">
            <span>{{ tipo }}</span>
          </div>
        </div>
      </div>

      <!-- 2. PLANIFICACIÓN (Selección Múltiple) -->
      <h2 class="sub-header">¿Qué quieres planificar?</h2>
      <div class="categorias-flex">
        <div 
          v-for="momento in ['desayuno', 'comida', 'cena']" 
          :key="momento" 
          class="categoria-wrapper"
        >
          <div 
            class="icono-principal" 
            @click="toggleMomento(momento)"
            :class="{ 'is-selected': momentosSeleccionados.has(momento) }"
          >
            <img :src="`../assets/icon_${momento}.png`" :alt="momento">
            <span>{{ momento }}</span>
          </div>
        </div>
      </div>

      <!-- 3. PRIORIDAD -->
      <h2 class="sub-header">¿Qué recetas quieres priorizar?</h2>
      <div class="prioridad-flex">
        <button @click="prioridad = 'propias'" class="btn" :class="prioridad === 'propias' ? 'btn-black' : 'btn-white'">Las mías</button>
        <button @click="prioridad = 'nuevas'" class="btn" :class="prioridad === 'nuevas' ? 'btn-black' : 'btn-white'">Nuevas</button>
      </div>

      <!-- CALENDARIO -->
      <h2 class="sub-header">¿Para qué días quieres planificar?</h2>
      <div class="calendario-pro-wrapper">
        <VDatePicker v-model="diasSeleccionados" expanded multiple :attributes="attributes" />
      </div>

      <div class="footer-acciones">
        <button 
          @click="verRecetas" 
          class="btn-ver-recetas"
          :disabled="botonVerDisabled"
          :class="{ 'btn-disabled': botonVerDisabled }"
        >
          Ver recetas
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const emit = defineEmits(['ver-recetas']);

// ESTADOS
const necesidadSeleccionada = ref('ejercicio'); // Selección única (Radio)
const momentosSeleccionados = ref(new Set());    // Selección múltiple (Toggle)
const prioridad = ref('propias');
const diasSeleccionados = ref([]);

// LÓGICA DE SELECCIÓN
const seleccionarNecesidad = (tipo) => {
  necesidadSeleccionada.value = tipo;
};

const toggleMomento = (momento) => {
  if (momentosSeleccionados.value.has(momento)) {
    momentosSeleccionados.value.delete(momento);
  } else {
    momentosSeleccionados.value.add(momento);
  }
};

// BOTÓN DISABLED SI NO HAY MOMENTOS
const botonVerDisabled = computed(() => {
  return momentosSeleccionados.value.size === 0 || diasSeleccionados.value.length === 0;
});

// CALENDARIO ATTRIBUTES
const attributes = computed(() => [
  {
    highlight: { contentClass: 'dia-seleccionado-custom' },
    dates: diasSeleccionados.value,
  },
]);

const verRecetas = () => {
  const fechasOrdenadas = [...diasSeleccionados.value].sort((a, b) => a - b);
  const fechasFormateadas = fechasOrdenadas.map(date => date.toLocaleDateString('es-ES'));

  emit('ver-recetas', { 
    necesidad: necesidadSeleccionada.value,
    momentos: Array.from(momentosSeleccionados.value),
    prioridad: prioridad.value,
    dias: fechasFormateadas 
  });
};
</script>

<style scoped>
<style scoped>
/* Estilo para el círculo seleccionado */
.icono-principal.is-selected {
  background-color: black !important;
  color: white !important;
}

.icono-principal.is-selected img {
  filter: brightness(0) invert(1); /* Pone el icono en blanco si es oscuro */
}

/* Estilo para el botón deshabilitado */
.btn-ver-recetas:disabled {
  background-color: #ccc;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

.calendario-pro-wrapper {
  width: 100%;
  max-width: 450px;
  margin-bottom: 50px;
  border: 2px solid black;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
}

.btn-ver-recetas {
  /* ... tus estilos del botón ... */
  background-color: #000;
  color: white;
  padding: 15px 45px;
  border-radius: 30px;
  font-weight: bold;
  cursor: pointer;
  border: none;
}
</style>

<style scoped>
.planificar-menu {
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

.seccion-necesidades {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.sub-header {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 40px;
  text-align: center;
}

.categorias-flex {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin-bottom: 60px;
}

/* Estilos específicos para la sección de botones de prioridad */
.prioridad-flex {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 60px;
}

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

.footer-acciones {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  width: 100%;
}

.btn-ver-recetas {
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

.btn-ver-recetas:hover {
  background-color: #333;
  transform: scale(1.05);
}

.btn-ver-recetas:active {
  transform: scale(0.95);
}

</style>