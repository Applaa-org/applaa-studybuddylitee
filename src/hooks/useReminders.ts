import { useState, useEffect } from 'react';
import { getReminders, createReminder, updateReminder, deleteReminder, type Reminder } from '../lib/api';
import { showSuccess, showError } from '../utils/toast';

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReminders = async () => {
    try {
      setLoading(true);
      const data = await getReminders();
      // Sort by time
      setReminders(data.sort((a, b) => new Date(a.study_time).getTime() - new Date(b.study_time).getTime()));
    } catch (err) {
      showError('Could not load your study plan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReminders();
  }, []);

  const addReminder = async (title: string, time: string, message: string) => {
    try {
      const newItem = await createReminder({ title, study_time: time, message });
      setReminders(prev => [...prev, newItem].sort((a, b) => new Date(a.study_time).getTime() - new Date(b.study_time).getTime()));
      showSuccess('Study session scheduled! You got this!');
    } catch (err) {
      showError('Failed to schedule reminder.');
    }
  };

  const toggleComplete = async (id: number) => {
    const item = reminders.find(r => r.id === id);
    if (!item) return;
    try {
      const updated = await updateReminder(id, { is_completed: !item.is_completed });
      setReminders(prev => prev.map(r => r.id === id ? updated : r));
      if (!item.is_completed) showSuccess('Great job finishing that session!');
    } catch (err) {
      showError('Failed to update status.');
    }
  };

  const removeReminder = async (id: number) => {
    try {
      await deleteReminder(id);
      setReminders(prev => prev.filter(r => r.id !== id));
      showSuccess('Reminder removed.');
    } catch (err) {
      showError('Failed to delete reminder.');
    }
  };

  return { reminders, loading, addReminder, toggleComplete, removeReminder, refresh: loadReminders };
}