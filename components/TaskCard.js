import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskCard({ title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F5EEE0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DFC8',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E1E1E',
  },
});
