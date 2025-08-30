
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Appbar, Card, Title, Paragraph, Avatar, Button, FAB } from 'react-native-paper';
import { Audio } from 'expo-av';

// Mock data for the music feed
const feedData = [
  {
    id: '1',
    user: 'Alice',
    userAvatar: 'https://i.pravatar.cc/150?u=alice',
    songTitle: 'Kalimba',
    artist: 'Mr. Scruff',
    albumArt: 'https://i.pravatar.cc/300?u=kalimba',
    timestamp: 'há 2 horas',
    url: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
  },
  // ... other feed items
];

const FeedItem = ({ item, onPlay }: { item: any, onPlay: (url: string) => void }) => (
  <Card style={styles.card}>
    <Card.Title
      title={`${item.user} compartilhou uma música`}
      subtitle={item.timestamp}
      left={(props) => <Avatar.Image {...props} source={{ uri: item.userAvatar }} />}
    />
    <Card.Content>
      <Title>{item.songTitle}</Title>
      <Paragraph>{item.artist}</Paragraph>
    </Card.Content>
    <Card.Cover source={{ uri: item.albumArt }} />
    <Card.Actions>
      <Button onPress={() => item.url && onPlay(item.url)} disabled={!item.url}>
        Tocar
      </Button>
      <Button>Gostar</Button>
    </Card.Actions>
  </Card>
);

export default function HomeScreen({ navigation }: { navigation: any }) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  async function handlePlay(url: string) {
    console.log('Loading Sound');
    if (sound) {
      await sound.unloadAsync();
    }
    const { sound: newSound } = await Audio.Sound.createAsync({ uri: url }, { shouldPlay: true });
    setSound(newSound);
  }

  useEffect(() => {
    return sound ? () => { sound.unloadAsync(); } : undefined;
  }, [sound]);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Feed MusiConnect" />
      </Appbar.Header>
      <FlatList
        data={feedData}
        renderItem={({ item }) => <FeedItem item={item} onPlay={handlePlay} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('CreatePost')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 8,
  },
  card: {
    marginBottom: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
