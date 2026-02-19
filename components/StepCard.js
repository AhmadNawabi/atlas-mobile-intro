import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import SwipeableRow from './SwipeableRow';

export default function StepCard({ activity, onDelete }) {
  const { isDark } = useTheme();

  const CardContent = () => (
    <View style={[styles.card, { backgroundColor: isDark ? '#1f1f1f' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
      <View style={styles.content}>
        <Ionicons name="walk-outline" size={24} color={isDark ? '#4ade80' : '#16a34a'} />
        <Text style={[styles.text, { color: isDark ? '#fff' : '#1f2937' }]}>
          {activity.steps} steps
        </Text>
      </View>
      {Platform.OS === 'web' && (
        <TouchableOpacity onPress={() => onDelete(activity.id)} style={styles.deleteButton}>
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
        </TouchableOpacity>
      )}
    </View>
  );

  return Platform.OS === 'web' ? <CardContent /> : <SwipeableRow id={activity.id} onDelete={onDelete}><CardContent /></SwipeableRow>;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderRadius: 12,
  },
  content: { flexDirection: 'row', alignItems: 'center' },
  text: { fontSize: 16, marginLeft: 12 },
  deleteButton: { padding: 8 },
});
