import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Input } from '../components/Index'

const FormLogin = ({ dataForm, setDataForm }) => {
  const handleChangeText = (name, value) => {
    setDataForm({ ...dataForm, [name]: value })
  }
  return (
        <View style={styles.container}>
            <Input title='Correo' onChangeText={(value) => handleChangeText('email', value)}/>
            <Input title='Contraseña' pass={true} onChangeText={(value) => handleChangeText('password', value)}/>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%'
  }
})

export default FormLogin
