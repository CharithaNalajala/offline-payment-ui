import { useEffect, useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ScanScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [torch, setTorch] = useState(false);

  // Ask camera permission (frontend-only)
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission…</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text>Camera permission denied</Text>
      </View>
    );
  }

  // Handle QR scan (local only)
  const handleScan = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);

    /**
     * Example QR content:
     * pay://merchant=CoffeeShop&amount=150
     */
    let amount = '0';
    let merchant = 'Unknown';

    try {
      const query = data.split('?')[1];
      const params = new URLSearchParams(query);
      amount = params.get('amount') ?? '0';
      merchant = params.get('merchant') ?? 'Unknown';
    } catch (e) {
      // fallback if QR format is unexpected
    }

    router.replace({
      pathname: '/confirm',
      params: { amount, merchant },
    });
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Camera */}
      <CameraView
        style={StyleSheet.absoluteFillObject}
        enableTorch={torch}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={handleScan}
      />

      {/* Overlay */}
      <View style={styles.overlay}>
        {/* Top text */}
        <Text style={styles.instruction}>
          Align QR code within the frame
        </Text>

        {/* Scan frame */}
        <View style={styles.scanBox} />

        {/* Flash button */}
        <TouchableOpacity
          style={styles.flashButton}
          onPress={() => setTorch(!torch)}
        >
          <MaterialCommunityIcons
            name={torch ? 'flashlight-off' : 'flashlight'}
            size={28}
            color="#fff"
          />
          <Text style={styles.flashText}>
            {torch ? 'Flash Off' : 'Flash On'}
          </Text>
        </TouchableOpacity>

        {/* Cancel button */}
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  instruction: {
    position: 'absolute',
    top: 80,
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },

  scanBox: {
    width: 240,
    height: 240,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 16,
  },

  flashButton: {
    position: 'absolute',
    bottom: 120,
    alignItems: 'center',
  },

  flashText: {
    color: '#FFFFFF',
    marginTop: 6,
    fontSize: 12,
  },

  cancelButton: {
    position: 'absolute',
    bottom: 40,
  },

  cancelText: {
    color: '#FFFFFF',
    fontSize: 16,
    opacity: 0.9,
  },
});

