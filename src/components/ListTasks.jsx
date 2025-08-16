import React from 'react'
import { View, StyleSheet, FlatList } from 'react-native'
import { ItemTask } from '../components/Index'

const ListTasks = ({ list, navigation }) => {
  return (
        <View style={styles.container}>
            <FlatList
                style={styles.list_box}
                data={list}
                keyExtractor={(item, index) => index}
                renderItem={({ item }) =>
                <ItemTask
                dataTask={item}
                onPress={() => console.log('Selected Task')}/>
              }
            />
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%'
  },
  list_box: {
    marginBottom: 30
  }
})

export default ListTasks
