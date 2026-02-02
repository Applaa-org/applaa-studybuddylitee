import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import Encouragement from '@/components/Encouragement';
import ReminderForm from '@/components/ReminderForm';
import ReminderList from '@/components/ReminderList';
import { useReminders } from '@/hooks/useReminders';
import { useReminderNotifications } from '@/hooks/useReminderNotifications';
import { Skeleton } from '@/components/ui/skeleton';

const Index = () => {
  const { reminders, loading, addReminder, toggleComplete, removeReminder } = useReminders();
  
  // This hook will monitor the reminders and trigger popups when the time arrives
  useReminderNotifications(reminders);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form & Encouragement */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Hello, Student! 👋</h2>
              <p className="text-slate-500">Ready to make some progress today?</p>
            </div>
            
            <Encouragement />
            
            <ReminderForm onAdd={addReminder} />
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">Your Study Plan</h2>
              <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                {reminders.filter(r => !r.is_completed).length} Upcoming
              </span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Skeleton key={i} className="h-24 w-full rounded-xl" />
                ))}
              </div>
            ) : (
              <ReminderList 
                reminders={reminders} 
                onToggle={toggleComplete} 
                onDelete={removeReminder} 
              />
            )}
          </div>

        </div>
      </main>

      <MadeWithApplaa />
    </div>
  );
};

export default Index;