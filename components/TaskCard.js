import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function TaskCard({ title }) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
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
