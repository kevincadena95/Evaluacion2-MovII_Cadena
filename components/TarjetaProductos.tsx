import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Producto } from '../types/tipos';

interface Props {
    producto: Producto;
}

export default function TarjetaProducto({ producto }: Props) {
    return (
        <View style={styles.tarjeta}>
            <Text style={styles.titulo}>
                {producto.producto}
            </Text>

            <Text style={styles.texto}>
                ID: {producto.id}
            </Text>

            <Text style={styles.texto}>
                Precio: ${producto.precio}
            </Text>

            <Text style={styles.texto}>
                Cantidad: {producto.cantidad}
            </Text>

            <Text style={styles.texto}>
                Descripción: {producto.descripcion}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        borderWidth: 1,
        backgroundColor: 'rgb(90, 182, 87)',
        borderRadius: 10,
        padding: 12,
        marginVertical: 6,
    },

    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },

    texto: {
        fontSize: 16,
        color: 'white',
    },
});