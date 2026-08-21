import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({
  image,
  name,
  price,
  rating,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      {/* Image Container */}
      <View style={styles.imageBox}>
        <Image
          source={image}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Product Name */}
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>

      {/* Price and Rating */}
      <View style={styles.bottomRow}>
        <Text style={styles.price}>
          ${price.toFixed(2)}
        </Text>

        <View style={styles.rating}>
          <Ionicons
            name="star"
            size={13}
            color="#111827"
          />

          <Text style={styles.ratingText}>
            {rating}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginBottom: 22,
  },

  pressed: {
    opacity: 0.75,
  },

  imageBox: {
    height: 185,
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10,
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  name: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 7,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },

  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  ratingText: {
    color: '#6B7280',
    fontSize: 12,
  },
});