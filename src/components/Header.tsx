import React from 'react';
import { Search, Bell, Settings, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-primary/20 bg-black/80 backdrop-blur-md px-8 py-4 sticky top-0 z-50">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 w-4 h-4" />
          <input
            type="text"
            placeholder="Scanning database..."
            className="w-full bg-primary/5 border border-primary/20 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none text-slate-100 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_5px_#25d1f4]"></span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="h-10 w-10 rounded-full border border-primary/40 p-0.5 cursor-pointer hover:border-primary transition-all">
          <img
            src="https://picsum.photos/seed/cyber/100/100"
            alt="User avatar"
            className="rounded-full w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
