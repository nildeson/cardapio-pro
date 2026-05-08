const express = require('express');
const http = require('http');
const cors = require('cors');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// ================= SOCKET CORE =================
const io = new socketIo.Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// ================= SOCKET SERVICE (PADRÃO SAAS) =================
const SocketService = {
  emitAll: (event, data) => {
    io.emit(event, data);
  },

  emitRoom: (room, event, data) => {
    io.to(room).emit(event, data);
  },

  getIO: () => io
};

// 🔥 SOCKET CONNECTION
io.on('connection', (socket) => {

  console.log('🔌 conectado:', socket.id);

  // 🧠 entrar em sala (cozinha/restaurante/admin)
  socket.on('join_room', (room) => {
    socket.join(room);
    console.log(`📦 entrou na sala: ${room}`);
  });

  socket.on('disconnect', () => {
    console.log('❌ desconectado:', socket.id);
  });

});

// ================= MIDDLEWARES =================
app.use(cors());
app.use(express.json());

// ================= INJETAR SOCKET GLOBAL =================
app.set('socket', SocketService);

// ================= ROTAS =================
const pedidoRoutes = require('./src/routes/pedidoRoutes');
const produtoRoutes = require('./src/routes/produtoRoutes');
const importarCardapioRoutes = require('./src/routes/importarCardapioRoutes');
const iaRoutes = require('./src/routes/iaRoutes');

app.use('/api/importar-cardapio', importarCardapioRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/ia', iaRoutes);

// ================= HEALTH =================
app.get('/', (req, res) => {
  res.json({
    status: true,
    message: 'API profissional rodando 🚀'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// ================= START =================
const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});