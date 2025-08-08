import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '../theme';

export const SelfPin: React.FC = () => (
  <View style={styles.outer}>
    <View style={styles.inner} />
  </View>
);

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.pinRing,
    alignItems: 'center',
    justifyContent: 'center'
  },
  inner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.pinSelf
  }
});
