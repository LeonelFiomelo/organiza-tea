import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { ListTasks, Avatar } from '../../components/Index'
import { getExercises } from './SeeExercises'

const SeeExercise = ({ route }) => {
  const { dataPatient, dateExercises } = route.params
  const [exercises, setExercises] = useState()
  useEffect(() => {
    getExercises(dataPatient.uid, setExercises, dateExercises)
  }, [])
  const bgColorAvatar = '#E36A68'
  return (
        <View style={styles.container}>
          <View style={styles.header_container}>
            <Text style={styles.title}>Paciente seleccionado</Text>
            <View style={styles.avatar_container}>
              <Avatar size='l' image={require('../../images/patient.png')} text={dataPatient.surname + ', ' + dataPatient.name} bgColor={bgColorAvatar}/>
            </View>
          </View>
          <View style={styles.list_container}>
            <Text style={styles.text}>Ejercicios asignados</Text>
            <ListTasks list={exercises} navigation={null} />
          </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    alignItems: 'center'
  },
  list_container: {
    width: '94%',
    flex: 1,
    marginTop: 12
  },
  header_container: {
    width: '94%',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fffbe9',
    borderRadius: 6,
    paddingVertical: 16,
    elevation: 6,
    borderWidth: 1
  },
  avatar_container: {
    marginTop: 12
  },
  title: {
    fontSize: 26
  },
  text: {
    fontSize: 22,
    alignSelf: 'center'
  }
})

export default SeeExercise
