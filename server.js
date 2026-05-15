const express = require('express');
const path = require('path');

const routes = require('./src/routes/pedidoRoutes');

const app = express();

const PORT = 3000;

// Leer formularios
app.use(express.urlencoded({ extended: true }));

// Leer JSON
app.use(express.json());

// Carpeta pública
app.use(express.static(path.join(__dirname, 'public')));

// Usar rutas
app.use('/', routes);

// Iniciar servidor
app.listen(PORT, () => {

    console.log(
        `Servidor funcionando en http://localhost:${PORT}`
    );

});