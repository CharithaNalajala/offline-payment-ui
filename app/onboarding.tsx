import { router } from 'expo-router';
import LottieView from 'lottie-react-native';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, View, StatusBar, Pressable } from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { Button, Text } from 'react-native-paper';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  interpolate,
  Extrapolate,
  runOnJS,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const SCREENS = [
  {
    title: 'Pay, Request & Scan',
    description:
      'Make instant payments, request money, and scan QR codes for quick transactions anytime, anywhere.',
    animation: require('../assets/lottie/upi.json'),
    icon: '⚡',
  },
  {
    title: 'Pay Without Internet',
    description:
      'Make seamless payments even when offline. Transactions automatically sync when youre back online.',
    animation: require('../assets/lottie/offline.json'),
    icon: '📡',
  },
  {
    title: 'Bank-Grade Security',
    description:
      'Your money and data are protected with military-grade encryption. Every transaction is secure.',
    animation: require('../assets/lottie/security.json'),
    icon: '🔒',
  },
];

export default function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const translateX = useSharedValue(0);
  const scale = useSharedValue(1);
  const contentOpacity = useSharedValue(1);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value },
    ],
  }));

  const animatedContentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const handleGestureEvent = (event: any) => {
    translateX.value = event.nativeEvent.translationX;
    
    // Slight scale down while dragging
    const dragScale = interpolate(
      Math.abs(event.nativeEvent.translationX),
      [0, width / 2],
      [1, 0.96],
      Extrapolate.CLAMP
    );
    scale.value = dragScale;
  };

  const changeScreen = (newIndex: number) => {
    setIndex(newIndex);
  };

  const handleGestureEnd = (event: any) => {
    const threshold = 70;
    
    if (event.nativeEvent.translationX < -threshold && index < SCREENS.length - 1) {
      // Swipe left - next screen
      contentOpacity.value = withTiming(0, { duration: 150 });
      translateX.value = withTiming(-width, { duration: 250 }, () => {
        runOnJS(changeScreen)(index + 1);
        translateX.value = width;
        contentOpacity.value = withTiming(1, { duration: 250 });
        translateX.value = withSpring(0, { damping: 20, stiffness: 120 });
      });
    } else if (event.nativeEvent.translationX > threshold && index > 0) {
      // Swipe right - previous screen
      contentOpacity.value = withTiming(0, { duration: 150 });
      translateX.value = withTiming(width, { duration: 250 }, () => {
        runOnJS(changeScreen)(index - 1);
        translateX.value = -width;
        contentOpacity.value = withTiming(1, { duration: 250 });
        translateX.value = withSpring(0, { damping: 20, stiffness: 120 });
      });
    } else {
      // Return to center
      translateX.value = withSpring(0, { damping: 20, stiffness: 150 });
    }
    
    scale.value = withSpring(1);
  };

  const handleNext = () => {
    if (index < SCREENS.length - 1) {
      contentOpacity.value = withTiming(0, { duration: 150 });
      translateX.value = withTiming(-width, { duration: 250 }, () => {
        runOnJS(changeScreen)(index + 1);
        translateX.value = width;
        contentOpacity.value = withTiming(1, { duration: 250 });
        translateX.value = withSpring(0, { damping: 20, stiffness: 120 });
      });
    }
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D47A1" />
      <View style={styles.container}>
        {/* Header with Logo and Skip */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoText}>PaySync</Text>
            </View>
          </View>
          
          <Pressable 
            onPress={() => router.replace('/auth/phone')}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <PanGestureHandler
            onGestureEvent={handleGestureEvent}
            onEnded={handleGestureEnd}
          >
            <Animated.View style={[styles.cardContainer, animatedCardStyle]}>
              <Animated.View style={[styles.card, animatedContentStyle]}>
                {/* Icon Badge */}
                <View style={styles.iconBadge}>
                  <Text style={styles.iconText}>{SCREENS[index].icon}</Text>
                </View>

                {/* Lottie Animation */}
                <View style={styles.animationContainer}>
                  <LottieView
                    key={index}
                    source={SCREENS[index].animation}
                    autoPlay
                    loop
                    style={styles.lottie}
                  />
                </View>

                {/* Content */}
                <View style={styles.contentSection}>
                  <Text style={styles.title}>{SCREENS[index].title}</Text>
                  <Text style={styles.description}>
                    {SCREENS[index].description}
                  </Text>
                </View>
              </Animated.View>
            </Animated.View>
          </PanGestureHandler>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* Dot Indicators */}
          <View style={styles.dotsContainer}>
            {SCREENS.map((_, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.dot,
                  i === index && styles.activeDot,
                ]}
              />
            ))}
          </View>

          {/* Action Button */}
          <View style={styles.buttonWrapper}>
            {index === SCREENS.length - 1 ? (
              <Button
                mode="contained"
                onPress={() => router.replace('/auth/phone')}
                style={styles.primaryButton}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
                icon="arrow-right"
              >
                Get Started
              </Button>
            ) : (
              <Button
                mode="contained"
                onPress={handleNext}
                style={styles.nextButton}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
                icon="arrow-right"
              >
                Next
              </Button>
            )}
          </View>

          {/* Swipe Indicator (only on first screen) */}
          {index === 0 && (
            <Animated.View 
              entering={FadeIn.delay(800).duration(500)}
              exiting={FadeOut.duration(300)}
              style={styles.swipeHint}
            >
              <Text style={styles.swipeText}>← Swipe to explore →</Text>
            </Animated.View>
          )}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50, // Moved down from top
    paddingBottom: 20,
  },
  logoContainer: {
    flex: 1,
  },
  logoBadge: {
    alignSelf: 'flex-start',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  skipText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContainer: {
    width: width - 40,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  iconBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconText: {
    fontSize: 32,
  },
  animationContainer: {
    width: '100%',
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  lottie: {
    width: 220,
    height: 220,
  },
  contentSection: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  description: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 23,
    letterSpacing: 0.2,
    paddingHorizontal: 8,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 28,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 6,
  },
  activeDot: {
    width: 28,
    backgroundColor: '#FFFFFF',
  },
  buttonWrapper: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  nextButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  buttonContent: {
    paddingVertical: 10,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: '#0D47A1',
  },
  swipeHint: {
    alignItems: 'center',
    marginTop: 16,
  },
  swipeText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
});