import React, { useEffect, useState } from 'react';
import axios from 'axios';

// 🔥 SOCKET CORRIGIDO
import socket from './socket';

// ✅ URL API
const API = 'http://192.168.100.29:3001/api/pedidos';

function App() {

  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ultimoId, setUltimoId] = useState(null);

  // 📦 CARREGAR PEDIDOS
  const carregarPedidos = async () => {

    try {

      setLoading(true);

      const res = await axios.get(API);

      // 🔥 ATUALIZA ÚLTIMO ID
      if (res.data.length > 0) {

        // 🔔 detecta novo pedido
        if (ultimoId && res.data[0]?.id > ultimoId) {
          console.log('🔔 Novo pedido recebido');
        }

        setUltimoId(res.data[0].id);
      }

      setPedidos(res.data);

    } catch (err) {

      console.log('ERRO API:', err);

    } finally {

      setLoading(false);

    }
  };

  // 🔄 ATUALIZAR STATUS
  const atualizarStatus = async (id, status) => {

    try {

      await axios.put(`${API}/${id}/status`, {
        status
      });

      carregarPedidos();

    } catch (err) {

      console.log('ERRO STATUS:', err);

    }
  };

  // 🔥 SOCKET REALTIME
  useEffect(() => {

    carregarPedidos();

    socket.on('novo_pedido', () => {
      console.log('NOVO PEDIDO SOCKET');
      carregarPedidos();
    });

    socket.on('status_pedido', () => {
      carregarPedidos();
    });

    return () => {
      socket.off('novo_pedido');
      socket.off('status_pedido');
    };

  }, []);

  // 🎨 RENDER
  const renderPedidos = (status) => {

    return pedidos
      .filter(p => p.status === status)
      .map(p => (

        <div key={p.id} style={card}>

          <h4>Pedido #{p.id}</h4>

          <p>Total: R$ {p.total}</p>

          <p>Status: {p.status}</p>

          <div style={{ marginTop: 10 }}>

            <strong>Itens:</strong>

            {p.itens && p.itens.map((item, index) => (

              <div key={index} style={{ fontSize: 14 }}>

                🛒 {item.produto_nome} - Qtd: {item.quantidade} - R$ {item.subtotal}

              </div>

            ))}

          </div>

          {/* BOTÕES */}
          {status === 'novo' && (
            <button onClick={() => atualizarStatus(p.id, 'confirmado')}>
              Confirmar
            </button>
          )}

          {status === 'confirmado' && (
            <button onClick={() => atualizarStatus(p.id, 'preparando')}>
              Preparar
            </button>
          )}

          {status === 'preparando' && (
            <button onClick={() => atualizarStatus(p.id, 'saiu_entrega')}>
              Saiu para entrega
            </button>
          )}

          {status === 'saiu_entrega' && (
            <button onClick={() => atualizarStatus(p.id, 'entregue')}>
              Finalizar
            </button>
          )}

          <p>🕒 {new Date(p.created_at).toLocaleTimeString()}</p>

          <p>💳 {p.forma_pagamento}</p>

        </div>
      ));
  };

  return (

    <div style={container}>

      <h2>📦 Painel de Pedidos</h2>

      {loading && <p>Carregando pedidos...</p>}

      <div style={grid}>

        <div>
          <h3>🆕 Novos</h3>
          {renderPedidos('novo')}
        </div>

        <div>
          <h3>✔️ Confirmados</h3>
          {renderPedidos('confirmado')}
        </div>

        <div>
          <h3>👨‍🍳 Preparando</h3>
          {renderPedidos('preparando')}
        </div>

        <div>
          <h3>🚚 Entrega</h3>
          {renderPedidos('saiu_entrega')}
        </div>

        <div>
          <h3>✅ Finalizados</h3>
          {renderPedidos('entregue')}
        </div>

      </div>

      <button onClick={carregarPedidos} style={refresh}>
        🔄 Atualizar
      </button>

    </div>
  );
}

// 🎨 ESTILOS
const container = {
  padding: 20,
  fontFamily: 'Arial'
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gap: 20
};

const card = {
  padding: 15,
  marginBottom: 12,
  borderRadius: 10,
  background: '#fff',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
};

const refresh = {
  marginTop: 20,
  padding: 10,
  cursor: 'pointer'
};

export default App;