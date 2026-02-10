import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CustomTabBar from '../components/CustomTabBar';

// Import ALL Screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import HomeScreen from '../screens/HomeScreen';  // Assuming this exists
import ProfileScreen from '../screens/ProfileScreen';  // Assuming this exists
import ReelScreen from '../screens/ReelScreen';  // Assuming this exists
import ShoppingScreen from '../screens/ShoppingScreen';
import ItemDetailsScreen from '../screens/ItemDetailsScreen';
import CartScreen from '../screens/CartScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen';
import LikesScreen from '../screens/LikesScreen';
import NotificationScreen from '../screens/NotificationScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Fixed Bottom Tab Navigator - Only main tabs
function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Reel" component={ReelScreen} />
      <Tab.Screen name="Shopping" component={ShoppingScreen} />
      <Tab.Screen name="Likes" component={LikesScreen} />
      <Tab.Screen name="Notifications" component={NotificationScreen} />
    </Tab.Navigator>
  );
}

// Main Stack Navigator - NOW includes all screens
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="MainApp" component={MainTabNavigator} />
        {/* ADD THESE - Now accessible from anywhere */}
        <Stack.Screen name="ItemDetails" component={ItemDetailsScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
