import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { VolumeX } from 'lucide-react';

export interface MusicPlayerHandle {
  startSyncedReveal: () => void;
  bloomWithDoors: () => void;
}

interface MusicPlayerProps {
  src: string;
  revealed: boolean;
}

const TARGET_VOLUME = 0.85;
const BAR_BINS = [1, 3, 5, 8];

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ src, revealed }, ref) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const ctxRef = useRef<AudioContext | null>(null);
    const gainRef = useRef<GainNode | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceCreatedRef = useRef(false);
    const fadeIntervalRef = useRef<number | null>(null);
    const fadeTimeoutRef = useRef<number | null>(null);
    const rafRef = useRef<number | null>(null);
    const barRefs = useRef<Array<HTMLSpanElement | null>>([]);
    const pulseRef = useRef<HTMLSpanElement | null>(null);
    const pendingBloomRef = useRef(false);
    const [playing, setPlaying] = useState(false);

    const clearFallbackFade = () => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
        fadeTimeoutRef.current = null;
      }
    };

    const ensureAudioGraph = () => {
      const audio = audioRef.current;
      if (!audio) return null;
      if (!ctxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        try {
          const ctx = new AudioCtx();
          const gain = ctx.createGain();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          analyser.smoothingTimeConstant = 0.78;
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.connect(analyser);
          analyser.connect(ctx.destination);
          ctxRef.current = ctx;
          gainRef.current = gain;
          analyserRef.current = analyser;
        } catch {
          return null;
        }
      }
      if (!sourceCreatedRef.current && ctxRef.current && gainRef.current) {
        try {
          const source = ctxRef.current.createMediaElementSource(audio);
          source.connect(gainRef.current);
          sourceCreatedRef.current = true;
        } catch {
          return null;
        }
      }
      if (ctxRef.current && ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return { ctx: ctxRef.current, gain: gainRef.current };
    };

    const rampVolume = (target: number, durationSec: number, onDone?: () => void) => {
      clearFallbackFade();
      const ctx = ctxRef.current;
      const gain = gainRef.current;
      if (ctx && gain && sourceCreatedRef.current) {
        const now = ctx.currentTime;
        const current = Math.max(0.001, gain.gain.value);
        const safeTarget = Math.max(0.001, target);
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(current, now);
        gain.gain.linearRampToValueAtTime(safeTarget, now + durationSec);
        if (onDone) {
          fadeTimeoutRef.current = window.setTimeout(onDone, durationSec * 1000 + 30);
        }
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;
      const start = audio.volume;
      const steps = Math.max(10, Math.round(durationSec * 30));
      let step = 0;
      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        const t = Math.min(1, step / steps);
        const eased = 1 - Math.pow(1 - t, 2);
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * eased));
        if (t >= 1) {
          clearFallbackFade();
          onDone?.();
        }
      }, (durationSec * 1000) / steps);
    };

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;
      const onPlay = () => setPlaying(true);
      const onPause = () => setPlaying(false);
      audio.addEventListener('play', onPlay);
      audio.addEventListener('pause', onPause);
      return () => {
        audio.removeEventListener('play', onPlay);
        audio.removeEventListener('pause', onPause);
      };
    }, [src]);

    useEffect(() => {
      if (!playing) {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        if (pulseRef.current) {
          pulseRef.current.style.transform = 'scale(1)';
          pulseRef.current.style.opacity = '0';
        }
        return;
      }

      const analyser = analyserRef.current;
      if (!analyser) return;
      const data = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        analyser.getByteFrequencyData(data);
        let energySum = 0;
        BAR_BINS.forEach((bin, i) => {
          const val = (data[bin] ?? 0) / 255;
          energySum += val;
          const bar = barRefs.current[i];
          if (bar) {
            const h = 4 + Math.round(val * 13);
            bar.style.height = `${h}px`;
          }
        });
        const avg = energySum / BAR_BINS.length;
        if (pulseRef.current) {
          const scale = 1 + avg * 0.42;
          const opacity = Math.min(0.65, avg * 0.8);
          pulseRef.current.style.transform = `scale(${scale.toFixed(3)})`;
          pulseRef.current.style.opacity = opacity.toFixed(3);
        }
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
      return () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, [playing]);

    useEffect(() => {
      return () => {
        clearFallbackFade();
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        if (ctxRef.current) {
          ctxRef.current.close().catch(() => {});
          ctxRef.current = null;
        }
      };
    }, []);

    useImperativeHandle(ref, () => ({
      startSyncedReveal: () => {
        const audio = audioRef.current;
        if (!audio || !src) return;
        pendingBloomRef.current = false;
        const graph = ensureAudioGraph();
        if (graph?.ctx && graph?.gain) {
          audio.volume = 1;
          const now = graph.ctx.currentTime;
          graph.gain.gain.cancelScheduledValues(now);
          graph.gain.gain.setValueAtTime(0.001, now);
        } else {
          audio.volume = 0.01;
        }
        audio
          .play()
          .then(() => {
            if (pendingBloomRef.current) {
              pendingBloomRef.current = false;
              rampVolume(TARGET_VOLUME, 1.55);
            } else {
              rampVolume(0.14, 0.45);
            }
          })
          .catch(() => setPlaying(false));
      },
      bloomWithDoors: () => {
        const audio = audioRef.current;
        if (!audio || !src) return;
        if (audio.paused) {
          pendingBloomRef.current = true;
          return;
        }
        rampVolume(TARGET_VOLUME, 1.55);
      },
    }));

    if (!src) return null;

    const togglePlay = () => {
      const audio = audioRef.current;
      if (!audio) return;
      pendingBloomRef.current = false;
      if (playing) {
        rampVolume(0.001, 0.38, () => {
          audio.pause();
        });
      } else {
        const graph = ensureAudioGraph();
        if (graph?.ctx && graph?.gain) {
          audio.volume = 1;
          const now = graph.ctx.currentTime;
          graph.gain.gain.cancelScheduledValues(now);
          graph.gain.gain.setValueAtTime(0.001, now);
        } else {
          audio.volume = 0.02;
        }
        audio
          .play()
          .then(() => {
            rampVolume(TARGET_VOLUME, 0.55);
          })
          .catch(() => setPlaying(false));
      }
    };

    return (
      <>
        <audio ref={audioRef} src={src} loop preload="auto" playsInline />
        <div
          className={`fixed bottom-5 right-5 z-40 transition-all duration-700 ease-out ${
            revealed
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-3 scale-75 opacity-0'
          }`}
        >
          <span
            ref={pulseRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#E8A7BC] opacity-0 transition-opacity duration-150 will-change-transform"
          />
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Mute wedding music' : 'Play wedding music'}
            className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#A84F6A] text-white shadow-[0_10px_26px_rgba(140,61,85,0.42)] ring-2 ring-white/80 transition hover:bg-[#8C3D55] active:scale-95"
          >
            {playing ? (
              <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
                {BAR_BINS.map((_, i) => (
                  <span
                    key={i}
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className={`w-[3px] rounded-full bg-white transition-[height] duration-75 ${
                      sourceCreatedRef.current ? 'h-2' : 'eq-bar h-3'
                    }`}
                    style={
                      sourceCreatedRef.current
                        ? undefined
                        : { animationDelay: `${i * 0.14}s` }
                    }
                  />
                ))}
              </span>
            ) : (
              <VolumeX className="h-5 w-5" />
            )}
          </button>
        </div>
      </>
    );
  }
);
