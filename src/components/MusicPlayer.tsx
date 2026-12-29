import {forwardRef, useEffect, useImperativeHandle, useRef, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {SCENE_ASSETS} from '../config/theme';

export interface MusicPlayerHandle {

  playFromGesture: () => void;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const clearFade = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const fadeInTo = (target = 0.85, durationMs = 1300) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    const steps = 26;
    const stepMs = durationMs / steps;
    const startVol = audio.volume;
    let current = 0;

    fadeTimerRef.current = window.setInterval(() => {
      current += 1;
      const t = Math.min(1, current / steps);
      audio.volume = startVol + (target - startVol) * t;
      if (t >= 1) {
        clearFade();
      }
    }, stepMs);
  };

  const startPlayback = (ignoreMutedPref = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!ignoreMutedPref && userMutedRef.current) return;
    if (!audio.paused) return;

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeInTo(0.85, 1300);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      fadeInTo(0.85, 1300);
    }
  };

  useImperativeHandle(ref, () => ({
    playFromGesture: () => {
      startPlayback(false);
    },
  }));

  useEffect(() => {
    return () => {
      clearFade();
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userMutedRef.current = false;
      startPlayback(true);
    } else {
      userMutedRef.current = true;
      clearFade();
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SCENE_ASSETS.backgroundAudio}
        loop
        preload="metadata"
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'كتم الأغنية' : 'تشغيل الأغنية'}
        aria-pressed={isPlaying}
        className={`fixed top-4 right-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border bg-[#2E060B]/70 text-[#F3CF70] backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] active:scale-95 sm:top-6 sm:right-6 ${
          isPlaying
            ? 'border-[#E0B856]/70 shadow-[0_0_16px_rgba(201,162,39,0.28)]'
            : 'border-[#F3E9D2]/25 text-[#F3E9D2]/85 hover:border-[#C9A227]/65 hover:text-[#F3CF70]'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="h-[19px] w-[19px]" />
        ) : (
          <VolumeX className="h-[19px] w-[19px]" />
        )}
      </button>
    </>
  );
});
