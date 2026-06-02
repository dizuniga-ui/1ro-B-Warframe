// 1. Interacción: Modo Claro / Modo Oscuro
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    // Cambiar el texto del botón según el modo activo
    if (document.body.classList.contains('light-mode')) {
        themeToggleBtn.textContent = 'Modo Oscuro 🌙';
    } else {
        themeToggleBtn.textContent = 'Modo Claro ☀️';
    }
});

// 2. Interacción: Calculadora de Platinum para Inventario
function calcularPlat() {
    // Obtener los valores de los inputs
    const warframeSlots = parseInt(document.getElementById('slots-warframe').value) || 0;
    const weaponSlots = parseInt(document.getElementById('slots-armas').value) || 0;
    
    // Costos oficiales en el juego:
    // 1 ranura de Warframe = 20 Plt
    // 2 ranuras de Armas = 12 Plt (por lo tanto, cada par cuesta 12, se calcula multiplicando por 6)
    const costoWarframe = warframeSlots * 20;
    const costoArmas = weaponSlots * 6; 
    
    const total = costoWarframe + costoArmas;
    
    // Mostrar el resultado en pantalla
    const resultadoElemento = document.getElementById('resultado-plat');
    resultadoElemento.innerHTML = `Total estimado: ${total} 💎 Platinum`;
}