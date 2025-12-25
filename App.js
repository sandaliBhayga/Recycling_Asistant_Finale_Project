import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import PushNotification from './screens/PushNotification';
import WasteSortingGuide from './screens/WasteSortingGuide';
import RecyclingCentersScreen from './screens/RecyclingCentersScreen';
import RecyclingChallengesScreen from './screens/RecyclingChallengesScreen';
import WasteSortingGame from './screens/WasteSortingGame';
import Educational from './screens/Educational';
import Recommendations from './screens/Recommendations';
import FeedbackList from './screens/FeedbackList';
import RecyclingTracker from './screens/RecyclingTracker';
import { auth } from './firebaseConfig'; // Import Firebase configuration

const Stack = createStackNavigator();

const App = () => {
  const [initialRoute, setInitialRoute] = useState('Welcome');

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setInitialRoute('Home');
    }
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Register' }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: 'Forgot Password' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PushNotification" component={PushNotification} options={{ title: 'Notifications' }} />
        <Stack.Screen name="WasteSortingGuide" component={WasteSortingGuide} options={{ title: 'Waste Sorting Guide' }} />
        <Stack.Screen name="RecyclingCentersScreen" component={RecyclingCentersScreen} options={{ title: 'Recycling Centers' }} />
        <Stack.Screen name="RecyclingChallenges" component={RecyclingChallengesScreen} options={{ title: 'Recycling Challenges' }} />
        <Stack.Screen name="WasteSortingGame" component={WasteSortingGame} options={{ title: 'Waste Sorting Game' }} />
        <Stack.Screen name="Educational" component={Educational} options={{ title: 'Educational Programs' }} />
        <Stack.Screen name="Recommendations" component={Recommendations} options={{ title: 'Recommendations' }} />
        <Stack.Screen name="FeedbackList" component={FeedbackList} options={{ title: 'Feedback List' }} />
        <Stack.Screen name="RecyclingTracker" component={RecyclingTracker} options={{ title: 'Recycling Tracker' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
