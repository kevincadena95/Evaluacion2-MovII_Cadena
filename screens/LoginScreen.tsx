import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase/supabaseConfig';
import { globalStyles } from '../styles/GlobalStyles';

export default function LoginScreen({ navigation }: any) {

  const [correo, setCorreo] = useState('');
  const [contrasenia, setContrasenia] = useState('')

  async function login() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: contrasenia,
    })

    if (error == null) {
      Alert.alert("Sesión Iniciada")
      navigation.navigate("MyTabs")

    } else {
      Alert.alert("Error", error?.toString())
    }

  }


  async function cargar() {
    const { data, error } = await supabase.auth.getSession()
    console.log(data);
  }

  useEffect(() => {
    cargar()
  }, [])



  return (
    <View style={globalStyles.contenedor}>
      <Text>Login Screen</Text>
      <TextInput
        placeholder='Ingrese su correo'
        onChangeText={setCorreo}
        style={globalStyles.input} />

      <TextInput
        placeholder='Ingrese una contraseña'
        onChangeText={setContrasenia}
        style={globalStyles.input} />

      <Button
        title='Ingresar'
        color='#ece038'
        onPress={() => login()} />
    </View>
  )
}

const styles = StyleSheet.create({})