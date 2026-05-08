const db = require('../config/db');


// 📦 CRIAR PEDIDO
exports.criarPedido = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { cliente_id, empresa_id, itens, forma_pagamento } = req.body;

    if (!cliente_id || !empresa_id || !itens || itens.length === 0) {
      return res.status(400).json({ erro: 'Dados obrigatórios faltando' });
    }

    let total = 0;

    itens.forEach(item => {
      total += item.quantidade * item.preco_unitario;
    });

    const [pedidoResult] = await connection.query(
      `INSERT INTO pedidos (cliente_id, empresa_id, total, forma_pagamento, status)
       VALUES (?, ?, ?, ?, ?)`,
      [cliente_id, empresa_id, total, forma_pagamento || 'não informado', 'novo']
    );

    const pedido_id = pedidoResult.insertId;

    for (const item of itens) {
      const subtotal = item.quantidade * item.preco_unitario;

      await connection.query(
        `INSERT INTO pedido_itens (pedido_id, produto_id, quantidade, preco_unitario, subtotal)
         VALUES (?, ?, ?, ?, ?)`,
        [
          pedido_id,
          item.produto_id,
          item.quantidade,
          item.preco_unitario,
          subtotal
        ]
      );
    }

    await connection.commit();

    // 🔥 TEMPO REAL - NOVO PEDIDO
  if (global.io) {

    global.io.emit('novo_pedido', {
      pedido_id,
      total,
      cliente_id,
      empresa_id
    });

}

    return res.status(201).json({
      mensagem: 'Pedido criado com sucesso 🚀',
      pedido_id,
      total
    });

  } catch (error) {
    await connection.rollback();

    return res.status(500).json({
      erro: 'Erro ao criar pedido',
      detalhes: error.message
    });

  } finally {
    connection.release();
  }
};


// 📋 LISTAR PEDIDOS
exports.listarPedidos = async (req, res) => {
  try {
    const [pedidos] = await db.query(`
      SELECT 
        p.id,
        p.total,
        p.status,
        p.forma_pagamento,
        p.created_at,
        c.nome AS cliente_nome,
        c.telefone AS cliente_telefone
      FROM pedidos p
      LEFT JOIN clientes c ON c.id = p.cliente_id
      ORDER BY p.id DESC
    `);

    const [itens] = await db.query(`
      SELECT 
        pi.pedido_id,
        pi.quantidade,
        pi.subtotal,
        pr.nome AS produto_nome
      FROM pedido_itens pi
      JOIN produtos pr ON pr.id = pi.produto_id
    `);

    const resultado = pedidos.map(pedido => ({
      ...pedido,
      itens: itens.filter(i => i.pedido_id === pedido.id)
    }));

    res.json(resultado);

  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao listar pedidos',
      detalhes: error.message
    });
  }
};


// 🔄 ATUALIZAR STATUS
exports.atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ erro: 'Status não informado' });
    }

    await db.query(
      'UPDATE pedidos SET status = ? WHERE id = ?',
      [status, id]
    );

    // 🔥 TEMPO REAL - STATUS ALTERADO
    if (global.io) {
      global.io.emit('statusPedido', {
        id,
        status
      });
    }

    res.json({ mensagem: 'Status atualizado com sucesso' });

  } catch (error) {
    res.status(500).json({
      erro: 'Erro ao atualizar status',
      detalhes: error.message
    });
  }
};