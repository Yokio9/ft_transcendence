'use client';
import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';

type AudioContextType = {
  playMusic: (musicName: string, theme?: string) => void;
  stopMusic: () => void;
  playSound: (sound: string) => void;
  isMuted: boolean;
  toggleMute: () => void;
  currentTheme: string;
};

const AudioContext = createContext<AudioContextType | null>(null);

// Chemins des bruitages
const SOUND_EFFECTS: Record<string, string> = {
  click: '/shared/audio/sfx/click.wav',
  hover: '/shared/audio/sfx/hover.wav',
  paddle: '/shared/audio/sfx/paddle.wav',
  score: '/shared/audio/sfx/score.wav',
  wall: '/shared/audio/sfx/wall.wav',
  win: '/shared/audio/sfx/win.wav',
  lose: '/shared/audio/sfx/lose.wav',
  countdown: '/shared/audio/sfx/countdown.wav',
  start: '/shared/audio/sfx/start.wav',
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('');
  const [currentMusicTheme, setCurrentMusicTheme] = useState('');
  const [userInteracted, setUserInteracted] = useState(false);
  const pendingThemeRef = useRef<string | null>(null);

  // Détecter la première interaction utilisateur
  useEffect(() => {
    const handleInteraction = () => {
      if (!userInteracted) {
        setUserInteracted(true);
        // Si une musique était en attente, la jouer maintenant
        if (pendingThemeRef.current && musicRef.current) {
          musicRef.current.play().catch(console.error);
        }
      }
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, [userInteracted]);

  // Cleanup: stop music when provider unmounts (e.g. on logout navigation)
  useEffect(() => {
    return () => {
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current.currentTime = 0;
        musicRef.current = null;
      }
    };
  }, []);

  const currentThemeRef = useRef('');
  const currentMusicThemeRef = useRef('');

  const playMusic = useCallback((musicName: string, theme?: string) => {
    if (currentThemeRef.current === musicName && currentMusicThemeRef.current === (theme || '') && musicRef.current) {
      if (!musicRef.current.paused) return;
      if (!userInteracted) return;
      musicRef.current.play().catch(console.error);
      return;
    }

    const themePath = theme ? `/${theme}` : '/themes';
    const musicPath = `${themePath}/home/audio/${musicName}.mp3`;

    if (musicRef.current) {
      const oldMusic = musicRef.current;
      const fadeOut = setInterval(() => {
        if (oldMusic.volume > 0.05) {
          oldMusic.volume -= 0.05;
        } else {
          clearInterval(fadeOut);
          oldMusic.pause();
          oldMusic.currentTime = 0;
        }
      }, 50);
    }

    const newMusic = new Audio(musicPath);
    newMusic.loop = true;
    newMusic.volume = isMuted ? 0 : 1;

    pendingThemeRef.current = musicName;
    musicRef.current = newMusic;
    currentThemeRef.current = musicName;
    currentMusicThemeRef.current = theme || '';
    setCurrentTheme(musicName);

    if (userInteracted) {
      newMusic.play().catch((err) => {
        console.log('Autoplay blocked:', err);
      });
    }
  }, [isMuted, userInteracted]);

  const stopMusic = useCallback(() => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current.currentTime = 0;
    }
    setCurrentTheme('');
  }, []);

  const playSound = useCallback((sound: string) => {
    if (isMuted) return;

    const soundPath = SOUND_EFFECTS[sound];
    if (!soundPath) {
      console.warn(`Sound effect "${sound}" not found`);
      return;
    }

    const audio = new Audio(soundPath);
    audio.play().catch(() => {
      // Silently fail if autoplay blocked
    });
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (musicRef.current) {
        musicRef.current.volume = newMuted ? 0 : 1;
      }
      return newMuted;
    });
  }, []);

  return (
    <AudioContext.Provider
      value={{
        playMusic,
        stopMusic,
        playSound,
        isMuted,
        toggleMute,
        currentTheme,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return context;
}
