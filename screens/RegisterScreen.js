import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const RegisterScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert('Please fill out all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        // Update the user's profile with the display name
        updateProfile(user, {
          displayName: fullName,
        }).then(() => {
          console.log('User registered:', user);
          alert('Registration successful!');
          navigation.navigate('Login');
        }).catch((error) => {
          alert('Failed to update profile. Please try again.');
        });
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <ImageBackground source={require('../assets/screen.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Text style={styles.h1}>Welcome Sri Lanka</Text>
        <Text style={styles.text}>Let's make a difference together.</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />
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
        <TextInput
          style={styles.input}
          placeholder="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signInText}>
            Already have an account? <Text style={styles.signInLink}>Sign in</Text>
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
    backgroundColor: 'transparent',
  },
  h1: {
    fontSize: 20, // Match font size for the title
    marginBottom: 20,
    color: '#000000',
  },
  text: {
    fontSize: 14, // Match font size for the text
    marginBottom: 20,
    color: '#000000',
  },
  input: {
    width: '80%',
    padding: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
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
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signInText: {
    marginTop: 20,
    fontSize: 14,
    color: '#000000',
  },
  signInLink: {
    color: '#50C993',
    textDecorationLine: 'underline',
  },
});

export default RegisterScreen;
