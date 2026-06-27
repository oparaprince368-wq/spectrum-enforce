import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, Key, UserCheck } from 'lucide-react';
import * as Sonner from 'sonner';

interface AuthProps {
  onLogin: (user: { id: string; role: string }) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'login' | 'license'>('login');
  const [operatorId, setOperatorId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Officer');
  const [licenseKey, setLicenseKey] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!operatorId || !password) {
      Sonner.toast.error('Please enter Operator ID and Password');
      return;
    }
    // Simulate login
    setStep('license');
    Sonner.toast.success('Identity verified. Please activate license.');
  };

  const handleLicense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseKey) {
      Sonner.toast.error('License key required');
      return;
    }
    // Simulate license activation
    Sonner.toast.success('License activated. Welcome, ' + operatorId);
    onLogin({ id: operatorId, role });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 bg-[url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/46bee48b-6a6e-4276-a053-8c1f09cea5d0/app-interface-mockup-d36145ed-1782587914101.webp')] bg-cover bg-blend-overlay">
      <Card className="w-full max-w-md border-slate-800 bg-slate-900/90 backdrop-blur-xl shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto bg-blue-600/20 p-3 rounded-full w-fit mb-4">
            <Shield className="w-10 h-10 text-blue-500" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-white">Narcotics Analysis System</CardTitle>
          <CardDescription className="text-slate-400">
            {step === 'login' ? 'Authorized Personnel Entry' : 'Device License Activation'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="operator-id" className="text-slate-300">Operator ID / Badge Number</Label>
                <div className="relative">
                  <UserCheck className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input 
                    id="operator-id" 
                    placeholder="e.g. LEO-8842" 
                    className="pl-10 bg-slate-950 border-slate-800 text-white"
                    value={operatorId}
                    onChange={(e) => setOperatorId(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="bg-slate-950 border-slate-800 text-white"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-slate-300">Operational Role</Label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger className="bg-slate-950 border-slate-800 text-white">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                    <SelectItem value="Officer">Field Officer</SelectItem>
                    <SelectItem value="Customs">Customs Inspector</SelectItem>
                    <SelectItem value="Forensics">Forensic Tech</SelectItem>
                    <SelectItem value="Admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6">
                Verify Identity
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLicense} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="license-key" className="text-slate-300">Authentication Token / License Key</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input 
                    id="license-key" 
                    placeholder="XXXX-XXXX-XXXX-XXXX" 
                    className="pl-10 bg-slate-950 border-slate-800 text-white tracking-widest uppercase"
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Enter the license key provided with your portable detection unit.
                </p>
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6">
                Activate License
              </Button>
              <Button 
                variant="ghost" 
                type="button" 
                className="w-full text-slate-400 hover:text-white"
                onClick={() => setStep('login')}
              >
                Back to Login
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <p className="text-[10px] text-center text-slate-600 uppercase tracking-tighter">
            Property of Federal Law Enforcement Agency. Unauthorized access is strictly prohibited.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};
