
const pizzas = {

    "Chica": 3990,
    "Mediana": 5990,
    "Grande": 7990

};

const ingredientes = {

    "Chica": {

        "Jamon": 500,
        "Queso Extra": 500,
        "Champiñones": 500,
        "Aceitunas": 500,
        "Cebolla": 500,
        "Pimentón": 500,
        "Tocino": 500

    },

    "Mediana": {

        "Jamon": 800,
        "Queso Extra": 800,
        "Champiñones": 800,
        "Aceitunas": 800,
        "Cebolla": 800,
        "Pimentón": 800,
        "Tocino": 800

    },

    "Grande": {

        "Jamon": 1200,
        "Queso Extra": 1200,
        "Champiñones": 1200,
        "Aceitunas": 1200,
        "Cebolla": 1200,
        "Pimentón": 1200,
        "Tocino": 1200

    }

};

function calcularPizza(tipoPizza, ingredientesSeleccionados) {

    ingredientesSeleccionados =
        ingredientesSeleccionados || [];

    let tipoFormateado =
        String(tipoPizza).trim();

    tipoFormateado =
        tipoFormateado.charAt(0).toUpperCase() +
        tipoFormateado.slice(1).toLowerCase();

    if (!pizzas[tipoFormateado]) {

        return `

            <div class="alert alert-danger">

                Pizza inválida

            </div>

        `;
    }

    let total =
        pizzas[tipoFormateado];

    let filas = "";

    ingredientesSeleccionados.forEach(ingrediente => {

        const precioIngrediente =
            ingredientes[tipoFormateado][ingrediente];

        if (precioIngrediente) {

            total += precioIngrediente;

            filas += `

                <tr>

                    <td class="text-light">

                        ➕ ${ingrediente}

                    </td>

                    <td class="text-end text-light">

                        $${precioIngrediente}

                    </td>

                </tr>

            `;
        }

    });

    if (filas === "") {

        filas = `

            <tr>

                <td
                    colspan="2"
                    class="text-center text-light">

                    Sin ingredientes extra

                </td>

            </tr>

        `;
    }

    return `

        <h2 class="text-warning mb-4">

            📋 Boleta Pizza

        </h2>

        <table
            class="table table-dark table-striped table-bordered align-middle">

            <thead>

                <tr>

                    <th>Concepto</th>

                    <th class="text-end">

                        Precio

                    </th>

                </tr>

            </thead>

            <tbody>

                <tr>

                    <td>

                        🍕 Pizza ${tipoFormateado}

                    </td>

                    <td class="text-end">

                        $${pizzas[tipoFormateado]}

                    </td>

                </tr>

                ${filas}

                <tr class="table-warning">

                    <td class="fw-bold">

                        Total

                    </td>

                    <td class="text-end fw-bold">

                        $${total}

                    </td>

                </tr>

            </tbody>

        </table>

    `;
}

module.exports = {
    calcularPizza
};

