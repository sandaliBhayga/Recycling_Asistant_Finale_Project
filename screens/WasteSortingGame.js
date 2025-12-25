import 'react-native-get-random-values'; // Import the polyfill
import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ImageBackground, Modal } from 'react-native';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { app } from '../firebaseConfig'; // Import your firebase configuration

const db = getFirestore(app);

const items = [
  { id: 1, name: 'Plastic Bottle', type: 'plastic', image: require('../assets/plastic.png') },
  { id: 2, name: 'Banana Peel', type: 'organic', image: require('../assets/banana.png') },
  { id: 3, name: 'Glass Bottle', type: 'glass', image: require('../assets/glass.png') },
  { id: 4, name: 'Paper', type: 'paper', image: require('../assets/paper.png') },
  { id: 5, name: 'Metal Can', type: 'metal', image: require('../assets/metal.png') },
  { id: 6, name: 'Cardboard Box', type: 'cardboard', image: require('../assets/cardboard.png') },
  { id: 7, name: 'Food Waste', type: 'organic', image: require('../assets/foodwaste.png') },
  { id: 8, name: 'Plastic Bag', type: 'plastic', image: require('../assets/plasticbag.png') },
  { id: 9, name: 'Newspaper', type: 'paper', image: require('../assets/newspapers.png') },
  { id: 10, name: 'Aluminum Foil', type: 'metal', image: require('../assets/aluminium.png') },
  { id: 11, name: 'Glass Jar', type: 'glass', image: require('../assets/glassjar.png') },
  { id: 12, name: 'Cardboard Tube', type: 'cardboard', image: require('../assets/cardboardtube.png') },
];

const bins = [
  { id: 'plastic', name: 'Plastic Bin', color: '#00BFFF' },
  { id: 'organic', name: 'Organic Bin', color: '#32CD32' },
  { id: 'glass', name: 'Glass Bin', color: '#FFD700' },
  { id: 'paper', name: 'Paper Bin', color: '#8A2BE2' },
  { id: 'metal', name: 'Metal Bin', color: '#A9A9A9' },
  { id: 'cardboard', name: 'Cardboard Bin', color: '#D2691E' },
  { id: 'food', name: 'Food Waste Bin', color: '#FF4500' },
  { id: 'electronics', name: 'Electronics Bin', color: '#4682B4' },
  { id: 'textiles', name: 'Textiles Bin', color: '#FF69B4' },
  { id: 'hazardous', name: 'Hazardous Waste Bin', color: '#FF6347' },
  { id: 'garden', name: 'Garden Waste Bin', color: '#228B22' },
  { id: 'general', name: 'General Waste Bin', color: '#696969' },
];

const WasteSortingGame = ({ navigation }) => {
  const [score, setScore] = useState(0);
  const [currentItem, setCurrentItem] = useState(items[0]);
  const [correctBin, setCorrectBin] = useState('');
  const [gameId, setGameId] = useState(uuidv4());
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  useEffect(() => {
    setGameId(uuidv4());
  }, []);

  const handleSort = async (binType) => {
    if (binType === currentItem.type) {
      setScore(score + 1);
      setModalMessage('Correct!');
    } else {
      setModalMessage(`Try again! The correct bin is: ${currentItem.type}`);
    }
    setModalVisible(true);
    const nextItem = items[(items.indexOf(currentItem) + 1) % items.length];
    setCurrentItem(nextItem);
    setCorrectBin(currentItem.type);
    try {
      await addDoc(collection(db, 'gameResults'), {
        gameId: gameId,
        itemId: currentItem.id,
        itemName: currentItem.name,
        binType: binType,
        correct: binType === currentItem.type,
        timestamp: new Date(),
      });
    } catch (e) {
      console.error('Error adding document: ', e);
      setModalMessage('Error saving result. Please try again.');
      setModalVisible(true);
    }
  };

  const resetGame = () => {
    setScore(0);
    setCurrentItem(items[0]);
    setCorrectBin('');
    setGameId(uuidv4());
  };

  return (
    <ImageBackground source={require('../assets/home.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Text style={styles.title}>Waste Sorting Game</Text>
        <Text style={styles.score}>Score: {score}</Text>
        <Image source={currentItem.image} style={styles.image} />
        <Text style={styles.itemName}>{currentItem.name}</Text>
        <Text style={styles.correctBin}>Correct Bin: {correctBin}</Text>
        <View style={styles.binsContainer}>
          {bins.map((bin) => (
            <TouchableOpacity key={bin.id} style={[styles.bin, { backgroundColor: bin.color }]} onPress={() => handleSort(bin.id)}>
              <Text style={styles.binText}>{bin.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
          <Text style={styles.resetButtonText}>Reset Game</Text>
        </TouchableOpacity>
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
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'transparent',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  score: {
    fontSize: 18,
    marginVertical: 10,
  },
  image: {
    width: 150,
    height: 150,
    marginVertical: 20,
  },
  itemName: {
    fontSize: 20,
    marginVertical: 10,
  },
  correctBin: {
    fontSize: 18,
    marginVertical: 10,
    color: 'green',
  },
  binsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '100%',
  },
  bin: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  binText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  resetButton: {
    backgroundColor: '#E06A6C',
    borderRadius: 5,
    width: 250,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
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

export default WasteSortingGame;
