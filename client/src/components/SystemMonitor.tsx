import React from 'react';
import ChromeCard from '@/components/ChromeCard';
import { Mic, Zap, Activity, Server, Clock } from 'lucide-react';

export default function SystemMonitor() {
  return (
    <div className="relative z-10 border border-white/10 bg-black/40 backdrop-blur-md p-2 rounded-lg shadow-2xl shadow-primary/10 w-full max-w-md mx-auto lg:mx-0">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
      
      <div className="grid grid-cols-2 gap-4 p-4">
        {/* Main Status Card */}
        <ChromeCard className="col-span-2 flex items-center justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <Mic className="text-primary w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium flex items-center gap-2">
                System Status
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div className="text-white font-sans font-bold text-lg tracking-tight">Voice Neural Core Active</div>
            </div>
          </div>
          {/* Audio Waveform Animation */}
          <div className="flex gap-1 items-end h-8">
            {[1,2,3,4,5,4,3,2].map((i, idx) => (
              <div 
                key={idx} 
                className="w-1 bg-primary/80 rounded-full animate-music-bar" 
                style={{
                  height: `${i * 20}%`,
                  animationDelay: `${idx * 0.1}s`,
                  animationDuration: '1.2s'
                }} 
              />
            ))}
          </div>
        </ChromeCard>
        
        {/* Metric 1: Latency */}
        <ChromeCard className="group hover:border-primary/30 transition-colors duration-300">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Response Latency</div>
            <Zap className="w-4 h-4 text-yellow-400 opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-sans font-bold text-white flex items-baseline gap-1">
            &lt; 500<span className="text-sm text-gray-400 font-normal">ms</span>
          </div>
          <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
            <Activity className="w-3 h-3" /> Human-like speed
          </div>
        </ChromeCard>
        
        {/* Metric 2: Capacity */}
        <ChromeCard className="group hover:border-primary/30 transition-colors duration-300">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Concurrent Capacity</div>
            <Server className="w-4 h-4 text-blue-400 opacity-70 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="text-2xl font-sans font-bold text-white">
            Unlimited
          </div>
          <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Zero wait times
          </div>
        </ChromeCard>

        {/* Metric 3: Uptime (Full Width) */}
        <ChromeCard className="col-span-2 group hover:border-primary/30 transition-colors duration-300 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">Operational Uptime</div>
            <div className="text-xl font-sans font-bold text-white flex items-center gap-2">
              24/7/365 <span className="text-sm text-gray-400 font-normal">Always On</span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary/20 transition-colors">
            <Clock className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors" />
          </div>
        </ChromeCard>
      </div>
    </div>
  );
}
