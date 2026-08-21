import React from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { items, total, updateQuantity, removeFromCart } = useCart();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Your Cart</Text>
        <Text style={styles.subtitle}>{items.length} {items.length === 1 ? 'product' : 'products'}</Text>
        {items.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="bag-handle-outline" size={54} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyText}>Add a product from the Home tab to see it here.</Text>
          </View>
        ) : (
          <>
            {items.map((item) => (
              <View key={item.id} style={styles.item}>
                <View style={styles.imageBox}><Image source={item.image} style={styles.image} resizeMode="contain" /></View>
                <View style={styles.itemInfo}>
                  <View style={styles.itemTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                      <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                    </View>
                    <Pressable onPress={() => removeFromCart(item.id)}><Ionicons name="trash-outline" size={19} color="#9CA3AF" /></Pressable>
                  </View>
                  <View style={styles.stepper}>
                    <Pressable onPress={() => updateQuantity(item.id, item.quantity - 1)} style={styles.smallButton}><Ionicons name="remove" size={15} color="#111827" /></Pressable>
                    <Text style={styles.qty}>{item.quantity}</Text>
                    <Pressable onPress={() => updateQuantity(item.id, item.quantity + 1)} style={styles.smallButton}><Ionicons name="add" size={15} color="#111827" /></Pressable>
                  </View>
                </View>
              </View>
            ))}
            <View style={styles.summary}>
              <View style={styles.summaryRow}><Text style={styles.label}>Subtotal</Text><Text style={styles.value}>${total.toFixed(2)}</Text></View>
              <View style={styles.summaryRow}><Text style={styles.label}>Delivery</Text><Text style={styles.value}>Free</Text></View>
              <View style={styles.line} />
              <View style={styles.summaryRow}><Text style={styles.totalLabel}>Total</Text><Text style={styles.total}>${total.toFixed(2)}</Text></View>
            </View>
            <Pressable style={styles.checkout}><Text style={styles.checkoutText}>Proceed to Checkout</Text></Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', color: '#111827', marginTop: 12 },
  subtitle: { color: '#9CA3AF', marginTop: 5, marginBottom: 24 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyTitle: { fontSize: 19, fontWeight: '800', color: '#111827', marginTop: 16 },
  emptyText: { color: '#6B7280', textAlign: 'center', marginTop: 7, maxWidth: 260, lineHeight: 20 },
  item: { flexDirection: 'row', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  imageBox: { width: 90, height: 100, borderRadius: 13, backgroundColor: '#F3F4F6', overflow: 'hidden', padding: 8 },
  image: { width: '100%', height: '100%' },
  itemInfo: { flex: 1, marginLeft: 13, justifyContent: 'space-between' },
  itemTop: { flexDirection: 'row' },
  name: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 6 },
  price: { fontSize: 14, fontWeight: '800', color: '#111827' },
  stepper: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 9, overflow: 'hidden' },
  smallButton: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  qty: { width: 32, textAlign: 'center', fontWeight: '700' },
  summary: { marginTop: 28 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  label: { color: '#6B7280' }, value: { color: '#111827', fontWeight: '600' },
  line: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 7 },
  totalLabel: { fontSize: 17, fontWeight: '800', color: '#111827' },
  total: { fontSize: 18, fontWeight: '800', color: '#111827' },
  checkout: { height: 54, borderRadius: 14, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', marginTop: 18 },
  checkoutText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});