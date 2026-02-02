import { useEffect, useRef } from 'react';
import { Reminder } from '../lib/api';
import { showSuccess } from '../utils/toast';

// A persistent digital alarm sound
const ALARM_URL = 'https://assets.mixkit.co/active_storage/sfx/1003/1003-preview.mp3';

export function useReminderNotifications(reminders: Reminder[]) {
  const notifiedIds = useRef<Set<number>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio object
    audioRef.current = new Audio(ALARM_URL);
    audioRef.current.volume = 0.6;
    audioRef.current.loop = true; // Loop the sound to ensure it lasts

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

            // Stop the alarm after 6 seconds (ensuring it's at least 5 seconds long)
            setTimeout(() => {
              if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
              }
            }, 6000);
          }

          // Trigger the visual notification with more urgency
          showSuccess(`🚨 ATTENTION: Time to study ${reminder.title}! ${reminder.message || "Start your session now!"}`);
          
          // Mark as notified
          notifiedIds.current.add(reminder.id);
        }
      });
    };

    // Check every 10 seconds
    const interval = setInterval(checkReminders, 10000);
    checkReminders();

    return () => {
      clearInterval(interval);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [reminders]);
}