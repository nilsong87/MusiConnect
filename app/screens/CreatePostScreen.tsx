import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Appbar, TextInput, Button, Card, Avatar, IconButton } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../context/AuthContext';

export default function CreatePostScreen({ navigation, route }: { navigation: any, route: any }) {
  const { groupId } = route.params || {}; // Get groupId if it exists
  const { addPost } = useAuth();
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | undefined>();
  const [music, setMusic] = useState<any | undefined>();

  const handlePost = () => {
    if (!text.trim() && !image && !music) {
      Alert.alert('Erro', 'Você não pode criar uma postagem vazia.');
      return;
    }
    // Pass groupId to addPost function
    addPost({ text, image, music }, groupId);
    navigation.goBack();
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Desculpe, precisamos da permissão para acessar a galeria!');
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };
  
  const pickMusic = () => {
      setMusic({ title: 'Kalimba', artist: 'Mr. Scruff' });
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Action icon="close" onPress={() => navigation.goBack()} />
        <Appbar.Content title={groupId ? "Postar no Grupo" : "Nova Publicação"} />
        <Button onPress={handlePost}>Postar</Button>
      </Appbar.Header>
      <View style={styles.content}>
        <TextInput
          placeholder="O que está acontecendo?"
          multiline
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        {image && <Card.Cover source={{ uri: image }} style={styles.imagePreview} />}
        {music && (
            <Card.Title 
                title={music.title} 
                subtitle={music.artist} 
                left={(props) => <Avatar.Icon {...props} icon="music" />} 
                right={(props) => <IconButton {...props} icon="close" onPress={() => setMusic(undefined)} />} 
            />
        )}
      </View>
      <Appbar style={styles.bottomBar}>
          <Appbar.Action icon="image" onPress={pickImage} />
          <Appbar.Action icon="music" onPress={pickMusic} />
          <Appbar.Action icon="video" onPress={() => Alert.alert('Em breve!', 'A seleção de vídeos será implementada em breve.')} />
      </Appbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 16 },
  input: { 
      flex: 1,
      backgroundColor: 'transparent',
      fontSize: 18
  },
  bottomBar: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
  },
  imagePreview: {
      marginVertical: 16,
      height: 200,
  }
});