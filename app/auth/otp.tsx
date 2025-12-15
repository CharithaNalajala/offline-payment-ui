import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput as RNTextInput,
  StatusBar,
  Pressable,
} from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import Animated, { 
  FadeIn, 
  FadeInDown,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { router } from 'expo-router';

const OTP_LENGTH = 6;

export default function OTPScreen() {
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState(36);
  const [isResending, setIsResending] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const inputs = useRef<RNTextInput[]>([]);
  const buttonScale = useSharedValue(1);

  // Timer countdown
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Auto-focus first input
  useEffect(() => {
    setTimeout(() => {
      inputs.current[0]?.focus();
    }, 600);
  }, []);

  const handleChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance to next input
    if (value && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (value && index === OTP_LENGTH - 1 && newOtp.every(digit => digit !== '')) {
      setTimeout(() => {
        handleVerify();
      }, 300);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setIsResending(true);
    setOtp(Array(OTP_LENGTH).fill(''));
    setTimer(36);
    
    setTimeout(() => {
      setIsResending(false);
      inputs.current[0]?.focus();
    }, 1000);
  };

  const handleVerify = () => {
    buttonScale.value = withSequence(
      withSpring(0.95),
      withSpring(1)
    );
    
    setTimeout(() => {
      router.push('/auth/pin');
    }, 150);
  };

  const isOtpComplete = otp.every(digit => digit !== '');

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
                <Text style={styles.iconText}>✉️</Text>
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Verify OTP</Text>

            {/* Phone Number */}
            <View style={styles.phoneContainer}>
              <Text style={styles.subtitle}>
                Code sent to{' '}
                <Text style={styles.phoneNumber}>+91 9XXXXXXXXX</Text>
              </Text>
              <Pressable onPress={() => router.back()}>
                <Text style={styles.changeLink}>Change</Text>
              </Pressable>
            </View>

            {/* OTP Input Boxes */}
            <Animated.View 
              entering={ZoomIn.delay(300).duration(400)}
              style={styles.otpContainer}
            >
              {otp.map((digit, index) => (
                <View
                  key={index}
                  style={[
                    styles.otpBox,
                    focusedIndex === index && styles.otpBoxFocused,
                    digit !== '' && styles.otpBoxFilled,
                  ]}
                >
                  <RNTextInput
                    ref={(ref) => {
                      if (ref) inputs.current[index] = ref;
                    }}
                    style={[
                      styles.otpInput,
                      digit !== '' && styles.otpInputFilled,
                    ]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(v) => handleChange(v, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    onFocus={() => setFocusedIndex(index)}
                    selectionColor="#1976D2"
                  />
                </View>
              ))}
            </Animated.View>

            {/* Timer / Resend */}
            <Animated.View 
              entering={FadeIn.delay(400).duration(500)}
              style={styles.timerContainer}
            >
              {timer > 0 ? (
                <View style={styles.timerBox}>
                  <IconButton
                    icon="clock-outline"
                    size={16}
                    iconColor="#666666"
                    style={styles.timerIcon}
                  />
                  <Text style={styles.timerText}>
                    Auto-reading OTP... {timer}s
                  </Text>
                </View>
              ) : (
                <View style={styles.resendContainer}>
                  <Text style={styles.resendText}>Didn't receive the code?</Text>
                  <Pressable 
                    onPress={handleResend}
                    disabled={isResending}
                  >
                    <Text style={[
                      styles.resendLink,
                      isResending && styles.resendLinkDisabled
                    ]}>
                      {isResending ? 'Sending...' : 'Resend OTP'}
                    </Text>
                  </Pressable>
                </View>
              )}
            </Animated.View>

            {/* Help Text */}
            <Animated.View 
              entering={FadeInDown.delay(500).duration(500)}
              style={styles.helpBox}
            >
              <IconButton
                icon="shield-check"
                size={18}
                iconColor="#4CAF50"
                style={styles.helpIcon}
              />
              <Text style={styles.helpText}>
                OTP is valid for 10 minutes and can only be used once
              </Text>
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
                disabled={!isOtpComplete}
                style={[
                  styles.button,
                  !isOtpComplete && styles.buttonDisabled
                ]}
                contentStyle={styles.buttonContent}
                labelStyle={styles.buttonLabel}
              >
                Verify & Continue
              </Button>
            </Animated.View>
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
    backgroundColor: '#E8F5E9',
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
    marginBottom: 12,
    textAlign: 'center',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
  },
  phoneNumber: {
    fontWeight: '600',
    color: '#000000',
  },
  changeLink: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
    marginLeft: 12,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpBox: {
    width: 48,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpBoxFocused: {
    borderColor: '#1976D2',
    backgroundColor: '#FFFFFF',
  },
  otpBoxFilled: {
    borderColor: '#1976D2',
    backgroundColor: '#E3F2FD',
  },
  otpInput: {
    width: '100%',
    height: '100%',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    color: '#666666',
  },
  otpInputFilled: {
    color: '#1976D2',
    fontWeight: '700',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  timerIcon: {
    margin: 0,
    marginRight: 4,
  },
  timerText: {
    fontSize: 13,
    color: '#E65100',
    fontWeight: '600',
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 6,
  },
  resendLink: {
    fontSize: 15,
    color: '#1976D2',
    fontWeight: '700',
  },
  resendLinkDisabled: {
    color: '#BDBDBD',
  },
  helpBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F1F8E9',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#4CAF50',
  },
  helpIcon: {
    margin: 0,
    marginRight: 4,
  },
  helpText: {
    flex: 1,
    fontSize: 12,
    color: '#558B2F',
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
});