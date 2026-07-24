import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '../supabase/supabaseConfig';
import { globalStyles } from '../styles/GlobalStyles';

export default function OperacionesScreen() {

  const [id, setId] = useState(0);
  const [producto, setProducto] = useState('');
  const [precio, setPrecio] = useState(0);
  const [cantidad, setCantidad] = useState(0);
  const [descripcion, setDescripcion] = useState('');


  if (precio < 0) {
    Alert.alert("Alerta", "Montos negativos: No puede continuar con la operación");
    return;
  }

  async function guardar() {
    const { data } = await supabase.auth.getSession();

    const uid = data.session?.user.id;

    const { error } = await supabase
      .from("productos")
      .insert({
        id: id,
        producto: producto,
        precio: precio,
        cantidad: cantidad,
        descripcion: descripcion,
        uuid: uid
      });

    if (error) {
      Alert.alert("Error", error.message);
    } else {
      Alert.alert("Guardado");
    }
  }

  function guardarConfirm() {

    if (precio < 0) {
      Alert.alert(
        "Alerta",
        "Montos negativos: No puede continuar con la operación"
      );
      return;
    }

    if (precio < 1 || precio > 20) {
      Alert.alert(
        "Confirmar Operación",
        "¿Desea continuar?",
        [
          { text: "Cancelar" },
          { text: "Continuar", onPress: guardar }
        ]
      );

      return;
    }

    guardar();
  }



  return (
    <View style={globalStyles.contenedor}>
      <Text style={globalStyles.titulo}>GuardarScreen</Text>

      <Text style={globalStyles.texto}>ID:</Text>
      <TextInput
        placeholder="Id de Producto"
        value={id.toString()}
        onChangeText={(texto) => setId(Number(texto))}
        style={globalStyles.input}
      />

      <Text style={globalStyles.texto}>PRODUCTO:</Text>
      <TextInput
        placeholder="Producto"
        value={producto}
        onChangeText={setProducto}
        style={globalStyles.input}
      />

      <Text style={globalStyles.texto}>PRECIO:</Text>
      <TextInput
        placeholder="Precio"
        value={precio.toString()}
        onChangeText={(texto) => setPrecio(Number(texto))}
        style={globalStyles.input}
      />

      <Text style={globalStyles.texto}>CANTIDAD:</Text>
      <TextInput
        placeholder="Cantidad"
        value={cantidad.toString()}
        onChangeText={(texto) => setCantidad(Number(texto))}
        style={globalStyles.input}
      />

      <Text style={globalStyles.texto}>DESCRIPCIÓN:</Text>
      <TextInput
        placeholder="Descripcion"
        value={descripcion}
        onChangeText={setDescripcion}
        style={globalStyles.input}
      />

      <Button
        title="Guardar"
        color="blue"
        onPress={guardarConfirm}
      />

    </View>
  )
}

const styles = StyleSheet.create({})