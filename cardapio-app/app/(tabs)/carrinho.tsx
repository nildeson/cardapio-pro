import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useCarrinho } from '../../context/CarrinhoContext';

const API_URL = 'http://192.168.100.29:3001';

export default function CarrinhoScreen() {

  const router = useRouter();
  const { itens, setItens, limparCarrinho } = useCarrinho() as any;

  const [formaPagamento, setFormaPagamento] = useState<string>('');

  // 💰 TOTAL AUTOMÁTICO
  const total = useMemo(() => {
    return itens.reduce((acc: number, item: any) => {
      return acc + (Number(item.preco) * item.quantidade);
    }, 0);
  }, [itens]);

  // ➕ AUMENTAR QTD
  const aumentar = (index: number) => {

    const copy = [...itens];
    copy[index].quantidade += 1;
    setItens(copy);

  };

  // ➖ DIMINUIR QTD
  const diminuir = (index: number) => {

    const copy = [...itens];

    if (copy[index].quantidade > 1) {
      copy[index].quantidade -= 1;
    } else {
      copy.splice(index, 1);
    }

    setItens(copy);

  };

  // ❌ REMOVER ITEM
  const remover = (index: number) => {

    const copy = [...itens];
    copy.splice(index, 1);
    setItens(copy);

  };

  // 🚀 FINALIZAR PEDIDO
  const finalizarPedido = async () => {

    if (itens.length === 0) {
      Alert.alert('Aviso', 'Carrinho vazio');
      return;
    }

    if (!formaPagamento) {
      Alert.alert('Aviso', 'Escolha a forma de pagamento');
      return;
    }

    try {

      const response = await fetch(`${API_URL}/api/pedidos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({

          cliente_id: 1,
          empresa_id: 1,
          forma_pagamento: formaPagamento,

          itens: itens.map((item: any) => ({
            produto_id: item.id,
            quantidade: item.quantidade,
            preco_unitario: item.preco
          })),

        })
      });

      const data = await response.json();

      if (response.ok) {

        limparCarrinho();
        setFormaPagamento('');

        Alert.alert('Sucesso 🚀', 'Pedido enviado com sucesso');

        router.push('/pedidos');

      } else {
        Alert.alert('Erro', data.erro || 'Erro ao enviar pedido');
      }

    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Falha na conexão');
    }
  };

  return (

    <ScrollView style={{
      flex: 1,
      padding: 20,
      backgroundColor: '#f5f5f5'
    }}>

      {/* HEADER */}
      <Text style={{
        fontSize: 26,
        fontWeight: 'bold'
      }}>
        🛒 Carrinho iFood
      </Text>

      <Text style={{
        marginTop: 5,
        color: '#555'
      }}>
        Itens: {itens.length}
      </Text>

      {/* LISTA */}
      {itens.map((item: any, index: number) => (

        <View key={index} style={{
          backgroundColor: '#fff',
          padding: 15,
          borderRadius: 12,
          marginTop: 10
        }}>

          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
            {item.nome}
          </Text>

          <Text style={{ color: '#666' }}>
            R$ {Number(item.preco).toFixed(2)}
          </Text>

          <Text style={{ marginTop: 5 }}>
            Quantidade: {item.quantidade}
          </Text>

          {/* CONTROLES */}
          <View style={{
            flexDirection: 'row',
            marginTop: 10,
            alignItems: 'center'
          }}>

            <TouchableOpacity
              onPress={() => diminuir(index)}
              style={{
                backgroundColor: '#e74c3c',
                padding: 8,
                borderRadius: 6,
                marginRight: 10
              }}
            >
              <Text style={{ color: '#fff' }}>-</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => aumentar(index)}
              style={{
                backgroundColor: '#27ae60',
                padding: 8,
                borderRadius: 6,
                marginRight: 10
              }}
            >
              <Text style={{ color: '#fff' }}>+</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => remover(index)}
              style={{
                backgroundColor: '#34495e',
                padding: 8,
                borderRadius: 6
              }}
            >
              <Text style={{ color: '#fff' }}>Excluir</Text>
            </TouchableOpacity>

          </View>

        </View>

      ))}

      {/* TOTAL */}
      <View style={{
        marginTop: 20,
        padding: 15,
        backgroundColor: '#fff',
        borderRadius: 12
      }}>
        <Text style={{
          fontSize: 18,
          fontWeight: 'bold'
        }}>
          💰 Total: R$ {total.toFixed(2)}
        </Text>
      </View>

      {/* PAGAMENTO */}
      <Text style={{
        marginTop: 25,
        fontSize: 18,
        fontWeight: 'bold'
      }}>
        💳 Pagamento
      </Text>

      <View style={{
        flexDirection: 'row',
        marginTop: 10,
        flexWrap: 'wrap'
      }}>

        <TouchableOpacity
          onPress={() => setFormaPagamento('dinheiro')}
          style={{
            backgroundColor: formaPagamento === 'dinheiro' ? '#1e90ff' : '#3498db',
            padding: 10,
            borderRadius: 8,
            marginRight: 10,
            marginBottom: 10
          }}
        >
          <Text style={{ color: '#fff' }}>Dinheiro</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setFormaPagamento('cartao')}
          style={{
            backgroundColor: formaPagamento === 'cartao' ? '#8e44ad' : '#9b59b6',
            padding: 10,
            borderRadius: 8,
            marginRight: 10,
            marginBottom: 10
          }}
        >
          <Text style={{ color: '#fff' }}>Cartão</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setFormaPagamento('pix')}
          style={{
            backgroundColor: formaPagamento === 'pix' ? '#27ae60' : '#2ecc71',
            padding: 10,
            borderRadius: 8,
            marginBottom: 10
          }}
        >
          <Text style={{ color: '#fff' }}>Pix</Text>
        </TouchableOpacity>

      </View>

      {/* FINALIZAR */}
      <TouchableOpacity
        onPress={finalizarPedido}
        style={{
          marginTop: 30,
          backgroundColor: '#27ae60',
          padding: 15,
          borderRadius: 10,
          alignItems: 'center'
        }}
      >
        <Text style={{
          color: '#fff',
          fontWeight: 'bold',
          fontSize: 16
        }}>
          FINALIZAR PEDIDO
        </Text>
      </TouchableOpacity>

    </ScrollView>

  );
}