<template>
  <div class="libro-view-container">
    
    <header class="header-contexto" v-if="modo === 'revision'">
      <div class="navegacion-flechas">
        <button @click="anteriorReceta" :disabled="indiceActual === 0" class="btn-flecha">⬅</button>
        
        <div class="info-meta">
          <span class="txt-dia">{{ itemActual.dia }}</span>
          <span class="txt-separador">|</span>
          <span class="txt-momento">{{ itemActual.momento.toUpperCase() }}</span>
        </div>

        <button @click="siguienteReceta" :disabled="indiceActual === listaCronologica.length - 1" class="btn-flecha">➡</button>
      </div>
    </header>

    <div class="libro-wrapper">
      <img src="../assets/libro.png" alt="Libro" class="libro-fondo-img">
      
      <div class="btn-guardar-fijo" @click="toggleGuardar">
        <span class="icono-chincheta">{{ itemActual.receta.guardada ? '⬛' : '⬜' }}</span>
      </div>

      <div class="contenido-paginas">
        <div class="pagina izquierda">
          <h1 class="titulo-receta">{{ itemActual.receta.nombre }}</h1>
          <h2 class="subtitulo-seccion">Ingredientes</h2>
          <ul class="lista-ingredientes">
            <li>350g de tomate frito</li>
            <li>300g de calabacín</li>
            <li>550g de berenjena</li>
            <li>600g de tomate</li>
            <li>2 cebollas y 5 ajos</li>
            <li>Aceite, sal y especias</li>
          </ul>
        </div>

        <div class="pagina derecha">
          <h2 class="subtitulo-seccion">Pasos</h2>
          <ol class="lista-pasos">
            <li>Lavar y cortar las verduras en rodajas finas del mismo grosor.</li>
            <li>Preparar el sofrito con ajo, cebolla y el tomate frito en la base.</li>
            <li>Colocar las verduras intercaladas formando una espiral.</li>
            <li>Sazonar con sal, pimienta, romero y un chorro de aceite.</li>
            <li>Hornear a 180ºC durante 40-50 minutos hasta que estén tiernas.</li>
          </ol>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// PROPS con validación estricta (Parte 3, pág 17)
const props = defineProps({
  receta: Object,         // Para el modo "Ver más"
  modo: String,           // 'detalle' o 'revision'
  planCompleto: Array,    // El historialSeleccionado de App.vue
  datosConfig: Object     // Para saber el orden de los días
});

const indiceActual = ref(0);

// LÓGICA CRONOLÓGICA: Ordena por Día y luego por Momento
const listaCronologica = computed(() => {
  if (props.modo !== 'revision') return [];

  const ordenMomentos = { desayuno: 1, comida: 2, cena: 3 };
  let lista = [];

  // 1. Extraemos todos los días del plan
  const diasUnicos = props.datosConfig?.dias || [];

  // 2. Por cada día, buscamos sus momentos en orden
  diasUnicos.forEach(dia => {
    // Ordenamos los momentos que el usuario eligió
    const momentosOrdenados = [...props.planCompleto].sort((a, b) => ordenMomentos[a.momento] - ordenMomentos[b.momento]);
    
    momentosOrdenados.forEach(bloque => {
      // Buscamos la receta que se eligió para este día concreto en este momento
      const seleccion = bloque.recetasElegidas.find(r => r.dia === dia);
      if (seleccion) {
        lista.push({
          dia: dia,
          momento: bloque.momento,
          receta: seleccion.receta
        });
      }
    });
  });

  return lista;
});

// Getter de la receta que se está mostrando ahora
const itemActual = computed(() => {
  if (props.modo === 'revision') {
    return listaCronologica.value[indiceActual.value];
  } else {
    return { receta: props.receta, dia: '', momento: '' };
  }
});

// Navegación
const siguienteReceta = () => {
  if (indiceActual.value < listaCronologica.value.length - 1) indiceActual.value++;
};

const anteriorReceta = () => {
  if (indiceActual.value > 0) indiceActual.value--;
};

const toggleGuardar = () => {
  itemActual.value.receta.guardada = !itemActual.value.receta.guardada;
};
</script>

<style scoped>
.libro-view-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

/* Encabezado de Navegación */
.header-contexto {
  margin-bottom: 20px;
  width: 100%;
  max-width: 1000px;
}

.navegacion-flechas {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 10px 25px;
  border-radius: 30px;
  border: 2px solid black;
}

.info-meta {
  font-weight: bold;
  font-size: 1.2rem;
}

.btn-flecha {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
}
.btn-flecha:disabled {
  opacity: 0.2;
  cursor: not-allowed;
}

/* El Libro y su contenido */
.libro-wrapper {
  position: relative;
  width: 100%;
  max-width: 1100px;
}

.libro-fondo-img {
  width: 100%;
  height: auto;
  display: block;
}

.contenido-paginas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  padding: 6% 8%; /* Ajuste para que el texto caiga dentro de las páginas */
}

.pagina {
  flex: 1;
  padding: 0 4%;
  overflow-y: auto;
}

/* Estilos de texto manuscrito o limpio */
.titulo-receta {
  font-size: 2.2rem;
  margin-bottom: 20px;
  color: #1a1a1a;
}

.subtitulo-seccion {
  font-size: 1.5rem;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  padding-bottom: 5px;
  margin-bottom: 15px;
}

.lista-ingredientes, .lista-pasos {
  line-height: 1.6;
  font-size: 1.05rem;
}

li {
  margin-bottom: 12px;
}

/* Botón de Chincheta Fijo */
.btn-guardar-fijo {
  position: absolute;
  top: 5%;
  right: 12%;
  background: white;
  padding: 10px;
  border-radius: 5px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  cursor: pointer;
  z-index: 10;
}

.icono-chincheta {
  font-size: 1.5rem;
}
</style>