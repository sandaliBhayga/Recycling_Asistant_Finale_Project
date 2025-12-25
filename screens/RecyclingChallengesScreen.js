import React, { useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const challenges = [
  { id: '1', description: 'Recycle 10 plastic bottles this week.' },
  { id: '2', description: 'Recycle 5 glass containers this week.' },
  { id: '3', description: 'Recycle 20 paper items this week.' }
];

const RecyclingChallengesScreen = () => {
  const [currentChallenge, setCurrentChallenge] = useState(challenges[0]);

  const nextChallenge = () => {
    const nextIndex = (challenges.indexOf(currentChallenge) + 1) % challenges.length;
    setCurrentChallenge(challenges[nextIndex]);
  };

  return (
    <ImageBackground source={require('../assets/screen.png')} style={styles.backgroundImage}>
    <View style={styles.container}>
      <Text style={styles.title}>Recycling Challenge</Text>
      <Text style={styles.challenge}>{currentChallenge.description}</Text>
      <Button title="Next Challenge" onPress={nextChallenge} />
    </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20
  },
  challenge: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20
  }
});

export default RecyclingChallengesScreen;
