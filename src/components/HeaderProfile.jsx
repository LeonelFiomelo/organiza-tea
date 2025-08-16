import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useGetProfileName, useGetProfileImage } from '../hooks/useTypeAccount'
import Avatar from '../components/Avatar'

const HeaderProfile = ({ name, surname, typeAccount }) => {
  const bgColor = '#E36A68'
  return (
        <View style={styles.container} >
            <View style={styles.avatar_container}>
              <Avatar size='s' image={useGetProfileImage(typeAccount)} bgColor={bgColor}/>
            </View>
            <View style={styles.text_container}>
                <View style={styles.name_container}>
                    <Text style={styles.name}>{surname}, {name}</Text>
                </View>
                <View style={styles.typeAccount_container}>
                    <Text style={styles.typeAccount}>{useGetProfileName(typeAccount)}</Text>
                </View>
            </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '94%',
    flexDirection: 'row',
    alignSelf: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#fffbe9',
    paddingVertical: 28,
    borderRadius: 6,
    borderWidth: 1,
    elevation: 6
  },
  avatar_container: {
    marginHorizontal: 14
  },
  text_container: {
    justifyContent: 'space-evenly'
  },
  image: {
    width: 70,
    height: 70
  },
  typeAccount: {
    fontSize: 20,
    color: '#000'
  },
  name: {
    fontSize: 26,
    color: '#000'
  }
})

export default HeaderProfile
