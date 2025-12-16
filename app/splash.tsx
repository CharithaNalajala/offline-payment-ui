// import React, { useEffect } from 'react';
// import { View, StyleSheet } from 'react-native';
// import { Text } from 'react-native-paper';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
//   withDelay,
// } from 'react-native-reanimated';
// import LottieView from 'lottie-react-native';
// import { router } from 'expo-router';

// export default function SplashScreen() {
//   const titleOpacity = useSharedValue(0);
//   const titleScale = useSharedValue(0.9);
//   const taglineOpacity = useSharedValue(0);

//   useEffect(() => {
//     titleOpacity.value = withTiming(1, { duration: 600 });
//     titleScale.value = withTiming(1, { duration: 600 });

//     taglineOpacity.value = withDelay(
//       400,
//       withTiming(1, { duration: 500 })
//     );

//     const timer = setTimeout(() => {
//       router.replace('/onboarding');
//     }, 2200);

//     return () => clearTimeout(timer);
//   }, []);

//   const titleStyle = useAnimatedStyle(() => ({
//     opacity: titleOpacity.value,
//     transform: [{ scale: titleScale.value }],
//   }));

//   const taglineStyle = useAnimatedStyle(() => ({
//     opacity: taglineOpacity.value,
//   }));

//   return (
//     <View style={styles.container}>
//       {/* LOGO ANIMATION */}
//       <LottieView
//         source={require('../assets/lottie/splash.json')}
//         autoPlay
//         loop={false}
//         style={styles.logo}
//       />

//       {/* APP NAME */}
//       <Animated.Text style={[styles.title, titleStyle]}>
//         PaySync
//       </Animated.Text>

//       {/* TAGLINE */}
//       <Animated.Text style={[styles.tagline, taglineStyle]}>
//         Pay anywhere. Sync anytime.
//       </Animated.Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1A73E8', // Blue theme
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logo: {
//     width: 140,
//     height: 140,
//     marginBottom: 16,
//   },
//   title: {
//     fontSize: 36,
//     fontWeight: '800',
//     color: '#FFFFFF',
//     letterSpacing: 1,
//   },
//   tagline: {
//     marginTop: 6,
//     fontSize: 14,
//     color: '#E8F0FE',
//   },
// });


import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function SplashScreen() {
  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(20);
  const taglineOpacity = useSharedValue(0);
  const taglineTranslateY = useSharedValue(10);
  const shimmerOpacity = useSharedValue(0);

  useEffect(() => {
    // Logo animation - smooth bounce in
    logoOpacity.value = withTiming(1, { duration: 400 });
    logoScale.value = withSpring(1, {
      damping: 10,
      stiffness: 100,
    });

    // Title animation - slide up fade in
    titleOpacity.value = withDelay(
      300,
      withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) })
    );
    titleTranslateY.value = withDelay(
      300,
      withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) })
    );

    // Tagline animation - slide up fade in
    taglineOpacity.value = withDelay(
      500,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) })
    );
    taglineTranslateY.value = withDelay(
      500,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) })
    );

    // Shimmer effect
    shimmerOpacity.value = withDelay(
      800,
      withSequence(
        withTiming(0.6, { duration: 400 }),
        withTiming(0, { duration: 400 })
      )
    );

    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineTranslateY.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmerOpacity.value,
  }));

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D47A1" />
      <LinearGradient
        colors={['#0D47A1', '#1565C0', '#1976D2']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Background Pattern */}
        <View style={styles.backgroundPattern}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
          <View style={[styles.circle, styles.circle3]} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Logo Container with Shadow */}
          <Animated.View style={[styles.logoContainer, logoStyle]}>
            <View style={styles.logoShadow} />
            <LottieView
              source={require('../assets/lottie/splash.json')}
              autoPlay
              loop={false}
              style={styles.logo}
            />
          </Animated.View>

          {/* App Name with Shimmer */}
          <Animated.View style={titleStyle}>
            <Text style={styles.title}>PaySync</Text>
            <Animated.View style={[styles.shimmer, shimmerStyle]} />
          </Animated.View>

          {/* Tagline */}
          <Animated.View style={taglineStyle}>
            <Text style={styles.tagline}>Pay anywhere. Sync anytime.</Text>
          </Animated.View>

          {/* Version Badge */}
          <Animated.View style={[styles.badge, taglineStyle]}>
            <Text style={styles.badgeText}>SECURE • FAST • RELIABLE</Text>
          </Animated.View>
        </View>

        {/* Footer */}
        <Animated.View style={[styles.footer, taglineStyle]}>
          <View style={styles.securityBadge}>
            <Text style={styles.securityText}>🔒 Bank-grade Security</Text>
          </View>
          <Text style={styles.footerText}>Powered by UPI</Text>
        </Animated.View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1',
  },
  backgroundPattern: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    borderRadius: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  circle1: {
    width: 300,
    height: 300,
    top: -150,
    right: -100,
  },
  circle2: {
    width: 200,
    height: 200,
    bottom: -50,
    left: -50,
  },
  circle3: {
    width: 150,
    height: 150,
    top: '40%',
    left: -75,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 24,
    position: 'relative',
  },
  logoShadow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    top: 10,
    left: -10,
    right: -10,
    bottom: -10,
    zIndex: -1,
  },
  logo: {
    width: 160,
    height: 160,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
  },
  tagline: {
    marginTop: 12,
    fontSize: 15,
    color: '#E3F2FD',
    letterSpacing: 0.5,
    textAlign: 'center',
    fontWeight: '500',
  },
  badge: {
    marginTop: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  badgeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  securityText: {
    fontSize: 13,
    color: '#E3F2FD',
    fontWeight: '600',
  },
  footerText: {
    fontSize: 12,
    color: '#BBDEFB',
    fontWeight: '500',
  },
});