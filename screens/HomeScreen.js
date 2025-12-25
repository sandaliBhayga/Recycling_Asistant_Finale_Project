import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, ScrollView, Image, TouchableOpacity, Alert, TextInput } from 'react-native';
import { auth } from '../firebaseConfig'; // Import Firebase configuration

const HomeScreen = ({ navigation, isDarkMode, fontSize }) => {
  const [username, setUsername] = useState('');
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);

  useEffect(() => {
    // Fetch the user's display name from Firebase Authentication
    const user = auth.currentUser;
    if (user) {
      setUsername(user.displayName || 'User');
    }
  }, []);

  useEffect(() => {
    handleSearch();
  }, [searchQuery]);

  const handleLogout = () => {
    auth.signOut()
      .then(() => {
        Alert.alert('Alert', 'You have successfully logged out.');
        navigation.replace('Login'); // Navigate to the login screen after logout
      })
      .catch(error => {
        console.error('Logout error:', error);
      });
  };

  const handleSearchPress = () => {
    setSearchVisible(!searchVisible);
  };

  const handleSearch = () => {
    // Example data to search from (replace with your actual data)
    const data = [
      { name: 'Waste Sorting Game', screen: 'WasteSortingGame' },
      { name: 'Recycling Centers', screen: 'RecyclingCentersScreen' },
      { name: 'Educational Programs', screen: 'Educational' },
      { name: 'Waste Sorting Guide', screen: 'WasteSortingGuide' },
      { name: 'Recommendations', screen: 'Recommendations' },
      { name: 'Notifications', screen: 'PushNotification' },
      { name: 'Recycling Tracker', screen: 'RecyclingTracker' },
      { name: 'Feedbacks', screen: 'FeedbackList' },
    ];

    const results = data.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredResults(results);
  };

  return (
    <ImageBackground source={require('../assets/home.png')} style={styles.backgroundImage}>
      <ScrollView contentContainerStyle={styles.container}>
        {searchVisible && (
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        )}
        <View style={styles.header}>
          <Image source={require('../assets/user.png')} style={styles.profilePhoto} />
          <View style={styles.welcomeContainer}>
            <Text style={[styles.welcomeText, { fontSize: fontSize === 'large' ? 24 : fontSize === 'medium' ? 18 : 14 }]}>
              Hi {username},
            </Text>
            <Text style={[styles.welcomeText, { fontSize: fontSize === 'large' ? 24 : fontSize === 'medium' ? 18 : 14 }]}>
              Welcome to Recycling Assistant App
            </Text>
          </View>
        </View>
        <Image source={require('../assets/favicon.png')} style={styles.bannerImage} />
        
        <View style={styles.buttonContainer}>
          {filteredResults.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.button}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={styles.buttonText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => {
          setSearchQuery(''); // Reset the search query
          setSearchVisible(false); // Hide the search input
          setFilteredResults([]); // Reset the filtered results
          navigation.navigate('Home'); // Navigate to the Home screen
        }}>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSearchPress}>
          <Text style={styles.navText}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.navText}>Log Out</Text>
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
    flexGrow: 1,
    justifyContent: 'center', // Changed from 'flex-end' to 'center'
    alignItems: 'center', // Added to center content horizontally
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  searchContainer: {
    width: '100%',
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
  },
  searchInput: {
    width: '100%',
    padding: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profilePhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  welcomeContainer: {
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  bannerImage: {
    width: '100%',
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  button: {
    width: '45%',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#28a745',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#343a40',
    borderTopWidth: 1,
    borderColor: '#ddd',
    position: 'absolute',
    bottom: 0,
  },
  navText: {
    fontSize: 16,
    color: '#fff',
  },
});

export default HomeScreen;
