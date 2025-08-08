import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme';

export const BottomSheetTabs: React.FC<{ index: number; onIndexChange: (i: number) => void }> = ({ index, onIndexChange }) => {
  const tabs = ['Vendors', 'Items', 'Events'];
  return (
    <View style={styles.row}>
      {tabs.map((t, i) => (
        <TouchableOpacity key={t} style={styles.tab} onPress={() => onIndexChange(i)}>
          <Text style={[styles.text, index === i && styles.activeText]}>{t}</Text>
          {index === i && <View style={styles.underline} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 12
  },
  tab: { alignItems: 'center' },
  text: { fontWeight: '500', color: theme.colors.textMuted },
  activeText: { color: theme.colors.orangeEnd },
  underline: {
    marginTop: 4,
    height: 3,
    width: '100%',
    backgroundColor: theme.colors.orangeEnd,
    borderRadius: 2
  }
});
