import React, { useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { Link } from 'expo-router';

// Ejemplo de datos
const mockProducts = [
  { id: '1', name: 'Leche', isActive: true, isInShoppingList: false },
  { id: '2', name: 'Pan', isActive: true, isInShoppingList: true },
];

export default function ProductListScreen() {
  const [products, setProducts] = useState(mockProducts);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      {/* Usa Link para navegar a la pantalla de añadir producto */}
      <Link href="/AddProductScreen" asChild>
        <Button title="Añadir producto" />
      </Link>
      <FlatList
        data={products.filter(p => p.isActive)}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 8, borderBottomWidth: 1 }}>
            <Text style={{ fontSize: 18 }}>{item.name}</Text>
            {/* ...otros botones y acciones... */}
          </View>
        )}
      />
    </View>
  );
}