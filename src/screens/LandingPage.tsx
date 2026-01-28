import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  useColorScheme,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeroHeader from '../components/HeroHeader';

const { width } = Dimensions.get('window');

interface LandingPageProps {
  onNext: () => void;
  onSettings?: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNext, onSettings }) => {
  const [showButton, setShowButton] = useState(false);
  const [buttonOpacity] = useState(new Animated.Value(0));
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    setShowButton(true);
    Animated.timing(buttonOpacity, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#0A0F1A' : '#ffffff',
  };

  const textColor = isDarkMode ? '#ffffff' : '#000000';
  const accentColor = '#00D9FF';

  return (
    <SafeAreaView style={[styles.container, backgroundStyle]}>
      <View style={styles.content}>
        {/* Brand top-left */}
        <View style={styles.brandBadge}>
          <View style={styles.brandRow}>
            <Text style={[styles.brandMic, { color: accentColor }]}>🎤</Text>
            <Text style={[styles.brandText, { color: textColor }]}>OSCAR</Text>
          </View>
        </View>

        {/* Hero header */}
        <View style={styles.heroContainer}>
          <HeroHeader
            title="Bring your ideas to light."
            subtitle="Let AI write."
            accent={accentColor}
          />
        </View>

        {/* Mic CTA bottom center */}
        <Animated.View style={[styles.micContainer, { opacity: showButton ? buttonOpacity : 0 }]}> 
          <TouchableOpacity
            style={[styles.micButton, { backgroundColor: accentColor }]}
            onPress={onNext}
            activeOpacity={0.85}
          >
            <Text style={[styles.micIcon, { color: '#00212a' }]}>🎤</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Utility icons bottom-right */}
        <View style={styles.utilities}>
          <TouchableOpacity style={[styles.utilityBtn, { borderColor: accentColor }]} activeOpacity={0.8}>
            <Text style={[styles.utilityIcon, { color: accentColor }]}>📄</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.utilityBtn, { borderColor: accentColor }]}
            onPress={onSettings}
            activeOpacity={0.8}
          >
            <Text style={[styles.utilityIcon, { color: accentColor }]}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.utilityBtn, { borderColor: accentColor }]} activeOpacity={0.8}>
            <Text style={[styles.utilityIcon, { color: accentColor }]}>↪️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  brandBadge: {
    position: 'absolute',
    top: 12,
    left: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandMic: {
    fontSize: 14,
    marginRight: 6,
  },
  brandText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    opacity: 0.8,
  },
  heroContainer: {
    marginTop: 60,
    alignItems: 'center',
  },
  micContainer: {
    position: 'absolute',
    bottom: 36,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  micButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00e6ff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
  },
  micIcon: {
    fontSize: 28,
    fontWeight: '700',
  },
  utilities: {
    position: 'absolute',
    bottom: 28,
    right: 20,
    flexDirection: 'column',
  },
  utilityBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    marginTop: 10,
  },
  utilityIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
});

export default LandingPage;