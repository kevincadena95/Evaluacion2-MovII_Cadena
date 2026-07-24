import { Button, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { globalStyles } from '../styles/GlobalStyles'

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={globalStyles.contenedor}>

      <Image 
      style={styles.img}
      source={{ uri: "https://i.postimg.cc/qv3LBNjh/banco.png" }}/>

      <Text style={styles.textWelcome}>Programa desarrollado por: Kevin Cadena</Text>

      <Button
        title="Login"
        onPress={() => navigation.navigate("LoginScreen")}
      />

      <Button
        title="Registro"
        onPress={() => navigation.navigate("RegistroScreen")}
      />
    </View>
  )
}

const styles = StyleSheet.create({

  img:{
    height: 300,
    width: 300,
    
},

  textWelcome: {
    fontSize: 30,
    marginBottom: 75,
    padding: 15,
    color: '#f7d201',
    backgroundColor: "#929292",
    fontStyle: 'italic',
    fontWeight: 'bold',
    textAlign: 'center',
  },


})