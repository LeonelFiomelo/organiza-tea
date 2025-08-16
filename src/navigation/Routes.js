import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

// Screens
import { Home, Login, Register } from '../screens/home/Index'
import { Patient, Therapist, Caregiver } from '../screens/profiles/Index'
import { AddPatient, SelectPatient, AddCaregiver, AddExercise, SeeExercises, SearchImage, SeeCalendar, AddTask, SeeTasks } from '../screens/permissions/Index'

const Stack = createNativeStackNavigator()

const Routes = () => {
  return (
        <Stack.Navigator initialRouteName='Home'>
          {/* Home */}
          <Stack.Screen name='Home' component={Home} options={{ headerShown: false }}/>
          <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} initialParams={{ typeAccount: '' }}/>
          <Stack.Screen name='Register' component={Register} options={{ headerShown: false }}/>
          {/* Profiles */}
          <Stack.Screen name='Patient' component={Patient} options={{ headerShown: false }} initialParams={{ dataUser: {}, update: Boolean }}/>
          <Stack.Screen name='Therapist' component={Therapist} options={{ headerShown: false }} initialParams={{ dataUser: {}, update: '' }}/>
          <Stack.Screen name='Caregiver' component={Caregiver} options={{ headerShown: false }} initialParams={{ dataUser: {}, update: Boolean }}/>
          {/* Permissions */}
          <Stack.Screen name='AddPatient' component={AddPatient} options={{ headerShown: false }} initialParams={{ uidTherapist: '' }}/>
          <Stack.Screen name='SelectPatient' component={SelectPatient} options={{ headerShown: false }} initialParams={{ typeAccount: '', dataPatient: {} }}/>
          <Stack.Screen name='AddCaregiver' component={AddCaregiver} options={{ headerShown: false }} initialParams={{ uidPatient: '' }}/>
          <Stack.Screen name='AddExercise' component={AddExercise} options={{ headerShown: false }} initialParams={{ uidPatient: '', url: '' }}/>
          <Stack.Screen name='SeeExercises' component={SeeExercises} options={{ headerShown: false }} initialParams={{ dataPatient: {}, dateExercises: '' }}/>
          <Stack.Screen name='SearchImage' component={SearchImage} options={{ headerShown: false }} initialParams={{ searchType: '' }}/>
          <Stack.Screen name='SeeCalendar' component={SeeCalendar} options={{ headerShown: false }} initialParams={{ dataPatient: {}, typeAccount: '' }}/>
          <Stack.Screen name='AddTask' component={AddTask} options={{ headerShown: false }} initialParams={{ dataPatient: {} }}/>
          <Stack.Screen name='SeeTasks' component={SeeTasks} options={{ headerShown: false }} initialParams={{ dataPatient: {}, dateTasks: '' }}/>
        </Stack.Navigator>
  )
}

export default Routes
