import React, { useState } from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'
// import { Modal, Alert, Pressable } from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import Button from './Button'
import Input from '../components/Input'
import { Picker } from '@react-native-picker/picker'
import { useTransformHour, useTransformDate } from '../hooks/useDateAndTime'

const FormExercise = ({ dataExercise, setDataExercise, addExercise, uidPatient, navigation, url }) => {
  // const [modalVisible, setModalVisible] = useState(false)
  const bgColorButton = '#B8C99D'
  const date = new Date()
  const [mode, setMode] = useState('date')
  const [show, setShow] = useState(false)
  const onChange = (event, date) => {
    setShow(false)
    if (mode === 'date') {
      setDataExercise({ ...dataExercise, date: useTransformDate(date) })
    }
    if (mode === 'time') {
      setDataExercise({ ...dataExercise, hour: useTransformHour(date) })
    }
  }
  const showMode = (currentMode) => {
    setShow(true)
    setMode(currentMode)
  }
  const showDatepicker = () => {
    showMode('date')
  }
  const showTimepicker = () => {
    showMode('time')
  }
  const handleChangeText = (name, value) => {
    setDataExercise({ ...dataExercise, [name]: value })
  }
  const [selectedLanguage, setSelectedLanguage] = useState()
  return (
    <View style={styles.container}>

        <View style={styles.header_container}>
          <Text style={styles.title}>Nuevo ejercicio</Text>
        </View>

        <View style={styles.body_container}>
          <Input title='Titulo' pass={false} onChangeText={(value) => handleChangeText('title', value)} />

          <View style={styles.selection_container}>
            <Button size='m' text='Día' onPress={showDatepicker} bgColor={bgColorButton}/>
            <Text style={styles.selection}>{dataExercise.date}</Text>
          </View>

          <View style={styles.selection_container}>
            <Button size='m' text='Hora' onPress={showTimepicker} bgColor={bgColorButton}/>
            <Text style={styles.selection}>{dataExercise.hour}</Text>
          </View>

          <View style={styles.selection_container}>
            <Button size='m' text='Imagen' onPress={() => navigation.navigate('SearchImage', { searchType: 'Pictograma', typeAccount: 'Therapist' })} bgColor={bgColorButton}/>
            { url !== '' ? <Image source={{ uri: url }} style={styles.image}/> : null }
          </View>

          <View style={styles.selection_picker_container}>
            <Text style={styles.selection}>Complejidad</Text>
            <View style={styles.picker_container}>
              <Picker
                style={styles.picker}
                selectedValue={selectedLanguage}
                onValueChange={(itemValue, itemIndex) => {
                  setSelectedLanguage(itemValue)
                  setDataExercise({ ...dataExercise, complexity: itemValue })
                }
                }>
                <Picker.Item label="Facil" value="Facil" style={styles.item_picker}/>
                <Picker.Item label="Intermedia" value="Intermedia" style={styles.item_picker}/>
                <Picker.Item label="Dificil" value="Difícil" style={styles.item_picker}/>
              </Picker>
            </View>
          </View>
        </View>

        {/* <View style={styles.selection_container}>
          <Button size='m' text='Imagen' onPress={() => setModalVisible(true)} bgColor={bgColorButton}/>
          {url !== '' ? <Image source={{ uri: url }} style={styles.image}/> : null }
        </View>

        <Modal
          animationType='slide'
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible)
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>Tipo de imagen</Text>
              <Button size='s' text='Fotografía' onPress={() => { setModalVisible(!modalVisible); navigation.navigate('SearchImage', { searchType: 'Fotografia' }) }} bgColor={bgColorButton}/>
              <Button size='s' text='Pictograma' onPress={() => { setModalVisible(!modalVisible); navigation.navigate('SearchImage', { searchType: 'Pictograma' }) }} bgColor={bgColorButton}/>
            </View>
          </View>
        </Modal> */}

        <View style={styles.footer_container}>
          <Button size='m' text='Asignar' onPress={() => addExercise(dataExercise, navigation)} bgColor={bgColorButton}/>
        </View>

        {show && (<DateTimePicker testID="dateTimePicker" value={date} mode={mode} is24Hour={true} onChange={onChange}/>)}

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  body_container: {
    width: '100%',
    alignItems: 'center'
  },
  title_container: {
    width: '100%'
  },
  selection_container: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  selection_picker_container: {
    width: '90%',
    marginVertical: 12
  },
  selection: {
    fontSize: 24
  },
  picker_container: {
    width: '100%',
    borderRadius: 6,
    borderWidth: 2
  },
  picker: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    borderRadius: 100
  },
  item_picker: {
    fontSize: 20
  },
  image: {
    width: 65,
    height: 65
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2
  },
  buttonOpen: {
    backgroundColor: '#F194FF'
  },
  buttonClose: {
    backgroundColor: '#2196F3'
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center'
  },
  title: {
    fontSize: 32
  }
})

export default FormExercise
