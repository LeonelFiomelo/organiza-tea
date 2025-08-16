import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../config/firebase'

export async function getTasks (uidPatient, setTasks, dateTasks) {
  try {
    const q = query(collection(db, 'Tasks'), where('uidPatient', '==', uidPatient))
    const docsRef = await getDocs(q)
    const tasks = []
    docsRef.forEach((doc) => {
      if (doc.data().date === dateTasks) {
        tasks.push(doc.data())
      }
    })
    setTasks(tasks)
  } catch (e) {
    alert(e)
  }
}
