
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Appbar, TextInput, Button } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../navigation/ProfileStackNavigator';

type EditProfileScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'EditProfile'>;

export default function EditProfileScreen({ navigation }: { navigation: EditProfileScreenNavigationProp }) {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [handle, setHandle] = useState(user?.handle || '');

  const handleSave = () => {
    if (!name.trim() || !handle.trim()) {
      Alert.alert('Erro', 'Nome e @usuário não podem estar em branco.');
      return;
    }
    updateUser({ name, handle });
    Alert.alert('Sucesso', 'Perfil atualizado.');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Editar Perfil" />
        <Button onPress={handleSave}>Salvar</Button>
      </Appbar.Header>
      <View style={styles.content}>
        <TextInput
          label="Nome"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          label="@Usuário"
          value={handle}
          onChangeText={setHandle}
          style={styles.input}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  input: {
    marginBottom: 16,
  },
});
