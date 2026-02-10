import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

export default function CustomTabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'Home', activeIcon: 'home', inactiveIcon: 'home-outline' },
    { name: 'Reel', activeIcon: 'play-forward', inactiveIcon: 'play-forward-outline' },
    { name: 'Shopping', activeIcon: 'storefront', inactiveIcon: 'storefront-outline' },
    { name: 'Groups', activeIcon: 'people', inactiveIcon: 'people-outline' },
    { name: 'Notifications', activeIcon: 'notifications', inactiveIcon: 'notifications-outline' },
  ];

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const tab = tabs[index];

          const onPress = () => {
            if (!isFocused) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconWrapper,
                  isFocused && styles.activeIconWrapper,
                ]}
              >
                <Icon
                  name={isFocused ? tab.activeIcon : tab.inactiveIcon}
                  size={24}
                  color={isFocused ? '#fff' : '#0047AB'}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E8F4F8',
  },
  tabBar: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: '#E8F4F8',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    alignItems: 'center',
    justifyContent: 'space-around',

    // Shadow (Android)
    elevation: 20,

    // Shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeIconWrapper: {
    backgroundColor: '#FF7A32',
    transform: [{ translateY: -22 }], // responsive lift
    borderWidth: 5,
    borderColor: '#fff',
    elevation: 8,
  },
});
