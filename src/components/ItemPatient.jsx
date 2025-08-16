import React from 'react'
import { Text, View, Image, StyleSheet, TouchableOpacity } from 'react-native'

const ItemPatient = ({ name, surname, image, onPress }) => {
  return (
  <View>
    <TouchableOpacity onPress={onPress} style={styles.patient_container}>
      <View style={styles.image_container}>
        <Image source={image} style={styles.patient_image} />
      </View>
      <View style={styles.text_container}>
        <Text style={styles.patient_text}>{surname}, {name}</Text>
        <Image source={require('../images/arrow.png')} style={styles.arrowImage}/>
      </View>
    </TouchableOpacity>
  </View>
  )
}

const styles = StyleSheet.create({
  patient_container: {
    flexDirection: 'row',
    alignItems: 'center',
    // alignSelf: 'center',
    backgroundColor: '#b8c99d',
    marginVertical: 10,
    paddingVertical: 8,
    borderRadius: 6,
    elevation: 2,
    borderWidth: 2
  },
  patient_text: {
    color: '#000',
    fontSize: 20
  },
  patient_image: {
    width: 50,
    height: 50
  },
  image_container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    marginHorizontal: 12,
    padding: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    width: 80,
    height: 80
  },
  text_container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1
  },
  arrowImage: {
    width: 40,
    height: 40,
    marginHorizontal: 12
  }
})

export default ItemPatient
