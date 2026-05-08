const express = require('express');
const multer = require('multer');
const router = express.Router();

const { processarImagem } = require('../services/iaService');

// configuração upload
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 20 * 1024 * 1024 // 20MB
  }
});

// POST /api/importar-cardapio
router.post('/', upload.single('imagem'), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        status: false,
        mensagem: 'Nenhuma imagem enviada'
      });
    }

    // chama IA
    const produtos = await processarImagem(req.file.path);

    return res.json({
      status: true,
      mensagem: 'Cardápio processado com sucesso 🚀',
      total: produtos.length,
      produtos
    });

  } catch (error) {
    console.error('Erro ao processar imagem:', error);

    return res.status(500).json({
      status: false,
      mensagem: 'Erro ao processar cardápio',
      erro: error.message
    });
  }
});

module.exports = router;