const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', qr => {
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('WhatsApp conectado 🚀');
});

client.initialize();

exports.enviarPedido = async (pedido) => {
  const numero = '55SEUNUMERO@c.us';

  let mensagem = `📦 *Novo Pedido #${pedido.id}*\n`;
  mensagem += `💰 Total: R$ ${pedido.total}\n\n`;

  pedido.itens.forEach(item => {
    mensagem += `🛒 ${item.produto_nome} x${item.quantidade}\n`;
  });

  await client.sendMessage(numero, mensagem);
};