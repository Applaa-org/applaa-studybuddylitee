import { Reminder } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, Trash2, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface Props {
  reminders: Reminder[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ReminderList({ reminders, onToggle, onDelete }: Props) {
  if (reminders.length === 0) {
    return (
      <div className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
        <p className="text-slate-500">No study sessions scheduled yet.</p>
        <p className="text-sm text-slate-400">Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {reminders.map(reminder => (
        <Card key={reminder.id} className={cn(
          "transition-all duration-200 border-l-4",
          reminder.is_completed ? "border-l-green-500 opacity-75" : "border-l-indigo-500"
        )}>
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <button 
                onClick={() => onToggle(reminder.id)}
                className="mt-1 text-slate-400 hover:text-indigo-600 transition-colors"
              >
                {reminder.is_completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>
              <div className="flex-1">
                <h3 className={cn(
                  "font-semibold text-slate-800",
                  reminder.is_completed && "line-through text-slate-400"
                )}>
                  {reminder.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                  <Clock className="w-3 h-3" />
                  {format(new Date(reminder.study_time), 'PPP p')}
                </div>
                {reminder.message && (
                  <p className="text-sm text-slate-600 mt-2 italic bg-slate-50 p-2 rounded border border-slate-100">
                    "{reminder.message}"
                  </p>
                )}
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => onDelete(reminder.id)}
              className="text-slate-400 hover:text-red-500 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}