import { Alert } from 'react-native'

// Function that makes the request to the api, transforms it into a json and saves it in a state
export async function fetchApi (url, searchType, setImages) {
  const response = await fetch(url)
  const data = await response.json()
  searchType === 'Fotografia' ? (setImages(data.hits)) : (setImages(data))
}

// Function that gets the url depending on the selected option
export function getUrl (searchType, searchText, setUrl) {
  if (searchType === 'Fotografia') {
    setUrl('https://pixabay.com/api/?key=27772246-c866d8b9baae2857224bc3931&q=' + searchText + '&image_type=photo&pretty=true')
  } else if (searchType === 'Pictograma') {
    setUrl('https://api.arasaac.org/api/pictograms/es/bestsearch/' + searchText)
  }
}

// Function that transforms api items into generic items
export function getItem (item, searchType) {
  let itemNew = {}
  if (searchType === 'Fotografia') {
    itemNew = {
      id: item.id,
      url: item.webformatURL,
      text: ''
    }
    return itemNew
  } else {
    itemNew = {
      id: item._id,
      url: 'https://static.arasaac.org/pictograms/' + item._id + '/' + item._id + '_500.png',
      text: item.keywords[0].keyword
    }
    return itemNew
  }
}

// Function that displays an alert
export function showAlert (navigation, url, typeAccount) {
  Alert.alert(
    '¿Agregar imagen?',
    '',
    [
      {
        text: 'Cancelar',
        onPress: () => console.log('Cancelar Pressed'),
        style: 'cancel'
      },
      {
        text: 'Aceptar',
        onPress: () => {
          if (typeAccount === 'Therapist') {
            navigation.navigate('AddExercise', { url })
          } else if (typeAccount === 'Caregiver') {
            navigation.navigate('AddTask', { url })
          }
        }
      }
    ],
    {
      cancelable: true,
      onDismiss: () => console.log('This alert was dismissed by tapping outside of the alert dialog.')
    }
  )
}
