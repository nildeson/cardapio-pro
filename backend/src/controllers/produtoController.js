const db = require('../config/db');
const { sincronizarProduto } = require("../services/pdvMobiService");

// 📦 LISTAR PRODUTOS
exports.listarProdutos = async (req, res) => {
  try {
    const [produtos] = await db.query(`
      SELECT
        p.id,
        p.nome,
        p.descricao,
        p.preco,
        p.imagem,
        p.ativo,
        p.pdv_mobi_id,
        c.nome AS categoria
      FROM produtos p
      LEFT JOIN categorias c
        ON c.id = p.categoria_id
      WHERE p.ativo = 1
      ORDER BY p.nome ASC
    `);

    res.json(produtos);

  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao listar produtos',
      detalhes: error.message
    });
  }
};

// 📦 CRIAR PRODUTO (COM SYNC E SALVANDO ID)
exports.criarProduto = async (req, res) => {
  try {
    const { nome, preco, ncm, cfop } = req.body;

    const [result] = await db.query(
      `INSERT INTO produtos (nome, preco, ncm, cfop, ativo)
       VALUES (?, ?, ?, ?, 1)`,
      [nome, preco, ncm, cfop]
    );

    const produto = {
      id: result.insertId,
      nome,
      preco,
      ncm,
      cfop,
      ativo: 1
    };

    // 🔥 sincroniza com PDV
    const retorno = await sincronizarProduto(produto);

    // 💾 salva ID do PDV
    if (retorno?.id) {
      await db.query(
        "UPDATE produtos SET pdv_mobi_id = ? WHERE id = ?",
        [retorno.id, produto.id]
      );

      produto.pdv_mobi_id = retorno.id;
    }

    res.json({
      sucesso: true,
      produto
    });

  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

// 🔄 ATUALIZAR PRODUTO (SYNC AUTOMÁTICO)
exports.atualizarProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, preco, ncm, cfop } = req.body;

    await db.query(
      `UPDATE produtos 
       SET nome = ?, preco = ?, ncm = ?, cfop = ?
       WHERE id = ?`,
      [nome, preco, ncm, cfop, id]
    );

    // 🔍 busca produto atualizado
    const [rows] = await db.query(
      "SELECT * FROM produtos WHERE id = ?",
      [id]
    );

    const produto = rows[0];

    // 🔁 sincroniza com PDV (create/update automático)
    await sincronizarProduto(produto);

    res.json({ sucesso: true });

  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};