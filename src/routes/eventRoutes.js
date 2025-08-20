// backend/src/routes/eventRoutes.js

const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

// Rota para listar todos os eventos (ex: GET /events)
router.get('/', eventController.list);
// Rota para criar um novo evento (ex: POST /events)
router.post('/', eventController.create);

module.exports = router;