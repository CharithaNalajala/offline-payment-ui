import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import BalanceCard from '../../components/BalanceCard';
import ActionButton from '../../components/ActionButton';
import TransactionItem from '../../components/TransactionItem';

export default function HomeScreen() {
  const router = useRouter();

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    translateY.value = withTiming(0, { duration: 400 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.ScrollView style={[styles.container, animatedStyle]}>
      {/* Balance */}
      <BalanceCard />

      {/* Actions (UPI-style grid) */}
      <View style={styles.actionsGrid}>
        <ActionButton
          icon="qrcode-scan"
          label="Scan & Pay"
          onPress={() => router.push('/scan')}
        />

        <ActionButton
          icon="cash-plus"
          label="Receive"
        />

        <ActionButton
          icon="sync"
          label="Sync"
          onPress={() => router.push('/sync')}
        />
      </View>

      {/* Recent Transactions */}
      <Text style={styles.sectionTitle}>Recent Transactions</Text>

      <TransactionItem
        name="Coffee Shop"
        amount="150"
        status="success"
      />
      <TransactionItem
        name="Local Store"
        amount="320"
        status="pending"
      />
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // 👇 KEY FIX IS HERE
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    marginHorizontal: 16,
  },

  sectionTitle: {
    marginTop: 24,
    marginLeft: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
});
