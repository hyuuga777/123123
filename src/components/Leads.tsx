import React from 'react';
import { Search, Filter, RefreshCw, Download, MoreVertical, MapPin, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_LEADS } from '../types';
import { motion } from 'motion/react';

export default function Leads() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary mb-2">
            <span className="h-1 w-8 bg-primary"></span>
            <span className="text-xs font-black uppercase tracking-[0.3em]">Neural Extraction Active</span>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">Leads <span className="text-primary">Database</span></h1>
          <p className="text-slate-400 mt-2 max-w-md">Real-time technological extraction feed. Proprietary scraping protocols engaged.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-all">
            <Filter className="w-4 h-4 text-primary" />
            Filtros Avançados
          </button>
          <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-primary/50 px-4 py-2 rounded-lg text-sm font-bold transition-all">
            <RefreshCw className="w-4 h-4 text-primary" />
            Atualizar
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="bg-primary/10 border border-primary text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
          Todos os Leads
        </button>
        {['Recentemente Extraídos', 'Prioridade Alta', 'Arquivados'].map((tab) => (
          <button key={tab} className="bg-slate-900/50 border border-slate-800 text-slate-400 hover:border-primary/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all">
            {tab}
          </button>
        ))}
      </div>

      <div className="cyber-card p-0 overflow-hidden neon-border">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/5 border-b border-primary/20">
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary">Lead / Telefone</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary">Idade</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary">Localização</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary">Categoria</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary">Data de Extração</th>
                <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-primary text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/10">
              {MOCK_LEADS.map((lead, i) => (
                <motion.tr
                  key={lead.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-primary/5 transition-colors group"
                >
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-white font-bold group-hover:text-primary transition-colors">{lead.name}</span>
                      <span className="text-xs text-slate-500 font-mono tracking-tighter flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-green-500" />
                        {lead.phone}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-slate-300 font-mono">{lead.age}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <MapPin className="text-primary/60 w-3 h-3" />
                      <span className="text-slate-300 text-sm">{lead.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded text-[10px] font-black uppercase ${
                      lead.category === 'Masculino' ? 'bg-primary/10 border border-primary/30 text-primary' :
                      lead.category === 'Feminino' ? 'bg-pink-500/10 border border-pink-500/30 text-pink-400' :
                      'bg-slate-800 border border-slate-700 text-slate-400'
                    }`}>
                      {lead.category}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-400 font-mono text-sm">{lead.date}</td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-1 hover:text-primary transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-sm text-slate-500 italic">
          Showing <span className="text-primary font-mono">05</span> of <span className="text-slate-300 font-mono">1,492</span> leads extracted in the last 24h
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded border border-slate-800 hover:border-primary/50 text-slate-400 hover:text-primary transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded border border-primary bg-primary/10 text-primary font-bold">1</button>
          <button className="w-10 h-10 flex items-center justify-center rounded border border-slate-800 hover:border-primary/50 text-slate-400 hover:text-primary transition-all">2</button>
          <button className="w-10 h-10 flex items-center justify-center rounded border border-slate-800 hover:border-primary/50 text-slate-400 hover:text-primary transition-all">3</button>
          <button className="w-10 h-10 flex items-center justify-center rounded border border-slate-800 hover:border-primary/50 text-slate-400 hover:text-primary transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
