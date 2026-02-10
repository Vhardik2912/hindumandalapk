import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen({ navigation }) {
  const [isEdit, setIsEdit] = useState(false);

  const [user, setUser] = useState({
    name: 'hv',
    email: 'hv@gmail.com',
    country: 'India',
    code: '+919569848347',
  });

  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER WITH BACK BUTTON */}
        <LinearGradient
          colors={['#cfefff', '#eaf8ff']}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Profile</Text>

            <View style={{ width: 24 }} />
          </View>

          <View style={styles.profileCard}>
            <Image
              source={require('../assets/image-copy.png')}
              style={styles.avatar}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
            </View>

            <TouchableOpacity onPress={() => setIsEdit(!isEdit)}>
              <Icon
                name={isEdit ? 'checkmark-circle' : 'pencil'}
                size={26}
                color="#2f80ed"
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* PERSONAL DETAILS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Details</Text>

          {renderField('Name', user.name, isEdit, val => setUser({ ...user, name: val }))}
          {renderField('Email', user.email, isEdit, val => setUser({ ...user, email: val }))}
          {renderField('Country', user.country, isEdit, val => setUser({ ...user, country: val }))}
          {renderField('Country Code', user.code, isEdit, val => setUser({ ...user, code: val }))}

          <TouchableOpacity style={styles.linkBox}>
            <Text style={styles.linkText}>My Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkBox}>
            <Text style={styles.linkText}>My Donations</Text>
          </TouchableOpacity>
        </View>

        {/* SETTINGS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          {settingItem('Notifications')}
          {settingItem('Theme')}
          {settingItem('Privacy Center')}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="log-out-outline" size={22} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

/* ---------- HELPERS ---------- */

const renderField = (label, value, edit, onChange) => (
  <View style={styles.field}>
    {edit ? (
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={label}
        style={styles.input}
      />
    ) : (
      <Text style={styles.text}>{value}</Text>
    )}
  </View>
);

const settingItem = (title) => (
  <TouchableOpacity style={styles.settingItem}>
    <Text style={styles.text}>{title}</Text>
    <Icon name="chevron-forward" size={20} color="#999" />
  </TouchableOpacity>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4fbff',
  },

  header: {
    paddingTop: 55,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#dff4ff',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
  },

  email: {
    fontSize: 13,
    color: '#555',
  },

  section: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 14,
    padding: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },

  field: {
    backgroundColor: '#eef9ff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },

  text: {
    fontSize: 15,
    color: '#333',
  },

  input: {
    fontSize: 15,
    color: '#333',
  },

  linkBox: {
    backgroundColor: '#eef9ff',
    padding: 14,
    borderRadius: 10,
    marginTop: 8,
  },

  linkText: {
    fontSize: 15,
    fontWeight: '500',
  },

  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  logoutButton: {
    backgroundColor: '#2f80ed',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});
