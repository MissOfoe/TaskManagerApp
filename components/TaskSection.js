import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TaskCard from './TaskCard';

const tasks = [
  { id: '1', title: 'Mobile App Development' },
  { id: '2', title: 'Web Development' },
  { id: '3', title: 'Push Ups' },
  { id: '4', title: 'Design Review' },
  { id: '5', title: 'Client Meeting' },
  { id: '6', title: 'Daily Standup' },
  { id: '7', title: 'Code Refactor' },
  { id: '8', title: 'Task Planning' },
];

export default function TaskSection() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Ongoing Task</Text>

      <View style={styles.list}>
        {tasks.map((task) => (
          <TaskCard key={task.id} title={task.title} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  list: {
    marginTop: 4,
  },
});
