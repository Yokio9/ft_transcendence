'use client';
import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';

type AudioContextType = {
  playMusic: (theme: string) => void;
  stopMusic: () => void;
  playSound: (sound: string) => void;
  setMusicVolume: (vol: number) => void;
  setSoundVolume: (vol: number) => void;
  isMuted: boolean;
  toggleMute: () => void;
  currentTheme: string;
};

const AudioContext = createContext<AudioContextType | null>(null);

// Chemins des musiques par thème/page
const MUSIC_THEMES: Record<string, string> = {
  home: '/shared/audio/home.mp3',
  game: '/shared/audio/game.mp3',
  tournament: '/shared/audio/tournament.mp3',
  shop: '/shared/audio/shop.mp3',
  profil: '/shared/audio/profil.mp3',
  local: '/shared/audio/local.mp3',
  online: '/shared/audio/online.mp3',
  ia: '/shared/audio/ia.mp3',
};

// Chemins des bruitages
const SOUND_EFFECTS: Record<string, string> = {
  click: '/shared/audio/sfx/click.wav',
  hover: '/shared/audio/sfx/hover.wav',
  paddle: '/shared/audio/sfx/paddle.wav',
  score: '/shared/audio/sfx/score.wav',
  wall: '/shared/audio/sfx/wall.wav',
  win: '/shared/audio/sfx/win.mp3',
  lose: '/shared/audio/sfx/lose.mp3',
  countdown: '/shared/audio/sfx/countdown.wav',
  start: '/shared/audio/sfx/start.wav',
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('');
  const [musicVolume, setMusicVolumeState] = useState(0.3);
  const [soundVolume, setSoundVolumeState] = useState(0.5);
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

  const playMusic = useCallback((theme: string) => {
    // Ne pas rejouer si c'est déjà le même thème
    if (currentTheme === theme && musicRef.current && !musicRef.current.paused) {
      return;
    }

    // Vérifier si le thème existe
    const musicPath = MUSIC_THEMES[theme];
    if (!musicPath) {
      console.warn(`Audio theme "${theme}" not found`);
      return;
    }

    // Arrêter l'ancienne musique avec fade out
    if (musicRef.current) {
      const oldMusic = musicRef.current;
      // Fade out rapide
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

    // Créer et jouer la nouvelle musique
    const newMusic = new Audio(musicPath);
    newMusic.loop = true;
    newMusic.volume = isMuted ? 0 : musicVolume;
    
    // Stocker le thème en attente
    pendingThemeRef.current = theme;
    musicRef.current = newMusic;
    setCurrentTheme(theme);

    // Tenter de jouer (fonctionnera si l'utilisateur a déjà interagi)
    if (userInteracted) {
      newMusic.play().catch((err) => {
        console.log('Autoplay blocked:', err);
      });
    } else {
      console.log('En attente d\'une interaction utilisateur pour démarrer la musique...');
    }
  }, [currentTheme, isMuted, musicVolume, userInteracted]);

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
    audio.volume = soundVolume;
    audio.play().catch(() => {
      // Silently fail if autoplay blocked
    });
  }, [isMuted, soundVolume]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newMuted = !prev;
      if (musicRef.current) {
        musicRef.current.volume = newMuted ? 0 : musicVolume;
      }
      return newMuted;
    });
  }, [musicVolume]);

  const setMusicVolume = useCallback((vol: number) => {
    const clampedVol = Math.max(0, Math.min(1, vol));
    setMusicVolumeState(clampedVol);
    if (musicRef.current && !isMuted) {
      musicRef.current.volume = clampedVol;
    }
  }, [isMuted]);

  const setSoundVolume = useCallback((vol: number) => {
    const clampedVol = Math.max(0, Math.min(1, vol));
    setSoundVolumeState(clampedVol);
  }, []);

  return (
    <AudioContext.Provider
      value={{
        playMusic,
        stopMusic,
        playSound,
        setMusicVolume,
        setSoundVolume,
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
