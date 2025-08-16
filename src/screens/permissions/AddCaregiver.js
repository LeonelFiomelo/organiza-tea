import { collection, query, where, doc, getDocs, updateDoc, addDoc } from 'firebase/firestore'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { db, auth } from '../../config/firebase'
import { Vibration } from 'react-native'

export async function addCaregiver (dataForm, uidPatient, navigation) {
  try {
    const caregiverCredencial = await createUserWithEmailAndPassword(auth, dataForm.email, dataForm.password)
    const caregiverRef = caregiverCredencial.user
    await addDoc(collection(db, 'Caregivers'), {
      uid: caregiverRef.uid,
      name: dataForm.name,
      surname: dataForm.surname,
      email: dataForm.email,
      typeAccount: 'Caregiver'
    })
    const q = query(collection(db, 'Patients'), where('uid', '==', uidPatient))
    const patientRef = await getDocs(q)
    let docRef = ''
    patientRef.forEach((patient) => {
      docRef = doc(db, 'Patients', patient.id)
    })
    await updateDoc(docRef, {
      uidCaregiver: caregiverRef.uid
    })
    alert('Cuidador creado y asignado')
    Vibration.vibrate()
    navigation.goBack()
  } catch (e) {
    alert(e)
  }
}
