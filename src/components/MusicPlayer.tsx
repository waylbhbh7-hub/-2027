import { useEffect, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  src: string;
  autoPlaySignal: boolean;
}

export function MusicPlayer({ src, autoPlaySignal }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!src || !autoPlaySignal || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [src, autoPlaySignal]);

  if (!src) return null;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? 'Mute wedding music' : 'Play wedding music'}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#A84F6A] text-white shadow-[0_10px_26px_rgba(140,61,85,0.42)] ring-2 ring-white/80 transition hover:bg-[#8C3D55] active:scale-95"
      >
        {playing ? (
          <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
            <span className="eq-bar h-3 w-[3px] rounded-full bg-white" />
            <span
              className="eq-bar h-4 w-[3px] rounded-full bg-white"
              style={{ animationDelay: '0.2s' }}
            />
            <span
              className="eq-bar h-2.5 w-[3px] rounded-full bg-white"
              style={{ animationDelay: '0.4s' }}
            />
            <span
              className="eq-bar h-3.5 w-[3px] rounded-full bg-white"
              style={{ animationDelay: '0.1s' }}
            />
          </span>
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </button>
    </>
  );
}
