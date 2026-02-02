import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, Heart, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">About StudyBuddyLite</h1>
          <p className="text-lg text-slate-600">Your gentle companion for academic success.</p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 leading-relaxed">
              StudyBuddyLite was created to reduce the stress of studying. We believe that gentle reminders and positive reinforcement are more effective than high-pressure alerts. Our goal is to help you build consistent study habits without the burnout.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                How it Works
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600 space-y-4">
              <p>1. <strong>Schedule:</strong> Tell us what you're studying and when.</p>
              <p>2. <strong>Encourage:</strong> Add a little note to your future self.</p>
              <p>3. <strong>Remind:</strong> We'll keep your schedule safe and remind you when it's time to focus.</p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-800">
                <ShieldAlert className="w-5 h-5" />
                Disclaimer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-amber-700 text-sm italic">
              StudyBuddyLite is an educational aid only. It is designed to assist with organization and motivation but does not guarantee academic results. Please use this tool as part of a balanced study plan.
            </CardContent>
          </Card>
        </div>
      </main>
      <MadeWithApplaa />
    </div>
  );
}