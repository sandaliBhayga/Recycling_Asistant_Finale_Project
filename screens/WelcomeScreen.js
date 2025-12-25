import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Image } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  return (
    <ImageBackground source={require('../assets/screen.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Image source={require('../assets/welcome.png')} style={styles.image} />
        <Text style={styles.title}>REDUCE, REUSE, RECYCLE</Text>
        <Text style={styles.text}>Make a positive impact on your environment.</Text>
        <Text style={styles.text}>RETHINK THE FUTURE</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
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
    backgroundColor: '#F5F5F5', // Light grey background color
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  image: {
    width: 200, // Increased image width
    height: 200, // Increased image height
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000', // Black color for the title
    marginBottom: 20,
  },
  text: {
    fontSize: 12,
    color: '#000000', // Black color for the text
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#E06A6C', // Button background color
    borderRadius: 5,
    width: 250, // Explicit width
    height: 50, // Explicit height
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40, // Position the button further down
  },
  buttonText: {
    color: '#FFFFFF', // White color for the button text
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WelcomeScreen;
