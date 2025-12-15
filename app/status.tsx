import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function PaymentStatusScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../assets/lottie/success.json')}
        autoPlay
        loop={false}
        style={styles.lottie}
      />

      <Text variant="headlineSmall" style={styles.title}>
        Payment Successful
      </Text>

      <Text style={styles.subtitle}>
        Offline payment recorded.
      </Text>

      <Text style={styles.note}>
        It will be settled automatically when internet is available.
      </Text>

      <Button
        mode="contained"
        style={styles.button}
        onPress={() => router.replace('/(tabs)/home')}
      >
        Done
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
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
  },
  note: {
    marginTop: 4,
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
  },
  button: {
    marginTop: 32,
    width: '100%',
    borderRadius: 12,
  },
});
