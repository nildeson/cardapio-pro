const router = require('express').Router();
const pedido = require('../controllers/pedidoController');

// 📋 listar pedidos REAL
router.get('/pedidos', pedido.listarPedidos);

// 🔄 atualizar status
router.put('/pedidos/:id/status', pedido.atualizarStatus);

module.exports = router;