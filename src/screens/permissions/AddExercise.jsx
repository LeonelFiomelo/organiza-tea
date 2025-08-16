import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { addExercise } from './AddExercise'
import FormExercise from '../../components/FormExercise'

const AddExercise = ({ route, navigation }) => {
  const { uidPatient, url } = route.params
  const [dataExercise, setDataExercise] = useState({
    title: '',
    date: '',
    hour: '',
    image: '',
    complexity: '',
    uidPatient
  })
  useEffect(() => {
    if (url !== '') {
      setDataExercise({ ...dataExercise, image: url })
    }
  }, [url])
  return (
        <View style={styles.container}>

          <View style={styles.form_container}>
            <FormExercise dataExercise={dataExercise} setDataExercise={setDataExercise} addExercise={addExercise} uidPatient={uidPatient} navigation={navigation} url={url}/>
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
  form_container: {
    flex: 1,
    width: '100%'
  }
})

export default AddExercise
