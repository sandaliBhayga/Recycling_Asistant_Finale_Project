import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CenterList from '../screens/CenterList';
import Filter from '../screens/Filter';
import recyclingCenters from '../recyclingCenters.json';

const RecyclingCentersScreen = () => {
  const [centers, setCenters] = useState(recyclingCenters);
  const [filteredCenters, setFilteredCenters] = useState(recyclingCenters);

  const handleFilter = (location) => {
    const filtered = centers.filter(center => center.location.toLowerCase().includes(location.toLowerCase()));
    setFilteredCenters(filtered);
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <Filter onFilter={handleFilter} />
      </View>
      <View style={styles.centerList}>
        <CenterList centers={filteredCenters} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f8ff', // Light blue background
  },
  filterContainer: {
    marginBottom: 20,
  },
  centerList: {
    flex: 1,
  },
  centerItem: {
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  centerItemText: {
    fontSize: 16,
    color: '#333',
  },
});

export default RecyclingCentersScreen;
