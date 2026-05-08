async function sincronizarProduto(produto) {
  try {
    validarFiscal(produto);

    const payload = {
      internalCode: produto.codigo_interno || String(produto.id),
      name: produto.nome,
      price: Number(produto.preco),

      fiscal: {
        ncm: produto.ncm,
        cfop: produto.cfop,
        cst_icms: produto.cst_icms || produto.csosn,
        pis_rate: Number(produto.aliquota_pis || 0),
        cofins_rate: Number(produto.aliquota_cofins || 0),
      },

      active: produto.ativo === 1,
    };

    let response;

    // 🔁 DECISÃO INTELIGENTE
    if (produto.pdv_mobi_id) {
      console.log("🔄 Atualizando produto no PDV");

      response = await api.put(
        `/products/${produto.pdv_mobi_id}`,
        payload
      );

    } else {
      console.log("🆕 Criando produto no PDV");

      response = await api.post("/products", payload);
    }

    console.log("✅ Sync PDV:", response.data);

    return response.data;

  } catch (error) {
    console.error(
      "❌ Erro sync produto:",
      error.response?.data || error.message
    );
    return null;
  }
}