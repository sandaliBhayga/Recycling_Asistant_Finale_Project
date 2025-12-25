import React, { useEffect, useState } from 'react';
import { View, Button, Platform, Linking, StyleSheet, Text, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Permissions from 'expo-permissions';

Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    console.log('Notification received:', notification);
    return {
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    };
  },
});

const openSettings = () => {
  Linking.openSettings();
};

const PushNotification = () => {
  const [notificationScheduled, setNotificationScheduled] = useState(false);

  useEffect(() => {
    const getPermissions = async () => {
      let status;
      if (Platform.OS === 'android') {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        status = existingStatus;
        if (status !== 'granted') {
          const { status: newStatus } = await Notifications.requestPermissionsAsync();
          status = newStatus;
        }
      } else {
        const { status: existingStatus } = await Permissions.getAsync(Permissions.NOTIFICATIONS);
        status = existingStatus;
        if (status !== 'granted') {
          const { status: newStatus } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
          status = newStatus;
        }
      }
      console.log('Notification permission status:', status);
      if (status !== 'granted') {
        alert('Permission for notifications not granted. Please enable notifications in your app settings.');
        openSettings();
      }
    };
    getPermissions();
  }, []);

  const scheduleNotification = async () => {
    if (notificationScheduled) {
      Alert.alert('Notification Already Scheduled', 'A recycling reminder has already been scheduled.');
      return;
    }

    console.log('Scheduling notification...');
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Recycling Reminder",
        body: "Don't forget to recycle today! Separate your waste and help the environment.",
        sound: true,
      },
      trigger: { seconds: 10 },
    });
    console.log('Notification scheduled');
    setNotificationScheduled(true);
    Alert.alert('Notification Scheduled', 'Your recycling reminder has been scheduled.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recycling Assistant</Text>
      <Button title="Schedule Recycling Reminder" onPress={scheduleNotification} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ADD8E6', // Light blue background color
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

export default PushNotification;
