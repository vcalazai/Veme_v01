import React from 'react';
import { Text, StyleSheet, View } from 'react-native';

export const VendorEmojiPin: React.FC<{ emoji: string; x: number; y: number }> = ({ emoji, x, y }) => {
  return (
    <View style={[styles.pin, { left: `${x * 100}%`, top: `${y * 100}%` }]}> 
      <Text style={{ fontSize: 32 }}>{emoji}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pin: {
    position: 'absolute'
  }
});
