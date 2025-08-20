// backend/src/controllers/eventController.js

const Event = require('../models/Event');

module.exports = {
  // Função para criar um novo evento
  async create(req, res) {
    try {
      const event = await Event.create(req.body);
      return res.status(201).send(event);
    } catch (err) {
      return res.status(400).send({ error: 'Falha ao criar evento' });
    }
  },

  // Função para listar todos os eventos
  async list(req, res) {
    try {
      const events = await Event.find();
      return res.send(events);
    } catch (err) {
      return res.status(400).send({ error: 'Falha ao listar eventos' });
    }
  }
};