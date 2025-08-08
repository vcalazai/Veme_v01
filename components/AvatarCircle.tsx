import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { theme } from '../theme';

type Props = { src?: any; fallbackColor?: string; size?: number };

export const AvatarCircle: React.FC<Props> = ({ src, fallbackColor = theme.colors.pillBg, size = 40 }) => {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2, backgroundColor: fallbackColor }]}> 
      {src && <Image source={src} style={{ width: size, height: size, borderRadius: size / 2 }} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#F3F3F3',
    overflow: 'hidden'
  }
});
