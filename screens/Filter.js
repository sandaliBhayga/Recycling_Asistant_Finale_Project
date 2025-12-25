import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const Filter = ({ onFilter }) => {
  const [location, setLocation] = useState('');

  const handleFilter = () => {
    onFilter(location);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter location"
        value={location}
        onChangeText={setLocation}
      />
      <Button title="Filter" onPress={handleFilter} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginRight: 10
  }
});

export default Filter;
