import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const banners = [
  require('../assets/image.png'),
  require('../assets/image-copy.png'),
  require('../assets/image.png'),
];

const categories = [
  { id: '1', image: require('../assets/image.png') },
  { id: '2', image: require('../assets/image-copy.png') },
  { id: '3', image: require('../assets/image.png') },
  { id: '4', image: require('../assets/image-copy.png') },
  { id: '5', image: require('../assets/image.png') },
];

const popular = [
  { id: '1', name: 'Hanumanji T-shirt', image: require('../assets/image copy 3.png'), price: 35 },
  { id: '2', name: 'Aghori T-shirt', image: require('../assets/image copy 4.png'), price: 25 },
  { id: '3', name: 'Hindu God T-Shirts', image: require('../assets/image copy 6.png'), price: 15 },
  { id: '4', name: 'Traditional bag', image: require('../assets/image-copy.png'), price: 40 },
];

export default function ShoppingScreen() {  // Renamed from ExploreScreen
  const navigation = useNavigation();
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconCircle}>
            <Icon name="search" size={20} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconCircle}
            onPress={() => navigation.navigate('Cart')}
          >
            <Icon name="cart-outline" size={20} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Banner Slider */}
        <View style={styles.sliderWrapper}>
          <FlatList
            data={banners}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveSlide(index);
            }}
            renderItem={({ item }) => (
              <Image source={item} style={styles.banner} />
            )}
          />
          <View style={styles.dotsRow}>
            {banners.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  activeSlide === i && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.viewMore}>View more</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 16 }}
        >
          {categories.map(item => (
            <View key={item.id} style={styles.categoryCard}>
              <Image source={item.image} style={styles.categoryImage} />
            </View>
          ))}
        </ScrollView>

        {/* Popular Products */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Popular</Text>

        <FlatList
          data={popular}
          numColumns={2}
          scrollEnabled={false}
          keyExtractor={item => item.id}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.productCard}
              onPress={() => navigation.navigate('ItemDetails', { item })}
            >
              <Image source={item.image} style={styles.productImage} />
              <Text style={styles.productName}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </View>
  );
}

// Styles remain the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 26, fontWeight: '700', color: '#111' },
  headerIcons: { flexDirection: 'row', gap: 12 },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAF4FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderWrapper: { marginTop: 10 },
  banner: {
    width: width - 32,
    height: 150,
    borderRadius: 18,
    marginHorizontal: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#1E88E5',
    width: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 9,
    color: '#111',
  },
  viewMore: { color: '#777' },
  categoryCard: {
    width: 70,
    height: 70,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#B6D9FF',
    marginLeft: 16,
    marginTop: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryImage: { width: 46, height: 46, borderRadius: 8 },
  productRow: { justifyContent: 'space-between' },
  productCard: {
    width: (width - 48) / 2,
    marginBottom: 16,
  },
  productImage: {
    width: '100%',
    height: 140,
    borderRadius: 14,
  },
  productName: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    color: '#fff',
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 13,
  },
});
