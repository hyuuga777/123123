import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import PegaPega from './components/PegaPega';
import Leads from './components/Leads';
import { View } from './types';
import { Shield } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'pega-pega':
        return <PegaPega />;
      case 'leads':
        return <Leads />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background-dark">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
          {renderView()}
        </main>

        <footer className="border-t border-primary/10 py-6 px-8 bg-black">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 uppercase tracking-widest font-bold">
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 text-primary" />
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_#25d1f4]"></span>
              Connection Secure: AES-256 Extraction Protocol
            </div>
            <div>© 2024 CyberExtract Neural Network. All Rights Reserved.</div>
            <div className="flex gap-4">
              <span className="text-slate-500">System Status: <span className="text-primary">Online</span></span>
              <span className="text-slate-500">Latency: <span className="text-primary">24ms</span></span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
