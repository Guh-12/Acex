const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Servir arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../')));

// Importar rotas
const contentRoutes = require('./routes/content');
const assetsRoutes = require('./routes/assets');
const usersRoutes = require('./routes/users');
const authRoutes = require('./routes/auth');

// Usar rotas
app.use('/api/content', contentRoutes);
app.use('/api/assets', assetsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/auth', authRoutes);

// Rota principal - servir o index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Rota para dashboard
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../dashboard.html'));
});

// Rota para teste de login
app.get('/teste-login', (req, res) => {
  res.sendFile(path.join(__dirname, '../teste-login.html'));
});

// Rota para teste de integração
app.get('/teste-integracao', (req, res) => {
  res.sendFile(path.join(__dirname, '../teste-integracao.html'));
});

// Rota para debug de login
app.get('/debug-login', (req, res) => {
  res.sendFile(path.join(__dirname, '../debug-login.html'));
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Algo deu errado!',
    message: err.message 
  });
});

// Middleware para rotas não encontradas
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Rota não encontrada',
    message: `A rota ${req.originalUrl} não foi encontrada` 
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📁 Servindo arquivos estáticos de: ${path.join(__dirname, 'public')}`);
  console.log(`🌐 Acesse: http://localhost:${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}/dashboard`);
});

module.exports = app;
