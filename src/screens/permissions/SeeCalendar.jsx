import React, { useState } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Calendar, LocaleConfig } from 'react-native-calendars'
import { Button } from '../../components/Index'

const SeeCalendar = ({ route, navigation }) => {
  const { dataPatient, typeAccount } = route.params
  LocaleConfig.locales.es = {
    monthNames: [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre'
    ],
    monthNamesShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic'],
    dayNames: ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'],
    dayNamesShort: ['Do..', 'Lu..', 'Ma..', 'Mi..', 'Ju..', 'Vi..', 'Sa..'],
    today: 'today'
  }
  const date = new Date()
  const [selectDate, setSelectDate] = useState({
    day: date.getDate(),
    month: (date.getMonth() + 1),
    year: date.getFullYear()
  })
  LocaleConfig.defaultLocale = 'es'
  const bgColorButton = '#B8C99D'
  return (
        <View style={styles.container}>
            <Calendar
            onDayPress={day => {
              setSelectDate({
                day: day.day,
                month: day.month,
                year: day.year
              })
            }}
            theme={{
              backgroundColor: '#ffffff',
              calendarBackground: '#f2f2f2',
              textSectionTitleColor: '#b6c1cd',
              textSectionTitleDisabledColor: '#d9e1e8',
              selectedDayBackgroundColor: '#00adf5',
              selectedDayTextColor: '#ffffff',
              todayTextColor: '#00adf5',
              dayTextColor: '#2d4150',
              textDisabledColor: '#d9e1e8',
              dotColor: '#00adf5',
              selectedDotColor: '#ffffff',
              // arrowColor: 'orange',
              disabledArrowColor: '#d9e1e8',
              // monthTextColor: 'blue',
              indicatorColor: 'blue',
              textDayFontFamily: 'monospace',
              textMonthFontFamily: 'monospace',
              textDayHeaderFontFamily: 'monospace',
              textDayFontWeight: '300',
              textMonthFontWeight: 'bold',
              textDayHeaderFontWeight: '300',
              textDayFontSize: 26,
              textMonthFontSize: 26,
              textDayHeaderFontSize: 16
            }}
            style={styles.calendar}
        />
        {
          selectDate !== undefined
            ? (
            <>
              <View style={styles.text_container}>
                <Text style={styles.text}>Fecha seleccionada</Text>
                <Text style={styles.text2}>{selectDate.day + '/' + selectDate.month + '/' + selectDate.year}</Text>
              </View>
            </>
              )
            : (null)
        }
        { typeAccount === 'Therapist' ? <Button size='l' text='Ver Ejercicios' onPress={() => navigation.navigate('SeeExercises', { dataPatient, dateExercises: selectDate.day + '/' + selectDate.month + '/' + selectDate.year })} bgColor={bgColorButton} /> : null }
        { typeAccount === 'Caregiver' ? <Button size='l' text='Ver Tareas' onPress={() => navigation.navigate('SeeTasks', { dataPatient, dateTasks: selectDate.day + '/' + selectDate.month + '/' + selectDate.year })} bgColor={bgColorButton} /> : null }
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  text_container: {
    justifyContent: 'center',
    textAlign: 'center',
    alignItems: 'center'
  },
  calendar: {
    width: '100%'
  },
  text: {
    fontSize: 26
  },
  text2: {
    marginTop: 12,
    fontSize: 22
  }
})

export default SeeCalendar
