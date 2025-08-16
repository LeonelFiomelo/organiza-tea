import { Vibration } from 'react-native'
import { collection, addDoc } from 'firebase/firestore'
import { auth, db } from '../../config/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'

// Function for create a new user
export async function addNewUser (dataForm, navigation) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, dataForm.email, dataForm.password)
    const user = userCredential.user
    const collectionRef = 'Therapists'
    await addDoc(collection(db, collectionRef), {
      uid: user.uid,
      name: dataForm.name,
      surname: dataForm.surname,
      email: dataForm.email,
      typeAccount: 'Therapist'
    })
    alert('Registrado')
    Vibration.vibrate()
    navigation.goBack()
  } catch (e) {
    alert(e)
  }
}
