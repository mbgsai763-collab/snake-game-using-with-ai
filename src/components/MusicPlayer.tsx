import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { TRACKS } from '../data/tracks';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-sm bg-black/60 border border-fuchsia-500/30 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_30px_rgba(217,70,239,0.15)] flex flex-col gap-6">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded} 
        loop={false}
      />
      
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
          <img src={currentTrack.cover} alt={currentTrack.title} className={`w-full h-full object-cover ${isPlaying ? 'animate-pulse' : 'opacity-70'}`} />
          {isPlaying && (
            <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay"></div>
          )}
        </div>
        <div className="overflow-hidden">
          <h2 className="text-white font-mono text-sm truncate font-bold uppercase tracking-wider">{currentTrack.title}</h2>
          <p className="text-cyan-400 font-mono text-xs truncate mt-1">{currentTrack.artist}</p>
          <div className="mt-3 flex gap-1 h-3 items-end">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 bg-fuchsia-500 rounded-t-sm transition-all duration-150 ${isPlaying ? 'animate-bounce' : 'h-1.5'}`}
                style={{ height: isPlaying ? `${Math.random() * 100}%` : '4px', animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4 py-2 border-t border-fuchsia-500/20">
          <button 
            onClick={prevTrack}
            className="text-fuchsia-400 hover:text-fuchsia-300 hover:shadow-[0_0_10px_rgba(217,70,239,0.5)] transition p-2 rounded-full hover:bg-white/5"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center bg-cyan-500 text-black rounded-full hover:bg-cyan-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(6,182,212,0.6)]"
          >
            {isPlaying ? <Pause size={24} className="fill-black" /> : <Play size={24} className="ml-1 fill-black" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="text-fuchsia-400 hover:text-fuchsia-300 hover:shadow-[0_0_10px_rgba(217,70,239,0.5)] transition p-2 rounded-full hover:bg-white/5"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button onClick={() => setIsMuted(!isMuted)} className="text-cyan-400 hover:text-cyan-300 transition">
            {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>
      </div>
    </div>
  );
}
