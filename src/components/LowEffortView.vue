<template>
  <div class="low-effort-container">
    <header class="receta-header">
      <div class="header-content">
        <h1>{{ nombreReceta }}</h1>
        <div class="iconos-header">
          <img src="../assets/ollas_verde.png" alt="Icono 1">
          <img src="../assets/ingredientes_verde.png" alt="Icono 2">
        </div>
      </div>
    </header>

    <div class="papel-wrapper">
      <img src="../assets/hoja_papel_CAMBIAR.png" alt="Papel" class="papel-img">
      
      <div class="papel-contenido">
        <div class="columna">
          <h3>Ingredientes</h3>
          <p>
            - 200g de pasta<br>
            - 100g de panceta<br>
            - 2 huevos<br>
            - 50g de queso parmesano<br>
            - Sal y pimienta al gusto
          </p>

          <!-- NUEVA SECCIÓN DEL BOTÓN -->
          <div class="recarga-container">
            <span class="txt-recarga">¿No te ha gustado?</span>
            <button class="btn-recarga" @click="recargarReceta">
              <img src="../assets/boton_recarga.png" alt="Recargar">
            </button>
          </div>
        </div>
        
        <div class="columna">
          <h3>Pasos</h3>
          <p>
            1. Cocer la pasta según las instrucciones del paquete.<br>
            2. Freír la panceta hasta que esté crujiente.<br>
            3. Batir los huevos y mezclar con el queso parmesano.<br>
            4. Mezclar la pasta cocida con la panceta y la mezcla de huevos.<br>
            5. Sazonar con sal y pimienta al gusto.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Definimos el nombre de la receta (fácil de cambiar luego)
const nombreReceta = ref('Pasta a la Carbonara');

const recargarReceta = () => {
  console.log("Buscando otra receta...");
  // Aquí puedes añadir la lógica para cambiar la receta
};
</script>

<style scoped>
.low-effort-container {
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.receta-header {
  text-align: left;
  margin-bottom: 30px;
  padding-left: 5%;
}

.receta-header h1 {
  font-size: 2.5rem;
  margin: 0;
}

.papel-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 90%; /* Borde respecto a los lados de la web */
  margin: 0 auto;
}

.papel-img {
  width: 100%;
  max-width: 1300px; /* Evita que crezca demasiado en pantallas grandes */
  height: auto;
  display: block;
}

.papel-contenido {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  /* El gap lo ponemos a 0 para que las columnas choquen en el centro exacto */
  gap: 0; 
  /* Ajustamos el padding para que el texto no toque los bordes ni las anillas */
  /* padding: superior | derecho | inferior | izquierdo */
  padding: 8% 5% 5% 8%; 
  box-sizing: border-box;
}

.columna {
  flex: 1; 
  display: flex;
  flex-direction: column;
  height: 100%;
  /* Añadimos un padding interno opcional para que el texto de 
     ingredientes y pasos no se pegue a la línea divisoria central */
  padding: 0 4%;
  box-sizing: border-box;
}

.recarga-container {
  margin-top: auto; /* Empuja al fondo */
  margin-bottom: 20px; /* Espacio respecto al borde inferior del papel */
  display: flex;
  flex-direction: column;
  align-items: left; /* Centra horizontalmente respecto al 50% de la hoja */
  gap: 10px;
  width: 100%;
}

/* El resto del CSS del botón se queda igual */
.btn-recarga img {
  width: 100px;
  height: auto;
}

.columna h3 {
  font-size: 1.8rem;
  margin-bottom: 15px;
  padding-bottom: 5px;
}

.columna p {
  line-height: 1.6;
  font-size: 1.1rem;
  color: #333;
}

/* Responsive: si la pantalla es pequeña, las columnas se apilan */
@media (max-width: 768px) {
  .papel-contenido {
    flex-direction: column;
    top: 10%;
    gap: 20px;
  }
}

.header-content {
  display: flex;
  align-items: center; /* Centra verticalmente los iconos con el texto */
  gap: 15px; /* Espacio entre el texto y el grupo de iconos */
}

.receta-header h1 {
  font-size: 2.5rem;
  margin: 0;
  line-height: 1; /* Ayuda a que el alineamiento sea más preciso */
}

.iconos-header {
  display: flex;
  gap: 10px; /* Espacio entre cada icono */
  align-items: center;
}

.iconos-header img {
  /* Usamos 1em para que el ancho sea proporcional al tamaño de la letra del h1 */
  height: 4em; 
  width: auto;
  object-fit: contain;
}

.recarga-container {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  /* CAMBIO: de flex-start a center para alinear con el resto de la columna */
  align-items: center; 
  gap: 10px;
  /* Opcional: asegura que ocupe todo el ancho de la columna para que el centrado sea real */
  width: 100%; 
}

.txt-recarga {
  font-size: 1.2rem;
  font-weight: bold;
  color: #555;
  font-style: italic;
  /* Centramos el texto por si acaso la línea ocupa más espacio */
  text-align: center; 
}

.btn-recarga {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: fit-content;
  transition: transform 0.2s;
}

.btn-recarga:hover {
  transform: rotate(15deg) scale(1.1);
}

.btn-recarga img {
  width: 100px; /* Ajusta el tamaño según tu preferencia */
  height: auto;
}

/* Ajuste para que el texto de pasos no se amontone si el botón es grande */
.columna p {
  line-height: 1.6;
  font-size: 1.1rem;
  color: #333;
  margin-bottom: 10px;
}
</style>