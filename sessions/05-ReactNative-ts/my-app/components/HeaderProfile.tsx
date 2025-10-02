import React from 'react';
import { View, Text } from 'react-native';
import { CardProfile } from './CardProfile';
import { StyleSheet } from 'react-native';

export function HeaderProfile() {
  return (
    <View style={styles.header}>
      <Text style={styles.heroTitle}>Adrian Coello</Text>
      <Text style={styles.heroSubtitle}>
        Estudiante de ingenieria en sistemas UPB.
      </Text>
      <CardProfile />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 24 },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 4,
  },
  heroSubtitle: {
    marginTop: 10,
    color: '#475569',
    lineHeight: 20,
  },
});
