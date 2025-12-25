import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, Animated, ImageBackground } from 'react-native';

const wasteItems = [
  { id: '1', type: 'Plastic', description: 'Bottles, containers, bags, and packaging materials. Ensure they are clean and dry before recycling.', color: '#ffcc00' }, // Yellow
  { id: '2', type: 'Paper', description: 'Newspapers, magazines, office paper, and cardboard. Avoid recycling paper contaminated with food or grease.', color: '#0000ff' }, // Blue
  { id: '3', type: 'Glass', description: 'Bottles, jars, and glass containers. Rinse them out and remove any lids or caps before recycling.', color: '#008000' }, // Green
  { id: '4', type: 'Metal', description: 'Cans, foil, and metal containers. Rinse them out and crush cans to save space.', color: '#ff0000' }, // Red
  { id: '5', type: 'Electronics', description: 'Old phones, computers, and other electronic devices. Take them to designated e-waste recycling centers.', color: '#800080' }, // Purple
  { id: '6', type: 'Organic Waste', description: 'Food scraps, yard waste, and other biodegradable materials. Compost them to create nutrient-rich soil.', color: '#00ff00' }, // Light Green
  { id: '7', type: 'Textiles', description: 'Clothing, fabrics, and other textiles. Donate usable items and recycle worn-out textiles at designated centers.', color: '#ffa500' }, // Orange
  { id: '8', type: 'Hazardous Waste', description: 'Batteries, chemicals, and other hazardous materials. Take them to special collection points for safe disposal.', color: '#000000' }, // Black
  { id: '9', type: 'Wood', description: 'Untreated wood, pallets, and other wooden items. Recycle or repurpose them if possible.', color: '#a52a2a' }, // Brown
  { id: '10', type: 'Mixed Materials', description: 'Items made of multiple materials (e.g., Tetra Paks). Check local guidelines for proper recycling methods.', color: '#808080' }, // Gray
];

const WasteSortingGuide = () => {
  const numColumns = 2;
  const cardWidth = (Dimensions.get('window').width / numColumns) - 30;

  const [selectedId, setSelectedId] = useState(null);
  const [animation] = useState(new Animated.Value(1));

  const handlePress = (id) => {
    setSelectedId(id);
    Animated.spring(animation, {
      toValue: 1.1,
      friction: 5,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(animation, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <ImageBackground source={require('../assets/home.png')} style={styles.background}>
      <FlatList
        data={wasteItems}
        keyExtractor={item => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.container}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item.id)}>
            <Animated.View style={[styles.card, { width: cardWidth, backgroundColor: item.color, transform: [{ scale: selectedId === item.id ? animation : 1 }] }]}>
              <Text style={styles.type}>{item.type}</Text>
              {selectedId === item.id && <Text style={styles.description}>{item.description}</Text>}
            </Animated.View>
          </TouchableOpacity>
        )}
      />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  container: {
    padding: 20,
  },
  card: {
    margin: 10,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  type: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#fff',
  },
  description: {
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
  },
});

export default WasteSortingGuide;
