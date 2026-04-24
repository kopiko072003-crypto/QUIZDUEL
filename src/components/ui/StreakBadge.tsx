import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface Props {
  streak: number;
}

export default function StreakBadge(props: Props) {
  if (props.streak < 2) return null;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.15, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  }, [props.streak, scaleAnim]);

  return (
    <Animated.View style={[styles.badge, { transform: [{ scaleX: scaleAnim }, { scaleY: scaleAnim }] }]}>
      <Text style={styles.text}>🔥 {props.streak}x</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#C9A84C',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'center',
  },
  text: {
    color: '#0B1F45',
    fontWeight: '700',
    fontSize: 13,
  },
});
