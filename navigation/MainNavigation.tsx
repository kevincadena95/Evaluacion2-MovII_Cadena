import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import WelcomeScreen from '../screens/WelcomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import RegistroScreen from '../screens/RegistroScreen';
import OperacionesScreen from '../screens/OperacionesScreen';
import HistorialScreen from '../screens/HistorialScreen';
import PerfilScreen from '../screens/PerfilScreen';

const Stack = createStackNavigator();
const Tab = createNativeBottomTabNavigator();

//STACK
function MyStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="RegistroScreen" component={RegistroScreen} />
            <Stack.Screen name="MyTabs" component={MyTabs} />
        </Stack.Navigator>
    );
}

//BOTTOM TAB
function MyTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="OperacionesScreen" component={OperacionesScreen} />
            <Tab.Screen name="HistorialScreen" component={HistorialScreen}  />
            <Tab.Screen name="PerfilScreen" component={PerfilScreen} />
        </Tab.Navigator>
    );
}

export function MainNavigator() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    )
}