import React from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';

export const products = [
  { id: '1', name: 'Classic Sneakers', price: 79.99, rating: 4.8, category: 'Shoes', image: require('../assets/classic-sneakers.png') },
  { id: '2', name: 'Leather Handbag', price: 64.99, rating: 4.6, category: 'Bags', image: require('../assets/leather-handbag.png') },
  { id: '3', name: 'Minimal Watch', price: 119.99, rating: 4.9, category: 'Accessories', image: require('../assets/minimal-watch.png') },
  { id: '4', name: 'Cotton Hoodie', price: 49.99, rating: 4.7, category: 'Clothing', image: require('../assets/cotton-hoodie.png') },
  { id: '5', name: 'Everyday Sunglasses', price: 34.99, rating: 4.5, category: 'Accessories', image: require('../assets/everyday-sunglasses.png') },
  { id: '6', name: 'Canvas Backpack', price: 59.99, rating: 4.7, category: 'Bags', image: require('../assets/canvas-backpack.png') },
];

const categories = ['All', 'Shoes', 'Bags', 'Clothing', 'Accessories'];

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = React.useState('All');
  const filtered = category === 'All' ? products : products.filter((p) => p.category === category);

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.eyebrow}>WELCOME BACK</Text>
                <Text style={styles.title}>Discover products</Text>
              </View>
              <Pressable style={styles.searchButton}>
                <Ionicons name="search-outline" size={22} color="#111827" />
              </Pressable>
            </View>
            <Text style={styles.subtitle}>Find something you'll love today.</Text>
            <FlatList
              horizontal
              data={categories}
              keyExtractor={(item) => item}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => (
                <Pressable onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.activeChip]}>
                  <Text style={[styles.chipText, category === item && styles.activeChipText]}>{item}</Text>
                </Pressable>
              )}
            />
            <Text style={styles.sectionTitle}>Popular products</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ProductCard {...item} onPress={() => navigation.navigate('ProductDetails', { product: item })} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 18, paddingBottom: 24 },
  header: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontSize: 11, letterSpacing: 1.5, color: '#9CA3AF', fontWeight: '700', marginBottom: 5 },
  title: { fontSize: 27, fontWeight: '800', color: '#111827' },
  subtitle: { color: '#6B7280', marginTop: 7, fontSize: 14 },
  searchButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  categoryList: { gap: 9, paddingVertical: 20 },
  chip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22, backgroundColor: '#F3F4F6' },
  activeChip: { backgroundColor: '#111827' },
  chipText: { color: '#6B7280', fontSize: 13, fontWeight: '600' },
  activeChipText: { color: '#FFFFFF' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 16 },
  columns: { gap: 14 },
});