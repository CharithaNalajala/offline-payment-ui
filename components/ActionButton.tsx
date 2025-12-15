import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

type Props = {
  icon: string;
  label: string;
  onPress?: () => void;
};

export default function ActionButton({ icon, label, onPress }: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <Card
        style={styles.card}
        onPress={onPress}
        onPressIn={() => (scale.value = withSpring(0.96))}
        onPressOut={() => (scale.value = withSpring(1))}
      >
        <Card.Content style={styles.content}>
          <MaterialCommunityIcons
            name={icon}
            size={32}
            color="#1A73E8"
          />
          <Text style={styles.label}>{label}</Text>
        </Card.Content>
      </Card>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    marginHorizontal: 8,
  },
  card: {
    borderRadius: 16,
    elevation: 3,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
  },
});
