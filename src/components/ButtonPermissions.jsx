import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'

const ButtonPermissions = ({ text, onPress, bgColor }) => {
  return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onPress} style={[styles.button, { backgroundColor: bgColor }]}>
                <Text style={styles.text}>{text}</Text>
                <Image source={require('../images/arrow.png')} style={styles.image} />
            </TouchableOpacity>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 2,
    elevation: 6
  },
  text: {
    fontSize: 22
  },
  image: {
    width: 40,
    height: 40
  }
})

export default ButtonPermissions
