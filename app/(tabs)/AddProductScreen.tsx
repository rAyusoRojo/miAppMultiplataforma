import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useNavigation } from 'expo-router';

export default function AddProductScreen() {
  const [name, setName] = useState('');
  const navigation = useNavigation();

  const handleSave = () => {
    if (name.trim() === '') {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;
    }
    // Aquí se haría el POST al backend o actualización de estado global/context
    // Por ahora, simplemente vuelves atrás (o agrega a una lista global si la tienes)
    Alert.alert('Añadido', `Producto "${name}" añadido`);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Añadir Producto</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={name}
        onChangeText={setName}
      />
      <Button title="Guardar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  title: { fontSize: 24, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, width: "80%", marginBottom: 16, borderRadius: 5 }
});