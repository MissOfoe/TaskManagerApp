import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function CategoryCard({ title, taskCount, image, showText = true }) {
  const containerStyles = [styles.card, !showText && styles.cardImageOnly];
  const imageWrapStyles = [styles.imageWrap, !showText && styles.imageWrapFull];
  const imageStyles = styles.image;

  return (
    <View style={containerStyles}>
      {showText && (
        <View style={styles.top}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{taskCount} Tasks</Text>
        </View>
      )}

      <View style={imageWrapStyles}>
        <Image source={image} style={imageStyles} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    height: 200,
    backgroundColor: '#F5EEE0',
    borderRadius: 20,
    padding: 12,
    marginRight: 14,
    flexDirection: 'column',
    overflow: 'hidden',
  },
  top: {
    justifyContent: 'flex-start',
    paddingBottom: 8,
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E1E1E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 11,
    color: '#8A8A8A',
    marginTop: 4,
    textAlign: 'center',
  },
  imageWrap: {
    flex: 1,
    marginTop: 8,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  imageWrapFull: {
    flex: 1,
    marginTop: 0,
    borderRadius: 20,
    overflow: 'hidden',
    margin: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardImageOnly: {
    padding: 0,
  },
});
