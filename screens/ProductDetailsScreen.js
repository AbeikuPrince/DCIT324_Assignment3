import React, { useState } from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => q + 1);

  const handleAdd = () => {
    addToCart(product, quantity);
    navigation.navigate('Cart');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.heroBox}>
          <Image source={product.image} style={styles.hero} resizeMode="contain" />
        </View>
        <View style={styles.info}>
          <View style={styles.categoryRow}>
            <Text style={styles.category}>{product.category}</Text>
            <View style={styles.rating}><Ionicons name="star" size={15} color="#111827" /><Text>{product.rating}</Text></View>
          </View>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.description}>A simple, versatile choice designed for everyday use. Clean styling and quality materials make this product an easy addition to your collection.</Text>
          <View style={styles.divider} />
          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.stepper}>
              <Pressable onPress={decrease} style={styles.stepButton}><Ionicons name="remove" size={18} color="#111827" /></Pressable>
              <Text style={styles.quantity}>{quantity}</Text>
              <Pressable onPress={increase} style={styles.stepButton}><Ionicons name="add" size={18} color="#111827" /></Pressable>
            </View>
          </View>
          <Pressable onPress={handleAdd} style={styles.addButton}>
            <Text style={styles.addText}>Add to Cart</Text>
            <Text style={styles.addTotal}>${(product.price * quantity).toFixed(2)}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingBottom: 28 },
  heroBox: { width: '100%', height: 360, backgroundColor: '#F3F4F6', padding: 28 },
  hero: { width: '100%', height: '100%' },
  info: { padding: 20 },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 11, fontWeight: '700', color: '#9CA3AF' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  name: { fontSize: 28, fontWeight: '800', color: '#111827', marginTop: 9 },
  price: { fontSize: 22, fontWeight: '800', color: '#111827', marginTop: 8 },
  description: { color: '#6B7280', lineHeight: 22, fontSize: 14, marginTop: 15 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 22 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quantityLabel: { fontSize: 16, fontWeight: '700', color: '#111827' },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, overflow: 'hidden' },
  stepButton: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  quantity: { minWidth: 40, textAlign: 'center', fontSize: 16, fontWeight: '700' },
  addButton: { marginTop: 28, height: 56, borderRadius: 14, backgroundColor: '#111827', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  addText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  addTotal: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});