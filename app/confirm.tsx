import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useLocalSearchParams, router } from 'expo-router';

export default function ConfirmScreen() {
  const { amount, merchant } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text variant="titleLarge">Pay ₹{amount}</Text>
      <Text variant="bodyMedium">To {merchant}</Text>

      <Button
        mode="contained"
        style={{ marginTop: 24 }}
        onPress={() => router.replace('/status')}
      >
        Confirm Payment
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
});
