
const { calcularPizza } = require('../models/pedidoModel');

function procesarPizza(req, res) {

    const { nombre, pizza, ingredientes } = req.body;

    let ingredientesSeleccionados = [];

    if (ingredientes) {

        ingredientesSeleccionados = Array.isArray(ingredientes)
            ? ingredientes
            : [ingredientes];

    }

    let tablaPizza;

    try {

        tablaPizza = calcularPizza(
            pizza,
            ingredientesSeleccionados
        );

    } catch (error) {

        console.error(
            "Error al calcular la pizza:",
            error
        );

        tablaPizza = `

            <div class="alert alert-danger">

                Hubo un error al procesar el pedido.

            </div>

        `;
    }

    // FORZAR HTML
    res.setHeader(
        'Content-Type',
        'text/html; charset=utf-8'
    );

    res.send(`

        <!DOCTYPE html>

        <html lang="es">

        <head>

            <meta charset="UTF-8">

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0">

            <title>Pedido Confirmado</title>

            <!-- BOOTSTRAP CSS -->
            <link
                href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
                rel="stylesheet">

        </head>

        <body class="bg-dark text-light">

            <div class="container py-5">

                <div class="row justify-content-center">

                    <div class="col-lg-8">

                        <div class="card bg-secondary text-light shadow-lg border-0 rounded-4">

                            <div class="card-body p-5">

                                <h1 class="text-center text-warning mb-4 fw-bold">

                                    🍕 Pedido Registrado

                                </h1>

                                <div class="alert alert-success text-center fs-5">

                                    Pedido realizado por:

                                    <strong>
                                        ${nombre || 'Invitado'}
                                    </strong>

                                </div>

                                <div class="table-responsive mt-4">

                                    ${tablaPizza}

                                </div>

                                <div class="text-center mt-5">

                                    <a
                                        href="/"
                                        class="btn btn-warning btn-lg fw-bold">

                                        ⬅ Volver al inicio

                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

        </body>

        </html>

    `);

}

module.exports = {
    procesarPizza
};

