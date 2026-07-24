import { Alert, Button, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '../supabase/supabaseConfig';
import { Usuario } from '../types/tipos';
import { globalStyles } from '../styles/GlobalStyles';

export default function PerfilScreen({ navigation }: any) {


const [usuario, setUsuario] = useState<Usuario | null>(null)


  async function leerUsuario(uid: string) {

    const { data, error } = await supabase
      .from('usuarios')
      .select()
      .eq("uuid", uid)
      .maybeSingle()

    setUsuario(data)
  }

  async function cargarUsuario() {
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      Alert.alert('Error al obtener la sesión:', error.message)
      return
    }

    const uid = data.session?.user.id

    if (!uid) {
      Alert.alert('No existe una sesión iniciada')
      return
    }

    leerUsuario(uid)
  }


  useEffect(() => {
    cargarUsuario()

  }, [])


  async function cerrarSesion() {
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    Alert.alert("Sesión cerrada")
    navigation.navigate('WelcomeScreen')
  }

  return (
    <View style={globalStyles.contenedor}>
      <Text style={globalStyles.titulo}>Cuenta:</Text>

      {usuario ? (
        <>

          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.texto}>
              Usuario: {usuario.usuario}
            </Text>
          </View>

          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.texto}>
              Correo: {usuario.correo}
            </Text>
          </View>

          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.texto}>
              Celular: {usuario.celular}
            </Text>
        </View>

          <View style={globalStyles.contBoton}>
            <Button
              title="Cerrar sesión"
              color="red"
              onPress={cerrarSesion}
            />
          </View>
        </>
      ) : (
        <Text style={globalStyles.texto}>Cargando usuario...</Text>
      )}     

    </View>
  )
}

const styles = StyleSheet.create({})