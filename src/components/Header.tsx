import { Link } from '@tanstack/react-router';
import { GraduationCap, BookOpen, Info } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-indigo-200 shadow-lg group-hover:scale-105 transition-transform">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            StudyBuddyLite
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" /> Dashboard
          </Link>
          <Link to="/about" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1.5">
            <Info className="w-4 h-4" /> About
          </Link>
        </nav>
      </div>
    </header>
  );
}