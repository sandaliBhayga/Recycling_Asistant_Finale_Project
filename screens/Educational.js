import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Button, ImageBackground } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { WebView } from 'react-native-webview';

const Educational = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleVideos, setVisibleVideos] = useState({});

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'educationalContent'));
        const contentList = [];
        querySnapshot.forEach((doc) => {
          if (doc.exists) {
            contentList.push({ id: doc.id, ...doc.data() });
          }
        });
        setContent(contentList);
      } catch (err) {
        console.error("Error fetching content: ", err);
        setError('Failed to load content. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const toggleVideoVisibility = (id, index) => {
    setVisibleVideos((prevState) => ({
      ...prevState,
      [`${id}-${index}`]: !prevState[`${id}-${index}`],
    }));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return <Text style={styles.errorText}>{error}</Text>;
  }

  return (
    <ImageBackground source={require('../assets/home.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <FlatList
          data={content}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
              {item.videoUrls && item.videoUrls.map((url, index) => (
                <View key={index} style={styles.videoContainer}>
                  <Button
                    title={visibleVideos[`${item.id}-${index}`] ? "Hide Video" : "Show Video"}
                    onPress={() => toggleVideoVisibility(item.id, index)}
                  />
                  {visibleVideos[`${item.id}-${index}`] && (
                    <WebView
                      source={{ uri: url }}
                      style={styles.video}
                    />
                  )}
                </View>
              ))}
            </View>
          )}
        />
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
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.66)', // Optional: to make content more readable
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
  item: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  videoContainer: {
    marginTop: 20,
  },
  video: {
    width: '100%',
    height: 300,
  },
});

export default Educational;
