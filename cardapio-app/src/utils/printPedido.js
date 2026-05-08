import * as Print from 'expo-print';

// 🖨️ IMPRIMIR PEDIDO
export async function printPedido(pedido) {

  try {

    const itensHtml = (pedido.itens || [])
      .map(item => `
        <div style="margin-bottom: 8px;">
          <strong>${item.quantidade}x</strong>
          ${item.produto_nome}
          <br />
          R$ ${item.subtotal}
        </div>
      `)
      .join('');

    const html = `
      <html>
        <body
          style="
            font-family: Arial;
            padding: 20px;
          "
        >

          <h1>📦 NOVO PEDIDO</h1>

          <p>
            <strong>Pedido:</strong>
            #${pedido.id}
          </p>

          <p>
            <strong>Cliente:</strong>
            ${pedido.cliente_nome || 'Não informado'}
          </p>

          <p>
            <strong>Pagamento:</strong>
            ${pedido.forma_pagamento}
          </p>

          <hr />

          <h3>Itens</h3>

          ${itensHtml}

          <hr />

          <h2>
            TOTAL: R$ ${pedido.total}
          </h2>

          <p>
            ${new Date().toLocaleString()}
          </p>

        </body>
      </html>
    `;

    await Print.printAsync({
      html
    });

  } catch (error) {

    console.log(
      'ERRO IMPRESSÃO:',
      error
    );

  }
}