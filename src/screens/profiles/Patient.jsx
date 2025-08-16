import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { HeaderProfile, ListTasks } from '../../components/Index'
import { getExercises, getTasks } from './Patient'
import { useTransformDate } from '../../hooks/useDateAndTime'

const Patient = ({ route, navigation }) => {
  const { dataUser } = route.params
  const [exercisesAndTasks, setExercisesAndTasks] = useState()
  const date = useTransformDate(new Date())
  const concatArrays = async () => {
    const exercises = await getExercises(dataUser.uid, date)
    const tasks = await getTasks(dataUser.uid, date)
    setExercisesAndTasks(exercises.concat(tasks))
  }
  useEffect(() => {
    concatArrays()
  }, [])
  return (
    <View style={styles.container}>
      <View style={styles.header_container}>
        <HeaderProfile name={dataUser.name} surname={dataUser.surname} typeAccount='Patient' />
      </View>
      <View style={styles.list_container}>
        <Text style={styles.text}>Lista de Tareas</Text>
          <ListTasks list={exercisesAndTasks} navigation={navigation} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1
  },
  header_container: {
    width: '100%',
    marginTop: 12
  },
  task_container: {
    alignItems: 'center',
    width: '100%',
    marginTop: 24
  },
  list_container: {
    width: '94%',
    flex: 1,
    marginTop: 12
  },
  text: {
    fontSize: 22,
    alignSelf: 'center'
  }
})

export default Patient
