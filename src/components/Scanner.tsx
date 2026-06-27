import React, { useState } from 'react';
import { useScanner, ScanResult } from '@/hooks/useScanner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Clock, 
  Cpu, 
  AlertTriangle, 
  ShieldAlert,
  CheckCircle2,
  Share2,
  FileText
} from 'lucide-react';
import { motion } from 'framer-motion';
import * as Sonner from 'sonner';

interface ScannerProps {
  scanner: ReturnType<typeof useScanner>;
  user: { id: string; role: string };
  onBack: () => void;
}

export const Scanner: React.FC<ScannerProps> = ({ scanner, user, onBack }) => {
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleScan = async () => {
    const res = await scanner.initiateScan(user.id);
    if (res) {
      setResult(res);
    }
  };

  if (result) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setResult(null)} className="text-slate-400">
            <ArrowLeft size={20} />
          </Button>
          <h2 className="text-lg font-bold text-white">Scan Results</h2>
        </div>

        <Card className={`overflow-hidden border-2 ${result.substance === 'Unknown' ? 'border-red-500/50 bg-red-950/20' : 'border-emerald-500/50 bg-emerald-950/20'}`}>
          <CardContent className="p-0">
            <div className={`p-8 text-center ${result.substance === 'Unknown' ? 'bg-red-500/10' : 'bg-emerald-500/10'}`}>
              <div className="flex justify-center mb-4">
                {result.substance === 'Unknown' ? (
                  <div className="p-4 rounded-full bg-red-500/20 text-red-500">
                    <ShieldAlert size={48} />
                  </div>
                ) : (
                  <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-500">
                    <CheckCircle2 size={48} />
                  </div>
                )}
              </div>
              <h3 className="text-3xl font-black tracking-tight text-white uppercase">{result.substance}</h3>
              <p className={`text-sm font-bold uppercase tracking-widest mt-1 ${result.substance === 'Unknown' ? 'text-red-400' : 'text-emerald-400'}`}>
                {result.substance === 'Unknown' ? 'Detection Inconclusive' : `${result.confidence}% Confidence`}
              </p>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter flex items-center gap-1">
                    <Clock size={10} /> Timestamp
                  </span>
                  <div className="text-xs font-mono text-slate-300">
                    {new Date(result.timestamp).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter flex items-center gap-1">
                    <MapPin size={10} /> Location
                  </span>
                  <div className="text-xs font-mono text-slate-300">
                    {result.location?.lat.toFixed(4)}, {result.location?.lng.toFixed(4)}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter flex items-center gap-1">
                    <Cpu size={10} /> Device ID
                  </span>
                  <div className="text-xs font-mono text-slate-300">
                    {result.deviceId}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter flex items-center gap-1">
                    <Share2 size={10} /> Operator
                  </span>
                  <div className="text-xs font-mono text-slate-300">
                    {result.operatorId}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex gap-2">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  <FileText size={16} /> Save Report
                </Button>
                <Button variant="secondary" className="bg-slate-800 text-white hover:bg-slate-700">
                  <Share2 size={16} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          variant="outline" 
          className="w-full border-slate-800 text-slate-400"
          onClick={() => setResult(null)}
        >
          Return to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-slate-400">
          <ArrowLeft size={20} />
        </Button>
        <h2 className="text-lg font-bold text-white">New Sample Analysis</h2>
      </div>

      <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 flex flex-col items-center justify-center p-8 group">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/46bee48b-6a6e-4276-a053-8c1f09cea5d0/handheld-scanner-8978664a-1782587913867.webp" 
          alt="Scanner" 
          className={`w-full h-full object-contain transition-all duration-700 ${scanner.isScanning ? 'opacity-20 scale-95 blur-sm' : 'opacity-100'}`}
        />
        
        {scanner.isScanning ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6">
            <div className="relative w-48 h-48">
              <motion.div 
                className="absolute inset-0 border-4 border-blue-500 rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <motion.div 
                className="absolute inset-4 border-4 border-cyan-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Search size={48} className="text-blue-500 animate-pulse" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Analyzing Molecular Structure</h3>
              <div className="flex items-center gap-2 justify-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute bottom-8 left-8 right-8">
             {scanner.status === 'connected' ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
                   <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    <span className="text-sm font-bold text-white">Scanner Ready</span>
                   </div>
                   <span className="text-[10px] text-emerald-400 uppercase font-black">Calibrated</span>
                </div>
             ) : (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3">
                  <AlertTriangle className="text-red-500" size={20} />
                  <span className="text-sm font-bold text-white">Device Not Connected</span>
                </div>
             )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Button 
          size="lg" 
          className="w-full h-20 bg-blue-600 hover:bg-blue-700 text-white font-black text-xl uppercase tracking-tighter rounded-2xl shadow-xl shadow-blue-900/20 flex flex-col items-center justify-center disabled:opacity-50"
          onClick={handleScan}
          disabled={scanner.isScanning || scanner.status !== 'connected'}
        >
          {scanner.isScanning ? 'Processing...' : 'Initiate Molecular Scan'}
          {!scanner.isScanning && <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mt-1">Manual Sample Detection</span>}
        </Button>
        
        <p className="text-[10px] text-center text-slate-500 uppercase font-bold tracking-widest leading-tight">
          Ensure target sample is within focal range of the optical sensor.<br/>Hold device steady during analysis.
        </p>
      </div>
    </div>
  );
};
