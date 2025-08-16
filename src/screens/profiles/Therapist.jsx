import React, { useState, useEffect } from 'react'
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import { getPatients } from './Therapist'
import { HeaderProfile, ListPatients, AvatarButton } from '../../components/Index'

const Therapist = ({ route, navigation }) => {
  const { dataUser } = route.params
  const [update, setUpdate] = useState(false)
  const [patients, setPatients] = useState()
  useEffect(() => {
    getPatients(dataUser.uid, setPatients)
    console.log(update)
  }, [update])
  return (
        <View style={styles.container}>
            <View style={styles.header_container}>
              <HeaderProfile name={dataUser.name} surname={dataUser.surname} typeAccount='Therapist' />
              <TouchableOpacity onPress={() => setUpdate(!update)} style={styles.image_container}>
                <Image source={require('../../images/update.png')} style={styles.image}/>
              </TouchableOpacity>
              <View style={styles.avatar_container}>
                <AvatarButton size='s' image={require('../../images/addPatient.png')} onPress={() => navigation.navigate('AddPatient', { uidTherapist: dataUser.uid })}/>
              </View>
            </View>
            <View style={styles.list_container}>
              <ListPatients list={patients} navigation={navigation} typeAccount='Therapist'/>
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center'

  },
  header_container: {
    width: '100%',
    position: 'relative',
    marginTop: 12
  },
  avatar_container: {
    position: 'absolute',
    right: 0,
    bottom: -16
  },
  list_container: {
    width: '94%',
    alignItems: 'center',
    marginTop: 6
  },
  image_container: {
    position: 'absolute',
    right: 25,
    top: 10
  },
  image: {
    width: 30,
    height: 30
  }
})

export default Therapist
