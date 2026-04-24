import { Audio } from 'expo-av';
import { useSettingsStore } from '../stores/settingsStore';

export default function useSound() {
  const soundEnabled = useSettingsStore((state) => state.soundEnabled);

  const soundMap = {
    correct: require('../../assets/audio/correct.mp3'),
    wrong: require('../../assets/audio/wrong.mp3'),
    tick: require('../../assets/audio/tick.mp3'),
    win: require('../../assets/audio/win.mp3'),
  } as const;

  const play = async (key: keyof typeof soundMap) => {
    if (!soundEnabled) return;

    try {
      const { sound } = await Audio.Sound.createAsync(soundMap[key]);
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          void sound.unloadAsync();
        }
      });
    } catch {
      // silent fail
    }
  };

  return { play };
}