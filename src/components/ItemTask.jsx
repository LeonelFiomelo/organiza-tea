import React from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'

const ItemTask = ({ dataTask }) => {
  // const bgColorButton = '#B8C99D'
  return (
        <View style={styles.container}>
            <View style={styles.body_container}>
                <View style={styles.image_container}>
                    <View style={styles.titleHour_container}>
                      <Text style={styles.title}>{dataTask.title}</Text>
                    </View>
                    <Image source={{ uri: dataTask.image }} style={styles.image}/>
                </View>
                <View style={styles.hour_container}>
                    {/* <View style={styles.titleHour_container}>
                      <Text style={styles.subrayado}>Ver actividad</Text>
                    </View> */}
                    <View style={styles.hour2_container}>
                      <Text style={styles.hour}>{dataTask.hour}</Text>
                    </View>
                </View>
            </View>
            {/* <View style={styles.footer_container}>
              <View style={styles.check_container}>
                <TouchableOpacity onPress={() => { alert('¿Finalizar tarea?') }} style={styles.ckeck}>
                  <Text style={styles.subrayado}>Finalizar actividad</Text>
                </TouchableOpacity>
              </View>
            </View> */}
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#addc8b99',
    borderRadius: 8,
    marginVertical: 12,
    borderWidth: 1.6
  },
  header_container: {
    width: '100%',
    alignItems: 'flex-start',
    paddingVertical: 0
  },
  body_container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 12
  },
  footer_container: {
    paddingVertical: 6
  },
  hour_container: {
    alignItems: 'center',
    height: '100%',
    flex: 1
  },
  titleHour_container: {
    flex: 1,
    justifyContent: 'center'
  },
  hour2_container: {
    justifyContent: 'center',
    flex: 1
  },
  image_container: {
    alignItems: 'center',
    height: '100%',
    flex: 1
  },
  check_container: {
    alignItems: 'center',
    marginHorizontal: 18
  },
  title: {
    fontSize: 24
  },
  titleFinalizar: {
    backgroundColor: '#000',
    fontSize: 16
  },
  hour: {
    justifyContent: 'center',
    fontSize: 32
  },
  image: {
    width: 80,
    height: 80,
    marginTop: 6
  },
  ckeck: {
    width: '100%',
    alignItems: 'center'
  },
  subrayado: {
    textDecorationLine: 'underline'
  }
})

export default ItemTask
