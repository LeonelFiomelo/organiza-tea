import React from 'react'
import { View, StyleSheet } from 'react-native'
import { ButtonPermissions } from '../../components/Index'

export function getPermissions (typeAccount, dataPatient, navigation) {
  const bgColorButton = '#B8C99D'
  switch (typeAccount) {
    case 'Therapist':
      return (
                <View style={styles.body_container}>
                    <View style={styles.button_container}>
                      <ButtonPermissions text='Ejercicios Asignados' onPress={() => { navigation.navigate('SeeCalendar', { dataPatient, typeAccount: 'Therapist' }) }} bgColor={bgColorButton}/>
                    </View>
                    <View style={styles.button_container}>
                      <ButtonPermissions text='Asignar Ejercicio' onPress={() => { navigation.push('AddExercise', { uidPatient: dataPatient.uid }) }} bgColor={bgColorButton}/>
                    </View>
                    <View style={styles.button_container}>
                      <ButtonPermissions text='Asignar cuidador' onPress={() => { navigation.navigate('AddCaregiver', { uidPatient: dataPatient.uid }) }} bgColor={bgColorButton}/>
                    </View>
                </View>
      )
    case 'Caregiver':
      return (
                <View style={styles.body_container}>
                  <View style={styles.button_container}>
                    <ButtonPermissions text='Tareas Asignadas' onPress={() => { navigation.navigate('SeeCalendar', { dataPatient, typeAccount: 'Caregiver' }) }} bgColor={bgColorButton}/>
                  </View>
                  <View style={styles.button_container}>
                    <ButtonPermissions text='Asignar tarea' onPress={() => { navigation.navigate('AddTask', { uidPatient: dataPatient.uid }) }} bgColor={bgColorButton}/>
                  </View>
                </View>
      )
  }
}

const styles = StyleSheet.create({
  body_container: {
    width: '94%'
  },
  button_container: {
    marginVertical: 12
  }
})
