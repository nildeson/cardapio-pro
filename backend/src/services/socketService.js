const { getIO } = require('../config/socket');
const EVENTS = require('../events/socketEvents');

const SocketService = {

  // 📦 novo pedido
  emitirPedidoNovo: (pedido) => {
    const io = getIO();

    // geral (admin)
    io.emit(EVENTS.PEDIDO_NOVO, pedido);

    // cozinha específica (SaaS)
    io.to(`cozinha_${pedido.empresa_id}`).emit(
      EVENTS.PEDIDO_NOVO,
      pedido
    );
  },

  // 🔄 atualização
  emitirAtualizacaoPedido: (pedido) => {
    const io = getIO();

    io.emit(EVENTS.PEDIDO_ATUALIZADO, pedido);
  },

  // ❌ cancelamento
  emitirCancelamento: (pedido) => {
    const io = getIO();

    io.emit(EVENTS.PEDIDO_CANCELADO, pedido);
  }

};

module.exports = SocketService;