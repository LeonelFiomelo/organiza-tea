import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Avatar } from '../../components/Index'
import { getPermissions } from './SelectPatient'
import { getCaregiver } from './SeeCaregiver'

const SelectPatient = ({ route, navigation }) => {
  const { typeAccount, dataPatient } = route.params
  const [caregiver, setCaregiver] = useState(undefined)
  useEffect(() => {
    getCaregiver(dataPatient.uid, setCaregiver)
  }, [])
  const bgColorAvatar = '#E36A68'
  return (
        <View style={styles.container}>

            <View style={styles.header_container}>
              <Text style={styles.title}>Paciente seleccionado</Text>
              <View style={styles.avatar_container}>
                <Avatar size='l' image={require('../../images/patient.png')} text={dataPatient.surname + ', ' + dataPatient.name} bgColor={bgColorAvatar}/>
              </View>
            </View>

            <View style={styles.body_container}>
            {
                caregiver !== undefined
                  ? (
                  <>
                    <View style={styles.caregiver_container}>
                      <View style={styles.caregiver_avatar_container}>
                        <Avatar size='s' image={require('../../images/caregiver.png')} bgColor={bgColorAvatar}/>
                      </View>
                      <View style={styles.caregiver_text_container}>
                        <Text style={styles.caregiver_name}>{caregiver.surname + ', ' + caregiver.name}</Text>
                        <Text style={styles.caregiver_text}>Cuidador asignado</Text>
                      </View>
                    </View>
                  </>
                    )
                  : (<Text style={styles.caregiver_undefined}>Sin cuidador</Text>)
              }
              {getPermissions(typeAccount, dataPatient, navigation)}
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
  header_container: {
    flex: 1,
    width: '90%',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fffbe9',
    borderRadius: 6,
    elevation: 6,
    borderWidth: 1
  },
  body_container: {
    width: '96%',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2
  },
  avatar_container: {
    marginTop: 12
  },
  title: {
    fontSize: 26
  },
  caregiver_container: {
    width: '96%',
    flexDirection: 'row',
    marginVertical: 6
  },
  caregiver_avatar_container: {
    marginHorizontal: 6
  },
  caregiver_text_container: {
    marginHorizontal: 6
  },
  caregiver_text: {
    flex: 1,
    fontSize: 16
  },
  caregiver_name: {
    flex: 1,
    fontSize: 24
  },
  caregiver_undefined: {
    fontSize: 20,
    marginBottom: 12
  }
})

export default SelectPatient
