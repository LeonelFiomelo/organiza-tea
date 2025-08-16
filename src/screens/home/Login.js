import { db, auth } from '../../config/firebase'
import { collection, getDocs, where, query } from 'firebase/firestore'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useGetCollectionName } from '../../hooks/useTypeAccount'

// Function for sign in
export async function signInUser (dataForm, typeAccount, navigation) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, dataForm.email, dataForm.password)
    const userRef = userCredential.user
    const [typeAccountRef, dataUserRef] = await getTypeAccount(userRef.uid, typeAccount)
    typeAccount === typeAccountRef
      ? navigation.push(typeAccount, { dataUser: dataUserRef })
      : alert('Usuario y/o contraseña incorrectos')
  } catch (e) {
    alert('Usuario y/o contraseña incorrectos')
  }
}

// Function to get account type from uid
const getTypeAccount = async (uid, typeAccount) => {
  const collectionRef = useGetCollectionName(typeAccount)
  const q = query(collection(db, collectionRef), where('uid', '==', uid))
  const docsRef = await getDocs(q)
  let typeAccountRef = ''
  let dataUserRef = {}
  docsRef.forEach((doc) => {
    typeAccountRef = doc.data().typeAccount
    dataUserRef = doc.data()
  })
  return [typeAccountRef, dataUserRef]
}
