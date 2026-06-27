import React, { useState } from 'react';
import { useScanner, ScanResult } from '@/hooks/useScanner';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2,
  Calendar,
  CloudCheck,
  CloudOff
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ScanHistoryProps {
  scanner: ReturnType<typeof useScanner>;
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({ scanner }) => {
  const [search, setSearch] = useState('');

  const filtered = scanner.history.filter(h => 
    h.substance.toLowerCase().includes(search.toLowerCase()) ||
    h.operatorId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white uppercase tracking-tight">Evidence Logs</h2>
        <Button variant="ghost" size="sm" className="text-blue-400 h-8 gap-2">
          <Download size={14} /> Export
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
        <Input 
          placeholder="Search by substance or ID..." 
          className="pl-10 bg-slate-900 border-slate-800 text-white h-12 rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-3 pb-8">
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-800">
               <Filter className="text-slate-600" size={24} />
            </div>
            <h3 className="text-slate-400 font-bold">No records found</h3>
            <p className="text-xs text-slate-600">Try adjusting your search filters</p>
          </div>
        ) : (
          filtered.map((item) => (
            <div 
              key={item.id}
              className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between hover:bg-slate-800 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl ${item.substance === 'Unknown' ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                  {item.substance === 'Unknown' ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white">{item.substance}</h4>
                    {item.substance !== 'Unknown' && (
                       <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-emerald-500/30 text-emerald-500 bg-emerald-500/5">
                        {item.confidence}%
                       </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                    <Calendar size={10} />
                    <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{item.operatorId}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                 {item.status === 'synced' ? (
                   <CloudCheck size={14} className="text-emerald-500/50" />
                 ) : (
                   <CloudOff size={14} className="text-amber-500/50" />
                 )}
                 <ChevronRight size={16} className="text-slate-600 group-hover:text-white" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
