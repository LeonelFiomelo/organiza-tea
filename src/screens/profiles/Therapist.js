import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../config/firebase'

// Function to get patients list from therapist
export async function getPatients (uidTherapist, setPatients) {
  try {
    const q = query(collection(db, 'Patients'), where('uidTherapist', '==', uidTherapist))
    const docsRef = await getDocs(q)
    const patients = []
    docsRef.forEach((doc) => {
      patients.push(doc.data())
    })
    setPatients(patients)
  } catch (e) {
    alert(e)
  }
}
