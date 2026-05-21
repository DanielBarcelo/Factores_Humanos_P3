<template>
  <div class="concentracion-container">
    
   <header class="header-titulos">
      <h1>
        ¿Qué te parecen estas recetas?
        <br>
        <span class="subtitulo-momento" style="font-size: 1.5rem; font-weight: bold; display: block; margin-top: 5px;">
          {{ momentoActual.charAt(0).toUpperCase() + momentoActual.slice(1) }}
        </span>
      </h1>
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
            :guardada="tarjeta.guardada"
            @fijar="toggleFijarTarjeta(index)"
            @ver-detalle="$emit('ver-detalle', $event)"
            @guardar-perfil="guardarEnPerfil(index)"
          />
        </div>

      </div>
    </div>

    <div class="controles-inferiores">
      
      <div class="control-item recarga-especial" @click="refrescarRecetas">
        <button class="btn-recarga-img">
          <img src="../assets/boton_recarga.png" alt="Recargar" title="Mostrar otra selección de recetas para este momento del día">
        </button>
        <span class="txt-control">Cambiar</span>
      </div>

      <div 
        class="control-item" 
        @click="botonConfirmarDesbloqueado ? confirmarSeleccion() : null" 
        :class="{ 'desactivado': !botonConfirmarDesbloqueado }"
      >
        <button class="btn-circular check-btn">
          <img src="../assets/tick.png" alt="Confirmar" title="Confirmar selección de recetas para este momento del día">
        </button>
        <span class="txt-control">Confirmar </span>
      </div>

      <div class="control-item solo-texto">
        <span class="txt-control" style="margin-bottom: 5px;">Recetas fijadas<br></span>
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

const emit = defineEmits(['ver-detalle', 'finalizar-plan', 'guardar-perfil'])

// REQUISITO 1: BASE DE DATOS EXTENDIDA CON PROPIEDAD 'imagen'
const baseDeDatosRecetas = [
  // --- DESAYUNOS ---
  { id: 1, nombre: 'Pancakes de Avena', imagen: 'pancakes.jpg', descripcion: 'Desayuno alto en proteínas ideal para antes o después de entrenar.', momento: 'desayuno', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 2, nombre: 'Huevos Revueltos con Pavo', imagen: 'huevos_pavo.jpg', descripcion: 'Mucha proteína y energía rápida para empezar el día con fuerza.', momento: 'desayuno', guardada: false, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 3, nombre: 'Tortilla de Claras', imagen: 'tortillas.jpg', descripcion: 'Opción ultraligera y proteica para definir musculatura.', momento: 'desayuno', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 4, nombre: 'Tostadas con Aguacate', imagen: 'tostadas_aguacate.jpg', descripcion: 'Grasas saludables perfectas para mantener el foco mental toda la mañana.', momento: 'desayuno', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 5, nombre: 'Batido de Matcha y Plátano', imagen: 'batido_matcha.jpg', descripcion: 'Antioxidantes y energía sostenida sin el bajón del café tradicional.', momento: 'desayuno', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 6, nombre: 'Tostadas con Crema de Cacahuete', imagen: 'tostadas_cacahuete.jpg', descripcion: 'Rico en fósforo y grasas buenas para el cerebro.', momento: 'desayuno', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 7, nombre: 'Yogur con Granola', imagen: 'yogur_granola.jpg', descripcion: 'Un clásico económico, rápido de preparar y muy saciante.', momento: 'desayuno', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 8, nombre: 'Porridge de Avena y Manzana', imagen: 'porridge.jpg', descripcion: 'Ingredientes de despensa muy baratos que rinden para muchos días.', momento: 'desayuno', guardada: false, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 9, nombre: 'Pan con Tomate y Aceite', imagen: 'pan_tomate.jpg', descripcion: 'El desayuno mediterráneo por excelencia, rico y muy asequible.', momento: 'desayuno', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },

  // --- COMIDAS ---
  { id: 10, nombre: 'Arroz con Pollo y Brócoli', imagen: 'arroz_pollo.jpg', descripcion: 'El plato definitivo para recuperación muscular. Carbohidratos y proteína limpia.', momento: 'comida', guardada: true, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 11, nombre: 'Pasta Integral con Atún', imagen: 'pasta_atun.jpg', descripcion: 'Recarga de glucógeno y proteínas. Perfecto para los días de entrenamiento pesado.', momento: 'comida', guardada: false, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 12, nombre: 'Ternera con Boniato', imagen: 'ternera_boniato.jpg', descripcion: 'Hierro y carbohidratos de absorción lenta para máxima fuerza.', momento: 'comida', guardada: true, necesidad: 'ejercicio', trastos: 'muchos' },
  { id: 13, nombre: 'Salmón al Horno', imagen: 'salmon_horno.jpg', descripcion: 'Dosis masiva de Omega-3, el mejor aliado para largas sesiones de estudio o trabajo.', momento: 'comida', guardada: false, necesidad: 'concentracion', trastos: 'medios' },
  { id: 14, nombre: 'Ensalada de Quinoa y Nueces', imagen: 'ensalada_quinoa.jpg', descripcion: 'Superalimentos combinados para evitar la pesadez y el sueño después de comer.', momento: 'comida', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 15, nombre: 'Poke Bowl de Atún', imagen: 'poke_atun.jpg', descripcion: 'Comida fresca, ligera y rica en ácidos grasos para la memoria.', momento: 'comida', guardada: false, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 16, nombre: 'Lentejas Estofadas', imagen: 'lentejas.jpg', descripcion: 'Nutrición espectacular a un precio ridículo. Rinde para varios tuppers.', momento: 'comida', guardada: true, necesidad: 'ahorrar', trastos: 'medios' },
  { id: 17, nombre: 'Macarrones con Tomate', imagen: 'macarrones.jpg', descripcion: 'Un salvavidas de fin de mes. Fácil, rapidísimo y gusta a todo el mundo.', momento: 'comida', guardada: false, necesidad: 'ahorrar', trastos: 'muchos' },
  { id: 18, nombre: 'Garbanzos con Espinacas', imagen: 'garbanzos_espinacas.jpg', descripcion: 'Legumbres de bote salteadas. Nutritivo y cuida tu bolsillo.', momento: 'comida', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },

  // --- CENAS ---
  { id: 19, nombre: 'Ensalada de Pollo Asado', imagen: 'ensalada_pollo.jpg', descripcion: 'Cena ligera alta en proteína para alimentar el músculo mientras duermes.', momento: 'cena', guardada: true, necesidad: 'ejercicio', trastos: 'pocos' },
  { id: 20, nombre: 'Merluza al Vapor', imagen: 'merluza.jpg', descripcion: 'Cero grasas pesadas, digestión rápida y proteína de alta calidad.', momento: 'cena', guardada: false, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 21, nombre: 'Pechuga de Pavo a la Plancha', imagen: 'pavo_plancha.jpg', descripcion: 'Acompañada de espárragos. Simple y directo para tu dieta.', momento: 'cena', guardada: true, necesidad: 'ejercicio', trastos: 'medios' },
  { id: 22, nombre: 'Crema de Calabaza', imagen: 'crema_calabaza.jpg', descripcion: 'Cena muy suave que facilita el descanso nocturno y asienta las ideas del día.', momento: 'cena', guardada: true, necesidad: 'concentracion', trastos: 'muchos' },
  { id: 23, nombre: 'Pescado Azul al Horno', imagen: 'pescado_azul.jpg', descripcion: 'Sardinas o caballa. Un último empujón de grasas saludables antes de dormir.', momento: 'cena', guardada: false, necesidad: 'concentracion', trastos: 'medios' },
  { id: 24, nombre: 'Ensalada de Espinacas', imagen: 'ensalada_espinacas.jpg', descripcion: 'Rica en magnesio para calmar el sistema nervioso tras un día de máxima atención.', momento: 'cena', guardada: true, necesidad: 'concentracion', trastos: 'pocos' },
  { id: 25, nombre: 'Tortilla Francesa', imagen: 'tortilla_francesa.jpg', descripcion: 'Dos huevos y listo. La cena más socorrida, barata y rápida que existe.', momento: 'cena', guardada: false, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 26, nombre: 'Sopa de Fideos', imagen: 'sopa_fideos.jpg', descripcion: 'Reconfortante, caliente e ideal para aprovechar caldo casero.', momento: 'cena', guardada: true, necesidad: 'ahorrar', trastos: 'pocos' },
  { id: 27, nombre: 'Salteado de Verduras', imagen: 'salteado_verduras.jpg', descripcion: 'Aprovecha las verduras de temporada que estén en oferta en el súper.', momento: 'cena', guardada: false, necesidad: 'ahorrar', trastos: 'medios' },
]

// 2. ESTADOS
const indiceMomentoActual = ref(0) 
const tarjetasActuales = ref([])     
const historialSeleccionado = ref([]) 
const indiceRotacion = ref(0)

const ordenCronologico = { desayuno: 1, comida: 2, cena: 3 }

const momentosOrdenados = computed(() => {
  if (!props.datos?.momentos) return []
  return [...props.datos.momentos].sort((a, b) => ordenCronologico[a] - ordenCronologico[b])
})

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
    fijada: false,
    guardada: false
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

  const receta = tarjetasActuales.value[index].receta
  const guardadas = JSON.parse(localStorage.getItem('recetasGuardadas') || '[]')

  if (tarjetasActuales.value[index].fijada) {
    const yaExiste = guardadas.some(r => r.nombre === receta.nombre)
    if (!yaExiste) {
      guardadas.push(receta)
      localStorage.setItem('recetasGuardadas', JSON.stringify(guardadas))
    }
  } else {
    const filtradas = guardadas.filter(r => r.nombre !== receta.nombre)
    localStorage.setItem('recetasGuardadas', JSON.stringify(filtradas))
  }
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
    const recetaOrigen = tarjetasActuales.value[indexOrigen].receta;
    const fijadaOrigen = tarjetasActuales.value[indexOrigen].fijada;

    tarjetasActuales.value[indexOrigen].receta = tarjetasActuales.value[indexDestino].receta;
    tarjetasActuales.value[indexOrigen].fijada = tarjetasActuales.value[indexDestino].fijada;

    tarjetasActuales.value[indexDestino].receta = recetaOrigen;
    tarjetasActuales.value[indexDestino].fijada = fijadaOrigen;
  }
  
  arrastrandoIndex.value = null; 
};

const guardarEnPerfil = (index) => {
  const receta = tarjetasActuales.value[index].receta
  if (!receta) return

  tarjetasActuales.value[index].guardada = !tarjetasActuales.value[index].guardada

  const guardadas = JSON.parse(localStorage.getItem('recetasGuardadas') || '[]')
  if (tarjetasActuales.value[index].guardada) {
    const yaExiste = guardadas.some(r => r.nombre === receta.nombre)
    if (!yaExiste) {
      guardadas.push(receta)
      localStorage.setItem('recetasGuardadas', JSON.stringify(guardadas))
    }
  } else {
    const filtradas = guardadas.filter(r => r.nombre !== receta.nombre)
    localStorage.setItem('recetasGuardadas', JSON.stringify(filtradas))
  }
}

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
  max-width: 100vw;
  overflow: hidden;
}

.carrusel-tarjetas {
  display: flex;
  flex-wrap: nowrap;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 15px;
  padding-left: 5%; 
  padding-right: 5%;
  -webkit-overflow-scrolling: touch;
}

.carrusel-tarjetas::-webkit-scrollbar {
  height: 8px;
}

.carrusel-tarjetas::-webkit-scrollbar-track {
  background: #f1f1f1; 
  border-radius: 10px;
  margin: 0 5%;
}

.carrusel-tarjetas::-webkit-scrollbar-thumb {
  background: #c1c1c1; 
  border-radius: 10px;
}

.carrusel-tarjetas::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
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

.btn-circular.check-btn {
  background: black;
  border: none;
  color: white;
}

.btn-circular img {
  width: 50%; /* Controla el tamaño del icono dentro del círculo */
  height: auto;
  object-fit: contain;
}

.btn-circular span {
  font-size: 2rem;
}

/* ESTILOS REQUISITO 3: Botón de recarga especial (imagen + rotación hover) */
.recarga-especial {
  justify-content: flex-end; /* Alinea el texto abajo */
}

.btn-recarga-img {
  background: none;
  border: none;
  padding: 0;
  cursor: inherit;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.btn-recarga-img img {
  width: 100%; /* Ocupa el ancho del botón */
  height: auto;
}

/* Efecto hover copiado del botón original */
.recarga-especial:hover .btn-recarga-img {
  transform: rotate(15deg) scale(1.1);
}

.txt-control {
  font-weight: bold;
  font-size: 0.9rem;
  color: #1a1a1a;
  line-height: 1.2;
}

.contador-badge {
  font-size: 1.5rem;
  font-weight: bold;
}

.draggable-wrapper {
  flex: 0 0 280px; 
  cursor: grab;
  display: flex;   
}

.draggable-wrapper:active {
  cursor: grabbing;
}

/* DISEÑO RESPONSIVE */
@media (max-width: 768px) {
  .header-titulos h1 {
    font-size: 1.5rem;
  }
  .subtitulo-momento {
    font-size: 1.2rem;
  }

  .controles-inferiores {
    gap: 15px; 
    flex-wrap: wrap; 
    padding: 0 10px;
  }

  .control-item {
    width: 90px; 
  }

  .btn-circular,
  .btn-recarga-img {
    width: 55px; 
    height: 55px;
  }

  .btn-circular span {
    font-size: 1.5rem;
  }

  .txt-control {
    font-size: 0.8rem; 
  }

  .contador-badge {
    font-size: 1.2rem;
  }

  .draggable-wrapper {
    flex: 0 0 240px !important;
  }
  
  .carrusel-wrapper {
    padding-left: 15px;
  }
  .carrusel-tarjetas {
    padding-right: 15px;
  }
}
</style>