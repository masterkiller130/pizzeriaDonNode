const express = require('express');
const path = require('path');

const routes = require('./src/routes/pedidoRoutes');

const app = express();
const PORT = 5000;

// Middleware para leer formularios (¡Esencial!)
app.use(express.urlencoded({ extended: true }));

// Middleware para leer JSON
app.use(express.json());

// Carpeta pública para archivos estáticos (HTML, CSS, JS locales)
app.use(express.static(path.join(__dirname, 'public')));

// Usar las rutas de la aplicación
app.use('/', routes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en: http://localhost:${PORT}`);
});