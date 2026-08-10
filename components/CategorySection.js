import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import CategoryCard from './CategoryCard';

const categories = [
  {
    id: '1',
    title: 'Exercise',
    taskCount: 12,
    image: require('../assets/task1.png'),
    showText: false,
  },
  {
    id: '2',
    title: 'Study',
    taskCount: 12,
    image: require('../assets/task2.png'),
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
    paddingHorizontal: 20,
  },
});