import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'

const Button = ({ size, text, onPress, bgColor }) => {
  const getStyle = () => {
    switch (size) {
      case 's': {
        return ([styles.button_container_s, styles.button_s, styles.text_s])
      }
      case 'm': {
        return ([styles.button_container_m, styles.button_m, styles.text_m])
      }
      case 'l': {
        return ([styles.button_container_l, styles.button_l, styles.text_l])
      }
      case '': {
        return ([{}, {}])
      }
    }
  }
  return (
        <View style={[styles.button_container, getStyle(size)[0]]}>
            <TouchableOpacity onPress={onPress} style={[styles.button, getStyle(size)[1], { backgroundColor: bgColor }]}>
                <Text style={[styles.text, getStyle(size)[2]]} >{text}</Text>
            </TouchableOpacity>
        </View>
  )
}

const styles = StyleSheet.create({
  button_container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12
  },
  button: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 2,
    flex: 1
  },
  text: {

  },
  button_container_s: {
    width: 125,
    height: 55
  },
  button_s: {

  },
  text_s: {
    fontSize: 18
  },
  button_container_m: {
    width: 165,
    height: 65
  },
  button_m: {

  },
  text_m: {
    fontSize: 22
  },
  button_container_l: {
    width: 205,
    height: 75
  },
  button_l: {

  },
  text_l: {
    fontSize: 26
  }
})

export default Button
