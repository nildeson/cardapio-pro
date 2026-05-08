const router = require('express').Router();

const produtoController = require(
  '../controllers/produtoController'
);

// 📦 LISTAR PRODUTOS
router.get('/', produtoController.listarProdutos);

// 📦 CRIAR PRODUTO
router.post('/', produtoController.criarProduto);

// 🔄 ATUALIZAR PRODUTO
router.put('/:id', produtoController.atualizarProduto);

module.exports = router;