import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import SwipeableRow from './SwipeableRow';

export default function StepCard({ activity, onDelete }) {
  const { isDark } = useTheme();

  return (
    <SwipeableRow onDelete={onDelete} id={activity.id}>
      <View style={[styles.card, { backgroundColor: isDark ? '#1f1f1f' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
        <View style={styles.content}>
          <Ionicons name="walk-outline" size={24} color={isDark ? '#4ade80' : '#16a34a'} />
          <Text style={[styles.text, { color: isDark ? '#fff' : '#1f2937' }]}>
            {activity.steps} steps
          </Text>
        </View>
      </View>
    </SwipeableRow>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  content: { flexDirection: 'row', alignItems: 'center' },
  text: { fontSize: 16, marginLeft: 12 },
});
