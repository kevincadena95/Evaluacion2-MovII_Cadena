import { Alert, StyleSheet, Text, View, Button } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../supabase/supabaseConfig';
import { TextInput } from 'react-native-gesture-handler';
import { globalStyles } from '../styles/GlobalStyles';


export default function RegistroScreen({navigation}: any) {

  const [usuario, setUsuario] = useState('')
  const [correo, setCorreo] = useState('');
  const [contrasenia, setContrasenia] = useState('')
  const [celular, setCelular] = useState('')


  async function registro() {
    const { data, error } = await supabase.auth.signUp({
      email: correo,
      password: contrasenia,
    })

    if (error == null) {
      guradarUsuario(data.user?.id as any)
      Alert.alert("Usuario Registardo")
      navigation.navigate("LoginScreen")
    }
    else {
      Alert.alert("Error", error?.toString())
    }
  }

  async function guradarUsuario(uid: String) {
    const { error } = await supabase
      .from('usuarios')
      .insert({
        uuid: uid,
        correo: correo,
        usuario: usuario,
        celular: celular,
      })

  }



  return (
    <View style={globalStyles.contenedor}>
      <Text>Registro Screen</Text>
      <TextInput
      placeholder='Ingrese su correo'
      onChangeText={setCorreo}
      style={globalStyles.input}/>

      <TextInput
      placeholder='Ingrese una contraseña'
      onChangeText={setContrasenia}
      style={globalStyles.input}/>

      <TextInput
      placeholder='Ingrese un usuario'
      onChangeText={setUsuario}
      style={globalStyles.input}/>

      <TextInput
      placeholder='Ingrese su celular'
      onChangeText={setCelular}
      style={globalStyles.input}/>

      <Button
      title='Registar'
      color='green'
      onPress={()=>registro()}/>

    </View>
  )
}

const styles = StyleSheet.create({})