import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useCarrinho } from '../../context/CarrinhoContext';

export default function Cardapio() {

  const { adicionarItem } = useCarrinho();

  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "http://192.168.100.29:3001";

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const res = await fetch(`${API_URL}/api/produtos`);
        const data = await res.json();

        setProdutos(data.produtos || data);

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (

    <View style={{ flex: 1, padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        🍔 Cardápio
      </Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 12,
            marginTop: 10
          }}>

            <Text style={{ fontSize: 18 }}>
              {item.nome}
            </Text>

            <Text>
              R$ {Number(item.preco).toFixed(2)}
            </Text>

            <TouchableOpacity
              onPress={() =>
                adicionarItem({
                  id: item.id,
                  nome: item.nome,
                  preco: Number(item.preco) || 0,
                })
              }
              style={{
                marginTop: 10,
                backgroundColor: 'green',
                padding: 10,
                borderRadius: 8
              }}
            >
              <Text style={{ color: '#fff', textAlign: 'center' }}>
                + Adicionar
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}