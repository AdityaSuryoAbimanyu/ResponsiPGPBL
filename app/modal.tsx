import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Modal placeholder</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#ffffff'
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333'
  }
});
