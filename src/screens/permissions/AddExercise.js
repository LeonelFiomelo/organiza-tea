import { collection, addDoc } from 'firebase/firestore'
import { db } from '../../config/firebase'
import { Vibration } from 'react-native'

export async function addExercise (dataExercise, navigation) {
  try {
    const { title, date, hour, image, complexity, uidPatient } = dataExercise
    await addDoc(collection(db, 'Exercises'), {
      title,
      date,
      hour,
      image,
      complexity,
      uidPatient
    })
    alert('Ejercicio asignado')
    Vibration.vibrate()
    navigation.goBack()
  } catch (e) {
    alert(e)
  }
}
