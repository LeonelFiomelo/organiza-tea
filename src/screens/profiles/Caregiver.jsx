import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import { HeaderProfile, ListPatients } from '../../components/Index'
import { getPatients } from './Caregiver'

const Caregiver = ({ route, navigation }) => {
  const { dataUser } = route.params
  const [patients, setPatients] = useState()
  useEffect(() => {
    getPatients(dataUser.uid, setPatients)
  }, [])
  return (
        <View style={styles.container}>
            <View style={styles.header_container}>
              <HeaderProfile name={dataUser.name} surname={dataUser.surname} typeAccount='Caregiver' />
            </View>
            <View style={styles.list_container}>
              <ListPatients list={patients} navigation={navigation} typeAccount='Caregiver' />
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center'
  },
  header_container: {
    width: '100%',
    marginTop: 12
  },
  list_container: {
    width: '94%',
    alignItems: 'center',
    marginTop: 6
  }
})

export default Caregiver
