import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebaseConfig'; // Import the Firebase configuration

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');

  const handlePasswordReset = async () => {
    if (!email) {
      alert('Please enter your email');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert('Password reset email sent successfully!');
      console.log('Password reset email sent to:', email);
      setEmail(''); // Clear email field
    } catch (error) {
      console.error('Password reset error:', error.message);
      alert(`Failed to send password reset email. Error: ${error.message}`);
    }
  };

  return (
    <ImageBackground source={require('../assets/screen.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.text}>Please enter your email to reset your password.</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
        />
        <TouchableOpacity style={styles.button} onPress={handlePasswordReset}>
          <Text style={styles.buttonText}>Reset Password</Text>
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
  title: {
    fontSize: 20,
    marginBottom: 20,
    color: '#000000', // Black color for the title
  },
  text: {
    fontSize: 14,
    marginBottom: 20,
    color: '#000000', // Black color for the text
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
    paddingVertical: 15, // Increased padding for a bigger button
    paddingHorizontal: 80, // Increased padding for a longer button
    alignItems: 'center',
    marginTop: 40, // Position the button further down
  },
  buttonText: {
    color: '#FFFFFF', // White color for the button text
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ForgotPasswordScreen;
