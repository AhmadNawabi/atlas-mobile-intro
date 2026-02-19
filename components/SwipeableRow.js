import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const SwipeableRow = ({ children, onDelete, id }) => {
  const { isDark } = useTheme();

  const renderRightActions = () => (
    <TouchableOpacity style={[styles.deleteAction, { backgroundColor: isDark ? '#b91c1c' : '#ef4444' }]} onPress={() => onDelete(id)}>
      <Ionicons name="trash-outline" size={24} color="#fff" />
    </TouchableOpacity>
  );

  return Platform.OS === 'web' ? <View>{children}</View> : (
    <Swipeable renderRightActions={renderRightActions}>
      {children}
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  deleteAction: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SwipeableRow;
