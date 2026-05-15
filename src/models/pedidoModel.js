const pizzas = {
    "Pizza Chica": 3990,
    "Pizza Mediana": 5990,
    "Pizza Grande": 7990
};

const ingredientesChica = {
    "Jamon": 500,
    "Queso Extra": 500,
    "Champiñones": 500,
    "Aceitunas": 500,
    "Cebolla": 500,
    "Pimenton": 500,
    "Tocino": 500
};

const ingredientesMediana = {
    "Jamon": 800,
    "Queso Extra": 800,
    "Champiñones": 800,
    "Aceitunas": 800,
    "Cebolla": 800,
    "Pimenton": 800,
    "Tocino": 800
};

const ingredientesGrande = {
    "Jamon": 1200,
    "Queso Extra": 1200,
    "Champiñones": 1200,
    "Aceitunas": 1200,
    "Cebolla": 1200,
    "Pimenton": 1200,
    "Tocino": 1200
};

function calcularPizza(tipoPizza, ingredientesSeleccionados) {

    let total = pizzas[tipoPizza];

    let tablaIngredientes;

    // Seleccionar tabla según tamaño
    if (tipoPizza === "Pizza Chica") {
        tablaIngredientes = ingredientesChica;
    }
    else if (tipoPizza === "Pizza Mediana") {
        tablaIngredientes = ingredientesMediana;
    }
    else if (tipoPizza === "Pizza Grande") {
        tablaIngredientes = ingredientesGrande;
    }

    let filasTabla = "";

    // Recorrer ingredientes
    ingredientesSeleccionados.forEach(ingrediente => {

        if (tablaIngredientes[ingrediente]) {

            total += tablaIngredientes[ingrediente];

            filasTabla += `
                <tr>
                    <td>${ingrediente}</td>
                    <td>$${tablaIngredientes[ingrediente]}</td>
                </tr>
            `;
        }
    });

    // Tabla HTML
    const tablaHTML = `
        <h1>Boleta Pizza</h1>

        <table border="1" cellpadding="10">

            <tr>
                <th>Concepto</th>
                <th>Precio</th>
            </tr>

            <tr>
                <td>${tipoPizza}</td>
                <td>$${pizzas[tipoPizza]}</td>
            </tr>

            ${filasTabla}

            <tr>
                <th>Total</th>
                <th>$${total}</th>
            </tr>

        </table>
    `;

    return tablaHTML;
}

module.exports = {
    pizzas,
    ingredientesChica,
    ingredientesMediana,
    ingredientesGrande,
    calcularPizza
};