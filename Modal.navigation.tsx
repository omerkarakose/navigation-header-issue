import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import App from './App'
import App2 from './App2'
import { Text, TouchableHighlight, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

const ModalStack = createNativeStackNavigator()
export const ModalNavigation = (): React.JSX.Element => {
  const navigation = useNavigation()
  return (
    <ModalStack.Navigator
      id={undefined}
      screenOptions={{
      }}
    >
      <ModalStack.Screen name={"Welcome"} component={App} />
      <ModalStack.Screen name={"Welcome2"} component={App2} options={() => {
        return {
          headerTransparent: true,
          headerLargeTitle: true,
          headerLeft: () => {
            return <TouchableOpacity onPress={() => {
              navigation.goBack()
            }}><Text>Back</Text></TouchableOpacity>
          },
          headerRight: () => {
            return <TouchableHighlight onPress={() => {
              navigation.navigate("Welcome")
            }}><Text>Welcome</Text></TouchableHighlight>
          }
        }
      }} />
    </ModalStack.Navigator>
  )
}
