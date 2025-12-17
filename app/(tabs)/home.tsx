// import React, { useEffect } from 'react';
// import { View, StyleSheet } from 'react-native';
// import { Text } from 'react-native-paper';
// import { useRouter } from 'expo-router';

// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
// } from 'react-native-reanimated';

// import BalanceCard from '../../components/BalanceCard';
// import ActionButton from '../../components/ActionButton';
// import TransactionItem from '../../components/TransactionItem';

// export default function HomeScreen() {
//   const router = useRouter();

//   const opacity = useSharedValue(0);
//   const translateY = useSharedValue(12);

//   useEffect(() => {
//     opacity.value = withTiming(1, { duration: 400 });
//     translateY.value = withTiming(0, { duration: 400 });
//   }, []);

//   const animatedStyle = useAnimatedStyle(() => ({
//     opacity: opacity.value,
//     transform: [{ translateY: translateY.value }],
//   }));

//   return (
//     <Animated.ScrollView style={[styles.container, animatedStyle]}>
//       {/* Balance */}
//       <BalanceCard />

//       {/* Actions (UPI-style grid) */}
//       <View style={styles.actionsGrid}>
//         <ActionButton
//           icon="qrcode-scan"
//           label="Scan & Pay"
//           onPress={() => router.push('/scan')}
//         />

//         <ActionButton
//           icon="cash-plus"
//           label="Receive"
//         />

//         <ActionButton
//           icon="sync"
//           label="Sync"
//           onPress={() => router.push('/sync')}
//         />
//       </View>

//       {/* Recent Transactions */}
//       <Text style={styles.sectionTitle}>Recent Transactions</Text>

//       <TransactionItem
//         name="Coffee Shop"
//         amount="150"
//         status="success"
//       />
//       <TransactionItem
//         name="Local Store"
//         amount="320"
//         status="pending"
//       />
//     </Animated.ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F7FA',
//   },

//   // 👇 KEY FIX IS HERE
//   actionsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 16,
//     marginHorizontal: 16,
//   },

//   sectionTitle: {
//     marginTop: 24,
//     marginLeft: 16,
//     marginBottom: 8,
//     fontWeight: '600',
//   },
// });


// import React, { useEffect } from 'react';
// import {
//   View,
//   StyleSheet,
//   SafeAreaView,
//   ScrollView,
//   Pressable,
//   useColorScheme,
// } from 'react-native';
// import { Text } from 'react-native-paper';
// import { useRouter } from 'expo-router';
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
// } from 'react-native-reanimated';

// import BalanceCard from '../../components/BalanceCard';
// import TransactionItem from '../../components/TransactionItem';

// export default function HomeScreen() {
//   const router = useRouter();
//   const scheme = useColorScheme();
//   const isDark = scheme === 'dark';

//   const opacity = useSharedValue(0);
//   const translateY = useSharedValue(12);

//   useEffect(() => {
//     opacity.value = withTiming(1, { duration: 400 });
//     translateY.value = withTiming(0, { duration: 400 });
//   }, []);

//   const animatedStyle = useAnimatedStyle(() => ({
//     opacity: opacity.value,
//     transform: [{ translateY: translateY.value }],
//   }));

//   return (
//     <SafeAreaView
//       style={[
//         styles.safe,
//         { backgroundColor: isDark ? '#000000' : '#F5F7FA' },
//       ]}
//     >
//       {/* HEADER */}
//       <View style={styles.header}>
//         <View style={styles.profileRow}>
//           <View style={styles.avatar}>
//             <Text style={styles.avatarText}>NC</Text>
//           </View>
//           <Text style={[styles.name, { color: isDark ? '#FFF' : '#000' }]}>
//             Charitha
//           </Text>
//         </View>

//         <Pressable>
//           <MaterialCommunityIcons
//             name="bell-outline"
//             size={26}
//             color={isDark ? '#FFF' : '#000'}
//           />
//         </Pressable>
//       </View>

//       {/* MAIN CONTENT */}
//       <Animated.ScrollView
//         style={[animatedStyle]}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 160 }}
//       >
//         <BalanceCard />

//         <Text
//           style={[
//             styles.sectionTitle,
//             { color: isDark ? '#FFF' : '#000' },
//           ]}
//         >
//           Recent Transactions
//         </Text>

//         <TransactionItem name="Coffee Shop" amount="150" status="success" />
//         <TransactionItem name="Local Store" amount="320" status="pending" />
//       </Animated.ScrollView>

//       {/* CURVED BOTTOM DOCK */}
//       <View
//         style={[
//           styles.bottomDock,
//           { backgroundColor: isDark ? '#0F172A' : '#FFFFFF' },
//         ]}
//       >
//         {/* CURVE BACKGROUND */}
//         <View
//           style={[
//             styles.curve,
//             { backgroundColor: isDark ? '#0F172A' : '#FFFFFF' },
//           ]}
//         />

//         {/* LEFT : HOME */}
//         <Pressable
//           style={styles.sideAction}
//           onPress={() => router.replace('/(tabs)/home')}
//         >
//           <MaterialCommunityIcons
//             name="home-outline"
//             size={24}
//             color={isDark ? '#BBB' : '#555'}
//           />
//           <Text style={styles.sideText}>Home</Text>
//         </Pressable>

//         {/* CENTER : SCAN & PAY */}
//         <Pressable
//           style={styles.scanFab}
//           onPress={() => router.push('/scan')}
//         >
//           <MaterialCommunityIcons
//             name="qrcode-scan"
//             size={30}
//             color="#FFFFFF"
//           />
//           <Text style={styles.scanText}>Scan</Text>
//         </Pressable>

//         {/* RIGHT : HISTORY */}
//         <Pressable
//           style={styles.sideAction}
//           onPress={() => router.push('/history')}
//         >
//           <MaterialCommunityIcons
//             name="history"
//             size={24}
//             color={isDark ? '#BBB' : '#555'}
//           />
//           <Text style={styles.sideText}>History</Text>
//         </Pressable>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//   },

//   /* HEADER */
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//   },
//   profileRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: '#E0E0E0',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   avatarText: {
//     fontWeight: '700',
//     color: '#000',
//   },
//   name: {
//     fontSize: 16,
//     fontWeight: '600',
//   },

//   /* CONTENT */
//   sectionTitle: {
//     marginTop: 24,
//     marginLeft: 16,
//     marginBottom: 8,
//     fontWeight: '600',
//   },

//   /* BOTTOM DOCK */
//   bottomDock: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     height: 90,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     elevation: 20,
//   },

//   curve: {
//     position: 'absolute',
//     top: -30,
//     width: '100%',
//     height: 60,
//     borderTopLeftRadius: 32,
//     borderTopRightRadius: 32,
//   },

//   sideAction: {
//     alignItems: 'center',
//     width: 80,
//   },

//   sideText: {
//     fontSize: 12,
//     marginTop: 2,
//     color: '#777',
//   },

//   /* SCAN BUTTON */
//   scanFab: {
//     width: 72,
//     height: 72,
//     borderRadius: 36,
//     backgroundColor: '#1976D2',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: -36,
//     elevation: 10,
//   },

//   scanText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     marginTop: 2,
//     fontWeight: '600',
//   },
// });
import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  useColorScheme,
  Platform,
} from 'react-native';
import { Text, IconButton, Avatar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Dynamic theme colors
  const theme = {
    background: isDark ? '#0A0E27' : '#F8F9FD',
    cardBg: isDark ? '#1A1F3A' : '#FFFFFF',
    primaryGradient: isDark ? ['#1565C0', '#0D47A1'] : ['#1976D2', '#1565C0'],
    text: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#B0BEC5' : '#666666',
    textMuted: isDark ? '#78909C' : '#9E9E9E',
    border: isDark ? '#263238' : '#E0E0E0',
    cardShadow: isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(0, 0, 0, 0.08)',
    scanButtonBg: isDark ? ['#1565C0', '#0D47A1'] : ['#1976D2', '#0D47A1'],
    popularBadge: isDark ? '#FF6F00' : '#FF9800',
  };

  const paymentOptions = [
    { icon: 'cellphone', label: 'To mobile', route: '/send-mobile' },
    { icon: 'bank', label: 'To bank/\nUPI/Self', route: '/send-bank' },
    { icon: 'credit-card-check', label: 'Approve\nto Pay', route: '/approve' },
    { icon: 'qrcode-scan', label: 'UPI\nCircle', route: '/upi-circle', popular: true },
    { icon: 'file-document', label: 'Bills &\nrecharges', route: '/bills' },
    { icon: 'cellphone-wireless', label: 'Mobile\nPrepaid', route: '/prepaid' },
    { icon: 'cash-multiple', label: 'IPO/\nAutopay', route: '/ipo' },
    { icon: 'chart-line', label: 'Spend\nAnalytics', route: '/analytics' },
  ];

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* Header */}
        <Animated.View
          entering={FadeInDown.duration(500)}
          style={[styles.header, { backgroundColor: theme.cardBg, borderBottomColor: theme.border }]}
        >
          <View style={styles.headerContent}>
            <Pressable onPress={() => router.push('/profile')}>
              <Avatar.Text
                size={44}
                label="NC"
                style={[styles.avatar, { backgroundColor: theme.primaryGradient[0] }]}
                labelStyle={styles.avatarLabel}
              />
            </Pressable>
            
            <View style={styles.headerCenter}>
              <Text style={[styles.userName, { color: theme.text }]}>Nalajala Charitha</Text>
            </View>

            <Pressable onPress={() => router.push('/notifications')}>
              <View style={styles.notificationButton}>
                <IconButton
                  icon="bell-outline"
                  size={24}
                  iconColor={theme.text}
                  style={styles.iconButton}
                />
                <View style={[styles.badge, { backgroundColor: theme.popularBadge }]} />
              </View>
            </Pressable>
          </View>
        </Animated.View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Bank Account Card - Static */}
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <View style={[styles.bankCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
              <View style={styles.bankInfo}>
                <Avatar.Icon
                  size={40}
                  icon="bank"
                  style={[styles.bankIcon, { backgroundColor: isDark ? '#263238' : '#E3F2FD' }]}
                  color={theme.primaryGradient[0]}
                />
                <View style={styles.bankDetails}>
                  <Text style={[styles.bankName, { color: theme.text }]}>Bank Account</Text>
                  <Text style={[styles.accountNumber, { color: theme.textSecondary }]}>
                    XX8215 • Bank account
                  </Text>
                </View>
              </View>
              <Pressable style={styles.checkBalance} onPress={() => router.push('/check-balance')}>
                <Text style={[styles.checkBalanceText, { color: theme.primaryGradient[0] }]}>
                  Check{'\n'}Balance
                </Text>
                <IconButton
                  icon="arrow-right"
                  size={20}
                  iconColor={theme.primaryGradient[0]}
                  style={styles.arrowIcon}
                />
              </Pressable>
            </View>
          </Animated.View>

          {/* Payment & Transfers Section */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Payment & Transfers</Text>
            </View>

            <View style={[styles.paymentGrid, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
              {paymentOptions.map((option, index) => (
                <Pressable
                  key={index}
                  onPress={() => router.push(option.route)}
                  style={styles.paymentOption}
                >
                  <View style={styles.optionContent}>
                    <View style={[styles.iconContainer, { backgroundColor: isDark ? '#263238' : '#E3F2FD' }]}>
                      <IconButton
                        icon={option.icon}
                        size={24}
                        iconColor={theme.primaryGradient[0]}
                        style={styles.optionIcon}
                      />
                      {option.popular && (
                        <View style={[styles.popularBadge, { backgroundColor: theme.popularBadge }]}>
                          <Text style={styles.popularText}>Most popular</Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.optionLabel, { color: theme.text }]}>{option.label}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </Animated.View>

          {/* Promotional Banner */}
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <LinearGradient
              colors={isDark ? ['#263238', '#37474F'] : ['#E3F2FD', '#BBDEFB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.promoBanner}
            >
              <Text style={[styles.promoText, { color: theme.text }]}>
                Get Upto ₹20 on Mobile recharge & Electricity
              </Text>
            </LinearGradient>
          </Animated.View>

          {/* Bottom Spacing */}
          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Simplified Bottom Navigation - 3 items only */}
        <View style={[styles.bottomNavContainer, { backgroundColor: theme.cardBg }]}>
          <View style={styles.bottomNav}>
            {/* Home */}
            <Pressable style={styles.navItem} onPress={() => {}}>
              <IconButton
                icon="home"
                size={26}
                iconColor={theme.primaryGradient[0]}
              />
              <Text style={[styles.navLabel, { color: theme.primaryGradient[0] }]}>Home</Text>
            </Pressable>

            {/* Scan & Pay - Center Curved Button */}
            <View style={styles.scanButtonContainer}>
              <Pressable onPress={() => router.push('/scan')}>
                <LinearGradient
                  colors={theme.scanButtonBg}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.scanButton}
                >
                  <IconButton
                    icon="qrcode-scan"
                    size={32}
                    iconColor="#FFFFFF"
                  />
                </LinearGradient>
              </Pressable>
              <Text style={[styles.scanLabel, { color: theme.text }]}>Scan & Pay</Text>
            </View>

            {/* History */}
            <Pressable style={styles.navItem} onPress={() => router.push('/history')}>
              <IconButton
                icon="history"
                size={26}
                iconColor={theme.textMuted}
              />
              <Text style={[styles.navLabel, { color: theme.textMuted }]}>History</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatar: {
    marginRight: 12,
  },
  avatarLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerCenter: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 17,
    fontWeight: '700',
  },
  notificationButton: {
    position: 'relative',
  },
  iconButton: {
    margin: 0,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  bankCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bankIcon: {
    marginRight: 12,
  },
  bankDetails: {
    flex: 1,
  },
  bankName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  accountNumber: {
    fontSize: 12,
    fontWeight: '500',
  },
  checkBalance: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  checkBalanceText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
    lineHeight: 16,
  },
  arrowIcon: {
    margin: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  paymentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  paymentOption: {
    width: '25%',
    padding: 8,
  },
  optionContent: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  optionIcon: {
    margin: 0,
  },
  popularBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  popularText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  optionLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14,
  },
  promoBanner: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  promoText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingHorizontal: 16,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: -4,
  },
  scanButtonContainer: {
    alignItems: 'center',
    marginTop: -32,
    flex: 1,
  },
  scanButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#1976D2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  scanLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
});