import { collection, addDoc } from 'firebase/firestore'
import { db } from '../../config/firebase'
import { Vibration } from 'react-native'

export async function addTask (dataExercise, navigation) {
  try {
    const { title, date, hour, image, uidPatient } = dataExercise
    await addDoc(collection(db, 'Tasks'), {
      title,
      date,
      hour,
      image,
      uidPatient
    })
    alert('Tarea asignado')
    Vibration.vibrate()
    navigation.goBack()
  } catch (e) {
    alert(e)
  }
}
