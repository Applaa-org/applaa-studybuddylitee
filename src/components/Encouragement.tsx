import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const messages = [
  "Every small step counts. You're doing great!",
  "Focus on progress, not perfection.",
  "Your future self will thank you for studying today.",
  "Take a deep breath. You've got this!",
  "Mistakes are proof that you are trying.",
  "Believe in yourself and all that you are.",
  "The expert in anything was once a beginner.",
  "Success is the sum of small efforts repeated daily."
];

export default function Encouragement() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setMsg(messages[Math.floor(Math.random() * messages.length)]);
  }, []);

  return (
    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-12 h-12 text-indigo-600" />
      </div>
      <CardContent className="pt-6">
        <p className="text-indigo-800 font-medium italic text-center">
          "{msg}"
        </p>
      </CardContent>
    </Card>
  );
}