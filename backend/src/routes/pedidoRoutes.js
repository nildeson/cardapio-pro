const router = require('express').Router();
const pedido = require('../controllers/pedidoController');

// 📦 CRIAR PEDIDO (COM SOCKET)
router.post('/', async (req, res) => {
  try {

    const result = await pedido.criarPedido(req, res);

    // 🔥 SOCKET EM TEMPO REAL
    const io = req.app.get('io');

    if (io) {
      io.emit('novo_pedido', result);
    }

    return result;

  } catch (err) {
    console.log('ERRO CRIAR PEDIDO:', err);
    return res.status(500).json({ erro: 'Erro ao criar pedido' });
  }
});


// 📋 LISTAR PEDIDOS
router.get('/', pedido.listarPedidos);


// 🔄 ATUALIZAR STATUS (COM SOCKET)
router.put('/:id/status', async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    const result = await pedido.atualizarStatus(req, res);

    // 🔥 SOCKET EM TEMPO REAL
    const io = req.app.get('io');

    if (io) {
      io.emit('status_pedido', {
        id,
        status
      });
    }

    return result;

  } catch (err) {
    console.log('ERRO STATUS:', err);
    return res.status(500).json({ erro: 'Erro ao atualizar status' });
  }
});


module.exports = router;
