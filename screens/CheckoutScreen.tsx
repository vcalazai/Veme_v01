import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store';
import { theme } from '../theme';

export const CheckoutScreen: React.FC = () => {
  const nav = useNavigation<any>();
  const cart = useStore(s => s.cart);
  const clearCart = useStore(s => s.clearCart);
  const [loading, setLoading] = useState(false);

  const pay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      clearCart();
      nav.navigate('Cart');
    }, 1500);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 20 }}>Checkout</Text>
      <View style={{ marginBottom: 20 }}>
        <Text>Total: ${cart.total.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.pay} onPress={pay} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: theme.colors.white }}>Pay</Text>}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  pay: {
    backgroundColor: theme.colors.orangeEnd,
    paddingVertical: 14,
    borderRadius: theme.radius.pill,
    alignItems: 'center'
  }
});
