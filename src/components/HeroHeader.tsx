import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeroHeaderProps {
  title: string;
  accent: string;
  subtitle: string;
}

// Simple hero header with a glow bar, big headline, and an accent pill subtitle
const HeroHeader: React.FC<HeroHeaderProps> = ({ title, accent, subtitle }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.glowBar, { backgroundColor: accent }]} />
      <Text style={styles.title}>{title}</Text>
      <View style={[styles.pill, { backgroundColor: accent }]}> 
        <Text style={styles.pillText}>{subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  glowBar: {
    width: 280,
    height: 18,
    borderRadius: 4,
    opacity: 0.9,
    marginBottom: 24,
    // Faux glow via shadow/elevation
    shadowColor: '#00e6ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 30,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  pill: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pillText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#00212a',
  },
});

export default HeroHeader;