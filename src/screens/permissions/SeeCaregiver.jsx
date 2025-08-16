import React from 'react'
import { View, StyleSheet } from 'react-native'

const SeeCaregiver = ({ route }) => {
  const { dataPatient } = route.params
  return (
        <View style={styles.container}>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

export default SeeCaregiver
