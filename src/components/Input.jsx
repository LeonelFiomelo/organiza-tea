import React, { useState } from 'react'
import { View, Text, StyleSheet, TextInput } from 'react-native'

const Input = ({ title, placeholder, onChangeText, pass }) => {
  const [focus, setFocus] = useState(false)
  const borderColor = '#E36A68'
  return (
        <View style={styles.input_container}>
            <View style={styles.input_title_container}>
                <Text style={styles.input_title}>{title}</Text>
            </View>
            <TextInput secureTextEntry={pass} onFocus={() => setFocus(!focus)} onBlur={() => setFocus(!focus)} onChangeText={onChangeText} placeholder={placeholder} style={[styles.input_box,
              (focus === true ? { borderColor } : { borderColor: '#000' })
            ]}/>
        </View>
  )
}

const styles = StyleSheet.create({
  input_container: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 8
  },
  input_title_container: {
    width: '90%'
  },
  input_title: {
    alignSelf: 'flex-start',
    fontSize: 22
  },
  input_box: {
    width: '90%',
    padding: 16,
    borderWidth: 2,
    borderRadius: 6
  }
})

export default Input
