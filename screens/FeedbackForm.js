import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { app } from '../firebaseConfig'; // Adjust the path as necessary
import Icon from 'react-native-vector-icons/FontAwesome'; // Import the icon library

const db = getFirestore(app);

const FeedbackForm = () => {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async () => {
    try {
      await addDoc(collection(db, 'feedback'), {
        feedback,
        timestamp: new Date()
      });
      setFeedback('');
    } catch (error) {
      console.error("Error adding feedback: ", error);
    }
  };

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.input}
        placeholder="Enter your feedback"
        value={feedback}
        onChangeText={setFeedback}
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Icon name="send" size={20} color="#FFFFFF" style={styles.icon} />
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
  },
  input: {
    height: 40,
    borderColor: '#6200EE',
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#FFFFFF',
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
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default FeedbackForm;
