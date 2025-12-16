// import React from 'react';
// import {
//   View,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { Text, TextInput, Button } from 'react-native-paper';
// import Animated, { FadeInDown } from 'react-native-reanimated';
// import { router } from 'expo-router';

// export default function PhoneScreen() {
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
//           <Text style={styles.title}>Enter Your Mobile Number</Text>

//           <Text style={styles.subtitle}>
//             Please enter the mobile number linked to your bank account
//             to continue using PaySync.
//           </Text>

//           <TextInput
//             mode="outlined"
//             placeholder="Mobile Number"
//             keyboardType="number-pad"
//             maxLength={10}
//             left={<TextInput.Affix text="+91" />}
//             style={styles.input}
//             outlineColor="#D0D0D0"
//             activeOutlineColor="#1A73E8"
//           />

//           <Button
//             mode="contained"
//             style={styles.button}
//             onPress={() => router.push('/auth/otp')}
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
//     marginBottom: 8,
//     color: '#000',
//   },
//   subtitle: {
//     fontSize: 13,
//     color: '#555',
//     marginBottom: 32,
//   },
//   input: {
//     marginBottom: 24,
//   },
//   button: {
//     backgroundColor: '#1A73E8',
//   },
// });


import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Pressable,
} from 'react-native';
import { Text, TextInput, Button, IconButton } from 'react-native-paper';
import Animated, { 
  FadeInDown, 
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { router } from 'expo-router';

export default function PhoneScreen() {
  const [phone, setPhone] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<any>(null);
  
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    // Auto-focus input after animation
    setTimeout(() => {
      inputRef.current?.focus();
    }, 600);
  }, []);

  const isValid = phone.length === 10;

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleButtonPress = () => {
    if (isValid) {
      buttonScale.value = withSpring(0.95, {}, () => {
        buttonScale.value = withSpring(1);
      });
      setTimeout(() => {
        router.push('/auth/otp');
      }, 150);
    }
  };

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
                <Text style={styles.iconText}>📱</Text>
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Enter Mobile Number</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              We'll send you a verification code on this number
            </Text>

            {/* Input Section */}
            <View style={styles.inputSection}>
              <View style={[
                styles.inputContainer,
                isFocused && styles.inputContainerFocused,
              ]}>
                <View style={styles.prefixContainer}>
                  <Text style={styles.prefix}>🇮🇳 +91</Text>
                  <View style={styles.divider} />
                </View>
                
                <TextInput
                  ref={inputRef}
                  value={phone}
                  onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, ''))}
                  placeholder="Mobile Number"
                  keyboardType="number-pad"
                  maxLength={10}
                  style={styles.input}
                  mode="flat"
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholderTextColor="#9E9E9E"
                  selectionColor="#1976D2"
                />
                
                {phone.length > 0 && (
                  <Pressable onPress={() => setPhone('')}>
                    <IconButton
                      icon="close-circle"
                      size={20}
                      iconColor="#9E9E9E"
                    />
                  </Pressable>
                )}
              </View>

              {/* Character Counter */}
              {phone.length > 0 && (
                <Animated.View entering={FadeIn.duration(200)}>
                  <Text style={[
                    styles.counter,
                    phone.length === 10 && styles.counterValid
                  ]}>
                    {phone.length}/10
                  </Text>
                </Animated.View>
              )}
            </View>

            {/* Info Box */}
            <Animated.View 
              entering={FadeInDown.delay(300).duration(500)}
              style={styles.infoBox}
            >
              <IconButton
                icon="information"
                size={18}
                iconColor="#1976D2"
                style={styles.infoIcon}
              />
              <Text style={styles.infoText}>
                Make sure this number is linked to your bank account for UPI transactions
              </Text>
            </Animated.View>
          </Animated.View>

          {/* Bottom Section */}
          <Animated.View 
            entering={FadeInDown.delay(400).duration(500)}
            style={styles.bottom}
          >
            <Animated.View style={buttonAnimatedStyle}>
              <Button
                mode="contained"
                onPress={handleButtonPress}
                disabled={!isValid}
                style={[
                  styles.button,
                  !isValid && styles.buttonDisabled
                ]}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              >
                Continue
              </Button>
            </Animated.View>

            {/* Terms */}
            <Text style={styles.terms}>
              By continuing, you agree to our{' '}
              <Text style={styles.link}>Terms of Service</Text> and{' '}
              <Text style={styles.link}>Privacy Policy</Text>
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
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3F2FD',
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
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 20,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#F5F5F5',
    paddingLeft: 16,
    height: 56,
  },
  inputContainerFocused: {
    borderColor: '#1976D2',
    backgroundColor: '#FFFFFF',
  },
  prefixContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefix: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    backgroundColor: 'transparent',
    height: 56,
  },
  counter: {
    fontSize: 12,
    color: '#9E9E9E',
    textAlign: 'right',
    marginTop: 6,
    marginRight: 4,
  },
  counterValid: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#1976D2',
  },
  infoIcon: {
    margin: 0,
    marginRight: 4,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#0D47A1',
    lineHeight: 18,
    paddingTop: 8,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 32,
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
  terms: {
    fontSize: 12,
    color: '#9E9E9E',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
  link: {
    color: '#1976D2',
    fontWeight: '600',
  },
});