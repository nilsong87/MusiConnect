
import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Appbar, Searchbar, List, Chip, Text } from 'react-native-paper';

// Mock data for discoverable items
const discoverData = [
  { id: '1', type: 'song', title: 'Stairway to Heaven', artist: 'Led Zeppelin' },
  { id: '2', type: 'artist', title: 'Daft Punk' },
  { id: '3', type: 'song', title: 'Bohemian Rhapsody', artist: 'Queen' },
  { id: '4', type: 'user', title: 'MusicLover22' },
  { id: '5', type: 'song', title: 'Around the World', artist: 'Daft Punk' },
  { id: '6', type: 'artist', title: 'The Beatles' },
];

const getIcon = (type: string) => {
    switch (type) {
        case 'song': return 'music-note';
        case 'artist': return 'account-music';
        case 'user': return 'account';
        default: return 'magnify';
    }
}

const getTranslatedType = (type: string) => {
    switch (type) {
        case 'song': return 'Música';
        case 'artist': return 'Artista';
        case 'user': return 'Usuário';
        default: return type;
    }
}

export default function DiscoverScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(discoverData);

  const onChangeSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      const newData = discoverData.filter((item) => {
        const itemData = item.title.toUpperCase();
        const textData = query.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(discoverData);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Descobrir" />
      </Appbar.Header>
      <Searchbar
        placeholder="Buscar por músicas, artistas, usuários..."
        onChangeText={onChangeSearch}
        value={searchQuery}
        style={styles.searchbar}
      />
      <View style={styles.chipContainer}>
        <Chip icon="music" onPress={() => {}} style={styles.chip}>Rock</Chip>
        <Chip icon="music" onPress={() => {}} style={styles.chip}>Pop</Chip>
        <Chip icon="music" onPress={() => {}} style={styles.chip}>Eletrônica</Chip>
        <Chip icon="music"onPress={() => {}} style={styles.chip}>Hip Hop</Chip>
      </View>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <List.Item
            title={item.title}
            description={item.artist || getTranslatedType(item.type)}
            left={props => <List.Icon {...props} icon={getIcon(item.type)} />}
            onPress={() => console.log(`Tapped on ${item.title}`)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchbar: {
    margin: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  chip: {
    margin: 4,
  },
});
