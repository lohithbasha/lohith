/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Shield, 
  Gamepad2, 
  Settings, 
  LayoutGrid, 
  Cpu, 
  Activity, 
  Thermometer, 
  Radio, 
  Eraser,
  MonitorPlay
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Header = () => (
  <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/80 backdrop-blur-md">
    <div className="flex items-center gap-3">
      <Radio className="text-primary w-6 h-6" />
      <span className="font-headline text-primary font-black tracking-tighter italic text-xl">KINETIC_CMD</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="p-2 hover:bg-primary/10 transition-colors text-outline-variant active:scale-95">
        <Shield className="w-6 h-6" />
      </button>
    </div>
  </header>
);

const StatusHeader = () => (
  <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-l-2 border-primary pl-6">
    <div>
      <p className="font-label text-xs tracking-widest text-outline uppercase mb-1">Current Protocol</p>
      <h1 className="font-headline text-4xl font-bold tracking-tight text-white">SYSTEM: OPTIMIZED</h1>
    </div>
    <div className="text-right">
      <p className="font-label text-xs tracking-widest text-outline uppercase mb-1">Last Sync</p>
      <p className="font-headline text-lg font-medium text-secondary">04:22:18 MS</p>
    </div>
  </section>
);

const BoostButton = () => {
  const [isBoosting, setIsBoosting] = useState(false);

  const handleBoost = () => {
    setIsBoosting(true);
    setTimeout(() => setIsBoosting(false), 2000);
  };

  return (
    <div className="lg:col-span-4 flex flex-col justify-center items-center space-y-8 bg-surface-container-low p-8 border-l border-t border-outline-variant/20">
      <div className="relative group">
        <motion.div 
          animate={{ scale: isBoosting ? [1, 1.5, 1.25] : 1, opacity: isBoosting ? [0.2, 0.5, 0.2] : 0.2 }}
          transition={{ duration: 2, repeat: isBoosting ? Infinity : 0 }}
          className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-125 group-hover:scale-150 transition-transform duration-700"
        />
        <button 
          onClick={handleBoost}
          className="relative w-56 h-56 rounded-full bg-surface-container-highest border-4 border-primary/30 flex flex-col items-center justify-center p-4 kinetic-glow hover:border-primary transition-all active:scale-95 group overflow-hidden"
        >
          <motion.div
            animate={isBoosting ? { y: [0, -10, 0], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, repeat: isBoosting ? Infinity : 0 }}
          >
            <Zap className="text-primary w-12 h-12 mb-2 fill-primary" />
          </motion.div>
          <span className="font-headline font-black text-2xl tracking-tighter text-white">KINETIC</span>
          <span className="font-headline font-black text-2xl tracking-tighter text-primary">BOOST</span>
          
          {isBoosting && (
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          )}
        </button>
      </div>
      <p className="font-label text-[10px] tracking-[0.2em] text-outline text-center uppercase">
        {isBoosting ? 'Boosting System...' : 'Initialization: Ready'}
      </p>
    </div>
  );
};

const MetricCard = ({ label, icon: Icon, value, percentage, colorClass }: { label: string, icon: any, value: string, percentage: number, colorClass: string }) => (
  <div className="bg-surface-container-high p-4 flex flex-col items-center justify-between min-h-[180px]">
    <div className="w-full flex justify-between items-start mb-2">
      <span className="font-label text-[10px] tracking-widest text-outline uppercase">{label}</span>
      <Icon className={`w-4 h-4 ${colorClass}`} />
    </div>
    <div className="relative w-20 h-20">
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <motion.path 
          initial={{ strokeDasharray: "0, 100" }}
          animate={{ strokeDasharray: `${percentage}, 100` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`circle ${colorClass}`} 
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-headline text-xl font-bold text-white">{value}</span>
      </div>
    </div>
  </div>
);

const GameCard = () => (
  <div className="bg-surface-container-highest p-6 relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-2 opacity-10">
      <Gamepad2 className="w-16 h-16" />
    </div>
    <p className="font-label text-[10px] tracking-widest text-outline uppercase mb-4">Active Game</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-surface-bright flex items-center justify-center">
        <MonitorPlay className="text-primary w-6 h-6" />
      </div>
      <div>
        <h3 className="font-headline font-bold text-lg text-white leading-none">CYBER_STRIKE_II</h3>
        <p className="font-body text-xs text-primary/70 mt-1 uppercase tracking-wider">Latency: 12ms</p>
      </div>
    </div>
  </div>
);

const CleanupCard = () => (
  <div className="bg-surface-container-highest p-6 relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-2 opacity-10">
      <Eraser className="w-16 h-16" />
    </div>
    <p className="font-label text-[10px] tracking-widest text-outline uppercase mb-4">Background Cleanup</p>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-primary animate-pulse"></div>
        <span className="font-headline font-bold text-lg text-white">ACTIVE</span>
      </div>
      <span className="font-body text-xs text-outline">12 TASKS KILLED</span>
    </div>
  </div>
);

const StatItem = ({ label, value, colorClass = "text-white" }: { label: string, value: string, colorClass?: string }) => (
  <div className="bg-surface-container p-4 border-l-2 border-outline-variant">
    <p className="font-label text-[10px] tracking-widest text-outline uppercase">{label}</p>
    <p className={`font-headline text-lg font-bold mt-1 ${colorClass}`}>{value}</p>
  </div>
);

const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 h-20 bg-surface/80 backdrop-blur-xl border-t border-outline-variant/10">
    <button className="flex flex-col items-center justify-center text-primary border-t-2 border-primary pt-2">
      <LayoutGrid className="w-6 h-6 mb-1 fill-primary" />
      <span className="font-label text-[10px] font-bold tracking-[0.1em] uppercase">Dashboard</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline-variant pt-2 hover:text-secondary transition-all active:scale-95">
      <Shield className="w-6 h-6 mb-1" />
      <span className="font-label text-[10px] font-bold tracking-[0.1em] uppercase">Security</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline-variant pt-2 hover:text-secondary transition-all active:scale-95">
      <Gamepad2 className="w-6 h-6 mb-1" />
      <span className="font-label text-[10px] font-bold tracking-[0.1em] uppercase">Library</span>
    </button>
    <button className="flex flex-col items-center justify-center text-outline-variant pt-2 hover:text-secondary transition-all active:scale-95">
      <Settings className="w-6 h-6 mb-1" />
      <span className="font-label text-[10px] font-bold tracking-[0.1em] uppercase">Settings</span>
    </button>
  </nav>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      <Header />
      
      <main className="pt-24 px-6 max-w-5xl mx-auto space-y-10">
        <StatusHeader />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <BoostButton />

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 grid grid-cols-3 gap-4">
              <MetricCard 
                label="CPU" 
                icon={Cpu} 
                value="42%" 
                percentage={42} 
                colorClass="stroke-primary" 
              />
              <MetricCard 
                label="RAM" 
                icon={Activity} 
                value="68%" 
                percentage={68} 
                colorClass="stroke-secondary" 
              />
              <MetricCard 
                label="TEMP" 
                icon={Thermometer} 
                value="54°C" 
                percentage={54} 
                colorClass="stroke-red-500" 
              />
            </div>

            <GameCard />
            <CleanupCard />
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatItem label="Network" value="982 MB/S" />
          <StatItem label="FPS Boost" value="+14.2%" colorClass="text-primary" />
          <StatItem label="Storage" value="241 GB FREE" />
          <StatItem label="Power Mode" value="EXTREME" colorClass="text-secondary" />
        </section>
      </main>

      <BottomNav />

      {/* Visual Accents */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-[60]" />
    </div>
  );
}

