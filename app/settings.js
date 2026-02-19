import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { database } from '../services/database';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const { isDark, toggleTheme } = useTheme();

  const handleResetAll = () => {
    Alert.alert(
      'Reset All Activities',
      'Are you sure you want to delete all activities?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', style: 'destructive', onPress: async () => { await database.deleteAllActivities(); Alert.alert('All activities deleted'); } },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#1f2937' }]}>Settings</Text>

      <TouchableOpacity style={styles.row} onPress={toggleTheme}>
        <Ionicons name={isDark ? "sunny-outline" : "moon-outline"} size={24} color={isDark ? '#fff' : '#1f2937'} />
        <Text style={[styles.rowText, { color: isDark ? '#fff' : '#1f2937' }]}>Toggle Theme</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.row} onPress={handleResetAll}>
        <Ionicons name="trash-outline" size={24} color="#ef4444" />
        <Text style={[styles.rowText, { color: '#ef4444' }]}>Delete All Activities</Text>
      </TouchableOpacity>

      <View style={styles.aboutContainer}>
        <Text style={[styles.aboutTitle, { color: isDark ? '#fff' : '#1f2937' }]}>About</Text>
        <Text style={[styles.aboutText, { color: isDark ? '#9ca3af' : '#6b7280' }]}>
          Step Tracker App - Built for Atlas School submission. Track your steps, delete activities, and toggle dark/light mode.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, marginBottom: 12, borderRadius: 12, backgroundColor: '#e5e7eb' },
  rowText: { fontSize: 18, marginLeft: 16 },
  aboutContainer: { marginTop: 40 },
  aboutTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  aboutText: { fontSize: 16, lineHeight: 22 },
});
