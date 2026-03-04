import React, { useState } from 'react';
import { MapPin, Zap, Crosshair, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

export default function PegaPega() {
  const [logs, setLogs] = useState([
    '[INFO] Interface Pega Pega initialized...',
    '[READY] Waiting for geospatial coordinates...',
    '[LINK] Satellite link established via AWS-BR-S01',
    '[WAIT] Waiting for user input to begin extraction sequence_',
  ]);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-primary mb-2">
          <span className="h-1 w-8 bg-primary"></span>
          <span className="text-xs font-black uppercase tracking-[0.3em]">Protocol V2.04.1</span>
        </div>
        <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">Pega <span className="text-primary">Pega</span></h1>
        <p className="text-slate-400 mt-2 max-w-md">Lead Extraction Neural Interface</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="cyber-card">
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="text-primary w-5 h-5" />
              <h3 className="text-lg font-black uppercase tracking-tighter">Target Parameters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-primary/60">State / Estado</label>
                <select className="w-full bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-all appearance-none text-slate-300">
                  <option>Select Brazilian State</option>
                  <option>São Paulo</option>
                  <option>Rio de Janeiro</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-primary/60">City / Cidade</label>
                <select className="w-full bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-all appearance-none text-slate-300">
                  <option>Select City</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 mb-12">
              <label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Target Niche / Segmento</label>
              <input
                type="text"
                placeholder="e.g. Technology, Real Estate, Health..."
                className="w-full bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition-all text-slate-300"
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <button className="w-full max-w-md py-4 bg-primary hover:bg-primary/80 text-black font-black uppercase italic tracking-tighter text-xl rounded-lg shadow-[0_0_30px_rgba(37,209,244,0.3)] transition-all active:scale-95 flex items-center justify-center gap-3">
                <Zap className="w-6 h-6 fill-current" />
                Initialize Pega Pega
              </button>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest italic">Critical: Process will consume 10 extraction tokens</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Available Credits', value: '1.250', sub: '+5.2% refill in 12h' },
              { label: 'Daily Extractions', value: '42/100', progress: 42 },
              { label: 'Active Nodes', value: '12', status: 'ONLINE' },
            ].map((item) => (
              <div key={item.label} className="cyber-card p-4">
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-2">{item.label}</p>
                <p className="text-2xl font-black text-white">{item.value}</p>
                {item.progress !== undefined && (
                  <div className="mt-2 h-1 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${item.progress}%` }} />
                  </div>
                )}
                {item.sub && <p className="text-[9px] text-primary mt-1 font-bold">{item.sub}</p>}
                {item.status && <p className="text-[9px] text-green-400 mt-1 font-bold flex items-center gap-1"><span className="w-1 h-1 bg-green-400 rounded-full animate-pulse" /> {item.status}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="cyber-card aspect-square relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/800')] bg-cover bg-center grayscale opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            
            <div className="relative h-full flex flex-col p-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Live Geospatial Feed</span>
                </div>
                <span className="text-[9px] font-mono text-slate-500">LAT: -23.5505 | LNG: -46.6333</span>
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <div className="relative">
                  <div className="w-32 h-32 border border-primary/40 rounded-full animate-ping absolute inset-0" />
                  <div className="w-32 h-32 border border-primary/20 rounded-full flex items-center justify-center">
                    <Crosshair className="text-primary w-8 h-8 animate-pulse" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-black/60 border border-primary/20 p-2 rounded text-[9px] font-mono">
                  SCANNING_NODES: 104
                </div>
                <div className="bg-black/60 border border-primary/20 p-2 rounded text-[9px] font-mono">
                  SIGNAL_STRENGTH: 98%
                </div>
              </div>
            </div>
          </div>

          <div className="cyber-card h-48 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest">System Console</span>
            </div>
            <div className="flex-1 font-mono text-[10px] text-primary/80 space-y-1 overflow-y-auto">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-primary/40">&gt;</span>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
