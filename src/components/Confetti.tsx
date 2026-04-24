// src/components/Confetti.tsx
import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '../contexts/ThemeContext';

interface ConfettiPieceProps {
  delay: number;
  color: string;
  onComplete: () => void;
}

function ConfettiPiece({ delay, color, onComplete }: ConfettiPieceProps) {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withTiming(-300, { duration: 2000 }, () => {
        runOnJS(onComplete)();
      })
    );

    translateX.value = withDelay(delay, withTiming(Math.random() * 200 - 100, { duration: 2000 }));
    rotate.value = withDelay(delay, withTiming(Math.random() * 360, { duration: 2000 }));
    opacity.value = withDelay(delay, withTiming(0, { duration: 2000 }));
  }, [delay, translateY, translateX, rotate, opacity, onComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.confettiPiece, { backgroundColor: color }, animatedStyle]} />
  );
}

export function Confetti({ onComplete }: { onComplete?: () => void }) {
  const { colors } = useTheme();
  const pieces = Array.from({ length: 50 }, (_, i) => i);
  const completedPieces = React.useRef(0);

  const handlePieceComplete = () => {
    completedPieces.current += 1;
    if (completedPieces.current === pieces.length && onComplete) {
      onComplete();
    }
  };

  const colorsArray = [colors.primary, colors.secondary, colors.accent, colors.success, colors.warning];

  return (
    <View style={styles.container}>
      {pieces.map((piece) => (
        <ConfettiPiece
          key={piece}
          delay={Math.random() * 500}
          color={colorsArray[Math.floor(Math.random() * colorsArray.length)]}
          onComplete={handlePieceComplete}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  confettiPiece: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    top: '50%',
    left: '50%',
  },
});