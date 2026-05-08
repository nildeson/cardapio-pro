const { Server } = require('socket.io');

let io;

function initSocket(server) {

  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE"]
    }
  });

  io.on('connection', (socket) => {

    console.log('🔌 conectado:', socket.id);

    // 🧠 entrar em sala (restaurante / cozinha)
    socket.on('join_room', (room) => {
      socket.join(room);
      console.log(`📦 socket entrou na sala: ${room}`);
    });

    socket.on('disconnect', () => {
      console.log('❌ desconectado:', socket.id);
    });

  });

}

function getIO() {
  if (!io) {
    throw new Error('Socket não inicializado');
  }
  return io;
}

module.exports = {
  initSocket,
  getIO
};