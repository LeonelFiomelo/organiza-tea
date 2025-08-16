import React from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import Avatar from './Avatar'

const AvatarButton = ({ size, image, text, bgColor, onPress }) => {
  return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onPress} style={styles.button}>
                <Avatar size={size} image={image} text={text} bgColor={bgColor}/>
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
    justifyContent: 'center',
    alignItems: 'center'
  }
})

export default AvatarButton
