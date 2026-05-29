const {
    calcularPizza
} = require('../models/pedidoModel');

function procesarPizza(req, res) {

    const {
        nombre,
        pizza,
        ingredientes
    } = req.body;

    // Si selecciona solo 1 ingrediente
    let ingredientesSeleccionados = ingredientes;

    // Convertir a array
    if (!Array.isArray(ingredientesSeleccionados)) {
        ingredientesSeleccionados = [ingredientesSeleccionados];
    }

    // Obtener tabla HTML desde el model
    const tablaPizza = calcularPizza(
        pizza,
        ingredientesSeleccionados
    );

    // Mostrar respuesta
    res.send(`

        <h1>Pedido Registrado</h1>

        <h2>Cliente: ${nombre}</h2>

        ${tablaPizza}

        <br>

        <a href="/">
            Volver al inicio
        </a>

        <br><br>

        <a href="/pedidos">
            Ver lista de pedidos
        </a>

    `);
}

module.exports = {
    procesarPizza
};