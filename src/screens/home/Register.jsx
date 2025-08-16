import React, { useState } from 'react'
import { View, StyleSheet, LogBox } from 'react-native'
import { Avatar, FormRegister } from '../../components/Index'
import { addNewUser } from './Register'

const Register = ({ navigation }) => {
  LogBox.ignoreLogs(['Setting a timer'])

  const [dataForm, setDataForm] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const bgColorAvatar = '#E36A68'

  return (
        <View style={styles.container}>
          <Avatar size='s' image={require('../../images/therapist.png')} bgColor={bgColorAvatar}/>
          <View style={styles.form_container}>
            <FormRegister dataForm={dataForm} setDataForm={setDataForm} addNewUser={addNewUser} navigation={navigation}/>
          </View>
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
    marginBottom: 6
  }
})

export default Register
