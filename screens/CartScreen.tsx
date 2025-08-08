import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EmptyState } from '../components/EmptyState';
import { useStore } from '../store';
import { theme } from '../theme';

export const CartScreen: React.FC = () => {
  const nav = useNavigation<any>();
  const cart = useStore(s => s.cart);
  const inc = useStore(s => s.inc);
  const dec = useStore(s => s.dec);

  if (cart.vendors.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        subtitle="Once you add items from a vendor, your cart will appear here."
        cta="Start shopping"
        onPress={() => nav.navigate('Map')}
      />
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.sandBg }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 200 }}>
        {cart.vendors.map(v => (
          <View key={v.vendorId} style={styles.vendorSection}>
            <Text style={styles.vendorName}>{v.vendorName}</Text>
            {v.items.map(item => (
              <View key={item.id} style={styles.itemRow}>
                <Text style={{ flex: 1 }}>{item.name}</Text>
                <Text>${item.price} x {item.qty}</Text>
                <View style={styles.stepper}>
                  <TouchableOpacity onPress={() => dec(v.vendorId, item.id)} style={styles.stepButton}><Text>-</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => inc(v.vendorId, item.id)} style={styles.stepButton}><Text>+</Text></TouchableOpacity>
                </View>
              </View>
            ))}
            <Text style={styles.subtotal}>Subtotal ${v.subtotal.toFixed(2)}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.summary}>
        <View style={styles.summaryRow}><Text>Subtotal</Text><Text>${cart.vendors.reduce((s,v)=>s+v.subtotal,0).toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text>Fees (3%)</Text><Text>${cart.fees.toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text>Delivery</Text><Text>${cart.delivery.toFixed(2)}</Text></View>
        <View style={styles.summaryRow}><Text style={{ fontWeight: '700' }}>Total</Text><Text style={{ fontWeight: '700' }}>${cart.total.toFixed(2)}</Text></View>
        <TouchableOpacity style={styles.checkout} onPress={() => nav.navigate('Checkout')}>
          <Text style={{ color: theme.colors.white }}>Proceed to checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  vendorSection: { marginBottom: 24 },
  vendorName: { fontWeight: '700', marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  stepper: { flexDirection: 'row', marginLeft: 8 },
  stepButton: { width: 28, height: 28, borderRadius: 14, backgroundColor: theme.colors.pillBg, alignItems: 'center', justifyContent: 'center', marginHorizontal: 2 },
  subtotal: { color: theme.colors.textMuted, marginTop: 4 },
  summary: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: theme.colors.white, padding: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: -2 }, shadowRadius: 6 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  checkout: { marginTop: 12, backgroundColor: theme.colors.orangeEnd, paddingVertical: 14, borderRadius: theme.radius.pill, alignItems: 'center' }
});
