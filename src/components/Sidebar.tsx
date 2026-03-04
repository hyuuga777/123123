import React from 'react';
import { LayoutDashboard, Zap, Database, Settings, Bell, LogOut, Menu, X } from 'lucide-react';
import { View } from './types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pega-pega', label: 'Pega Pega', icon: Zap },
    { id: 'leads', label: 'Leads', icon: Database },
  ] as const;

  return (
    <aside className="w-64 border-r border-primary/20 bg-black/80 backdrop-blur-md flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <Zap className="text-black w-5 h-5 fill-current" />
        </div>
        <h2 className="text-primary text-xl font-black tracking-tighter neon-text">CYBEREXTRACT</h2>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-all ${
              currentView === item.id
                ? 'bg-primary/10 text-primary border border-primary/30'
                : 'text-slate-400 hover:text-primary hover:bg-primary/5'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-primary/10 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-slate-400 hover:text-primary hover:bg-primary/5 transition-all">
          <Settings className="w-5 h-5" />
          Configurações
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all">
          <LogOut className="w-5 h-5" />
          Sair
        </button>
      </div>
    </aside>
  );
}
