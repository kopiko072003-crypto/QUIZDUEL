import { supabase } from '../lib/supabase'

export const subscribeToGame = (roomCode: string, callback: any) => {
  return supabase
    .channel(`game-${roomCode}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'games',
        filter: `room_code=eq.${roomCode}`,
      },
      (payload) => {
        console.log('GAME UPDATE:', payload)
        callback(payload)
      }
    )
    .subscribe()
}