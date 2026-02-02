import { useEffect, useRef } from 'react';
import { Reminder } from '../lib/api';
import { showSuccess } from '../utils/toast';

// A gentle, friendly notification sound
const ALARM_URL = 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3';

export function useReminderNotifications(reminders: Reminder[]) {
  const notifiedIds = useRef<Set<number>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio object
    audioRef.current = new Audio(ALARM_URL);
    audioRef.current.volume = 0.5; // Set to a comfortable volume

    const checkReminders = () => {
      const now = new Date();
      
      reminders.forEach(reminder => {
        if (reminder.is_completed) return;
        
        const studyTime = new Date(reminder.study_time);
        
        // If the time has arrived and we haven't notified yet
        if (studyTime <= now && !notifiedIds.current.has(reminder.id)) {
          // Play the alarm sound
          if (audioRef.current) {
            audioRef.current.play().catch(err => {
              console.warn("Audio playback failed (likely due to browser autoplay policy):", err);
            });
          }

          // Trigger the visual notification
          showSuccess(`⏰ Time to study: ${reminder.title}! ${reminder.message || "You've got this!"}`);
          
          // Mark as notified
          notifiedIds.current.add(reminder.id);
        }
      });
    };

    const interval = setInterval(checkReminders, 10000);
    checkReminders();

    return () => clearInterval(interval);
  }, [reminders]);
}