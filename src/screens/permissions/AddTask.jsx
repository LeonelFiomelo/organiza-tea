import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { addTask } from './AddTask'
import FormTask from '../../components/FormTask'

const AddTask = ({ route, navigation }) => {
  const { uidPatient, url } = route.params
  const [dataTask, setDataTask] = useState({
    title: '',
    date: '',
    hour: '',
    image: '',
    uidPatient
  })
  useEffect(() => {
    if (url !== '') {
      setDataTask({ ...dataTask, image: url })
    }
  }, [url])
  return (
        <View style={styles.container}>

          <View style={styles.form_container}>
            <FormTask dataTask={dataTask} setDataTask={setDataTask} addTask={addTask} uidPatient={uidPatient} navigation={navigation} url={url}/>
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

export default AddTask
