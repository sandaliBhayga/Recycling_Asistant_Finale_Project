import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const recommendationsData = [
  { id: 1, title: 'Recycle Plastic Bottles', description: 'Plastic bottles can be recycled into new products.', icon: 'recycling' },
  { id: 2, title: 'Compost Organic Waste', description: 'Organic waste can be composted to enrich soil.', icon: 'eco' },
  { id: 3, title: 'Reuse Glass Containers', description: 'Glass containers can be reused for storage.', icon: 'local-drink' },
  { id: 4, title: 'Donate Old Clothes', description: 'Old clothes can be donated to those in need.', icon: 'card-giftcard' },
  { id: 5, title: 'Use Reusable Bags', description: 'Reusable bags reduce plastic waste.', icon: 'shopping-bag' },
  { id: 6, title: 'Recycle Paper', description: 'Paper can be recycled to save trees.', icon: 'description' },
  { id: 7, title: 'Upcycle Furniture', description: 'Old furniture can be upcycled into new pieces.', icon: 'weekend' },
  { id: 8, title: 'Reduce Water Usage', description: 'Conserving water helps the environment.', icon: 'opacity' },
  { id: 9, title: 'Plant Trees', description: 'Planting trees helps combat climate change.', icon: 'nature' },
  { id: 10, title: 'Use Energy-Efficient Appliances', description: 'Energy-efficient appliances save electricity.', icon: 'lightbulb-outline' },
  { id: 11, title: 'Recycle Electronics', description: 'Electronics can be recycled to recover valuable materials.', icon: 'devices' },
  { id: 12, title: 'Buy Local Produce', description: 'Buying local reduces carbon footprint.', icon: 'shopping-cart' },
  { id: 13, title: 'Use Public Transport', description: 'Public transport reduces pollution.', icon: 'directions-bus' },
  { id: 14, title: 'Avoid Single-Use Plastics', description: 'Single-use plastics contribute to waste.', icon: 'block' },
  { id: 15, title: 'Educate Others', description: 'Spread awareness about recycling and sustainability.', icon: 'school' },
];

const Recommendations = () => {
  const [recommendations] = useState(recommendationsData);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Icon name={item.icon} size={32} color="#4CAF50" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={recommendations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F5F5F5',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    marginLeft: 16,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  description: {
    fontSize: 14,
    color: '#212121',
    flexWrap: 'wrap', // Ensure text wraps correctly
  },
});

export default Recommendations;
