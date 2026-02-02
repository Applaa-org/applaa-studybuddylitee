const API_URL = 'https://haix.ai/api';
const TABLE_NAME = 'reminders_s8k2m9p1';

export interface Reminder {
  id: number;
  title: string;
  study_time: string;
  message: string;
  is_completed: boolean;
  created_at: string;
}

export async function getReminders(): Promise<Reminder[]> {
  const response = await fetch(`${API_URL}/${TABLE_NAME}`);
  if (!response.ok) throw new Error('Failed to fetch reminders');
  return response.json();
}

export async function createReminder(data: { title: string; study_time: string; message: string }): Promise<Reminder> {
  const response = await fetch(`${API_URL}/${TABLE_NAME}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, is_completed: false }),
  });
  if (!response.ok) throw new Error('Failed to create reminder');
  return response.json();
}

export async function updateReminder(id: number, updates: Partial<Reminder>): Promise<Reminder> {
  const response = await fetch(`${API_URL}/${TABLE_NAME}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('Failed to update reminder');
  return response.json();
}

export async function deleteReminder(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${TABLE_NAME}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete reminder');
}