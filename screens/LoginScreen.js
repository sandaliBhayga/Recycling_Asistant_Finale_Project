import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        alert('Login successful!');
        setEmail(''); // Clear email field
        setPassword(''); // Clear password field
        navigation.navigate('Home');
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <ImageBackground source={require('../assets/screen.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Text style={styles.h1}>Nice to see you again!</Text>
        <Image source={require('../assets/login.png')} style={styles.image} />
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.signInText}>
            Don't have an account? <Text style={styles.signInLink}>Sign Up</Text>
          </Text>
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
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    color: 'transparent',
  },
  h1: {
    fontSize: 20,
    marginBottom: 20,
    color: '#000000', // Black color for the title
  },
  text: {
    fontSize: 14,
    marginBottom: 20,
    color: '#000000', // Black color for the text
  },
  image: {
    width: 200, // Increased width
    height: 200, // Increased height
    marginBottom: 20,
  },
  input: {
    width: '80%',
    padding: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25, // Curved borders for the input fields
    backgroundColor: '#FFFFFF', // White background for the input fields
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
  forgotPasswordText: {
    marginTop: 20,
    fontSize: 14,
    color: '#9458C5', // Black color for the text
    textDecorationLine: 'underline',
  },
  signInText: {
    marginTop: 20,
    fontSize: 14,
    color: '#000000', // Black color for the text
  },
  signInLink: {
    color: '#50C993',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
