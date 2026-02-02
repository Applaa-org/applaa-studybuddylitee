import { useEffect } from 'react';
import { useReminders } from './useReminders';
import { showSuccess } from '../utils/toast';

export function useReminderNotifications() {
  const { reminders, refresh } = useReminders();

  useEffect(() => {
    // Check for reminders every 30 seconds
    const interval = setInterval(() => {
      checkReminders();
    }, 30000);

    // Initial check
    checkReminders();

    return () => clearInterval(interval);
  }, [reminders]);

  const checkReminders = () => {
    const now = new Date();
    
    reminders.forEach(reminder => {
      const reminderTime = new Date(reminder.study_time);
      const timeDiff = reminderTime.getTime() - now.getTime();
      
      // If reminder time has passed (within 5 minutes) and not completed
      if (timeDiff <= 0 && timeDiff > -300000 && !reminder.is_completed) {
        // Show notification
        showSuccess(
          `⏰ Time to study: ${reminder.title}! ${reminder.message || "You've got this!"}`
        );
        
        // Mark as completed so we don't show it again
        refresh();
      }
    });
  };
}