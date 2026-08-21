import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.avatar}><Ionicons name="person" size={42} color="#111827" /></View>
        <Text style={styles.name}>ShopEase User</Text>
        <Text style={styles.email}>customer@shopease.com</Text>
        <View style={styles.card}>
          <View style={styles.row}><Ionicons name="person-outline" size={20} color="#111827" /><Text style={styles.rowText}>Personal information</Text><Ionicons name="chevron-forward" size={18} color="#9CA3AF" /></View>
          <View style={styles.row}><Ionicons name="location-outline" size={20} color="#111827" /><Text style={styles.rowText}>Delivery addresses</Text><Ionicons name="chevron-forward" size={18} color="#9CA3AF" /></View>
          <View style={styles.row}><Ionicons name="settings-outline" size={20} color="#111827" /><Text style={styles.rowText}>Settings</Text><Ionicons name="chevron-forward" size={18} color="#9CA3AF" /></View>
        </View>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 20, alignItems: 'center' },
  title: { alignSelf: 'flex-start', fontSize: 28, fontWeight: '800', color: '#111827', marginTop: 12 },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginTop: 42 },
  name: { fontSize: 21, fontWeight: '800', color: '#111827', marginTop: 14 },
  email: { color: '#9CA3AF', marginTop: 5 },
  card: { width: '100%', marginTop: 34, borderRadius: 16, borderWidth: 1, borderColor: '#F0F0F0', paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 19, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  rowText: { flex: 1, marginLeft: 13, fontSize: 14, fontWeight: '600', color: '#111827' },
});