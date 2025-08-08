import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme';

export type ActionItem = { key: string; icon: React.ReactNode; selected?: boolean; onPress?: () => void };

export const FloatActionColumn: React.FC<{ items: ActionItem[] }> = ({ items }) => {
  return (
    <View style={styles.container}>
      {items.map(item => (
        <TouchableOpacity key={item.key} onPress={item.onPress} style={[styles.button, item.selected && styles.selected]}>
          {item.icon}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 20,
    top: 120
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  selected: {
    borderWidth: 2,
    borderColor: theme.colors.orangeEnd
  }
});
