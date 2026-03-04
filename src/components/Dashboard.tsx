import React from 'react';
import { Users, Activity, CheckCircle, Globe, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Leads', value: '128.462', change: '+12.5%', icon: Users, color: 'primary' },
    { label: 'Active Threads', value: '12', status: 'STABLE', icon: Activity, color: 'primary' },
    { label: 'Success Rate', value: '98.2%', change: '-1.2%', icon: CheckCircle, color: 'primary' },
    { label: 'Latency', value: '24ms', status: 'OPTIMAL', icon: Globe, color: 'primary' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic">System <span className="text-primary">Overview</span></h1>
          <p className="text-slate-500 font-mono text-xs mt-1 uppercase tracking-widest">Real-time data telemetry // Sector 7-G</p>
        </div>
        <button className="cyber-button">
          Refresh Matrix
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="cyber-card group hover:border-primary/40 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
              <stat.icon className="w-4 h-4 text-primary/60 group-hover:text-primary transition-colors" />
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-white">{stat.value}</h3>
              {stat.change && (
                <span className={`text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change}
                </span>
              )}
            </div>
            <div className="mt-4 h-1 bg-slate-900 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '70%' }}
                className="h-full bg-primary shadow-[0_0_10px_rgba(37,209,244,0.5)]"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 cyber-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              Lead Distribution by City
            </h3>
            <span className="text-primary font-mono text-xs">45,000 PEAK</span>
          </div>
          <div className="h-64 flex items-end justify-between gap-4 px-4">
            {['SP', 'RJ', 'BH', 'CT', 'PA', 'BSB'].map((city, i) => (
              <div key={city} className="flex-1 flex flex-col items-center gap-3">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.random() * 80 + 20}%` }}
                  className="w-full bg-primary/20 border-t-2 border-primary relative group"
                >
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                <span className="text-[10px] font-bold text-slate-500">{city}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cyber-card">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6">Gender Distribution</h3>
          <div className="space-y-6">
            {[
              { label: 'Mulher', value: '48%', width: '48%' },
              { label: 'Homem', value: '42%', width: '42%' },
              { label: 'Trans', value: '10%', width: '10%' },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="text-primary">{item.value}</span>
                </div>
                <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.width }}
                    className="h-full bg-primary shadow-[0_0_10px_rgba(37,209,244,0.3)]"
                  />
                </div>
              </div>
            ))}
            <div className="pt-6 border-t border-primary/10 text-center">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Total Sample Population</p>
              <p className="text-2xl font-black text-white">128,462</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
