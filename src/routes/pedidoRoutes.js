const express = require('express');

const router = express.Router();

const { procesarPizza } = require('../controllers/pedidoController');

// Mostrar formulario
router.get('/', (req, res) => {

    res.sendFile('index.html', {
        root: './public'
    });

});

// Procesar formulario
router.post('/ordenar', procesarPizza);

module.exports = router;
