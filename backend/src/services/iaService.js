//codigo real para usar com chave cadastrada//
/*const fs = require('fs');
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// limpa resposta da IA
function extrairJSON(texto) {
  const match = texto.match(/\[.*\]/s);
  return match ? JSON.parse(match[0]) : [];
}

async function processarImagem(caminhoImagem) {

  const base64 = fs.readFileSync(caminhoImagem, {
    encoding: 'base64'
  });

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `
Analise este cardápio e retorne SOMENTE um JSON no formato:

[
  {
    "nome": "",
    "preco": 0,
    "tipo": "fixo | peso | variavel"
  }
]

Regras:
- Produtos com preço fixo → tipo "fixo"
- Produtos por KG → tipo "peso"
- Produtos com preço variável → tipo "variavel"
- Ignore textos irrelevantes
- Converta preços para número (ex: 15,00 → 15.00)
            `
          },
          {
            type: "image_url",
            image_url: {
              url: `data:image/jpeg;base64,${base64}`
            }
          }
        ]
      }
    ]
  });

  const texto = response.choices[0].message.content;

  return extrairJSON(texto);
}

module.exports = { processarImagem };*/


//IA Fake para estudos

const modoDev = process.env.MODO_DEV === 'true';

function respostaFake(pergunta) {
  const texto = pergunta.toLowerCase();

  if (texto.includes('combo')) {
    return "🔥 Temos combo: X-Burguer + Batata + Refri por R$ 25!";
  }

  if (texto.includes('barato')) {
    return "💰 Temos opções a partir de R$ 15!";
  }

  if (texto.includes('mais vendido')) {
    return "🏆 O mais pedido é o X-Burguer Especial!";
  }

  if (texto.includes('bebida')) {
    return "🥤 Temos refrigerante, suco e água!";
  }

  if (texto.includes('pizza')) {
    return "🍕 Temos pizzas deliciosas saindo quentinhas!";
  }

  return "👋 Posso te ajudar a escolher algo do cardápio!";
}

async function responderIA(pergunta) {

  // 🔥 MODO DEV (SEM CUSTO)
  if (modoDev) {
    console.log('🧪 IA FAKE ATIVA');
    return respostaFake(pergunta);
  }

  // 🚀 MODO REAL (quando quiser ativar depois)
  const fetch = require('node-fetch');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: pergunta }]
    })
  });

  const data = await response.json();

  return data.choices[0].message.content;
}

module.exports = { responderIA };