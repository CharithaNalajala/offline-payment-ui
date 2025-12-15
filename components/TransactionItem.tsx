import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props = {
  name: string;
  amount: string;
  status: 'pending' | 'success';
};

export default function TransactionItem({
  name,
  amount,
  status,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <MaterialCommunityIcons
          name={status === 'success' ? 'check-circle' : 'clock-outline'}
          size={28}
          color={status === 'success' ? '#34A853' : '#FBBC05'}
        />
        <View style={styles.textGroup}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.status}>
            {status === 'success' ? 'Completed' : 'Pending'}
          </Text>
        </View>
      </View>

      <Text style={styles.amount}>₹ {amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textGroup: {
    marginLeft: 12,
  },
  name: {
    fontWeight: '600',
  },
  status: {
    fontSize: 12,
    opacity: 0.6,
  },
  amount: {
    fontWeight: '600',
  },
});
