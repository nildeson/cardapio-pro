import React from 'react';
import { Text, View } from 'react-native';

export default function PedidoPrint({ pedido }: any) {

  if (!pedido) {

    return (

      <View
        style={{
          padding: 20,
          backgroundColor: '#fff'
        }}
      >

        <Text>Pedido não encontrado</Text>

      </View>
    );
  }

  return (

    <View
      style={{
        padding: 20,
        backgroundColor: '#fff',
        width: 300
      }}
    >

      {/* LOGO / EMPRESA */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 10
        }}
      >
        🍔 CARDÁPIO PRO
      </Text>

      {/* TÍTULO */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          marginBottom: 10
        }}
      >
        📦 NOVO PEDIDO
      </Text>

      {/* DADOS */}
      <Text>
        Pedido #{pedido?.id ?? '-'}
      </Text>

      <Text>
        Cliente: {pedido?.cliente_nome ?? 'Não informado'}
      </Text>

      <Text>
        Pagamento: {pedido?.forma_pagamento ?? '-'}
      </Text>

      <Text>
        Status: {pedido?.status ?? '-'}
      </Text>

      <Text>
        Hora:{' '}
        {pedido?.created_at
          ? new Date(pedido.created_at).toLocaleString()
          : '-'}
      </Text>

      {/* DIVISOR */}
      <Text
        style={{
          marginVertical: 10
        }}
      >
        --------------------------------
      </Text>

      {/* ITENS */}
      <Text
        style={{
          fontWeight: 'bold',
          marginBottom: 5
        }}
      >
        ITENS
      </Text>

      {(pedido?.itens ?? []).map((i: any, index: number) => (

        <View
          key={index}
          style={{
            marginBottom: 6
          }}
        >

          <Text>
            {i?.quantidade ?? 0}x {i?.produto_nome ?? 'Produto'}
          </Text>

          <Text>
            Subtotal: R$ {i?.subtotal ?? '0,00'}
          </Text>

        </View>

      ))}

      {/* DIVISOR */}
      <Text
        style={{
          marginVertical: 10
        }}
      >
        --------------------------------
      </Text>

      {/* TOTAL */}
      <Text
        style={{
          fontSize: 18,
          fontWeight: 'bold'
        }}
      >
        💰 TOTAL: R$ {pedido?.total ?? '0,00'}
      </Text>

      {/* RODAPÉ */}
      <Text
        style={{
          marginTop: 20,
          textAlign: 'center',
          fontSize: 12
        }}
      >
        Pedido gerado automaticamente
      </Text>

    </View>
  );
}