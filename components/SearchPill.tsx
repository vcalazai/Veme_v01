import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { AvatarCircle } from './AvatarCircle';
import { theme } from '../theme';

type Props = { placeholder: string };

export const SearchPill: React.FC<Props> = ({ placeholder }) => {
  return (
    <View style={styles.container}>
      <AvatarCircle size={32} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.pillBg,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  input: {
    marginLeft: 8,
    flex: 1
  }
});
