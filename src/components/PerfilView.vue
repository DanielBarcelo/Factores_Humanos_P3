<template>
  <div class="perfil-container">

    <!-- Cabecera del perfil -->
    <div class="perfil-header">
      <div class="avatar-wrapper">
        <div class="avatar">
          <span class="avatar-emoji">🧑‍🍳</span>
        </div>
      </div>
      <h1 class="perfil-nombre">Marina</h1>
      <p class="perfil-subtitulo">Mis recetas guardadas</p>
    </div>

    <!-- Grid de recetas guardadas -->
    <div class="recetas-section">
      <div v-if="recetasGuardadas.length === 0" class="empty-state">
        <span class="empty-icon">📭</span>
        <p>Todavía no tienes recetas guardadas.</p>
        <p class="empty-hint">Guarda recetas desde cualquier pantalla con el botón ⬜</p>
      </div>

      <div v-else class="recetas-grid">
        <div
          v-for="(receta, index) in recetasGuardadas"
          :key="index"
          class="receta-card"
          :class="{
            'trastos-pocos': receta.trastos === 'pocos',
            'trastos-medios': receta.trastos === 'medios',
            'trastos-muchos': receta.trastos === 'muchos'
          }"
        >
          <button class="btn-eliminar" @click="eliminarReceta(index)" title="Eliminar">✕</button>
          <div class="card-img">
            <span>🍲</span>
          </div>
          <div class="card-info">
            <h3>{{ receta.nombre }}</h3>
            <p>{{ receta.descripcion }}</p>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const recetasGuardadas = ref([])

onMounted(() => {
  const guardadas = localStorage.getItem('recetasGuardadas')
  if (guardadas) {
    recetasGuardadas.value = JSON.parse(guardadas)
  }
})

const eliminarReceta = (index) => {
  recetasGuardadas.value.splice(index, 1)
  localStorage.setItem('recetasGuardadas', JSON.stringify(recetasGuardadas.value))
}
</script>

<style scoped>
.perfil-container {
  min-height: 100vh;
  background-color: #fdf6e9;
  padding: 30px 20px;
  box-sizing: border-box;
}

/* --- Header --- */
.perfil-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;
}

.avatar-wrapper {
  background: black;
  border-radius: 50%;
  padding: 5px;
}

.avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background-color: #fdf6e9;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-emoji {
  font-size: 3rem;
}

.perfil-nombre {
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0;
  color: #1a1a1a;
}

.perfil-subtitulo {
  font-size: 1rem;
  color: #666;
  margin: 0;
}

/* --- Empty state --- */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #888;
}

.empty-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 15px;
}

.empty-hint {
  font-size: 0.85rem;
  color: #aaa;
}

/* --- Grid --- */
.recetas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

.receta-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.07);
  position: relative;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease;
}

.receta-card:hover {
  transform: translateY(-3px);
}

.trastos-pocos { background-color: #e2f0d9 !important; }
.trastos-medios { background-color: #fff3cd !important; }
.trastos-muchos { background-color: #fce4e4 !important; }

.btn-eliminar {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0,0,0,0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  font-size: 0.75rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.card-img {
  height: 140px;
  background-color: rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
}

.card-info {
  padding: 15px;
}

.card-info h3 {
  margin: 0 0 8px 0;
  font-size: 1.1rem;
  color: #1a1a1a;
}

.card-info p {
  margin: 0;
  font-size: 0.85rem;
  color: #555;
  line-height: 1.4;
}
</style>
