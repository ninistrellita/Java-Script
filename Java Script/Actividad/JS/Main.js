// ==========================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================
const tarjetas = document.querySelectorAll('.tarjeta-producto'); // O la clase exacta que tengan en tu HTML
const mensajeEstado = document.querySelector('#mensaje-estado'); // ID o clase del mensaje
const btnGuardar = document.querySelector('#btn-guardar');
const btnLimpiar = document.querySelector('#btn-limpiar');
const btnDestacar = document.querySelector('#btn-destacar');

// Variable de control para almacenar la tarjeta seleccionada actualmente
let tarjetaSeleccionada = null;

// ==========================================
// 2. LÓGICA DE SELECCIÓN DE TARJETAS
// ==========================================
tarjetas.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        // Validación opcional del reto: Si está agotado, no hacer nada
        if (tarjeta.classList.contains('agotado')) return;

        // Remover la clase de selección de todas las tarjetas (Garantiza selección única)
        tarjetas.forEach(t => t.classList.remove('seleccionada'));

        // Añadir la clase a la tarjeta clickeada
        tarjeta.classList.add('seleccionada');

        // Actualizar la variable de control
        tarjetaSeleccionada = tarjeta;

        // Obtener el nombre del producto desde el atributo data-* (ej: data-nombre)
        const nombreProducto = tarjeta.dataset.nombre || "Producto";

        // Actualizar interfaz
        mensajeEstado.textContent = `Producto seleccionado: ${nombreProducto}`;
        btnGuardar.disabled = false;
    });
});

// ==========================================
// 3. BOTÓN: LIMPIAR SELECCIÓN
// ==========================================
btnLimpiar.addEventListener('click', () => {
    // Quitar clases de selección de todas las tarjetas
    tarjetas.forEach(t => t.classList.remove('seleccionada'));
    
    // Reiniciar variables y estados
    tarjetaSeleccionada = null;
    mensajeEstado.textContent = "Selecciona un producto para comenzar.";
    btnGuardar.disabled = true;
});

// ==========================================
// 4. BOTÓN: ALTERNAR DESTACADO
// ==========================================
btnDestacar.addEventListener('click', () => {
    // Validar si hay una tarjeta seleccionada
    if (!tarjetaSeleccionada) {
        mensajeEstado.textContent = "⚠️ Error: Debes seleccionar un producto primero para poder destacarlo.";
        return;
    }

    // Alternar la clase visual de destacado
    tarjetaSeleccionada.classList.toggle('destacado');
    
    // Feedback visual opcional en el mensaje
    const tieneDestacado = tarjetaSeleccionada.classList.contains('destacado');
    const nombre = tarjetaSeleccionada.dataset.nombre;
    mensajeEstado.textContent = tieneDestacado 
        ? `⭐ ¡Destacaste el producto: ${nombre}!` 
        : `Producto seleccionado: ${nombre}`;
});

// ==========================================
// 5. BOTÓN: GUARDAR SELECCIÓN
// ==========================================
btnGuardar.addEventListener('click', () => {
    if (tarjetaSeleccionada) {
        const nombre = tarjetaSeleccionada.dataset.nombre;
        mensajeEstado.textContent = `✅ ¡Éxito! Has guardado la selección de: ${nombre}.`;
    }
});