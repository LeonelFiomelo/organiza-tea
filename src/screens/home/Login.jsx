import React, { useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useGetProfileName, useGetProfileImage } from '../../hooks/useTypeAccount'
import { Button, Avatar, FormLogin } from '../../components/Index'
import { signInUser } from './Login'

const Login = ({ route, navigation }) => {
  const { typeAccount } = route.params

  const [dataForm, setDataForm] = useState({
    email: '',
    password: ''
  })

  const bgColorAvatar = '#E36A68'
  const bgColorButton = '#b8c99d'

  return (
        <View style={styles.container}>
            <Text style={styles.title}>{useGetProfileName(typeAccount)}</Text>
            <Avatar size='xl' image={useGetProfileImage(typeAccount)} bgColor={bgColorAvatar}/>
            <View style={styles.form_container}>
              <FormLogin dataForm={dataForm} setDataForm={setDataForm}/>
            </View>
            <Button size='m' text='Ingresar' onPress={() => signInUser(dataForm, typeAccount, navigation)} bgColor={bgColorButton} />
            { typeAccount === 'Therapist' ? <Button size='m' text='Registrarse' onPress={() => navigation.navigate('Register')}/> : null }
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  form_container: {
    width: '100%',
    marginVertical: 24
  },
  title: {
    fontSize: 24,
    marginBottom: 24
  }
})

export default Login
