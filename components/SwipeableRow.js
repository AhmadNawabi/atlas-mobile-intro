import React, { useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Platform, PanResponder, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const SwipeableRow = ({ children, onDelete, id }) => {
  const { isDark } = useTheme();
  const translateX = useRef(new Animated.Value(0)).current;
  const swipeOpen = useRef(false);
  
  // Handle delete action
  const handleDelete = () => {
    onDelete(id);
    // Reset position after delete
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
    swipeOpen.current = false;
  };

  // PanResponder for mobile
  const panResponder = Platform.OS !== 'web' ? PanResponder.create({
    onStartShouldSetPanResponder: () => false,
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dx) > 10;
    },
    onPanResponderMove: (_, gestureState) => {
      // Allow swiping left only (negative dx)
      if (gestureState.dx < 0) {
        translateX.setValue(Math.max(gestureState.dx, -80));
      }
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx < -40) {
        // Open swipe
        Animated.spring(translateX, {
          toValue: -80,
          useNativeDriver: true,
        }).start();
        swipeOpen.current = true;
      } else {
        // Close swipe
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
        swipeOpen.current = false;
      }
    },
  }) : null;

  // Mouse events for web
  const handleMouseDown = (e) => {
    if (Platform.OS === 'web') {
      const startX = e.clientX;
      
      const handleMouseMove = (e) => {
        const deltaX = e.clientX - startX;
        if (deltaX < 0) {
          translateX.setValue(Math.max(deltaX, -80));
        }
      };
      
      const handleMouseUp = (e) => {
        const deltaX = e.clientX - startX;
        
        if (deltaX < -40) {
          Animated.spring(translateX, {
            toValue: -80,
            useNativeDriver: true,
          }).start();
          swipeOpen.current = true;
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          swipeOpen.current = false;
        }
        
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
      
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  };

  // Touch events for web
  const handleTouchStart = (e) => {
    if (Platform.OS === 'web') {
      const startX = e.touches[0].clientX;
      
      const handleTouchMove = (e) => {
        const deltaX = e.touches[0].clientX - startX;
        if (deltaX < 0) {
          translateX.setValue(Math.max(deltaX, -80));
        }
      };
      
      const handleTouchEnd = (e) => {
        const lastTouch = e.changedTouches[0];
        const deltaX = lastTouch.clientX - startX;
        
        if (deltaX < -40) {
          Animated.spring(translateX, {
            toValue: -80,
            useNativeDriver: true,
          }).start();
          swipeOpen.current = true;
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          swipeOpen.current = false;
        }
        
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
      
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);
    }
  };

  // Close swipe when clicking elsewhere
  React.useEffect(() => {
    if (Platform.OS === 'web') {
      const handleClickOutside = (e) => {
        if (swipeOpen.current && !e.target.closest('.swipeable-row')) {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          swipeOpen.current = false;
        }
      };
      
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, []);

  return (
    <View 
      className="swipeable-row"
      style={styles.container}
      {...(Platform.OS === 'web' ? {
        onMouseDown: handleMouseDown,
        onTouchStart: handleTouchStart,
      } : panResponder?.panHandlers)}
    >
      <Animated.View
        style={[
          styles.contentContainer,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        {children}
      </Animated.View>
      
      <Animated.View
        style={[
          styles.deleteAction,
          {
            backgroundColor: isDark ? '#b91c1c' : '#ef4444',
            transform: [{ translateX }],
          },
        ]}
      >
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <Ionicons name="trash-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 12,
  },
  contentContainer: {
    zIndex: 2,
    backgroundColor: 'transparent',
  },
  deleteAction: {
    position: 'absolute',
    right: -80,
    top: 0,
    bottom: 0,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  deleteButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SwipeableRow;
