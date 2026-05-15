<script setup>
// Cambiamos el evento genérico por dos específicos
const emit = defineEmits(['irRecetaRapida', 'irPlanificarMenu'])
</script>

<template>
  <div class="home-view">
    <h1>Hola de nuevo, Marina</h1>
    <p>¿Qué quieres hacer hoy?</p>
    
    <div class="buttons-container">
      <button @click="emit('irRecetaRapida')" class="btn btn-black btn-principal">
        Receta rápida
      </button>
      <button @click="emit('irPlanificarMenu')" class="btn btn-white btn-principal">
        Planificar menú
      </button>
    </div>

    <div class="carousel-window">
      <div class="carousel-track">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
        <img src="../assets/plato1.jpg" alt="Plato">
      </div>
    </div>

  </div>
</template>

<style scoped>
    .home-view {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 80vh;
    }

    /* 1. Hacemos el H1 más grande y quitamos su margen inferior */
    h1 {
    font-size: 3.5rem; /* Ajusta este número según prefieras */
    margin-bottom: 0;  /* Quitamos el espacio de abajo del título */
    font-weight: 800;  /* Opcional: para hacerlo más grueso como en el diseño */
    }

    /* 2. Ajustamos el párrafo para que esté más cerca */
    p {
    color: #555555;
    font-size: 1.2rem;
    margin-top: 5px;   /* Un valor pequeño para que no pegue del todo pero esté cerca */
    }

    /* Esta es la clave para ponerlos en fila */
    .buttons-container {
    display: flex;         /* Activa flexbox para los hijos directos (los botones) */
    flex-direction: row;   /* Los coloca en fila (es el valor por defecto) */
    gap: 15px;             /* Crea un espacio de 15px entre el botón 1 y el 2 */
    margin-top: 20px;      /* Separa el grupo de botones del texto de arriba */
    }

    .btn-principal {
    padding: 10px 20px;
    cursor: pointer;
    }

    p {
    color: #555555; /* Un gris oscuro estándar */
    font-size: 1.1rem;
    margin-top: 10px;
    }

        .carousel-window {
    width: 100%;
    overflow: hidden; /* Corta las imágenes que salen de la pantalla */
    margin-top: 50px;
    background-color: transparent;
    }

    .carousel-track {
    display: flex;
    width: max-content; /* Permite que la fila sea tan larga como las imágenes */
    animation: scroll-infinito 20s linear infinite;
    }

    .carousel-track img {
    width: 250px; /* Tamaño fijo para consistencia */
    height: 350px;
    object-fit: cover;
    border-radius: 20px;
    margin: 0 10px;
    }

    /* Definición de la animación */
    @keyframes scroll-infinito {
    0% {
        transform: translateX(0);
    }
    100% {
        /* Desplaza exactamente la mitad del ancho total del track */
        transform: translateX(-50%);
    }
    }

</style>