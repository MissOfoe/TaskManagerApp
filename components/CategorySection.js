import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import CategoryCard from './CategoryCard';

const categories = [
  {
    id: '1',
    title: 'Exercise',
    taskCount: 12,
    image: require('../assets/images/task 1.png'),
    showText: false,
  },
  {
    id: '2',
    title: 'Study',
    taskCount: 12,
    image: require('../assets/images/task2.png'),
    showText: false,
  },
  {
    id: '3',
    title: 'Work',
    taskCount: 8,
    image: require('../assets/images/task3.png'),
    showText: false,
  },
  {
    id: '4',
    title: 'Shopping',
    taskCount: 5,
    image: require('../assets/images/task4.png'),
    showText: false,
  },
  {
    id: '5',
    title: 'Reading',
    taskCount: 3,
    image: require('../assets/images/task5.png'),
    showText: false,
  },
  {
    id: '6',
    title: 'Chores',
    taskCount: 6,
    image: require('../assets/images/task6.png'),
    showText: false,
  },
  {
    id: '7',
    title: 'Chores',
    taskCount: 6,
    image: require('../assets/images/task 7.png'),
    showText: false,
  },
];

export default function CategorySection() {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Categories</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            title={cat.title}
            taskCount={cat.taskCount}
            image={cat.image}
            showText={cat.showText}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  scrollContent: {
    paddingLeft: 20,
    paddingRight: 20,
  },
});