import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const CenterList = ({ centers }) => {
  return (
    <FlatList
      data={centers}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.location}>{item.location}</Text>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc'
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  location: {
    fontSize: 16
  }
});

export default CenterList;
