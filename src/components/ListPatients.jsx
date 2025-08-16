import React from 'react'
import { View, StyleSheet, FlatList } from 'react-native'
import { ItemPatient } from '../components/Index'

const ListPatients = ({ list, navigation, typeAccount }) => {
  return (
        <View style={styles.container}>
            <FlatList
                style={styles.list_box}
                data={list}
                keyExtractor={(item) => item.uid}
                renderItem={({ item }) =>
                <ItemPatient
                name={item.name}
                surname={item.surname}
                image={require('../images/patient.png')}
                onPress={() => navigation.navigate('SelectPatient', { typeAccount, dataPatient: item })}/>
              }
            />
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center'
  },
  list_box: {
    width: '100%',
    marginBottom: 40
  }
})

export default ListPatients
