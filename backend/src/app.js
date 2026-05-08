const express = require('express');
const cors = require('cors');

const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

// ================= MIDDLEWARES =================
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(express.json());

// ================= HEALTH CHECK =================
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'API rodando profissional 🚀'
  });
});

// ================= ROTAS =================
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pedidos', pedidoRoutes);

// ================= ERROR HANDLER GLOBAL =================
app.use(errorMiddleware);

module.exports = app;