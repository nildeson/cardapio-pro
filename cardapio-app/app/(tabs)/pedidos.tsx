import { useEffect, useState } from 'react';

import {
  Alert,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import { useAudioPlayer } from 'expo-audio';
import * as Print from 'expo-print';
import { io } from 'socket.io-client';

const API = 'http://192.168.100.29:3001';

// 🔥 SOCKET GLOBAL
const socket = io(API, {
  transports: ['websocket'],
});

type Item = {
  produto_nome: string;
  quantidade: number;
};

type Pedido = {
  id: number;
  cliente_nome: string | null;
  forma_pagamento: string;
  status: string;
  total: number;
  itens: Item[];
};

export default function Pedidos() {

  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  // 🔊 NOVO SISTEMA DE ÁUDIO (SEM expo-av)
  const player = useAudioPlayer(
    require('../../assets/novo-pedido.mp3')
  );

  const tocarSom = () => {
    try {
      player.play();
    } catch (error) {
      console.log('ERRO SOM:', error);
    }
  };

  // 🖨️ IMPRESSÃO
  const imprimirPedido = async (pedido: any) => {

    try {

      const html = `
        <html>
          <body style="font-family: Arial; padding: 20px;">

            <h2>📦 NOVO PEDIDO</h2>

            <p><strong>Pedido:</strong> #${pedido.id}</p>

            <p><strong>Cliente:</strong> ${pedido.cliente_nome || 'Não informado'}</p>

            <p><strong>Pagamento:</strong> ${pedido.forma_pagamento}</p>

            <hr />

            ${(pedido.itens || [])
              .map(
                (i: any) => `
                  <p>${i.quantidade}x ${i.produto_nome}</p>
                `
              )
              .join('')}

            <hr />

            <h3>💰 TOTAL: R$ ${Number(pedido.total).toFixed(2)}</h3>

          </body>
        </html>
      `;

      await Print.printAsync({ html });

    } catch (error) {
      console.log('ERRO IMPRESSÃO:', error);
    }
  };

  // 📦 CARREGAR PEDIDOS
  const carregarPedidos = async () => {

    try {

      const response = await fetch(`${API}/api/pedidos`);

      let data;

      try {
        data = await response.json();
      } catch {
        data = [];
      }

      if (Array.isArray(data)) {
        setPedidos(data);
      } else {
        setPedidos([]);
      }

    } catch (error) {
      console.log('ERRO:', error);
    }
  };

  // 🔥 SOCKET TEMPO REAL
  useEffect(() => {

    carregarPedidos();

    socket.on('novo_pedido', async (pedido) => {

      console.log('NOVO PEDIDO');

      tocarSom();

      Alert.alert(
        '📦 Novo Pedido',
        `Pedido #${pedido.pedido_id} recebido`
      );

      carregarPedidos();

      setTimeout(() => {
        imprimirPedido({
          ...pedido,
          id: pedido.pedido_id
        });
      }, 1000);

    });

    socket.on('status_pedido', () => {
      carregarPedidos();
    });

    return () => {
      socket.off('novo_pedido');
      socket.off('status_pedido');
    };

  }, []);

  // 🔄 STATUS
  const atualizarStatus = async (id: number, status: string) => {

    try {

      await fetch(`${API}/api/pedidos/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      carregarPedidos();

    } catch (error) {
      console.log('ERRO AO ATUALIZAR:', error);
    }
  };

  // 🎨 CORES
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'novo':
        return 'orange';
      case 'preparando':
        return 'blue';
      case 'entregue':
        return 'green';
      default:
        return '#999';
    }
  };

  const pedidosNovos = pedidos.filter(p => p.status === 'novo');
  const pedidosPreparando = pedidos.filter(p => p.status === 'preparando');
  const pedidosEntregues = pedidos.filter(p => p.status === 'entregue');

  // 📦 CARD
  const renderPedido = (item: Pedido) => (

    <View style={{
      marginBottom: 15,
      padding: 15,
      borderRadius: 12,
      backgroundColor: '#fff',
      elevation: 3
    }}>

      <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
        Pedido #{item.id}
      </Text>

      <Text style={{ color: '#555' }}>
        {item.cliente_nome || 'Cliente não informado'}
      </Text>

      <Text style={{ marginTop: 5 }}>
        💳 {item.forma_pagamento?.toUpperCase()}
      </Text>

      <Text style={{
        marginTop: 5,
        color: getStatusColor(item.status),
        fontWeight: 'bold'
      }}>
        📦 {item.status}
      </Text>

      <Text style={{ marginTop: 10, fontWeight: 'bold' }}>
        💰 R$ {Number(item.total).toFixed(2)}
      </Text>

      <Text style={{ marginTop: 10, fontWeight: 'bold' }}>
        Itens:
      </Text>

      {(item.itens || []).map((i, index) => (
        <Text key={index} style={{ color: '#555' }}>
          • {i.produto_nome} x{i.quantidade}
        </Text>
      ))}

      <View style={{ flexDirection: 'row', marginTop: 15 }}>

        <TouchableOpacity
          onPress={() => atualizarStatus(item.id, 'preparando')}
          style={{
            backgroundColor: 'orange',
            padding: 10,
            marginRight: 10,
            borderRadius: 6
          }}
        >
          <Text style={{ color: '#fff' }}>Preparando</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => atualizarStatus(item.id, 'entregue')}
          style={{
            backgroundColor: 'green',
            padding: 10,
            borderRadius: 6
          }}
        >
          <Text style={{ color: '#fff' }}>Entregue</Text>
        </TouchableOpacity>

      </View>

    </View>
  );

  return (

    <ScrollView style={{
      flex: 1,
      padding: 20,
      backgroundColor: '#f5f5f5'
    }}>

      <Text style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
      }}>
        📦 Painel de Pedidos
      </Text>

      {/* DASHBOARD */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between'
      }}>

        <View style={{
          backgroundColor: 'orange',
          padding: 15,
          borderRadius: 10,
          width: '30%'
        }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>
            {pedidosNovos.length}
          </Text>
          <Text style={{ color: '#fff' }}>Novos</Text>
        </View>

        <View style={{
          backgroundColor: 'blue',
          padding: 15,
          borderRadius: 10,
          width: '30%'
        }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>
            {pedidosPreparando.length}
          </Text>
          <Text style={{ color: '#fff' }}>Preparando</Text>
        </View>

        <View style={{
          backgroundColor: 'green',
          padding: 15,
          borderRadius: 10,
          width: '30%'
        }}>
          <Text style={{ color: '#fff', fontSize: 22, fontWeight: 'bold' }}>
            {pedidosEntregues.length}
          </Text>
          <Text style={{ color: '#fff' }}>Entregues</Text>
        </View>

      </View>

      {/* LISTAS */}
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'orange', marginTop: 20 }}>
        🟠 NOVOS
      </Text>

      <FlatList
        scrollEnabled={false}
        data={pedidosNovos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => renderPedido(item)}
      />

      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'blue', marginTop: 20 }}>
        🔵 PREPARANDO
      </Text>

      <FlatList
        scrollEnabled={false}
        data={pedidosPreparando}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => renderPedido(item)}
      />

      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'green', marginTop: 20 }}>
        🟢 ENTREGUES
      </Text>

      <FlatList
        scrollEnabled={false}
        data={pedidosEntregues}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => renderPedido(item)}
      />

    </ScrollView>
  );
}