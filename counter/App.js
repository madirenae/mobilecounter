import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Dimensions,
} from 'react-native';

// Get screen width for responsive layout
const { width } = Dimensions.get('window');

// Reusable button component
function ActionButton({ onPress, onLongPress, title, style }) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.button,
        style,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  // Function for long press increment/decrement
  const handleLongPress = (type) => {
    const interval = setInterval(() => {
      setCount(c => type === 'increment' ? c + 1 : c - 1);
    }, 100); // update every 100ms
    setTimeout(() => clearInterval(interval), 1000); // stop after 1 second
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <Text style={styles.header}>🎉 React Native Counter</Text>

        {/* Counter display card */}
        <View style={styles.card}>
          <Text
            style={[
              styles.countText,
              count > 0
                ? { color: '#3bb273' }
                : count < 0
                ? { color: '#ea5f5f' }
                : { color: '#111' },
            ]}
          >
            {count}
          </Text>
        </View>

        {/* Buttons row */}
        <View style={styles.buttonsRow}>
          <ActionButton
            title="+1"
            onPress={() => setCount(c => c + 1)}
            onLongPress={() => handleLongPress('increment')}
            style={styles.increment}
          />
          <ActionButton
            title="-1"
            onPress={() => setCount(c => c - 1)}
            onLongPress={() => handleLongPress('decrement')}
            style={styles.decrement}
          />
          <ActionButton
            title="Reset"
            onPress={() => setCount(0)}
            style={styles.reset}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const CARD_SIZE = width * 0.5; // 50% of screen width

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#eef2f5',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 32,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: CARD_SIZE / 2,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  countText: {
    fontSize: 64,
    fontWeight: '600',
    color: '#111',
  },
  buttonsRow: {
    flexDirection: 'row',
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginHorizontal: 8,
    backgroundColor: '#567fe8',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
  increment: {
    backgroundColor: '#3bb273',
  },
  decrement: {
    backgroundColor: '#ea5f5f',
  },
  reset: {
    backgroundColor: '#ffa500',
  },
});
