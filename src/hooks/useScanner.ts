import { useState, useEffect, useCallback } from 'react';
import * as Sonner from 'sonner';

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';
export type ConnectionType = 'BLE' | 'USB-C' | 'Wi-Fi' | null;

export interface ScanResult {
  id: string;
  substance: string | 'Unknown';
  confidence: number;
  timestamp: string;
  deviceId: string;
  operatorId: string;
  location: {
    lat: number;
    lng: number;
  } | null;
  status: 'synced' | 'pending';
}

const DRUGS = [
  { name: 'Cocaine', confidenceRange: [85, 99] },
  { name: 'Heroin', confidenceRange: [80, 98] },
  { name: 'Methamphetamine', confidenceRange: [90, 99] },
  { name: 'Cannabis', confidenceRange: [75, 95] },
  { name: 'Fentanyl', confidenceRange: [92, 99] },
  { name: 'MDMA', confidenceRange: [88, 97] },
];

export const useScanner = () => {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [connectionType, setConnectionType] = useState<ConnectionType>(null);
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);

  // Load history from local storage
  useEffect(() => {
    const saved = localStorage.getItem('scan_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  // Save history to local storage
  useEffect(() => {
    localStorage.setItem('scan_history', JSON.stringify(history));
  }, [history]);

  const connect = useCallback(async (type: ConnectionType = 'BLE') => {
    setStatus('connecting');
    setConnectionType(type);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setStatus('connected');
    Sonner.toast.success(`Scanner connected via ${type}`);
  }, []);

  const disconnect = useCallback(() => {
    setStatus('disconnected');
    setConnectionType(null);
    Sonner.toast.info('Scanner disconnected');
  }, []);

  const initiateScan = useCallback(async (operatorId: string) => {
    if (status !== 'connected') {
      Sonner.toast.error('Scanner not connected');
      return;
    }

    setIsScanning(true);
    Sonner.toast.loading('Initializing molecular analysis...');

    // Simulate scan delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    const isSuccess = Math.random() > 0.1;
    let result: ScanResult;

    if (isSuccess) {
      const drug = DRUGS[Math.floor(Math.random() * DRUGS.length)];
      const confidence = Math.floor(Math.random() * (drug.confidenceRange[1] - drug.confidenceRange[0])) + drug.confidenceRange[0];
      
      result = {
        id: crypto.randomUUID(),
        substance: drug.name,
        confidence,
        timestamp: new Date().toISOString(),
        deviceId: 'DS-9000-X1',
        operatorId,
        location: {
          lat: 40.7128 + (Math.random() - 0.5) * 0.01,
          lng: -74.0060 + (Math.random() - 0.5) * 0.01,
        },
        status: navigator.onLine ? 'synced' : 'pending',
      };
      
      Sonner.toast.dismiss();
      Sonner.toast.success(`Positive Detection: ${drug.name} (${confidence}%)`);
    } else {
      result = {
        id: crypto.randomUUID(),
        substance: 'Unknown',
        confidence: 0,
        timestamp: new Date().toISOString(),
        deviceId: 'DS-9000-X1',
        operatorId,
        location: {
          lat: 40.7128,
          lng: -74.0060,
        },
        status: navigator.onLine ? 'synced' : 'pending',
      };
      Sonner.toast.dismiss();
      Sonner.toast.error('Inconclusive result. Please re-scan.');
    }

    setLastScan(result);
    setHistory(prev => [result, ...prev]);
    setIsScanning(false);
    
    // Simulate battery drain
    setBatteryLevel(prev => Math.max(0, prev - 2));

    return result;
  }, [status]);

  const syncHistory = useCallback(async () => {
    const pending = history.filter(h => h.status === 'pending');
    if (pending.length === 0) return;

    Sonner.toast.loading(`Syncing ${pending.length} records to cloud...`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setHistory(prev => prev.map(h => ({ ...h, status: 'synced' })));
    Sonner.toast.success('All records synchronized');
  }, [history]);

  return {
    status,
    connectionType,
    batteryLevel,
    isScanning,
    lastScan,
    history,
    connect,
    disconnect,
    initiateScan,
    syncHistory,
  };
};
