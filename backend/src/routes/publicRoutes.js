const router = require('express').Router();
const pedido = require('../controllers/pedidoController');
const cardapio = require('../controllers/cardapioController');
const db = require('../config/db');

// cardápio
router.get('/empresa/:id/cardapio', cardapio.getCardapio);

// criar pedido
router.post('/pedidos', pedido.criarPedido);

// 👇 LISTAR PEDIDOS (FALTAVA ISSO)
router.get('/pedidos', pedido.listarPedidos);

// produtos
router.get('/produtos', async (req, res) => {
  const [produtos] = await db.query('SELECT * FROM produtos');
  res.json(produtos);
});

module.exports = router;