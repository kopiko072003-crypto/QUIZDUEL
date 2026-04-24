import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    return false;
  }

  try {
    const permissions = await Notifications.getPermissionsAsync() as { granted: boolean };
    if (permissions.granted) {
      return true;
    }

    const newPermissions = await Notifications.requestPermissionsAsync() as { granted: boolean };
    return newPermissions.granted;
  } catch {
    return false;
  }
}

export async function scheduleLocalNotification(
  title: string,
  body: string,
  data?: Record<string, any>
): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data,
    },
    trigger: null,
  });
}

export async function scheduleGameStartNotification(roomCode: string): Promise<void> {
  await scheduleLocalNotification(
    'Game Starting!',
    `Your quiz game in room ${roomCode} is about to begin`,
    { type: 'game_start', roomCode }
  );
}

export async function scheduleTurnNotification(playerName: string): Promise<void> {
  await scheduleLocalNotification(
    'Your Turn!',
    `${playerName} answered. It's your turn now!`,
    { type: 'turn' }
  );
}

export async function scheduleGameEndNotification(
  winner: string,
  score: number
): Promise<void> {
  await scheduleLocalNotification(
    'Game Over!',
    `${winner} won with ${score} points!`,
    { type: 'game_end' }
  );
}

export function addNotificationListeners(
  onGameStart: (data: any) => void,
  onTurn: (data: any) => void,
  onGameEnd: (data: any) => void
) {
  const sub = Notifications.addNotificationReceivedListener((notification) => {
    const { type, roomCode } = notification.request.content.data || {};

    switch (type) {
      case 'game_start':
        onGameStart({ roomCode });
        break;
      case 'turn':
        onTurn({});
        break;
      case 'game_end':
        onGameEnd({});
        break;
    }
  });

  return sub;
}

export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}