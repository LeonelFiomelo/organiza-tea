import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, FlatList } from 'react-native'
import { Searchbar } from 'react-native-paper'

// Imports Functions
import { getUrl, fetchApi, getItem, showAlert } from './SearchImage'

// Imports Components
import AvatarButton from '../../components/AvatarButton'

const SearchImage = ({ route, navigation }) => {
  // State of search type
  const { searchType, typeAccount } = route.params
  // State of searched text
  const [searchText, setSearchText] = useState('')
  // State of the selected url
  const [url, setUrl] = useState('')
  // State of array the searched images
  const [images, setImages] = useState([])
  // Hook useEffect, makes the request to the api
  useEffect(() => {
    // eslint-disable-next-line no-unused-expressions
    url !== '' ? (fetchApi(url, searchType, setImages)) : (null)
  }, [url])
  return (
        // Screen to select an image
        <View style={styles.selectImage_container}>

            <View style={styles.title_container}>
              <Text style={styles.title}>Busca una imagen</Text>
            </View>

            {/* Searchbar */}
            <View style={styles.searchBar_container}>
                <Searchbar
                    placeholder="Search"
                    onChangeText={(event) => setSearchText(event)}
                    value={searchText}
                    icon="magnify"
                    onIconPress={() => getUrl(searchType, searchText, setUrl)}
                />
            </View>

            {/* List of images */}
            <View style={styles.imageList_container}>
                {
                images != null
                  ? (
                    <FlatList
                        style={styles.imageList_list}
                        data={images}
                        keyExtractor={(item, index) => getItem(item, searchType).id + index}
                        renderItem={({ item }) => <AvatarButton size='xxl' onPress={() => showAlert(navigation, getItem(item, searchType).url, typeAccount)} image={{ uri: getItem(item, searchType).url }}/> }
                        numColumns={2}
                    />
                    )
                  : (<Text> Sin resultados </Text>)
                }
            </View>

        </View>
  )
}

// Estilos de la pantalla
const styles = StyleSheet.create({
  selectImage_container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  searchBar_container: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  imageList_container: {
    flex: 8,
    width: '100%',
    alignItems: 'center'
  },
  imageList_list: {
  },
  list_button: {
    alignItems: 'center',
    backgroundColor: '#fff',
    opacity: 1,
    padding: 0,
    margin: 25,
    borderRadius: 6,
    elevation: 10
  },
  containerList: {
    alignItems: 'center',
    width: '100%',
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: 120
  },
  shearchBar: {
    textAlign: 'center',
    height: 38,
    flex: 1,
    marginLeft: 12,
    borderWidth: 1
  },
  button: {
    backgroundColor: '#084'
  },
  image: {
    width: 60,
    height: 60
  },
  title_container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 24
  }
})

export default SearchImage
