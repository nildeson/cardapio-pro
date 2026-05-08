const db = require('./src/config/db');
const produtos = require("./produtos.json");

const { sincronizarProduto } = require("../services/pdvMobiService");

async function importar() {
  try {
    console.log(`📦 ${produtos.length} produtos encontrados`);

    for (const p of produtos) {

      const nome = p.nome?.trim() || "SEM NOME";
      const preco = parseFloat(p.preco) || 0;

      const [result] = await db.query(
        `INSERT INTO produtos 
        (nome, descricao, preco, categoria, status)
        VALUES (?, ?, ?, ?, ?)`,
        [
          nome,
          p.descricao || "",
          preco,
          p.grupo || "GERAL",
          1
        ]
      );

      const produto = {
        id: result.insertId,
        nome,
        preco,
        ncm: p.ncm || "00000000",
        cfop: p.cfop || "5102",
        ativo: 1
      };

      // 🔥 ENVIA PRO PDV
      sincronizarProduto(produto);

      console.log(`✅ Produto importado: ${nome}`);
    }

    console.log("🎉 IMPORTAÇÃO FINALIZADA");

  } catch (err) {
    console.log("❌ Erro importação:", err);
  }
}

// ✅ chama corretamente
importar();
importar();