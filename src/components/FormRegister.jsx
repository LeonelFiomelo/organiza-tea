import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Input, Button } from '../components/Index'

const FormRegister = ({ dataForm, setDataForm, addNewUser, uid, navigation }) => {
  const bgColorButton = '#B8C99D'
  const handleChangeText = (name, value) => {
    setDataForm({ ...dataForm, [name]: value })
  }
  const validation = (dataForm, navigation) => {
    if (dataForm.name === '' || dataForm.surname === '' || dataForm.email === '' || dataForm.password === '') {
      alert('Complete todos los campos')
    } else if (dataForm.password !== dataForm.confirmPassword) {
      alert('Las contraseñas no coinciden')
    } else if (uid === undefined) {
      addNewUser(dataForm, navigation)
    } else if (uid !== undefined) {
      addNewUser(dataForm, uid, navigation)
    }
  }
  return (
        <View style={styles.container}>
            <Input title='Nombre' pass={false} onChangeText={(value) => handleChangeText('name', value)}/>
            <Input title='Apellido' pass={false} onChangeText={(value) => handleChangeText('surname', value)}/>
            <Input title='Correo' pass={false} onChangeText={(value) => handleChangeText('email', value)}/>
            <Input title='Contraseña' pass={true} onChangeText={(value) => handleChangeText('password', value)}/>
            <Input title='Confirmar contraseña' pass={true} onChangeText={(value) => handleChangeText('confirmPassword', value)}/>
            <Button size='m' text='Registrar' onPress={() => validation(dataForm, navigation)} bgColor={bgColorButton}/>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center'
  }
})

export default FormRegister
