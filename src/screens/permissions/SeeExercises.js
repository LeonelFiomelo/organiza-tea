import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../config/firebase'

// Function to get patients list from therapist
export async function getExercises (uidPatient, setExercises, dateExercises) {
  try {
    const q = query(collection(db, 'Exercises'), where('uidPatient', '==', uidPatient))
    const docsRef = await getDocs(q)
    const exercises = []
    docsRef.forEach((doc) => {
      if (doc.data().date === dateExercises) {
        exercises.push(doc.data())
      }
    })
    setExercises(exercises)
  } catch (e) {
    alert(e)
  }
}
