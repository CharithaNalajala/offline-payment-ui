// import React, { useState } from 'react';
// import {
//   View,
//   StyleSheet,
//   ScrollView,
//   StatusBar,
//   Pressable,
//   useColorScheme,
//   Platform,
//   Share,
// } from 'react-native';
// import { Text, IconButton, Divider } from 'react-native-paper';
// import { LinearGradient } from 'expo-linear-gradient';
// import { router } from 'expo-router';
// import Animated, {
//   FadeInDown,
//   FadeIn,
// } from 'react-native-reanimated';
// import QRCode from 'react-native-qrcode-svg';

// export default function ProfileScreen() {
//   const colorScheme = useColorScheme();
//   const isDark = colorScheme === 'dark';

//   // Dynamic theme colors
//   const theme = {
//     background: isDark ? '#0A0E27' : '#F8F9FD',
//     cardBg: isDark ? '#1A1F3A' : '#FFFFFF',
//     primaryGradient: isDark ? ['#1565C0', '#0D47A1'] : ['#1976D2', '#1565C0'],
//     text: isDark ? '#FFFFFF' : '#000000',
//     textSecondary: isDark ? '#B0BEC5' : '#666666',
//     textMuted: isDark ? '#78909C' : '#9E9E9E',
//     border: isDark ? '#263238' : '#E0E0E0',
//     cardShadow: isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(0, 0, 0, 0.08)',
//     iconBg: isDark ? '#263238' : '#E3F2FD',
//     qrBg: isDark ? '#263238' : '#F5F5F5',
//   };

//   const [bankAccounts, setBankAccounts] = useState(1);
//   const [creditCards, setCreditCards] = useState(0);
//   const [upiLite, setUpiLite] = useState(0);

//   const handleDownloadQR = async () => {
//     // Implementation for downloading QR code
//     console.log('Download QR');
//   };

//   const handleShareQR = async () => {
//     try {
//       await Share.share({
//         message: 'Share my UPI ID: *******217@upi',
//       });
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const menuItems = [
//     { icon: 'cash-multiple', label: 'Cashback', route: '/cashback' },
//     { icon: 'cog-outline', label: 'Settings', route: '/settings' },
//     { icon: 'help-circle-outline', label: 'Help & Support', route: '/support' },
//     { icon: 'information-outline', label: 'About Us', route: '/about' },
//     { icon: 'phone-outline', label: 'Contact Us', route: '/contact' },
//   ];

//   return (
//     <>
//       <StatusBar
//         barStyle={isDark ? 'light-content' : 'dark-content'}
//         backgroundColor={theme.background}
//       />
//       <View style={[styles.container, { backgroundColor: theme.background }]}>
//         {/* Header */}
//         <Animated.View
//           entering={FadeInDown.duration(500)}
//           style={[styles.header, { backgroundColor: theme.cardBg, borderBottomColor: theme.border }]}
//         >
//           <IconButton
//             icon="arrow-left"
//             size={24}
//             iconColor={theme.text}
//             onPress={() => router.back()}
//             style={styles.backButton}
//           />
//           <Text style={[styles.headerTitle, { color: theme.text }]}>NC</Text>
//           <Text style={[styles.headerSubtitle, { color: theme.text }]}>NALAJALA CHARITHA SRI</Text>
//           <View style={{ width: 48 }} />
//         </Animated.View>

//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.scrollContent}
//         >
//           {/* UPI ID Display */}
//           <Animated.View entering={FadeInDown.delay(100).duration(500)}>
//             <View style={[styles.upiContainer, { backgroundColor: theme.cardBg }]}>
//               <View style={styles.upiHeader}>
//                 <IconButton
//                   icon="eye-off-outline"
//                   size={20}
//                   iconColor={theme.textMuted}
//                 />
//                 <Text style={[styles.upiId, { color: theme.text }]}>*******217@upi</Text>
//                 <IconButton
//                   icon="content-copy"
//                   size={20}
//                   iconColor={theme.textMuted}
//                 />
//               </View>
//             </View>
//           </Animated.View>

//           {/* QR Code Card */}
//           <Animated.View entering={FadeInDown.delay(200).duration(500)}>
//             <View style={[styles.qrCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
//               <View style={[styles.qrCodeContainer, { backgroundColor: theme.qrBg }]}>
//                 <QRCode
//                   value="upi://pay?pa=*******217@upi&pn=NALAJALA CHARITHA SRI"
//                   size={200}
//                   backgroundColor={theme.qrBg}
//                   color={isDark ? '#FFFFFF' : '#000000'}
//                 />
//                 {/* BHIM Logo Overlay */}
//                 <View style={styles.qrLogo}>
//                   <LinearGradient
//                     colors={theme.primaryGradient}
//                     style={styles.logoCircle}
//                   >
//                     <Text style={styles.logoText}>PS</Text>
//                   </LinearGradient>
//                 </View>
//               </View>

//               {/* Your QR Button */}
//               <Pressable style={styles.yourQrButton}>
//                 <IconButton
//                   icon="qrcode"
//                   size={20}
//                   iconColor={theme.text}
//                 />
//                 <Text style={[styles.yourQrText, { color: theme.text }]}>Your QR</Text>
//                 <IconButton
//                   icon="arrow-right"
//                   size={20}
//                   iconColor={theme.text}
//                 />
//               </Pressable>

//               {/* Action Buttons */}
//               <View style={styles.actionButtons}>
//                 <Pressable
//                   onPress={handleDownloadQR}
//                   style={[styles.actionButton, { borderColor: theme.border }]}
//                 >
//                   <IconButton
//                     icon="download"
//                     size={20}
//                     iconColor={theme.text}
//                   />
//                   <Text style={[styles.actionButtonText, { color: theme.text }]}>Download QR</Text>
//                 </Pressable>

//                 <Pressable
//                   onPress={handleShareQR}
//                   style={[styles.actionButton, { borderColor: theme.border }]}
//                 >
//                   <IconButton
//                     icon="share-variant"
//                     size={20}
//                     iconColor={theme.text}
//                   />
//                   <Text style={[styles.actionButtonText, { color: theme.text }]}>Share QR</Text>
//                 </Pressable>
//               </View>
//             </View>
//           </Animated.View>

//           {/* Receive Money Banner */}
//           <Animated.View entering={FadeInDown.delay(300).duration(500)}>
//             <Pressable style={[styles.receiveBanner, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
//               <View style={styles.receiveContent}>
//                 <View style={[styles.receiveIcon, { backgroundColor: theme.iconBg }]}>
//                   <IconButton
//                     icon="bank-transfer-in"
//                     size={20}
//                     iconColor={theme.primaryGradient[0]}
//                   />
//                 </View>
//                 <View style={styles.receiveText}>
//                   <Text style={[styles.receiveTitle, { color: theme.text }]}>Receive Money on BHIM App</Text>
//                   <Pressable>
//                     <Text style={[styles.receiveLink, { color: theme.primaryGradient[0] }]}>Link Now →</Text>
//                   </Pressable>
//                 </View>
//               </View>
//             </Pressable>
//           </Animated.View>

//           {/* Payment Methods Section */}
//           <Animated.View entering={FadeInDown.delay(400).duration(500)}>
//             <View style={styles.sectionHeader}>
//               <Text style={[styles.sectionTitle, { color: theme.text }]}>Payment Methods</Text>
//               <Pressable onPress={() => router.push('/payment-methods')}>
//                 <View style={styles.viewAllButton}>
//                   <Text style={[styles.viewAllText, { color: theme.primaryGradient[0] }]}>View All</Text>
//                   <IconButton
//                     icon="arrow-right"
//                     size={18}
//                     iconColor={theme.primaryGradient[0]}
//                     style={styles.viewAllIcon}
//                   />
//                 </View>
//               </Pressable>
//             </View>

//             <View style={[styles.paymentMethodsCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
//               {/* Bank Accounts */}
//               <Pressable
//                 onPress={() => router.push('/bank-accounts')}
//                 style={styles.paymentMethod}
//               >
//                 <View style={styles.methodLeft}>
//                   <View style={[styles.methodIcon, { backgroundColor: theme.iconBg }]}>
//                     <IconButton
//                       icon="bank"
//                       size={24}
//                       iconColor={theme.primaryGradient[0]}
//                     />
//                   </View>
//                   <View>
//                     <Text style={[styles.methodTitle, { color: theme.text }]}>Bank Accounts</Text>
//                     <Text style={[styles.methodCount, { color: theme.textSecondary }]}>
//                       {bankAccounts} added
//                     </Text>
//                   </View>
//                 </View>
//               </Pressable>

//               <Divider style={{ backgroundColor: theme.border }} />

//               {/* Credit Card */}
//               <Pressable
//                 onPress={() => router.push('/credit-cards')}
//                 style={styles.paymentMethod}
//               >
//                 <View style={styles.methodLeft}>
//                   <View style={[styles.methodIcon, { backgroundColor: theme.iconBg }]}>
//                     <IconButton
//                       icon="credit-card-plus-outline"
//                       size={24}
//                       iconColor={theme.primaryGradient[0]}
//                     />
//                   </View>
//                   <View>
//                     <Text style={[styles.methodTitle, { color: theme.text }]}>Credit Card</Text>
//                     <Text style={[styles.methodCount, { color: theme.textSecondary }]}>
//                       {creditCards} added
//                     </Text>
//                   </View>
//                 </View>
//               </Pressable>

//               <Divider style={{ backgroundColor: theme.border }} />

//               {/* UPI Lite */}
//               <Pressable
//                 onPress={() => router.push('/upi-lite')}
//                 style={styles.paymentMethod}
//               >
//                 <View style={styles.methodLeft}>
//                   <View style={[styles.methodIcon, { backgroundColor: theme.iconBg }]}>
//                     <IconButton
//                       icon="lightning-bolt"
//                       size={24}
//                       iconColor={theme.primaryGradient[0]}
//                     />
//                     <IconButton
//                       icon="plus-circle"
//                       size={14}
//                       iconColor={theme.primaryGradient[0]}
//                       style={styles.plusIcon}
//                     />
//                   </View>
//                   <View>
//                     <Text style={[styles.methodTitle, { color: theme.text }]}>UPI Lite</Text>
//                     <Text style={[styles.methodCount, { color: theme.textSecondary }]}>
//                       {upiLite} added
//                     </Text>
//                   </View>
//                 </View>
//               </Pressable>
//             </View>
//           </Animated.View>

//           {/* Menu Items */}
//           <Animated.View entering={FadeInDown.delay(500).duration(500)}>
//             <View style={[styles.menuCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
//               {menuItems.map((item, index) => (
//                 <View key={index}>
//                   <Pressable
//                     onPress={() => router.push(item.route)}
//                     style={styles.menuItem}
//                   >
//                     <View style={styles.menuLeft}>
//                       <IconButton
//                         icon={item.icon}
//                         size={24}
//                         iconColor={theme.text}
//                       />
//                       <Text style={[styles.menuLabel, { color: theme.text }]}>{item.label}</Text>
//                     </View>
//                   </Pressable>
//                   {index < menuItems.length - 1 && (
//                     <Divider style={{ backgroundColor: theme.border }} />
//                   )}
//                 </View>
//               ))}
//             </View>
//           </Animated.View>

//           {/* Logout Button */}
//           <Animated.View entering={FadeInDown.delay(600).duration(500)}>
//             <Pressable
//               onPress={() => router.replace('/auth/phone')}
//               style={[styles.logoutButton, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
//             >
//               <IconButton
//                 icon="logout"
//                 size={24}
//                 iconColor="#D32F2F"
//               />
//               <Text style={styles.logoutText}>Logout</Text>
//             </Pressable>
//           </Animated.View>

//           {/* Version Info */}
//           <View style={styles.versionContainer}>
//             <LinearGradient
//               colors={theme.primaryGradient}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.versionBadge}
//             >
//               <Text style={styles.versionText}>PaySync</Text>
//             </LinearGradient>
//             <Text style={[styles.versionNumber, { color: theme.textMuted }]}>Version 1.0.0</Text>
//           </View>

//           {/* Bottom Spacing */}
//           <View style={{ height: 40 }} />
//         </ScrollView>
//       </View>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   header: {
//     alignItems: 'center',
//     paddingTop: Platform.OS === 'ios' ? 50 : 12,
//     paddingBottom: 16,
//     paddingHorizontal: 16,
//     borderBottomWidth: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   backButton: {
//     margin: 0,
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: '800',
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     textAlign: 'center',
//   },
//   headerSubtitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     top: Platform.OS === 'ios' ? 78 : 40,
//     textAlign: 'center',
//   },
//   scrollContent: {
//     paddingHorizontal: 16,
//     paddingTop: 20,
//   },
//   upiContainer: {
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   upiHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 8,
//   },
//   upiId: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginHorizontal: 8,
//   },
//   qrCard: {
//     borderRadius: 16,
//     padding: 20,
//     marginBottom: 16,
//     alignItems: 'center',
//     elevation: 4,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//   },
//   qrCodeContainer: {
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 16,
//     position: 'relative',
//   },
//   qrLogo: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: [{ translateX: -20 }, { translateY: -20 }],
//   },
//   logoCircle: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   logoText: {
//     fontSize: 16,
//     fontWeight: '800',
//     color: '#FFFFFF',
//   },
//   yourQrButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 8,
//     marginBottom: 16,
//   },
//   yourQrText: {
//     fontSize: 14,
//     fontWeight: '600',
//     flex: 1,
//   },
//   actionButtons: {
//     flexDirection: 'row',
//     width: '100%',
//     justifyContent: 'space-between',
//   },
//   actionButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingVertical: 8,
//     marginHorizontal: 6,
//   },
//   actionButtonText: {
//     fontSize: 13,
//     fontWeight: '600',
//     marginLeft: 4,
//   },
//   receiveBanner: {
//     borderRadius: 12,
//     borderWidth: 1,
//     padding: 16,
//     marginBottom: 20,
//   },
//   receiveContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   receiveIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   receiveText: {
//     flex: 1,
//   },
//   receiveTitle: {
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   receiveLink: {
//     fontSize: 13,
//     fontWeight: '700',
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   viewAllButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   viewAllText: {
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   viewAllIcon: {
//     margin: 0,
//   },
//   paymentMethodsCard: {
//     borderRadius: 12,
//     marginBottom: 20,
//     elevation: 2,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     overflow: 'hidden',
//   },
//   paymentMethod: {
//     padding: 16,
//   },
//   methodLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   methodIcon: {
//     width: 48,
//     height: 48,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     position: 'relative',
//   },
//   plusIcon: {
//     position: 'absolute',
//     top: -4,
//     right: -4,
//     margin: 0,
//   },
//   methodTitle: {
//     fontSize: 15,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   methodCount: {
//     fontSize: 13,
//     fontWeight: '500',
//   },
//   menuCard: {
//     borderRadius: 12,
//     marginBottom: 16,
//     elevation: 2,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     overflow: 'hidden',
//   },
//   menuItem: {
//     padding: 16,
//   },
//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   menuLabel: {
//     fontSize: 15,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 12,
//     borderWidth: 1,
//     paddingVertical: 12,
//     marginBottom: 20,
//   },
//   logoutText: {
//     fontSize: 15,
//     fontWeight: '700',
//     color: '#D32F2F',
//     marginLeft: 8,
//   },
//   versionContainer: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   versionBadge: {
//     paddingHorizontal: 16,
//     paddingVertical: 6,
//     borderRadius: 16,
//     marginBottom: 8,
//   },
//   versionText: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: '#FFFFFF',
//   },
//   versionNumber: {
//     fontSize: 11,
//     fontWeight: '500',
//   },
// });

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Pressable,
  useColorScheme,
  Platform,
  Share,
} from 'react-native';
import { Text, IconButton, Divider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Animated, {
  FadeInDown,
} from 'react-native-reanimated';
import QRCode from 'react-native-qrcode-svg';

export default function ProfileScreen() {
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
    iconBg: isDark ? '#263238' : '#E3F2FD',
    qrBg: isDark ? '#263238' : '#F5F5F5',
  };

  const [bankAccounts] = useState(1);

  const handleDownloadQR = async () => {
    // Implementation for downloading QR code
    console.log('Download QR');
  };

  const handleShareQR = async () => {
    try {
      await Share.share({
        message: 'Share my PaySync UPI QR code',
      });
    } catch (error) {
      console.log(error);
    }
  };

  const menuItems = [
    { icon: 'cog-outline', label: 'Settings', route: '/settings' },
    { icon: 'help-circle-outline', label: 'Help & Support', route: '/support' },
    { icon: 'information-outline', label: 'About Us', route: '/about' },
    { icon: 'phone-outline', label: 'Contact Us', route: '/contact' },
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
          <View style={styles.headerRow}>
            <IconButton
              icon="arrow-left"
              size={24}
              iconColor={theme.text}
              onPress={() => router.back()}
              style={styles.backButton}
            />
            <View style={styles.headerCenter}>
              <Text style={[styles.headerTitle, { color: theme.text }]}>NC</Text>
              <Text style={[styles.headerSubtitle, { color: theme.text }]}>NALAJALA CHARITHA SRI</Text>
            </View>
            <View style={{ width: 48 }} />
          </View>
        </Animated.View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* QR Code Card */}
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <View style={[styles.qrCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
              <View style={[styles.qrCodeContainer, { backgroundColor: theme.qrBg }]}>
                <QRCode
                  value="upi://pay?pa=*******217@upi&pn=NALAJALA CHARITHA SRI"
                  size={200}
                  backgroundColor={theme.qrBg}
                  color={isDark ? '#FFFFFF' : '#000000'}
                />
                {/* PaySync Logo Overlay */}
                <View style={styles.qrLogo}>
                  <LinearGradient
                    colors={theme.primaryGradient}
                    style={styles.logoCircle}
                  >
                    <Text style={styles.logoText}>PS</Text>
                  </LinearGradient>
                </View>
              </View>

              {/* Your QR Button */}
              <Pressable style={styles.yourQrButton}>
                <IconButton
                  icon="qrcode"
                  size={20}
                  iconColor={theme.text}
                />
                <Text style={[styles.yourQrText, { color: theme.text }]}>Your QR</Text>
                <IconButton
                  icon="arrow-right"
                  size={20}
                  iconColor={theme.text}
                />
              </Pressable>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <Pressable
                  onPress={handleDownloadQR}
                  style={[styles.actionButton, { borderColor: theme.border }]}
                >
                  <IconButton
                    icon="download"
                    size={20}
                    iconColor={theme.text}
                  />
                  <Text style={[styles.actionButtonText, { color: theme.text }]}>Download QR</Text>
                </Pressable>

                <Pressable
                  onPress={handleShareQR}
                  style={[styles.actionButton, { borderColor: theme.border }]}
                >
                  <IconButton
                    icon="share-variant"
                    size={20}
                    iconColor={theme.text}
                  />
                  <Text style={[styles.actionButtonText, { color: theme.text }]}>Share QR</Text>
                </Pressable>
              </View>
            </View>
          </Animated.View>

          {/* Payment Methods Section - Bank Accounts Only */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Payment Methods</Text>
              <Pressable onPress={() => router.push('/payment-methods')}>
                <View style={styles.viewAllButton}>
                  <Text style={[styles.viewAllText, { color: theme.primaryGradient[0] }]}>View All</Text>
                  <IconButton
                    icon="arrow-right"
                    size={18}
                    iconColor={theme.primaryGradient[0]}
                    style={styles.viewAllIcon}
                  />
                </View>
              </Pressable>
            </View>

            <View style={[styles.paymentMethodsCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
              {/* Bank Accounts Only */}
              <Pressable
                onPress={() => router.push('/bank-accounts')}
                style={styles.paymentMethod}
              >
                <View style={styles.methodLeft}>
                  <View style={[styles.methodIcon, { backgroundColor: theme.iconBg }]}>
                    <IconButton
                      icon="bank"
                      size={24}
                      iconColor={theme.primaryGradient[0]}
                    />
                  </View>
                  <View>
                    <Text style={[styles.methodTitle, { color: theme.text }]}>Bank Accounts</Text>
                    <Text style={[styles.methodCount, { color: theme.textSecondary }]}>
                      {bankAccounts} added
                    </Text>
                  </View>
                </View>
              </Pressable>
            </View>
          </Animated.View>

          {/* Menu Items */}
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <View style={[styles.menuCard, { backgroundColor: theme.cardBg, shadowColor: theme.cardShadow }]}>
              {menuItems.map((item, index) => (
                <View key={index}>
                  <Pressable
                    onPress={() => router.push(item.route)}
                    style={styles.menuItem}
                  >
                    <View style={styles.menuLeft}>
                      <IconButton
                        icon={item.icon}
                        size={24}
                        iconColor={theme.text}
                      />
                      <Text style={[styles.menuLabel, { color: theme.text }]}>{item.label}</Text>
                    </View>
                  </Pressable>
                  {index < menuItems.length - 1 && (
                    <Divider style={{ backgroundColor: theme.border }} />
                  )}
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Logout Button */}
          <Animated.View entering={FadeInDown.delay(400).duration(500)}>
            <Pressable
              onPress={() => router.replace('/auth/phone')}
              style={[styles.logoutButton, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
            >
              <IconButton
                icon="logout"
                size={24}
                iconColor="#D32F2F"
              />
              <Text style={styles.logoutText}>Logout</Text>
            </Pressable>
          </Animated.View>

          {/* Version Info */}
          <View style={styles.versionContainer}>
            <LinearGradient
              colors={theme.primaryGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.versionBadge}
            >
              <Text style={styles.versionText}>PaySync</Text>
            </LinearGradient>
            <Text style={[styles.versionNumber, { color: theme.textMuted }]}>Version 1.0.0</Text>
          </View>

          {/* Bottom Spacing */}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    margin: 0,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  qrCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  qrCodeContainer: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    position: 'relative',
  },
  qrLogo: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -20 }],
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  yourQrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 16,
  },
  yourQrText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 8,
    marginHorizontal: 6,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  viewAllIcon: {
    margin: 0,
  },
  paymentMethodsCard: {
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  paymentMethod: {
    padding: 16,
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  methodCount: {
    fontSize: 13,
    fontWeight: '500',
  },
  menuCard: {
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  menuItem: {
    padding: 16,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 12,
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#D32F2F',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  versionBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  versionNumber: {
    fontSize: 11,
    fontWeight: '500',
  },
});