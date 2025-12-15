import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { useRouter } from 'expo-router';

export default function SyncStatusScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Sync Animation */}
      <LottieView
        source={require('../assets/lottie/sync.json')}
        autoPlay
        loop
        style={styles.lottie}
      />

      <Text variant="headlineSmall" style={styles.title}>
        Syncing Offline Payments
      </Text>

      <Text style={styles.subtitle}>
        Pending transactions will be settled automatically.
      </Text>

      {/* Pending Transactions */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Pending Offline Payments</Text>

          <Text style={styles.item}>• Local Store – ₹320</Text>
          <Text style={styles.item}>• Bus Ticket – ₹45</Text>

          <Text style={styles.syncTime}>
            Last synced: Today, 10:45 AM
          </Text>
        </Card.Content>
      </Card>

      {/* Sync Button */}
      <Button
        mode="contained"
        style={styles.button}
        onPress={() => router.replace('/(tabs)/home')}
      >
        Sync Now
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  lottie: {
    width: 180,
    height: 180,
  },
  title: {
    marginTop: 16,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    marginTop: 24,
    borderRadius: 16,
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  item: {
    marginVertical: 2,
  },
  syncTime: {
    marginTop: 12,
    fontSize: 12,
    opacity: 0.6,
  },
  button: {
    marginTop: 32,
    width: '100%',
    borderRadius: 12,
  },
});
