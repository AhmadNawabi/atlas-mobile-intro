import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { database } from '../services/database';
import StepCard from '../components/StepCard';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const [activities, setActivities] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newSteps, setNewSteps] = useState('');

  const fetchActivities = async () => {
    const data = await database.getActivities();
    setActivities(data);
  };

  useEffect(() => { fetchActivities(); }, []);

  const handleAddActivity = async () => {
    const stepsNumber = parseInt(newSteps);
    if (isNaN(stepsNumber) || stepsNumber <= 0) {
      Alert.alert('Invalid Input', 'Please enter a valid number of steps.');
      return;
    }
    await database.addActivity({ steps: stepsNumber, date: new Date().toISOString() });
    setNewSteps('');
    setModalVisible(false);
    fetchActivities();
  };

  const handleDeleteActivity = async (id) => {
    await database.deleteActivity(id);
    fetchActivities();
  };

  const handleDeleteAll = async () => {
    await database.deleteAllActivities();
    fetchActivities();
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121212' : '#f5f5f5' }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? '#fff' : '#1f2937' }]}>Step Tracker</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
            <Ionicons name={isDark ? "sunny-outline" : "moon-outline"} size={24} color={isDark ? '#fff' : '#1f2937'} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/settings')} style={styles.themeButton}>
            <Ionicons name="settings-outline" size={24} color={isDark ? '#fff' : '#1f2937'} />
          </TouchableOpacity>
        </View>
      </View>

      <FlashList
        data={activities}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <StepCard activity={item} onDelete={handleDeleteActivity} />}
        estimatedItemSize={80}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: isDark ? '#3b82f6' : '#2563eb' }]} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.deleteAllButton, { backgroundColor: isDark ? '#b91c1c' : '#ef4444' }]} onPress={handleDeleteAll}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: isDark ? '#1f1f1f' : '#fff' }]}>
            <Text style={[styles.modalTitle, { color: isDark ? '#fff' : '#1f2937' }]}>Add Steps</Text>
            <TextInput
              placeholder="Enter steps"
              placeholderTextColor={isDark ? '#9ca3af' : '#6b7280'}
              keyboardType="numeric"
              value={newSteps}
              onChangeText={setNewSteps}
              style={[styles.input, { color: isDark ? '#fff' : '#1f2937', borderColor: isDark ? '#333' : '#e2e8f0' }]}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalButton}>
                <Text style={{ color: '#ef4444' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddActivity} style={styles.modalButton}>
                <Text style={{ color: '#2563eb' }}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  themeButton: { padding: 8 },
  buttonsContainer: { position: 'absolute', bottom: 30, right: 20, flexDirection: 'row', gap: 12 },
  addButton: { padding: 16, borderRadius: 50, elevation: 5 },
  deleteAllButton: { padding: 16, borderRadius: 50, elevation: 5 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { width: 300, borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalButton: { padding: 8 },
});
