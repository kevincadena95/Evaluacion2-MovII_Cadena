import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Producto } from '../types/tipos'
import { supabase } from '../supabase/supabaseConfig'
import { globalStyles } from '../styles/GlobalStyles'
import TarjetaProducto from '../components/TarjetaProductos'

export default function HistorialScreen() {

  
  const [productos, setProductos] = useState<Producto[]>([])


  async function leerProductos(uid: string) {
    const { data, error } = await supabase
      .from('productos')
      .select()
      .eq('uuid', uid)

    setProductos(data || [])
  }



  async function cargarSesion() {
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
    
    leerProductos(uid)
  }

  useEffect(() => {
    cargarSesion()

  }, [])



  return (
    <View style={globalStyles.contenedor}>

      <Text style={globalStyles.titulo}>Videojuegos:</Text>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TarjetaProducto producto={item}/>
        )}
        ListEmptyComponent={
          <Text style={globalStyles.texto}>
            No existen Productos guardados
          </Text>
        }
      />


    </View>
  )
}

const styles = StyleSheet.create({
})