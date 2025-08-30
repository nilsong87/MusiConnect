
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, FlatList } from 'react-native';
import { Appbar, Avatar, Title, Subheading, Button, Divider } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useAuth, Post } from '../context/AuthContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../navigation/ProfileStackNavigator';
import PostCard from '../components/PostCard'; // Import the reusable component


type ProfileScreenNavigationProp = NativeStackNavigationProp<ProfileStackParamList, 'ProfileMain'>;

// Header Component for FlatList
const ProfileHeader = ({ user, posts, onPickImage, image }: any) => (
    <View style={styles.headerContainer}>
        <View style={styles.avatarContainer}>
            <Avatar.Image size={120} source={{ uri: image }} />
            <Button mode="text" onPress={onPickImage} style={styles.changePicButton}>
                Mudar foto
            </Button>
        </View>
        <Title style={styles.userName}>{user?.name || 'Usuário'}</Title>
        <Subheading style={styles.userHandle}>{user?.handle || '@usuario'}</Subheading>
        <Divider style={styles.divider} />
        <View style={styles.statsContainer}>
            <View style={styles.stat}>
                <Title>1,234</Title>
                <Subheading>Seguidores</Subheading>
            </View>
            <View style={styles.stat}>
                <Title>567</Title>
                <Subheading>Seguindo</Subheading>
            </View>
            <View style={styles.stat}>
                <Title>{posts.length}</Title>
                <Subheading>Publicações</Subheading>
            </View>
        </View>
        <Divider style={styles.divider} />
        <Title style={styles.postsHeader}>Minhas Publicações</Title>
    </View>
);

export default function ProfileScreen({ navigation }: { navigation: ProfileScreenNavigationProp }) {
  const { logout, user, posts, deletePost, sharePost } = useAuth();
  const [image, setImage] = useState(user?.avatar || 'https://i.pravatar.cc/150?u=profile');

  useEffect(() => {
    if (user?.avatar) setImage(user.avatar);
  }, [user]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Desculpe, precisamos da permissão da câmera para fazer isso funcionar!');
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 1 });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleEditPost = (post: Post) => {
      navigation.navigate('EditPost', { postId: post.id });
  }

  const renderItem = ({ item }: { item: Post | {type: string} }) => {
    if ('type' in item && item.type === 'header') {
        return <ProfileHeader user={user} posts={posts} onPickImage={pickImage} image={image} />;
    }
    return <PostCard 
        post={item as Post} 
        currentUser={user}
        onEdit={handleEditPost} 
        onDelete={deletePost}
        onShare={sharePost}
    />;
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Perfil" />
        <Appbar.Action icon="account-edit" onPress={() => navigation.navigate('EditProfile')} />
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>
      <FlatList
        data={[{ type: 'header' }, ...posts]}
        renderItem={renderItem}
        keyExtractor={(item, index) => 'type' in item ? item.type : item.id}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { flex: 1 },
  headerContainer: { alignItems: 'center', paddingVertical: 16 },
  avatarContainer: { alignItems: 'center', marginBottom: 16 },
  changePicButton: { marginTop: 8 },
  userName: { fontSize: 24, fontWeight: 'bold' },
  userHandle: { color: 'gray', marginBottom: 16 },
  divider: { width: '100%', marginVertical: 16 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  stat: { alignItems: 'center' },
  postsHeader: { fontSize: 20, fontWeight: 'bold', marginTop: 16, paddingHorizontal: 16 },
});
