const db = require('../config/db');

exports.getCardapio = async (req, res) => {
  const { id } = req.params;

  const [produtos] = await db.query(
    'SELECT * FROM produtos WHERE empresa_id = ? AND ativo = 1',
    [id]
  );

  res.json(produtos);
};