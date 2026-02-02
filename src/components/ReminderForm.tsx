import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { CalendarClock, Plus } from 'lucide-react';

interface Props {
  onAdd: (title: string, time: string, message: string) => void;
}

export default function ReminderForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !time) return;
    onAdd(title, time, message);
    setTitle('');
    setTime('');
    setMessage('');
  };

  return (
    <Card className="shadow-md border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <CalendarClock className="w-5 h-5 text-indigo-500" />
          Schedule a Session
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">What are we studying?</Label>
            <Input 
              id="title" 
              placeholder="e.g. Biology Chapter 4" 
              value={title} 
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">When should I remind you?</Label>
            <Input 
              id="time" 
              type="datetime-local" 
              value={time} 
              onChange={e => setTime(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Encouraging Note (Optional)</Label>
            <Textarea 
              id="message" 
              placeholder="e.g. You can do it! Just 30 minutes." 
              value={message} 
              onChange={e => setMessage(e.target.value)}
              className="resize-none"
            />
          </div>
          <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Schedule Reminder
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}