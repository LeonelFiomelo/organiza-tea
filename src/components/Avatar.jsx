import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'

const Avatar = ({ size, image, text, bgColor }) => {
  const getStyle = () => {
    switch (size) {
      case 's': {
        return ([styles.image_container_s, styles.image_s, styles.text_s])
      }
      case 'm': {
        return ([styles.image_container_m, styles.image_m, styles.text_m])
      }
      case 'l': {
        return ([styles.image_container_l, styles.image_l, styles.text_l])
      }
      case 'xl': {
        return ([styles.image_container_xl, styles.image_xl, styles.text_xl])
      }
      case 'xxl': {
        return ([styles.image_container_xxl, styles.image_xxl, styles.text_xxl])
      }
    }
  }
  return (
        <View style={styles.container}>
            <View style={[styles.image_container, getStyle()[0], { backgroundColor: bgColor }]}>
                <Image source={image} style={getStyle()[1]}/>
            </View>
            { text != null ? <Text style={[styles.text, getStyle()[2]]}>{text}</Text> : null }
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  image_container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100
  },
  text: {
    marginTop: 6
  },
  image_container_s: {
    width: 100,
    height: 100
  },
  image_s: {
    width: 60,
    height: 60
  },
  text_s: {
    fontSize: 18
  },
  image_container_m: {
    width: 120,
    height: 120
  },
  image_m: {
    width: 70,
    height: 70
  },
  text_m: {
    fontSize: 20
  },
  image_container_l: {
    width: 140,
    height: 140
  },
  image_l: {
    width: 90,
    height: 90
  },
  text_l: {
    fontSize: 22
  },
  image_container_xl: {
    width: 160,
    height: 160
  },
  image_xl: {
    width: 110,
    height: 110
  },
  text_xl: {
    fontSize: 24
  },
  image_container_xxl: {
    width: 180,
    height: 160
  },
  image_xxl: {
    width: 130,
    height: 130
  },
  text_xxl: {
    fontSize: 26
  }
})

export default Avatar
