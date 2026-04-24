import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { roomService } from '../../src/services/roomService';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function JoinRoomScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { username } = usePlayerStore();
  const { colors } = useTheme();
  
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleJoin = async () => {
    if (!user) {
      router.replace('/(auth)/login');
      return;
    }

    if (!code || code.length < 4) {
      setError('Enter a valid room code');
      return;
    }

    setLoading(true);
    setError('');

    const { room, error: joinError } = await roomService.joinRoom(
      code.toUpperCase(),
      user.id,
      username || 'Player'
    );

    if (joinError) {
      setError(joinError.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push(`/(stack)/lobby?room=${code.toUpperCase()}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Join Game</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Enter the room code from your friend
      </Text>

      <TextInput
        style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
        placeholder="Room Code"
        placeholderTextColor={colors.textSecondary}
        value={code}
        onChangeText={setCode}
        autoCapitalize="characters"
        maxLength={6}
      />

      {error ? (
        <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
      ) : null}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handleJoin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.surface} />
        ) : (
          <Text style={[styles.buttonText, { color: colors.surface }]}>Join Room</Text>
        )}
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
  input: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 24,
    textAlign: 'center',
    letterSpacing: 4,
    marginBottom: 16,
  },
  error: {
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});