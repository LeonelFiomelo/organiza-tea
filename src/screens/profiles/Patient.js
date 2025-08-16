import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../config/firebase'

// Function to get patients list from therapist
export async function getExercises (uidPatient, date) {
  try {
    const q = query(collection(db, 'Exercises'), where('uidPatient', '==', uidPatient))
    const docsRef = await getDocs(q)
    const exercises = []
    docsRef.forEach((doc) => {
      if (doc.data().date === date) {
        exercises.push(doc.data())
      }
    })
    return exercises
  } catch (e) {
    alert(e)
  }
}

// Function to get patients list from caregiver
export async function getTasks (uidPatient, date) {
  try {
    const q = query(collection(db, 'Tasks'), where('uidPatient', '==', uidPatient))
    const docsRef = await getDocs(q)
    const tasks = []
    docsRef.forEach((doc) => {
      if (doc.data().date === date) {
        tasks.push(doc.data())
      }
    })

    return tasks
  } catch (e) {
    alert(e)
  }
}

export async function getConcat (exercises, tasks) {
  const concatArray = exercises.concat(tasks)
  return concatArray
}
