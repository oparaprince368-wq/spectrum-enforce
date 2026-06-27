import React, { useState } from 'react';
import { useScanner } from '@/hooks/useScanner';
import { 
  Bluetooth, 
  BluetoothConnected, 
  Battery, 
  Wifi, 
  Database, 
  History as HistoryIcon, 
  Settings, 
  Activity,
  PlusCircle,
  ShieldCheck,
  Zap,
  Radio,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Scanner } from './Scanner';
import { ScanHistory } from './ScanHistory';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardProps {
  user: { id: string; role: string };
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const scanner = useScanner();
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'scan' | 'settings'>('home');

  const getStatusColor = () => {
    if (scanner.status === 'connected') return 'text-emerald-500';
    if (scanner.status === 'connecting') return 'text-amber-500 animate-pulse';
    return 'text-slate-500';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'scan':
        return <Scanner scanner={scanner} user={user} onBack={() => setActiveTab('home')} />;
      case 'history':
        return <ScanHistory scanner={scanner} />;
      default:
        return (
          <div className="space-y-6">
            {/* Connection Status Card */}
            <Card className="bg-slate-900 border-slate-800 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4">
                 <Badge variant={scanner.status === 'connected' ? 'default' : 'secondary'} className={scanner.status === 'connected' ? 'bg-emerald-600' : 'bg-slate-700'}>
                    {scanner.status.toUpperCase()}
                 </Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-2xl bg-slate-950 border border-slate-800 ${getStatusColor()}`}>
                    {scanner.status === 'connected' ? <BluetoothConnected size={32} /> : <Bluetooth size={32} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Handheld Unit</h3>
                    <p className="text-sm text-slate-400">
                      {scanner.status === 'connected' ? `Model DS-9000-X1 via ${scanner.connectionType}` : 'No device connected'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 uppercase font-bold">Battery</span>
                      <Battery size={14} className={scanner.batteryLevel < 20 ? 'text-red-500' : 'text-emerald-500'} />
                    </div>
                    <div className="text-xl font-bold text-white">{scanner.batteryLevel}%</div>
                  </div>
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-slate-500 uppercase font-bold">Signal</span>
                      <Radio size={14} className="text-blue-500" />
                    </div>
                    <div className="text-xl font-bold text-white">-42 dBm</div>
                  </div>
                </div>

                <div className="mt-6">
                  {scanner.status === 'connected' ? (
                    <Button 
                      variant="outline" 
                      className="w-full border-red-500/20 text-red-400 hover:bg-red-500/10"
                      onClick={() => scanner.disconnect()}
                    >
                      Disconnect Device
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                       <Button 
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={() => scanner.connect('BLE')}
                        disabled={scanner.status === 'connecting'}
                      >
                        {scanner.status === 'connecting' ? 'Connecting...' : 'Connect BLE'}
                      </Button>
                      <Button 
                        variant="secondary"
                        className="bg-slate-800 text-white hover:bg-slate-700"
                        onClick={() => scanner.connect('USB-C')}
                        disabled={scanner.status === 'connecting'}
                      >
                        USB-C
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="secondary" 
                className="h-32 flex flex-col items-center justify-center gap-2 bg-slate-900 border-slate-800 text-white hover:bg-slate-800"
                onClick={() => setActiveTab('scan')}
              >
                <div className="p-3 bg-blue-600 rounded-full">
                  <PlusCircle size={24} />
                </div>
                <span className="font-semibold text-sm">New Scan</span>
              </Button>
              <Button 
                variant="secondary" 
                className="h-32 flex flex-col items-center justify-center gap-2 bg-slate-900 border-slate-800 text-white hover:bg-slate-800"
                onClick={() => setActiveTab('history')}
              >
                <div className="p-3 bg-slate-800 rounded-full">
                  <HistoryIcon size={24} />
                </div>
                <span className="font-semibold text-sm">Scan History</span>
              </Button>
            </div>

            {/* Device Health */}
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-6">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Device Integrity</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="text-emerald-500" size={18} />
                      <span className="text-sm text-white">Calibration Status</span>
                    </div>
                    <Badge variant="outline" className="text-emerald-500 border-emerald-500/20">Optimal</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Zap className="text-amber-500" size={18} />
                      <span className="text-sm text-white">Sensor Temp</span>
                    </div>
                    <span className="text-sm text-slate-400">32.4°C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <RefreshCw className="text-blue-500" size={18} />
                      <span className="text-sm text-white">Cloud Sync</span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-6 text-[10px] text-blue-400" onClick={() => scanner.syncHistory()}>
                      Sync Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Operator Info */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  {user.id.substring(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{user.id}</div>
                  <div className="text-[10px] text-slate-500 uppercase">{user.role}</div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-slate-500 hover:text-white" onClick={onLogout}>
                Log Out
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col max-w-md mx-auto relative overflow-hidden">
      {/* Status Bar */}
      <header className="px-6 pt-12 pb-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Activity className="text-blue-500" size={20} />
          <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">Spectra<span className="text-blue-500">Guard</span></h1>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
           <div className="flex items-center gap-1">
            <Wifi size={14} className={navigator.onLine ? 'text-emerald-500' : 'text-slate-600'} />
            <Database size={14} className={scanner.history.some(h => h.status === 'pending') ? 'text-amber-500' : 'text-slate-600'} />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold">{scanner.batteryLevel}%</span>
            <Battery size={14} className={scanner.batteryLevel < 20 ? 'text-red-500' : 'text-emerald-500'} />
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 px-6 py-4 flex items-center justify-around z-20">
        <button 
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-500' : 'text-slate-500'}`}
          onClick={() => setActiveTab('home')}
        >
          <Activity size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Dash</span>
        </button>
        <button 
          className={`flex flex-col items-center gap-1 ${activeTab === 'scan' ? 'text-blue-500' : 'text-slate-500'}`}
          onClick={() => setActiveTab('scan')}
        >
          <PlusCircle size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Scan</span>
        </button>
        <button 
          className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-blue-500' : 'text-slate-500'}`}
          onClick={() => setActiveTab('history')}
        >
          <HistoryIcon size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Logs</span>
        </button>
        <button 
          className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-blue-500' : 'text-slate-500'}`}
        >
          <Settings size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Setup</span>
        </button>
      </nav>
    </div>
  );
};
