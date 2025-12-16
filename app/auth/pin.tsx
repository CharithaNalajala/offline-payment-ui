// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   Pressable,
//   TextInput as RNTextInput,
// } from 'react-native';
// import { Text, Button } from 'react-native-paper';
// import Animated, { FadeInDown } from 'react-native-reanimated';
// import { router } from 'expo-router';

// export default function PinScreen() {
//   const [pin, setPin] = useState('');
//   const [showPin, setShowPin] = useState(false);

//   // 🔐 Hidden input ref
//   const inputRef = useRef<RNTextInput>(null);

//   // 🔥 Auto-focus keyboard when screen opens
//   useEffect(() => {
//     setTimeout(() => {
//       inputRef.current?.focus();
//     }, 300);
//   }, []);

//   // 🔢 Handle PIN input
//   const handlePinChange = (value: string) => {
//     if (value.length <= 4) {
//       setPin(value);

//       // Optional auto-submit when 4 digits entered
//       if (value.length === 4) {
//         setTimeout(() => {
//           router.replace('/(tabs)/home');
//         }, 300);
//       }
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1 }}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//     >
//       <ScrollView
//         contentContainerStyle={styles.container}
//         keyboardShouldPersistTaps="handled"
//       >
//         <Animated.View entering={FadeInDown.duration(400)}>
//           <Text style={styles.title}>Enter Your PIN</Text>

//           {/* DOT INDICATORS */}
//           <Pressable onPress={() => inputRef.current?.focus()}>
//             <View style={styles.dotRow}>
//               {[0, 1, 2, 3].map((i) => (
//                 <View
//                   key={i}
//                   style={[
//                     styles.dot,
//                     pin.length > i && styles.dotFilled,
//                   ]}
//                 />
//               ))}
//             </View>
//           </Pressable>

//           {/* HIDDEN INPUT (CAPTURES PIN) */}
//           <RNTextInput
//             ref={inputRef}
//             value={pin}
//             onChangeText={handlePinChange}
//             keyboardType="number-pad"
//             secureTextEntry={!showPin}
//             maxLength={4}
//             style={styles.hiddenInput}
//           />

//           {/* OPTIONS */}
//           <View style={styles.options}>
//             <Text style={styles.link}>Forgot PIN?</Text>
//             <Text
//               style={styles.link}
//               onPress={() => setShowPin(!showPin)}
//             >
//               {showPin ? 'Hide PIN' : 'Show PIN'}
//             </Text>
//           </View>

//           {/* CONTINUE BUTTON (backup if auto-submit removed) */}
//           <Button
//             mode="contained"
//             style={styles.button}
//             onPress={() => router.replace('/(tabs)/home')}
//             disabled={pin.length !== 4}
//           >
//             Continue
//           </Button>
//         </Animated.View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: 24,
//     paddingTop: 80, // 🔥 BHIM-style spacing
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//     marginBottom: 32,
//     color: '#000',
//   },
//   dotRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginBottom: 24,
//   },
//   dot: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: '#999',
//     marginHorizontal: 10,
//   },
//   dotFilled: {
//     backgroundColor: '#000',
//     borderColor: '#000',
//   },
//   hiddenInput: {
//     opacity: 0, // 👈 invisible but active
//     height: 0,
//   },
//   options: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 32,
//   },
//   link: {
//     fontSize: 13,
//     color: '#1A73E8',
//     fontWeight: '600',
//   },
//   button: {
//     backgroundColor: '#1A73E8',
//   },
// });

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  TextInput as RNTextInput,
  StatusBar,
  Vibration,
} from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import Animated, { 
  FadeInDown,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { router } from 'expo-router';

export default function PinScreen() {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');

  const inputRef = useRef<RNTextInput>(null);
  const shakeAnimation = useSharedValue(0);
  const buttonScale = useSharedValue(1);

  // Auto-focus keyboard
  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 500);
  }, []);

  // Handle PIN input
  const handlePinChange = (value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits
    
    if (value.length <= 4) {
      setPin(value);
      setError('');

      // Auto-verify when 4 digits entered
      if (value.length === 4) {
        setTimeout(() => {
          handleVerify();
        }, 300);
      }
    }
  };

  const handleVerify = () => {
    // Simulate PIN verification
    // In production, verify against secure storage
    
    buttonScale.value = withSequence(
      withSpring(0.95),
      withSpring(1)
    );

    // Success - navigate to home
    setTimeout(() => {
      router.replace('/(tabs)/home');
    }, 150);
  };

  const handleError = () => {
    Vibration.vibrate(100);
    setError('Incorrect PIN. Please try again.');
    
    // Shake animation
    shakeAnimation.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
    
    setPin('');
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const dotAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeAnimation.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View 
            entering={FadeInDown.delay(100).duration(500)}
            style={styles.header}
          >
            <IconButton
              icon="arrow-left"
              size={24}
              iconColor="#000000"
              onPress={() => router.back()}
              style={styles.backButton}
            />
          </Animated.View>

          {/* Main Content */}
          <Animated.View 
            entering={FadeInDown.delay(200).duration(500)}
            style={styles.content}
          >
            {/* Icon */}
            <View style={styles.iconContainer}>
              <View style={styles.iconBg}>
                <Text style={styles.iconText}>🔐</Text>
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Set Your PIN</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Create a 4-digit PIN to secure your account
            </Text>

            {/* PIN Dots */}
            <Animated.View style={dotAnimatedStyle}>
              <Pressable 
                onPress={() => inputRef.current?.focus()}
                style={styles.dotContainer}
              >
                {[0, 1, 2, 3].map((index) => (
                  <Animated.View
                    key={index}
                    entering={ZoomIn.delay(300 + index * 100).duration(300)}
                    style={[
                      styles.dot,
                      pin.length > index && styles.dotFilled,
                    ]}
                  >
                    {pin.length > index && (
                      showPin ? (
                        <Text style={styles.pinDigit}>{pin[index]}</Text>
                      ) : (
                        <View style={styles.dotInner} />
                      )
                    )}
                  </Animated.View>
                ))}
              </Pressable>
            </Animated.View>

            {/* Error Message */}
            {error !== '' && (
              <Animated.View 
                entering={FadeInDown.duration(300)}
                style={styles.errorBox}
              >
                <IconButton
                  icon="alert-circle"
                  size={18}
                  iconColor="#D32F2F"
                  style={styles.errorIcon}
                />
                <Text style={styles.errorText}>{error}</Text>
              </Animated.View>
            )}

            {/* Hidden Input */}
            <RNTextInput
              ref={inputRef}
              value={pin}
              onChangeText={handlePinChange}
              keyboardType="number-pad"
              secureTextEntry={!showPin}
              maxLength={4}
              style={styles.hiddenInput}
              selectionColor="transparent"
            />

            {/* Options */}
            <Animated.View 
              entering={FadeInDown.delay(400).duration(500)}
              style={styles.optionsContainer}
            >
              <Pressable 
                onPress={() => setShowPin(!showPin)}
                style={styles.optionButton}
              >
                <IconButton
                  icon={showPin ? 'eye-off' : 'eye'}
                  size={20}
                  iconColor="#1976D2"
                  style={styles.optionIcon}
                />
                <Text style={styles.optionText}>
                  {showPin ? 'Hide PIN' : 'Show PIN'}
                </Text>
              </Pressable>
            </Animated.View>

            {/* Info Box */}
            <Animated.View 
              entering={FadeInDown.delay(500).duration(500)}
              style={styles.infoBox}
            >
              <IconButton
                icon="information"
                size={18}
                iconColor="#1976D2"
                style={styles.infoIcon}
              />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Keep your PIN secure</Text>
                <Text style={styles.infoText}>
                  • Don't share your PIN with anyone{'\n'}
                  • Use a unique PIN you can remember{'\n'}
                  • Avoid common patterns like 1234
                </Text>
              </View>
            </Animated.View>
          </Animated.View>

          {/* Bottom Section */}
          <Animated.View 
            entering={FadeInDown.delay(600).duration(500)}
            style={styles.bottom}
          >
            <Animated.View style={buttonAnimatedStyle}>
              <Button
                mode="contained"
                onPress={handleVerify}
                disabled={pin.length !== 4}
                style={[
                  styles.button,
                  pin.length !== 4 && styles.buttonDisabled
                ]}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              >
                Continue to PaySync
              </Button>
            </Animated.View>

            <Text style={styles.helpText}>
              Need help?{' '}
              <Text style={styles.helpLink}>Contact Support</Text>
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  backButton: {
    margin: 0,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8EAF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 40,
    textAlign: 'center',
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  dot: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotFilled: {
    borderColor: '#1976D2',
    backgroundColor: '#E3F2FD',
  },
  dotInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#1976D2',
  },
  pinDigit: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1976D2',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#D32F2F',
  },
  errorIcon: {
    margin: 0,
    marginRight: 4,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: '#C62828',
    fontWeight: '600',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    height: 0,
    width: 0,
  },
  optionsContainer: {
    marginBottom: 24,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  optionIcon: {
    margin: 0,
    marginRight: 4,
  },
  optionText: {
    fontSize: 15,
    color: '#1976D2',
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    borderLeftWidth: 3,
    borderLeftColor: '#1976D2',
  },
  infoIcon: {
    margin: 0,
    marginRight: 8,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0D47A1',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 12,
    color: '#1565C0',
    lineHeight: 18,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    width: '100%',
  },
  button: {
    backgroundColor: '#1976D2',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#1976D2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#E0E0E0',
    elevation: 0,
    shadowOpacity: 0,
  },
  buttonContent: {
    paddingVertical: 10,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  helpText: {
    fontSize: 13,
    color: '#9E9E9E',
    textAlign: 'center',
    marginTop: 16,
  },
  helpLink: {
    color: '#1976D2',
    fontWeight: '600',
  },
});
