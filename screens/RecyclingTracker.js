import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, ImageBackground } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, addDoc, onSnapshot, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import the icon library

// Import the local image
import backgroundImage from '../assets/home.png';

const RecyclingTracker = () => {
  const [item, setItem] = useState('');
  const [recyclingData, setRecyclingData] = useState([]);
  const [selectedItemKey, setSelectedItemKey] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'recycling'), (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({
          ...doc.data(),
          key: doc.id,
        });
      });
      setRecyclingData(data);
    });

    return () => unsubscribe();
  }, []);

  const addItem = async () => {
    if (item.trim()) {
      if (selectedItemKey) {
        const docRef = doc(db, 'recycling', selectedItemKey);
        await updateDoc(docRef, {
          item: `${recyclingData.find(i => i.key === selectedItemKey).item}, ${item}`,
          timestamp: serverTimestamp(),
        });
        setSelectedItemKey(null);
      } else {
        await addDoc(collection(db, 'recycling'), {
          item,
          timestamp: serverTimestamp(),
        });
      }
      setItem('');
    }
  };

  const deleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'recycling', id));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  const confirmDelete = (id) => {
    Alert.alert(
      "Delete Item",
      "Are you sure you want to delete this item?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "OK", onPress: () => deleteItem(id) }
      ]
    );
  };

  const formatDate = (timestamp) => {
    const date = timestamp.toDate();
    return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
  };

  const handleAddToExisting = (key) => {
    setSelectedItemKey(key);
    setItem('');
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.container}>
        <Text style={styles.title}>Track your recycling items</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter recycled item"
          value={item}
          onChangeText={setItem}
        />
        <TouchableOpacity style={styles.button} onPress={addItem}>
          <Icon name="plus" size={20} color="#FFFFFF" style={styles.icon} />
          <Text style={styles.buttonText}>Add Item</Text>
        </TouchableOpacity>
        <FlatList
          data={recyclingData}
          renderItem={({ item }) => (
            <View style={styles.itemContainer}>
              <Text style={styles.itemText}>
                You have recycled {item.item}, Date & Time: {item.timestamp ? formatDate(item.timestamp) : 'Loading...'}
              </Text>
              <View style={styles.buttonGroup}>
                <TouchableOpacity onPress={() => handleAddToExisting(item.key)} style={styles.addButton}>
                  <Icon name="plus" size={20} color="#FFFFFF" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => confirmDelete(item.key)} style={styles.deleteButton}>
                  <Icon name="trash" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          keyExtractor={(item) => item.key}
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Optional: to make the content more readable
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#E06A6C',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20, // Added margin to separate from the list
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 5,
    marginVertical: 5,
  },
  itemText: {
    fontSize: 16,
    flex: 1, // Allow text to take up available space
  },
  buttonGroup: {
    flexDirection: 'row',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  deleteButton: {
    backgroundColor: '#ff6347',
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  deleteButtonText: {
    color: 'white',
  },
});

export default RecyclingTracker;
