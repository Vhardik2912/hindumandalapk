import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function PaymentSuccessScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.closeBtn}
        onPress={() => navigation.goBack()}
      >
        <Icon name="close" size={30} color="#666" />
      </TouchableOpacity>
      
      <Icon name="checkmark-circle" size={120} color="#4CAF50" />
      <Text style={styles.title}>Payment Successful</Text>
      <Text style={styles.code}>Tracking Code: #79DK5PR</Text>
      
      <TouchableOpacity 
        style={styles.continueBtn}
        // onPress={() => navigation.navigate('MainTabs')}
      >
        <Text style={styles.continueText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#fff',
    justifyContent: 'center', 
    alignItems: 'center',
    paddingTop: 100
  },
  closeBtn: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 1
  },
  title: { fontSize: 24, fontWeight: '700', marginTop: 20, color: '#111' },
  code: { marginTop: 10, color: '#1E88E5', fontSize: 16, fontWeight: '600' },
  continueBtn: {
    backgroundColor: '#1E88E5',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 40
  },
  continueText: { color: '#fff', fontWeight: '700', fontSize: 16 }
});
