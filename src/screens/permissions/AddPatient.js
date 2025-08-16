import { Vibration } from 'react-native'
import { collection, addDoc } from 'firebase/firestore'
import { auth, db } from '../../config/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'

export async function addNewPatient (dataForm, uidTherapist, navigation) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, dataForm.email, dataForm.password)
    const userRef = userCredential.user
    await addDoc(collection(db, 'Patients'), {
      typeAccount: 'Patient',
      uidCaregiver: '',
      uidTherapist,
      name: dataForm.name,
      surname: dataForm.surname,
      email: dataForm.email,
      uid: userRef.uid
    })
    alert('Paciente registrado')
    Vibration.vibrate()
    navigation.goBack()
  } catch (e) {
    alert(e)
  }
}
