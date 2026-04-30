document.addEventListener('DOMContentLoaded', () => {
    
    // Referencias a los elementos del DOM
    const btnRecetaAdaptada = document.getElementById('btn-receta-adaptada');
    const btnPlanificarMenu = document.getElementById('btn-planificar-menu');
    const btnPerfil = document.getElementById('btn-perfil');

    // Tarea 1: Obtener receta adaptada (Flujo de cocina rápida diaria)
    btnRecetaAdaptada.addEventListener('click', () => {
        // En una app real, esto redirigiría a /adaptada/setup
        console.log('Iniciando flujo: Receta Adaptada');
        
        // Simulación de transición hacia la selección de inputs y "Modo Low Effort"
        btnRecetaAdaptada.textContent = "Cargando opciones...";
        setTimeout(() => {
            alert('Navegando a la selección de Tiempo, Extras e Ingredientes...');
            // window.location.href = 'receta_adaptada.html';
        }, 500);
    });

    // Tarea 2: Planificar menú semanal
    btnPlanificarMenu.addEventListener('click', () => {
        // En una app real, esto redirigiría a /planificar/setup (Modo Concentración)
        console.log('Iniciando flujo: Planificar Menú');
        
        btnPlanificarMenu.textContent = "Abriendo calendario...";
        setTimeout(() => {
            alert('Navegando a la configuración de necesidades para Modo Concentración...');
            // window.location.href = 'planificar_menu.html';
        }, 500);
    });

    // Navegación al Perfil (Inventario, Alérgenos, Calendario)
    btnPerfil.addEventListener('click', () => {
        console.log('Navegando a /perfil');
        alert('Abriendo el Perfil de Marina (Nevera Virtual, Logros, etc.)');
    });
});