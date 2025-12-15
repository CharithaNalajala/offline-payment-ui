import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';

export default function BalanceCard() {
  const animatedValue = useSharedValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    animatedValue.value = withTiming(12450, { duration: 700 });

    // Sync animated value to JS (safe method)
    const interval = setInterval(() => {
      setDisplayValue(Math.floor(animatedValue.value));
    }, 16);

    return () => clearInterval(interval);
  }, []);

  const dummyStyle = useAnimatedStyle(() => ({}));

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="labelMedium" style={styles.title}>
          Wallet Balance
        </Text>

        {/* Animated number rendered safely */}
        <Animated.View style={dummyStyle}>
          <Text variant="headlineMedium" style={styles.balance}>
            ₹ {displayValue}
          </Text>
        </Animated.View>

        <View style={styles.divider} />

        <Text variant="bodySmall" style={styles.subText}>
          Offline limit: ₹ 2,000
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    elevation: 4,
  },
  title: {
    opacity: 0.7,
  },
  balance: {
    marginTop: 8,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 12,
  },
  subText: {
    opacity: 0.6,
  },
});
