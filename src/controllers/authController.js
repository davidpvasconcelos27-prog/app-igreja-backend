const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

function generateToken(params = {}) {
  return jwt.sign(params, process.env.JWT_SECRET, { expiresIn: 86400 }); // Token expira em 1 dia
}

module.exports = {
  async register(req, res) {
    const { email } = req.body;
    try {
      if (await User.findOne({ email })) {
        return res.status(400).send({ error: 'Usuário já existe' });
      }
      const user = await User.create(req.body);
      user.password = undefined;
      return res.send({ user, token: generateToken({ id: user.id }) });
    } catch (err) {
      return res.status(400).send({ error: 'Falha no registro' });
    }
  },

  async login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(400).send({ error: 'E-mail ou senha inválidos' });
    }
    user.password = undefined;
    return res.send({ user, token: generateToken({ id: user.id }) });
  },
};