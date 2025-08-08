import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme';

export type DockItem = { key: 'friends' | 'vendors' | 'barracas' | 'all'; label: string };

const items: DockItem[] = [
  { key: 'friends', label: 'Friends' },
  { key: 'vendors', label: 'Vendors' },
  { key: 'barracas', label: 'Barracas' },
  { key: 'all', label: 'All' }
];

export const QuickViewDock: React.FC<{ mode: string; onSelect: (k: DockItem['key']) => void }> = ({ mode, onSelect }) => {
  return (
    <View style={styles.container}>
      {items.map(i => (
        <TouchableOpacity key={i.key} onPress={() => onSelect(i.key)} style={[styles.chip, mode === i.key && styles.active]}>
          <Text>{i.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 160,
    right: 20,
    width: 320,
    height: 80,
    backgroundColor: theme.colors.sandTint,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.pillBg
  },
  active: {
    borderWidth: 2,
    borderColor: theme.colors.orangeEnd
  }
});
