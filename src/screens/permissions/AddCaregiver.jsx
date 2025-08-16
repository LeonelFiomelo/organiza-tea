import React, { useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { Avatar, FormRegister } from '../../components/Index'
import { addCaregiver } from './AddCaregiver'

const AddCaregiver = ({ route, navigation }) => {
  const { uidPatient } = route.params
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
            <Avatar size='s' image={require('../../images/caregiver.png')} bgColor={bgColorAvatar}/>
            <View style={styles.form_container}>
                <FormRegister
                  dataForm={dataForm}
                  setDataForm={setDataForm}
                  addNewUser={addCaregiver}
                  uid={uidPatient}
                  navigation={navigation}/>
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  form_container: {
    width: '100%',
    marginBottom: 6
  }
})

export default AddCaregiver
