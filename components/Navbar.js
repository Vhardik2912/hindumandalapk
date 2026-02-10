import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function Navbar({ 
  title, 
  leftIcon = 'menu', 
  rightIcon = 'notifications',
  onLeftPress, 
  onRightPress,
  showBack = false
}) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FF6B6B" barStyle="light-content" />
      <View style={styles.navbar}>
        <TouchableOpacity 
          style={styles.iconButton} 
          onPress={onLeftPress}
        >
          <Icon 
            name={showBack ? 'arrow-back' : leftIcon} 
            size={28} 
            color="#fff" 
          />
        </TouchableOpacity>
        
        <Text style={styles.title}>{title}</Text>
        
        <TouchableOpacity 
          style={styles.iconButton} 
          onPress={onRightPress}
        >
          <Icon name={rightIcon} size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FF6B6B',
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 60,
    paddingHorizontal: 15,
    backgroundColor: '#FF6B6B',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
});