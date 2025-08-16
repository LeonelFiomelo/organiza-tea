import React from 'react'
import { View, StyleSheet } from 'react-native'
import { AvatarButton } from '../../components/Index'

const Home = ({ navigation }) => {
  const bgColor = '#E36A68'
  return (
        <View style={styles.container}>
            <View style={styles.button_container}>
                <AvatarButton size='xl' image={require('../../images/patient.png')} text='Paciente' onPress={() => navigation.navigate('Login', { typeAccount: 'Patient' })} bgColor={bgColor}/>
            </View>
            <View style={styles.button_container}>
                <AvatarButton size='xl' image={require('../../images/therapist.png')} text='Terapeuta' onPress={() => navigation.navigate('Login', { typeAccount: 'Therapist' })} bgColor={bgColor}/>
            </View>
            <View style={styles.button_container}>
                <AvatarButton size='xl' image={require('../../images/caregiver.png')} text='Cuidador' onPress={() => navigation.navigate('Login', { typeAccount: 'Caregiver' })} bgColor={bgColor}/>
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  button_container: {
    marginVertical: 16
  }
})

export default Home
