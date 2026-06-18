import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, ImageBackground } from 'react-native';
import axios from 'axios'

export default function App() {
  const [characters, setCharacters] = useState([])

  async function fetchCharacters() {
    try {
      const response = await axios.get('https://rickandmortyapi.com/api/character')
      setCharacters(response.data.results)
      console.log(response.data)
    } catch (error) {
      console.log('Erro ao buscar personagens')
    }
  }

  useEffect(() => {
    fetchCharacters()
  }, [])

  return (
    <View style={styles.container}>
      <ImageBackground source={require('./src/image/portal.jpg')} style={{width: '100%', height: '100%', alignItems: 'center'}}>
      <Text style={styles.title}>Rick and Morty</Text>
      <FlatList 
      data = {characters}
      keyExtractor={(item) => String(item.id)}
      renderItem={({item}) => (
        <View style={styles.card}>
          <Image style={{width: 200, height: 200, borderRadius: 10}} source={{uri: item.image}}/>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.status}>Status: {item.status}</Text>
          <Text style={styles.species}>Espécie: {item.species}</Text>
          <Text style={styles.gender}>Genêro: {item.gender}</Text>
        </View>
      )}
      />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 800,
    margin: 20
  },

  card: {
    backgroundColor: '#001e3eff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#00fed4ff',
    alignItems: 'center'
  },

  name: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#00a76aff',
    marginTop: 10
  },

  status: {
    color: '#00c7caff',
    fontSize: 20,
    fontWeight: 700
  },

  species: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 500
  },

  gender: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 500
  }
});
