import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { database } from '../services/database';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function AddActivityScreen() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [steps, setSteps] = useState('');

  const handleAdd = async () => {
    const stepsNumber = parseInt(steps);
    if (isNaN(stepsNumber) || stepsNumber <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid number of steps.');
      return;
    }

    await database.addActivity({
      steps: stepsNumber,
      date: new Date().toISOString(),
    });

    setSteps('');
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#1f2937' }]}>Add Steps</Text>

      <TextInput
        value={steps}
        onChangeText={setSteps}
        keyboardType="numeric"
        placeholder="Enter steps"
        placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
        style={[styles.input, { color: isDark ? '#fff' : '#1f2937', borderColor: isDark ? '#333' : '#e2e8f0' }]}
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Ionicons name="close-circle-outline" size={28} color="#ef4444" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Ionicons name="checkmark-circle-outline" size={28} color="#2563eb" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  input: { borderWidth: 1, borderRadius: 10, padding: 16, fontSize: 18, marginBottom: 24 },
  buttons: { flexDirection: 'row', justifyContent: 'space-around' },
  cancelButton: { padding: 12 },
  addButton: { padding: 12 },
});
