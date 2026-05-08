const PDFDocument = require('pdfkit');
const fs = require('fs');

exports.gerarPedidoPDF = (pedido) => {
  const doc = new PDFDocument();

  const filePath = `pedido_${pedido.id}.pdf`;
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(16).text(`Pedido #${pedido.id}`);
  doc.text(`Total: R$ ${pedido.total}`);
  doc.text(`Pagamento: ${pedido.forma_pagamento}`);
  doc.moveDown();

  doc.text('Itens:');

  pedido.itens.forEach(item => {
    doc.text(`${item.produto_nome} x${item.quantidade} - R$ ${item.subtotal}`);
  });

  doc.end();

  return filePath;
};