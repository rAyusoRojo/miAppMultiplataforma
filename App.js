import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Pantallas principales
import ProductListScreen from './screens/ProductListScreen';
import ShoppingListScreen from './screens/ShoppingListScreen';
import ProductHistoryScreen from './screens/ProductHistoryScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Productos" component={ProductListScreen} />
        <Tab.Screen name="Lista de Compra" component={ShoppingListScreen} />
        <Tab.Screen name="Historial" component={ProductHistoryScreen} />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}