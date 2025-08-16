import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '../../config/firebase'

export async function getCaregiver (uidPatient, setCaregiver) {
  try {
    const q1 = query(collection(db, 'Patients'), where('uid', '==', uidPatient))
    const patientRef = await getDocs(q1)
    let doc1Ref = {}
    patientRef.forEach((patient) => {
      doc1Ref = patient.data().uidCaregiver
    })
    await getUser(doc1Ref, setCaregiver)
  } catch (e) {
    alert(e)
  }
}

async function getUser (doc1Ref, setCaregiver) {
  const q2 = query(collection(db, 'Caregivers'), where('uid', '==', doc1Ref))
  const caregiverRef = await getDocs(q2)
  let doc2Ref = {}
  caregiverRef.forEach((caregiver) => {
    doc2Ref = caregiver.data()
  })
  if (Object.entries(doc2Ref).length !== 0) {
    setCaregiver(doc2Ref)
  }
}
