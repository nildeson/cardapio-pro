import * as ImagePicker from 'expo-image-picker';
import React from 'react';
import { Alert, Button, View } from 'react-native';

export default function ImportarCardapio() {

  const selecionarImagem = async () => {

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (result.canceled) return;

    const imagem = result.assets[0];

    enviarImagem(imagem);
  };

  const enviarImagem = async (imagem: any) => {

    const formData = new FormData();

    formData.append('imagem', {
      uri: imagem.uri,
      name: 'cardapio.jpg',
      type: 'image/jpeg',
    } as any);

    try {

      const response = await fetch('http://192.168.100.29:3001/api/importar-cardapio', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      console.log(data);
      Alert.alert('Resultado', JSON.stringify(data));

    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Falha ao enviar imagem');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="📸 Importar Cardápio" onPress={selecionarImagem} />
    </View>
  );
}