import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const data = [
  { id: '1', name: 'Kutchi mojdi', price: 30, image: require('../assets/image.png') },
  { id: '2', name: 'Pooja Thali', price: 20, image: require('../assets/image-copy.png') },
];

export default function CartScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      <View style={styles.content}>
        <FlatList
          data={data}
          keyExtractor={i => i.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.img} />
              <View>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.priceText}>${item.price}</Text>
              </View>
            </View>
          )}
          contentContainerStyle={styles.listStyle}
        />
      </View>

      <TouchableOpacity 
        style={styles.checkout}
        onPress={() => navigation.navigate('PaymentSuccess')}
      >
        <Text style={styles.checkoutText}>Check Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: 60 
  },
  title: { 
    fontSize: 24, 
    fontWeight: '700', 
    marginBottom: 20,
    paddingHorizontal: 16
  },
  content: {
    flex: 1,
  },
  card: {
    flexDirection: 'row', 
    backgroundColor: '#EAF4FF',
    padding: 12, 
    borderRadius: 14, 
    marginBottom: 12,
    marginHorizontal: 16
  },
  img: { 
    width: 60, 
    height: 60, 
    borderRadius: 10, 
    marginRight: 12 
  },
  itemName: { 
    fontSize: 16, 
    fontWeight: '600' 
  },
  priceText: { 
    color: '#1E88E5', 
    fontSize: 18, 
    fontWeight: '700' 
  },
  listStyle: {
    paddingBottom: 20,
  },
  checkout: {
    backgroundColor: '#1E88E5', 
    padding: 18,
    borderRadius: 14, 
    alignItems: 'center',
    margin: 39,
    marginTop: -80, // ઉપર જવા માટે
  },
  checkoutText: { 
    color: '#fff', 
    fontWeight: '700', 
    fontSize: 18 
  }
});