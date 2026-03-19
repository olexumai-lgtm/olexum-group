import React, { useState, useRef } from 'react';
import ChromeCard from '@/components/ChromeCard';
import { Play, Pause } from 'lucide-react';

export default function VoiceVault() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [duration, setDuration] = useState("00:00");
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Use the uploaded audio file
  const audioSrc = "/audio/CallRecording_edited.mp3";

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const togglePlay = async () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Playback failed:", err);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 1;
    setProgress((current / dur) * 100);
    setCurrentTime(formatTime(current));
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(formatTime(audioRef.current.duration));
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - bounds.left) / bounds.width));
    const newTime = percent * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(percent * 100);
    setCurrentTime(formatTime(newTime));
  };

  return (
    <div className="relative z-10 w-full max-w-md mx-auto lg:mx-0 group">
      {/* Ambient Glow */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-primary/30 via-rose-500/20 to-primary/30 rounded-full blur-3xl transition-opacity duration-1000 ${isPlaying ? 'opacity-60' : 'opacity-10'}`} />
      
      <ChromeCard className="relative overflow-hidden border-white/10 bg-black/80 backdrop-blur-2xl shadow-2xl flex flex-col items-center justify-center h-[360px] rounded-[2rem]">
        
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none" />

        {/* Context Header */}
        <div className="absolute top-8 left-0 right-0 text-center z-20 px-6">
          <h3 className="text-white font-sans font-bold text-lg tracking-tight mb-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            Live Booking Demo
          </h3>
          <p className="text-blue-200/60 text-xs font-medium tracking-wide uppercase">
            Listen to AI Handle Appointment
          </p>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-24 left-0 right-0 flex justify-center items-center gap-2 text-[10px] font-sans tracking-[0.2em] text-blue-400/60 uppercase z-20">
          <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${isPlaying ? 'bg-blue-500 shadow-[0_0_10px_#3b82f6] scale-125' : 'bg-gray-700'}`} />
          {isPlaying ? 'VOICE_ACTIVE' : 'SYSTEM_READY'}
        </div>

        {/* The Minimalist Orb */}
        <div className="relative z-20 flex flex-col items-center justify-center gap-8 w-full px-8 mt-12">
          
          {/* Orb Container */}
          <div className="relative group/orb">
            {/* Pulse Rings */}
            <div className={`absolute inset-0 rounded-full border border-blue-500/30 scale-110 transition-transform duration-[2000ms] ${isPlaying ? 'animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40' : 'opacity-0'}`} />
            <div className={`absolute inset-0 rounded-full border border-blue-400/20 scale-125 transition-transform duration-[2500ms] delay-150 ${isPlaying ? 'animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30' : 'opacity-0'}`} />
            
            {/* Main Orb Button */}
            <button 
              onClick={togglePlay}
              className={`relative w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/10 to-black border border-white/10 backdrop-blur-md flex items-center justify-center transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 group-hover/orb:border-blue-500/40 group-hover/orb:shadow-[0_0_40px_rgba(59,130,246,0.2)] ${isPlaying ? 'shadow-[0_0_50px_rgba(59,130,246,0.4)] border-blue-500/50 bg-blue-900/20' : ''}`}
            >
              {/* Inner Glass Reflection */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent opacity-50 pointer-events-none" />
              
              {isPlaying ? (
                <Pause className="w-8 h-8 text-white fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              ) : (
                <Play className="w-8 h-8 text-white fill-white ml-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              )}
            </button>
          </div>

          {/* Progress & Time */}
          <div className="w-full space-y-3">
            {/* Time Display */}
            <div className="flex justify-between text-xs font-sans font-medium text-blue-200/40 tracking-wider">
              <span className={isPlaying ? 'text-blue-100' : ''}>{currentTime}</span>
              <span>{duration}</span>
            </div>

            {/* Progress Bar */}
            <div 
              className="h-1 bg-white/5 rounded-full overflow-hidden cursor-pointer hover:h-1.5 transition-all relative group/timeline"
              onClick={handleSeek}
            >
              <div 
                className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-white relative transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] opacity-0 group-hover/timeline:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
      </ChromeCard>

      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src={audioSrc} 
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        crossOrigin="anonymous"
      />
    </div>
  );
}
