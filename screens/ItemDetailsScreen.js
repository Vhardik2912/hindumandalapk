import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ItemDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { item } = route.params || {};
  const [size, setSize] = useState(39);
  const [color, setColor] = useState('#4FC3F7');

  const handleAddToCart = () => {
    navigation.navigate('Cart');
  };

  const handleBuyNow = () => {
    navigation.navigate('PaymentSuccess');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <Icon name="cart-outline" size={24} />
        </TouchableOpacity>
      </View>

      <Image source={item?.image || require('../assets/image.png')} style={styles.image} />

      <Text style={styles.name}>{item?.name || 'Kutchi embroidery leather mojdi'}</Text>
      <Text style={styles.price}>Price: ${item?.price || 30}</Text>

      <Text style={styles.label}>Size</Text>
      <View style={styles.row}>
        {[38, 39, 40, 41, 42].map(s => (
          <TouchableOpacity
            key={s}
            style={[styles.sizeBox, size === s && styles.activeBox]}
            onPress={() => setSize(s)}
          >
            <Text style={size === s && { color: '#fff' }}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Colors</Text>
      <View style={styles.row}>
        {['#4FC3F7', '#FF9800', '#4CAF50'].map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.colorDot, { backgroundColor: c }, color === c && styles.activeColor]}
            onPress={() => setColor(c)}
          />
        ))}
      </View>

      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
          <Text style={[styles.btnText, { color: '#1E88E5' }]}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 16, 
    marginTop: 50 
  },
  image: { width: '100%', height: 260 },
  name: { fontSize: 20, fontWeight: '700', margin: 16 },
  price: { marginHorizontal: 16, color: '#1E88E5', fontSize: 16 },
  label: { marginLeft: 16, marginTop: 20, fontWeight: '600' },
  row: { flexDirection: 'row', marginLeft: 16, marginTop: 10 },
  sizeBox: {
    width: 40, height: 40, borderRadius: 10, borderWidth: 1,
    justifyContent: 'center', alignItems: 'center', marginRight: 10
  },
  activeBox: { backgroundColor: '#1E88E5', borderColor: '#1E88E5' },
  colorDot: { width: 28, height: 28, borderRadius: 14, marginRight: 12 },
  activeColor: { borderWidth: 3, borderColor: '#1E88E5' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', margin: 16 },
  buyBtn: { 
    flex: 1, 
    backgroundColor: '#1E88E5', 
    padding: 14, 
    borderRadius: 12, 
    marginRight: 10 
  },
  cartBtn: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#1E88E5', 
    padding: 14, 
    borderRadius: 12 
  },
  btnText: { textAlign: 'center', color: '#fff', fontWeight: '700' }
});
