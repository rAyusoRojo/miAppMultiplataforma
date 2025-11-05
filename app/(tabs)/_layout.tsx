import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="ProductListScreen"
        options={{
          title: 'Productos'
        }}
      />
      <Tabs.Screen
        name="ShoppingListScreen"
        options={{
          title: 'Lista de Compra'
        }}
      />
      <Tabs.Screen
        name="ProductHistoryScreen"
        options={{
          title: 'Historial'
        }}
      />
    </Tabs>
  );
}