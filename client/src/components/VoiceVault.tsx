import React, { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export default function VoiceVault() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [duration, setDuration] = useState("00:00");

  const audioRef = useRef<HTMLAudioElement | null>(null);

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
      <div className="relative overflow-hidden border border-border bg-card shadow-xl flex flex-col items-center justify-center h-[360px] rounded-2xl">

        {/* Context Header */}
        <div className="absolute top-8 left-0 right-0 text-center z-20 px-6">
          <h3 className="text-foreground font-serif font-bold text-lg tracking-tight mb-1">
            Live Booking Demo
          </h3>
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Hear the AI book an appointment
          </p>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-24 left-0 right-0 flex justify-center items-center gap-2 text-[10px] font-sans tracking-[0.2em] text-muted-foreground uppercase z-20">
          <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${isPlaying ? 'bg-primary shadow-[0_0_8px_rgba(196,162,101,0.6)] scale-125' : 'bg-border'}`} />
          {isPlaying ? 'PLAYING' : 'READY'}
        </div>

        {/* The Minimalist Orb */}
        <div className="relative z-20 flex flex-col items-center justify-center gap-8 w-full px-8 mt-12">

          {/* Orb Container */}
          <div className="relative group/orb">
            {/* Pulse Rings */}
            <div className={`absolute inset-0 rounded-full border border-primary/30 scale-110 transition-transform duration-[2000ms] ${isPlaying ? 'animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-40' : 'opacity-0'}`} />
            <div className={`absolute inset-0 rounded-full border border-primary/20 scale-125 transition-transform duration-[2500ms] delay-150 ${isPlaying ? 'animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30' : 'opacity-0'}`} />

            {/* Main Orb Button */}
            <button
              onClick={togglePlay}
              className={`relative w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary border border-border flex items-center justify-center transition-all duration-500 shadow-md hover:scale-105 active:scale-95 group-hover/orb:border-primary/40 group-hover/orb:shadow-lg ${isPlaying ? 'shadow-lg border-primary/50 bg-primary/10' : ''}`}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-primary fill-primary" />
              ) : (
                <Play className="w-8 h-8 text-primary fill-primary ml-1" />
              )}
            </button>
          </div>

          {/* Progress & Time */}
          <div className="w-full space-y-3">
            {/* Time Display */}
            <div className="flex justify-between text-xs font-sans font-medium text-muted-foreground tracking-wider">
              <span className={isPlaying ? 'text-foreground' : ''}>{currentTime}</span>
              <span>{duration}</span>
            </div>

            {/* Progress Bar */}
            <div
              className="h-1 bg-border rounded-full overflow-hidden cursor-pointer hover:h-1.5 transition-all relative group/timeline"
              onClick={handleSeek}
            >
              <div
                className="h-full bg-gradient-to-r from-primary to-primary/70 relative transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full shadow-sm opacity-0 group-hover/timeline:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>
      </div>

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
