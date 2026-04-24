// app/(stack)/_layout.tsx
// Stack navigator containing Lobby, Match, Result, and GameOver screens

import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="lobby" />
      <Stack.Screen name="match" />
      <Stack.Screen name="result" />
      <Stack.Screen name="gameover" />
      <Stack.Screen name="create-room" />
      <Stack.Screen name="join-room" />
    </Stack>
  );
}