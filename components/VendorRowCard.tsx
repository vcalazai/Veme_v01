import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { useStore } from '../store';
import { SeedVendor } from '../seeds';

export const VendorRowCard: React.FC<{ vendor: SeedVendor }> = ({ vendor }) => {
  const addItem = useStore(s => s.addItem);
  const first = vendor.items[0];
  return (
    <View style={styles.row}>
      <View style={styles.avatar}><Text style={{ fontSize: 28 }}>{vendor.emoji}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{vendor.name}</Text>
        <Text style={styles.subtitle}>{vendor.category} • {vendor.rating.toFixed(1)}★</Text>
      </View>
      <TouchableOpacity style={styles.order} onPress={() => addItem(vendor.id, first)}>
        <Text style={{ color: theme.colors.white }}>Order Now</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center'
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: theme.colors.sandTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  title: { fontWeight: '700', fontSize: 16 },
  subtitle: { color: theme.colors.textMuted, marginTop: 4 },
  order: {
    backgroundColor: theme.colors.orangeEnd,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.pill
  }
});
