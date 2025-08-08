import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { useStore } from '../store';
import { SeedVendor } from '../seeds';

export const VendorGridCard: React.FC<{ vendor: SeedVendor }> = ({ vendor }) => {
  const addItem = useStore(s => s.addItem);
  const first = vendor.items[0];
  return (
    <View style={styles.card}>
      <View style={styles.image}><Text style={{ fontSize: 28 }}>{vendor.emoji}</Text></View>
      <Text style={styles.title}>{vendor.name}</Text>
      <Text style={styles.subtitle}>{vendor.category} • {vendor.rating.toFixed(1)}★</Text>
      <TouchableOpacity style={styles.order} onPress={() => addItem(vendor.id, first)}>
        <Text style={{ color: theme.colors.white }}>Order Now</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.md,
    padding: 8
  },
  image: {
    height: 100,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.sandTint,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: { fontWeight: '700', marginTop: 8 },
  subtitle: { color: theme.colors.textMuted, marginTop: 2 },
  order: {
    backgroundColor: theme.colors.orangeEnd,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
    alignSelf: 'flex-start',
    marginTop: 8
  }
});
