document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');

    form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Capturar valores
    const run = document.getElementById("run").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const email = document.getElementById("email").value.trim();
    const cantidadStr = document.getElementById("cantidad").value.trim();
    const plan = document.getElementById("plan").value;
    const valorInput = document.getElementById("valor");

    // Validar campos vacíos
    if (!run || !nombre || !apellido || !direccion || !email || !cantidadStr) {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
    }

    // Validar nombre y apellido
    if (!/^[a-zA-Z\s]+$/.test(nombre)) {
        alert("Nombre inválido. Usa solo letras.");
        return;
    }

    if (!/^[a-zA-Z\s]+$/.test(apellido)) {
        alert("Apellido inválido. Usa solo letras.");
        return;
    }

    // Validar email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Email inválido.");
        return;
    }

    // Validar cantidad
    const cantidad = parseInt(cantidadStr);
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad debe ser un número mayor que cero.");
        return;
    }

    // Validar plan
    if (!["S", "M", "L", "XL"].includes(plan)) {
        alert("Selecciona un plan válido.");
        return;
    }

    // Calcular valor total
    const precios = {
        s: 9900,
        m: 11900,
        l: 14900,
        xl: 20990
    };

    const precioUnitario = precios[plan.toLowerCase()] || 0;
    const total = precioUnitario * cantidad;

    valorInput.value = `$${total.toLocaleString('es-CL')}`;

    alert("Formulario enviado correctamente.");
    form.reset();
    });
});

