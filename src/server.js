// Importa as bibliotecas
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Carrega as variáveis do .env

// Inicia o app
const app = express();

// Middlewares (configurações)
app.use(express.json()); // Permite que o servidor entenda requisições com corpo em JSON
app.use(cors()); // Permite que outros domínios acessem sua API

// Conexão com o MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Conectado com sucesso ao MongoDB Atlas!'))
  .catch((err) => console.error('Erro ao conectar ao MongoDB:', err));

// Rota de teste
app.get('/', (req, res) => {
  res.send('API do App da Igreja no ar!');
});

// Importa e usa as rotas de autenticação (vamos criar a seguir)
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

// ... (código existente)

// Importa e usa as rotas de eventos
const eventRoutes = require('./routes/eventRoutes');
app.use('/events', eventRoutes); // Todas as rotas de eventos começarão com /events

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});