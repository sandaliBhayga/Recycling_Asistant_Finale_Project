import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { getFirestore, collection, onSnapshot } from 'firebase/firestore';
import { app } from '../firebaseConfig'; // Adjust the path as necessary
import FeedbackForm from '../screens/FeedbackForm'; // Adjust the path as necessary

const db = getFirestore(app);

const FeedbackList = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'feedback'), snapshot => {
      const feedbackData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFeedbackList(feedbackData);
    });

    return () => unsubscribe();
  }, []);

  const handleFeedbackClick = (feedback) => {
    setModalMessage(`Feedback: ${feedback.feedback}\nTimestamp: ${new Date(feedback.timestamp.seconds * 1000).toLocaleString()}`);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <FeedbackForm />
      {feedbackList.map(feedback => (
        <TouchableOpacity key={feedback.id} style={styles.feedbackItem} onPress={() => handleFeedbackClick(feedback)}>
          <Text>{feedback.feedback}</Text>
          <Text>{new Date(feedback.timestamp.seconds * 1000).toLocaleString()}</Text>
        </TouchableOpacity>
      ))}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalView}>
          <Text style={styles.modalText}>{modalMessage}</Text>
          <TouchableOpacity
            style={[styles.button, styles.buttonClose]}
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Text style={styles.textStyle}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  feedbackItem: {
    marginBottom: 10,
    padding: 10,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#f9f9f9',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});

export default FeedbackList;
