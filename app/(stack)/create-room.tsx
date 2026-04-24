import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { roomService } from '../../src/services/roomService';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function CreateRoomScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { username } = usePlayerStore();
  const { colors } = useTheme();
  
  const [loading, setLoading] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [created, setCreated] = useState(false);

  const handleCreateRoom = async () => {
    if (!user) {
      router.replace('/(auth)/login');
      return;
    }

    setLoading(true);
    const { room, error } = await roomService.createRoom(user.id, username || 'Host');

    if (error) {
      Alert.alert('Error', error.message);
      setLoading(false);
      return;
    }

    setRoomCode(room?.room_code || '');
    setCreated(true);
    setLoading(false);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join my QuizDuel game! Room code: ${roomCode}`,
      });
    } catch {
      // Silent fail
    }
  };

  const handleStartGame = () => {
    router.push(`/(stack)/lobby?room=${roomCode}`);
  };

  if (!created) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Create Game Room</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Share the room code with friends to play together
        </Text>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleCreateRoom}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text style={[styles.buttonText, { color: colors.surface }]}>Create Room</Text>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Room Created!</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Share this code with your opponent:
      </Text>

      <View style={[styles.codeBox, { backgroundColor: colors.surface }]}>
        <Text style={[styles.codeText, { color: colors.primary }]}>{roomCode}</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handleShare}
      >
        <Text style={[styles.buttonText, { color: colors.surface }]}>Share Code</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.startButton, { backgroundColor: colors.success }]}
        onPress={handleStartGame}
      >
        <Text style={[styles.buttonText, { color: colors.surface }]}>Start Game</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  codeBox: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginVertical: 24,
  },
  codeText: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 4,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 8,
  },
  startButton: {
    marginTop: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});