import React from 'react';
import { StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategorySection from './components/CategorySection';
import TaskSection from './components/TaskSection';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <SearchBar />
        <CategorySection />
        <TaskSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF6EC',
  },
  container: {
    paddingBottom: 40,
    paddingTop: 20,
  },
});