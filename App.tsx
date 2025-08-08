import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { MapScreen } from './screens/MapScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MapStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="MapHome" component={MapScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} />
  </Stack.Navigator>
);

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Map" component={MapStack} options={{ headerShown: false }} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Chat" children={() => <Text>Chat</Text>} />
        <Tab.Screen name="Settings" children={() => <Text>Settings</Text>} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
