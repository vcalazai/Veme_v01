import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme';

type Props = { title: string; subtitle: string; cta: string; onPress: () => void };

export const EmptyState: React.FC<Props> = ({ title, subtitle, cta, onPress }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/illus/empty-cart.png')} style={{ width: 120, height: 120 }} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={{ color: theme.colors.white }}>{cta}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  title: { marginTop: 16, fontSize: 20, fontWeight: '700' },
  subtitle: { marginTop: 8, color: theme.colors.textMuted, textAlign: 'center', paddingHorizontal: 40 },
  button: {
    marginTop: 20,
    backgroundColor: theme.colors.orangeEnd,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: theme.radius.pill
  }
});
