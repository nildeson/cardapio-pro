const express = require('express');
const router = express.Router();
const { responderIA } = require('../services/iaService');

router.post('/chat', async (req, res) => {
  try {
    const { pergunta } = req.body;

    const resposta = await responderIA(pergunta);

    res.json({
      status: true,
      resposta
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      erro: error.message
    });
  }
});

module.exports = router;