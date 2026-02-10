import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function Sidebar({ navigation }) {
  const menuItems = [
    { icon: 'person', label: 'Profile', screen: 'Profile' },
    { icon: 'home', label: 'Home', screen: 'MainApp' }, // Changed to MainApp
    { icon: 'calendar', label: 'Events', screen: 'Events' },
    { icon: 'heart', label: 'Donations', screen: 'Donations' },
    { icon: 'images', label: 'Gallery', screen: 'Gallery' },
    { icon: 'cart', label: 'Shopping', screen: 'Shopping' },
    { icon: 'help-circle', label: 'Help', screen: 'Help' },
    { icon: 'settings', label: 'Settings', screen: 'Settings' },
    { icon: 'log-out', label: 'Logout', screen: 'Login' },
  ];

  const handleMenuItemPress = (screen) => {
    navigation.closeDrawer();
    
    if (screen === 'Login') {
      // Handle logout - you might want to add logout logic here
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } else {
      navigation.navigate(screen);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('../assets/Logo.png')}
          style={styles.logo}
        />
        <Text style={styles.appName}>Hindu Mandel</Text>
      </View>
      
      <View style={styles.menuList}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => handleMenuItemPress(item.screen)}
          >
            <Icon name={item.icon} size={24} color="#333" />
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  menuList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuText: {
    fontSize: 18,
    marginLeft: 15,
    color: '#333',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  version: {
    color: '#888',
    fontSize: 14,
  },
});
