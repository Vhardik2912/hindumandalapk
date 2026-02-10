import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    if (email === 'admin@gmail.com' && password === '123456') {
      Alert.alert('Success', 'Login successful');
      navigation.navigate('MainApp');
    } else {
      Alert.alert('Login Failed', 'Invalid email or password');
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Log In</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        
        <Text style={styles.label}>Username/Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="Enter email"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Enter password"
        />

        {/* <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity> */}

        {/* Remember Me */}
        <TouchableOpacity
          style={styles.rememberRow}
          onPress={() => setRemember(!remember)}
        >
          <View style={[styles.checkbox, remember && styles.checked]} />
          <Text style={styles.rememberText}>Remember me</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>

        {/* OR */}
        <View style={styles.orRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* Social Buttons */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Icon name="logo-google" size={20} />
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <Icon name="logo-apple" size={20} />
            <Text style={styles.socialText}>Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text>Don’t have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.create}>Create account</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFD6B0',
  },

  header: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: '600',
    color: '#000',
  },

  card: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    padding: 34,
    minHeight: 700,
  },

  label: {
    fontSize: 14,
    marginBottom: 6,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#FFA66C',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: '#FFF5EC',
  },

  forgot: {
    textAlign: 'right',
    marginBottom: 16,
    color: '#000',
  },

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#FF7A00',
    marginRight: 10,
  },

  checked: {
    backgroundColor: '#FF7A00',
  },

  rememberText: {
    fontSize: 14,
  },

  loginBtn: {
    backgroundColor: '#C93300',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },

  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },

  orText: {
    marginHorizontal: 10,
    color: '#000',
  },

  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },

  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 10,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  socialText: {
    fontSize: 14,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  create: {
    fontWeight: '600',
  },
});
