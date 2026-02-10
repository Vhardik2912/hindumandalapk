import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

/* ================= COLORS ================= */
const COLORS = {
  primary: '#2563EB',
  lightBlue: '#EFF6FF',
  borderBlue: '#BFDBFE',
  background: '#F8FAFC',
  white: '#FFFFFF',
  textDark: '#0F172A',
  textGray: '#475569',
};

/* ================= DATA ================= */
const notifications = [
  {
    id: '1',
    title: 'Hey, Listen what’s coming up!',
    message:
      'Our handcrafted exhibition event is happening today. Don’t miss it!',
    time: 'Today',
    read: false,
    icon: 'calendar-outline',
  },
  {
    id: '2',
    title: 'Special Holi Offer',
    message: 'Holika Pooja Thali\n20% off',
    time: '1 day ago',
    read: true,
    icon: 'storefront-outline',
  },
  {
    id: '3',
    title: 'Donation Drive',
    message: 'A little help from you can change a life. Join today.',
    time: '2 days ago',
    read: true,
    icon: 'heart-outline',
  },
];

/* ================= SCREEN ================= */
export default function NotificationScreen() {
  const [list, setList] = useState(notifications);

  const markRead = (id) => {
    setList(list.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          {list.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.notificationCard,
                !item.read && styles.unreadCard,
              ]}
              onPress={() => markRead(item.id)}
            >
              <View style={styles.iconBox}>
                <Icon
                  name={item.icon}
                  size={22}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.textBox}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.white,
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textDark,
  },

  cardContainer: {
    padding: 15,
  },

  notificationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.lightBlue,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
  },

  unreadCard: {
    backgroundColor: '#E0F2FE',
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  textBox: {
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: 4,
  },

  message: {
    fontSize: 13,
    color: COLORS.textGray,
    lineHeight: 18,
  },

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 25,
    backgroundColor: '#FB923C',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});
