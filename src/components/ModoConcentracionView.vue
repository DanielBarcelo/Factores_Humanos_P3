<template>
  <div class="concentracion-container">
    
    <header class="header-titulos">
      <h1>¿Qué te parecen estas recetas?</h1>
      <h2 class="subtitulo-momento">{{ momentoActual.charAt(0).toUpperCase() + momentoActual.slice(1) }}</h2>
    </header>

<div class="carrusel-wrapper">
      <div class="carrusel-tarjetas">
        
        <div 
          v-for="(tarjeta, index) in tarjetasActuales" 
          :key="tarjeta.dia" 
          class="draggable-wrapper"
          draggable="true"
          @dragstart="iniciarArrastre($event, index)"
          @dragover.prevent
          @dragenter.prevent
          @drop="soltarTarjeta($event, index)"
        >
          <TarjetaReceta 
            :dia="tarjeta.dia"
            :receta="tarjeta.receta"
            :fijada="tarjeta.fijada"
            @fijar="toggleFijarTarjeta(index)"
            @ver-detalle="$emit('ver-detalle', $event)"
          />
        </div>

      </div>
    </div>

    <div class="controles-inferiores">
      
      <div class="control-item" @click="refrescarRecetas">
        <button class="btn-circular border-btn">
          <span>🔄</span>
        </button>
        <span class="txt-control">¿No te han gustado?</span>
      </div>

      <div 
        class="control-item" 
        @click="botonConfirmarDesbloqueado ? confirmarSeleccion() : null" 
        :class="{ 'desactivado': !botonConfirmarDesbloqueado }"
      >
        <button class="btn-circular check-btn">
          <span>✔</span>
        </button>
        <span class="txt-control">Confirmar selección<br>de recetas</span>
      </div>

      <div class="control-item solo-texto">
        <span class="txt-control" style="margin-bottom: 5px;">Recetas fijadas<br>(contador)</span>
        <div class="contador-badge">{{ totalFijadas }}</div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import TarjetaReceta from './TarjetaReceta.vue'

const props = defineProps({
  datos: Object
})

const emit = defineEmits(['ver-detalle', 'finalizar-plan'])

// BASE DE DATOS EXTENDIDA
const baseDeDatosRecetas = [
  // --- DESAYUNOS ---
  { id: 1, nombre: 'Pancakes de Avena', descripcion: 'Desayuno alto en proteínas ideal para antes o después de entrenar.', momento: 'desayuno', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 2, nombre: 'Huevos Revueltos con Pavo', descripcion: 'Mucha proteína y energía rápida para empezar el día con fuerza.', momento: 'desayuno', guardada: false, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 3, nombre: 'Tortilla de Claras', descripcion: 'Opción ultraligera y proteica para definir musculatura.', momento: 'desayuno', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 4, nombre: 'Tostadas con Aguacate', descripcion: 'Grasas saludables perfectas para mantener el foco mental toda la mañana.', momento: 'desayuno', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 5, nombre: 'Batido de Matcha y Plátano', descripcion: 'Antioxidantes y energía sostenida sin el bajón del café tradicional.', momento: 'desayuno', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 6, nombre: 'Tostadas con Crema de Cacahuete', descripcion: 'Rico en fósforo y grasas buenas para el cerebro.', momento: 'desayuno', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 7, nombre: 'Yogur con Granola', descripcion: 'Un clásico económico, rápido de preparar y muy saciante.', momento: 'desayuno', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 8, nombre: 'Porridge de Avena y Manzana', descripcion: 'Ingredientes de despensa muy baratos que rinden para muchos días.', momento: 'desayuno', guardada: false, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 9, nombre: 'Pan con Tomate y Aceite', descripcion: 'El desayuno mediterráneo por excelencia, rico y muy asequible.', momento: 'desayuno', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },

  // --- COMIDAS ---
  { id: 10, nombre: 'Arroz con Pollo y Brócoli', descripcion: 'El plato definitivo para recuperación muscular. Carbohidratos y proteína limpia.', momento: 'comida', guardada: true, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 11, nombre: 'Pasta Integral con Atún', descripcion: 'Recarga de glucógeno y proteínas. Perfecto para los días de entrenamiento pesado.', momento: 'comida', guardada: false, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 12, nombre: 'Ternera con Boniato', descripcion: 'Hierro y carbohidratos de absorción lenta para máxima fuerza.', momento: 'comida', guardada: true, necesidad: 'ejercicio', trastos: 'muchos' },
  { id: 13, nombre: 'Salmón al Horno', descripcion: 'Dosis masiva de Omega-3, el mejor aliado para largas sesiones de estudio o trabajo.', momento: 'comida', guardada: false, necesidad: 'concentracion', trastos: 'medios' },
  { id: 14, nombre: 'Ensalada de Quinoa y Nueces', descripcion: 'Superalimentos combinados para evitar la pesadez y el sueño después de comer.', momento: 'comida', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 15, nombre: 'Poke Bowl de Atún', descripcion: 'Comida fresca, ligera y rica en ácidos grasos para la memoria.', momento: 'comida', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 16, nombre: 'Lentejas Estofadas', descripcion: 'Nutrición espectacular a un precio ridículo. Rinde para varios tuppers.', momento: 'comida', guardada: true, necesidad: 'ahorrar', trastos: 'medios' },
  { id: 17, nombre: 'Macarrones con Tomate', descripcion: 'Un salvavidas de fin de mes. Fácil, rapidísimo y gusta a todo el mundo.', momento: 'comida', guardada: false, necesidad: 'ahorrar', trastos: 'muchos' },
  { id: 18, nombre: 'Garbanzos con Espinacas', descripcion: 'Legumbres de bote salteadas. Nutritivo y cuida tu bolsillo.', momento: 'comida', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },

  // --- CENAS ---
  { id: 19, nombre: 'Ensalada de Pollo Asado', descripcion: 'Cena ligera alta en proteína para alimentar el músculo mientras duermes.', momento: 'cena', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 20, nombre: 'Merluza al Vapor', descripcion: 'Cero grasas pesadas, digestión rápida y proteína de alta calidad.', momento: 'cena', guardada: false, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 21, nombre: 'Pechuga de Pavo a la Plancha', descripcion: 'Acompañada de espárragos. Simple y directo para tu dieta.', momento: 'cena', guardada: true, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 22, nombre: 'Crema de Calabaza', descripcion: 'Cena muy suave que facilita el descanso nocturno y asienta las ideas del día.', momento: 'cena', guardada: true, necesidad: 'concentracion', trastos: 'muchos' },
  { id: 23, nombre: 'Pescado Azul al Horno', descripcion: 'Sardinas o caballa. Un último empujón de grasas saludables antes de dormir.', momento: 'cena', guardada: false, necesidad: 'concentracion', trastos: 'medios' },
  { id: 24, nombre: 'Ensalada de Espinacas', descripcion: 'Rica en magnesio para calmar el sistema nervioso tras un día de máxima atención.', momento: 'cena', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 25, nombre: 'Tortilla Francesa', descripcion: 'Dos huevos y listo. La cena más socorrida, barata y rápida que existe.', momento: 'cena', guardada: false, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 26, nombre: 'Sopa de Fideos', descripcion: 'Reconfortante, caliente e ideal para aprovechar caldo casero.', momento: 'cena', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 27, nombre: 'Salteado de Verduras', descripcion: 'Aprovecha las verduras de temporada que estén en oferta en el súper.', momento: 'cena', guardada: false, necesidad: 'ahorrar', trastos: 'medios' },
]

// 2. ESTADOS
const indiceMomentoActual = ref(0) 
const tarjetasActuales = ref([])    
const historialSeleccionado = ref([]) 
const indiceRotacion = ref(0)

// definimos el valor de cada momento para poder ordenarlos
const ordenCronologico = { desayuno: 1, comida: 2, cena: 3 }

// Creamos una lista ordenada automáticamente basada en lo que eligió el usuario
const momentosOrdenados = computed(() => {
  if (!props.datos?.momentos) return []
  return [...props.datos.momentos].sort((a, b) => ordenCronologico[a] - ordenCronologico[b])
})

// leemos de la lista ya ordenada, no de la original
const momentoActual = computed(() => {
  return momentosOrdenados.value[indiceMomentoActual.value] || 'comida'
})

const recetasFiltradas = computed(() => {
  return baseDeDatosRecetas.filter(receta => receta.momento === momentoActual.value)
})

const botonConfirmarDesbloqueado = computed(() => {
  if (!tarjetasActuales.value || tarjetasActuales.value.length === 0) return false
  return tarjetasActuales.value.every(tarjeta => tarjeta.fijada === true)
})

const totalFijadas = computed(() => {
  return tarjetasActuales.value.filter(t => t.fijada).length
})

// 3. FUNCIONES LÓGICAS
const inicializarTarjetas = () => {
  if (!props.datos?.dias) return
  
  tarjetasActuales.value = props.datos.dias.map(dia => ({
    dia: dia,
    receta: null,
    fijada: false
  }))

  indiceRotacion.value = 0
  refrescarRecetas()
}

const refrescarRecetas = () => {
  const disponibles = recetasFiltradas.value
  if (disponibles.length === 0) return

  tarjetasActuales.value = tarjetasActuales.value.map(tarjeta => {
    if (tarjeta.fijada && tarjeta.receta !== null) return tarjeta
    
    let poolElegible = disponibles;

    if (props.datos?.necesidad) {
      const porNecesidad = poolElegible.filter(r => r.necesidad === props.datos.necesidad);
      if (porNecesidad.length > 0) poolElegible = porNecesidad;
    }

    if (props.datos?.prioridad === 'propias') {
      const guardadas = poolElegible.filter(r => r.guardada === true);
      if (guardadas.length > 0) poolElegible = guardadas;
    } else if (props.datos?.prioridad === 'nuevas') {
      const nuevas = poolElegible.filter(r => r.guardada === false);
      if (nuevas.length > 0) poolElegible = nuevas;
    }

    let recetaAsignada;

    if (!tarjeta.receta) {
      recetaAsignada = poolElegible[indiceRotacion.value % poolElegible.length];
      indiceRotacion.value++;
    } else {
      const indexActual = poolElegible.findIndex(r => r.id === tarjeta.receta.id);
      let nextIndex = 0;
      if (indexActual !== -1) {
        nextIndex = (indexActual + 1) % poolElegible.length;
      }
      recetaAsignada = poolElegible[nextIndex];
    }

    return {
      ...tarjeta,
      receta: recetaAsignada
    }
  })
}

const toggleFijarTarjeta = (index) => {
  if (!tarjetasActuales.value[index].receta) return 
  tarjetasActuales.value[index].fijada = !tarjetasActuales.value[index].fijada
}

const confirmarSeleccion = () => {
  if (!botonConfirmarDesbloqueado.value) return

  historialSeleccionado.value.push({
    momento: momentoActual.value,
    recetasElegidas: [...tarjetasActuales.value]
  })

  if (indiceMomentoActual.value < momentosOrdenados.value.length - 1) {
    indiceMomentoActual.value++ 
    inicializarTarjetas() 
  } else {
    emit('finalizar-plan', historialSeleccionado.value)
  }
}

// --- LÓGICA DE DRAG AND DROP ---
const arrastrandoIndex = ref(null);

const iniciarArrastre = (event, index) => {
  arrastrandoIndex.value = index;
  event.dataTransfer.effectAllowed = 'move';
};

const soltarTarjeta = (event, indexDestino) => {
  const indexOrigen = arrastrandoIndex.value;
  
  if (indexOrigen !== null && indexOrigen !== indexDestino) {
    // Intercambiamos SOLAMENTE la receta y si está fijada.
    // El 'día' (la fecha) se queda intacto en su columna original.
    const recetaOrigen = tarjetasActuales.value[indexOrigen].receta;
    const fijadaOrigen = tarjetasActuales.value[indexOrigen].fijada;

    tarjetasActuales.value[indexOrigen].receta = tarjetasActuales.value[indexDestino].receta;
    tarjetasActuales.value[indexOrigen].fijada = tarjetasActuales.value[indexDestino].fijada;

    tarjetasActuales.value[indexDestino].receta = recetaOrigen;
    tarjetasActuales.value[indexDestino].fijada = fijadaOrigen;
  }
  
  arrastrandoIndex.value = null; // Reseteamos el estado
};

// WATCHER: Para reiniciar las tarjetas cada vez que cambian los datos del plan (necesidad, prioridad o días)
watch(() => props.datos, () => {
  inicializarTarjetas()
}, { deep: true })

onMounted(() => {
  inicializarTarjetas()
})
</script>

<style scoped>
/* CONTENEDOR GENERAL */
.concentracion-container {
  padding: 0 0 20px 0;
  display: flex;
  flex-direction: column;
}

/* CABECERA Y TÍTULOS */
.header-titulos {
  padding: 0 5%;
  margin-bottom: 20px;
}
.header-titulos h1 {
  font-size: 2rem;
  margin-bottom: 5px;
  color: #1a1a1a;
}
.subtitulo-momento {
  font-size: 1.5rem;
  font-weight: bold;
  color: #1a1a1a;
  margin: 0;
}

/* ZONA DEL CARRUSEL DE TARJETAS */
.carrusel-wrapper {
  width: 100%;
  padding-left: 5%;
}

.carrusel-tarjetas {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 20px;
  padding-right: 5%;
  scrollbar-width: none; 
}
.carrusel-tarjetas::-webkit-scrollbar {
  display: none; 
}

/* CONTROLES INFERIORES */
.controles-inferiores {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 40px;
  margin-top: 30px;
  padding: 0 20px;
}

.control-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  cursor: pointer;
  width: 120px;
}

.control-item.solo-texto {
  cursor: default;
}

.control-item.desactivado {
  cursor: not-allowed;
  pointer-events: none; 
}

.control-item.desactivado .check-btn {
  background-color: #ccc !important; 
  color: #888 !important;            
  box-shadow: none !important;
}

.control-item.desactivado .txt-control {
  color: #888; 
}

.btn-circular {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: inherit;
  transition: all 0.2s ease;
}

.btn-circular.border-btn {
  background: white;
  border: 4px solid black;
  color: black;
}

.btn-circular.check-btn {
  background: black;
  border: none;
  color: white;
}

.btn-circular span {
  font-size: 2rem;
}

.txt-control {
  font-weight: bold;
  font-size: 0.9rem;
  color: #1a1a1a;
}

.contador-badge {
  font-size: 1.5rem;
  font-weight: bold;
}

.draggable-wrapper {
  flex: 0 0 280px; /* Obliga a que el contenedor mida siempre 280px y NO se encoja */
  cursor: grab;
  display: flex;   /* Ayuda a que la tarjeta interior ocupe bien el espacio */
}

.draggable-wrapper:active {
  cursor: grabbing;
}

/* =========================================
   DISEÑO RESPONSIVE (MÓVILES Y PANTALLAS PEQUEÑAS)
   ========================================= */
@media (max-width: 768px) {
  /* Hacemos los títulos un poco más pequeños */
  .header-titulos h1 {
    font-size: 1.5rem;
  }
  .subtitulo-momento {
    font-size: 1.2rem;
  }

  /* Ajustamos los botones inferiores para que no se aplasten */
  .controles-inferiores {
    gap: 15px; /* Menos espacio entre botones */
    flex-wrap: wrap; /* Si no caben, que bajen a la siguiente línea */
    padding: 0 10px;
  }

  .control-item {
    width: 90px; /* Reducimos el ancho del contenedor del botón */
  }

  .btn-circular {
    width: 55px; /* Botones un poco más pequeños para dedos */
    height: 55px;
  }

  .btn-circular span {
    font-size: 1.5rem;
  }

  .txt-control {
    font-size: 0.8rem; /* Texto descriptivo más pequeño */
  }

  .contador-badge {
    font-size: 1.2rem;
    width: 35px;
    height: 35px;
  }

  /* Hacemos las tarjetas más estrechas (de 280px a 240px) */
  .draggable-wrapper, 
  .tarjeta {
    flex: 0 0 240px !important;
  }
  
  /* Reducimos el padding lateral del carrusel */
  .carrusel-wrapper {
    padding-left: 15px;
  }
  .carrusel-tarjetas {
    padding-right: 15px;
  }
}


/* --- RESPONSIVE PLANIFICAR MENU --- */
@media (max-width: 768px) {
  .categorias-flex {
    gap: 15px; /* Reducimos el hueco de 60px a 15px */
    flex-wrap: wrap; /* Si no caben 3 en fila, el último baja a la siguiente línea */
  }
  .prioridad-flex {
    gap: 10px;
    flex-wrap: wrap;
  }
  .header-principal h1 {
    font-size: 2rem;
  }
}

</style>