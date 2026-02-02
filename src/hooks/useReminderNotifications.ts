import { useEffect, useRef } from 'react';
import { Reminder } from '../lib/api';
import { showSuccess } from '../utils/toast';
import { format } from 'date-fns';

export function useReminderNotifications(reminders: Reminder[]) {
  const notifiedIds = useRef<Set<number>>(new Set());

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      
      reminders.forEach(reminder => {
        if (reminder.is_completed) return;
        
        const studyTime = new Date(reminder.study_time);
        
        // If the time has arrived (or passed slightly) and we haven't notified yet
        if (studyTime <= now && !notifiedIds.current.has(reminder.id)) {
          // Trigger the "Pop up" notification
          showSuccess(`⏰ Time to study: ${reminder.title}! ${reminder.message || "You've got this!"}`);
          
          // Mark as notified for this session
          notifiedIds.current.add(reminder.id);
          
          // Optional: Play a gentle sound if you wanted, but we'll stick to the visual toast for now
        }
      });
    };

    // Check every 10 seconds for due reminders
    const interval = setInterval(checkReminders, 10000);
    
    // Initial check
    checkReminders();

    return () => clearInterval(interval);
  }, [reminders]);
}