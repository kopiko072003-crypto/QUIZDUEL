// src/hooks/useAppInit.ts
// Background initialization - doesn't block UI

import { useEffect, useRef } from 'react';
import { useSettingsStore } from '../stores/settingsStore';
import { usePlayerStore } from '../stores/playerStore';
import { useAuthStore } from '../stores/authStore';
import { initDatabase } from '../db/queries';

export function useAppInit() {
  const initialized = useRef(false);
  
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    
    async function init() {
      try {
        await useSettingsStore.getState().loadSettings();
      } catch (e) {
        console.warn('Settings error:', e);
      }
      
      try {
        const { lastUsername } = useSettingsStore.getState();
        if (lastUsername) {
          usePlayerStore.getState().setUsername(lastUsername);
        }
      } catch (e) {
        console.warn('Username error:', e);
      }
      
      try {
        await useAuthStore.getState().initialize();
      } catch (e) {
        console.warn('Auth error:', e);
      }
      
      try {
        await initDatabase();
      } catch (e) {
        console.warn('DB error:', e);
      }
    }
    
    setTimeout(init, 1000);
  }, []);
}