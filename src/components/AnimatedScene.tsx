import {useEffect, useRef} from 'react';
import {SCENE_ASSETS} from '../config/theme';

interface AnimatedSceneProps {

  blurOverlayRef: React.RefObject<HTMLDivElement | null>;
}

export function AnimatedScene({blurOverlayRef}: AnimatedSceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const ensurePlaying = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
    };

    ensurePlaying();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#2E060B]"
      aria-hidden="true"
    >

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(74, 14, 20, 0.92) 0%, rgba(30, 3, 6, 1) 72%)',
        }}
      />

      <div className="relative mx-auto flex h-full w-full items-center justify-center sm:max-w-[calc(100dvh*9/16)]">
        <video
          ref={videoRef}
          src={SCENE_ASSETS.backgroundVideo}
          poster={SCENE_ASSETS.backgroundPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />

        <div
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 sm:block"
          style={{
            background:
              'linear-gradient(to right, #2E060B 0%, rgba(46, 6, 11, 0) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 sm:block"
          style={{
            background:
              'linear-gradient(to left, #2E060B 0%, rgba(46, 6, 11, 0) 100%)',
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(28, 3, 6, 0.24) 0%, rgba(32, 4, 8, 0.56) 54%, rgba(20, 2, 4, 0.84) 100%)',
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1F0205]/58 via-transparent to-[#1A0204]/76" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(201, 162, 39, 0.22) 0%, transparent 32%), radial-gradient(circle at 100% 0%, rgba(201, 162, 39, 0.20) 0%, transparent 32%), radial-gradient(circle at 0% 100%, rgba(201, 162, 39, 0.16) 0%, transparent 30%), radial-gradient(circle at 100% 100%, rgba(201, 162, 39, 0.16) 0%, transparent 30%)',
        }}
      />

      <div className="pointer-events-none absolute inset-0 mx-auto w-full sm:max-w-[calc(100dvh*9/16)]">
        {[
          {top: '11%', left: '14%', size: 4, delay: '0s', dur: '4.4s'},
          {top: '16%', left: '84%', size: 3.5, delay: '1.1s', dur: '5.1s'},
          {top: '28%', left: '9%', size: 3, delay: '2.2s', dur: '4.8s'},
          {top: '34%', left: '91%', size: 4, delay: '0.6s', dur: '3.9s'},
          {top: '68%', left: '11%', size: 3, delay: '1.7s', dur: '4.6s'},
          {top: '72%', left: '88%', size: 3.5, delay: '2.8s', dur: '5.3s'},
          {top: '84%', left: '18%', size: 3, delay: '0.9s', dur: '4.2s'},
          {top: '87%', left: '81%', size: 3, delay: '1.9s', dur: '4.9s'},
        ].map((dot, idx) => (
          <span
            key={idx}
            className="animate-gold-twinkle absolute rounded-full bg-[#F7E09A]"
            style={{
              top: dot.top,
              left: dot.left,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              animationDelay: dot.delay,
              animationDuration: dot.dur,
              boxShadow: '0 0 10px 2px rgba(232, 198, 98, 0.65)',
            }}
          />
        ))}
      </div>

      <div
        ref={blurOverlayRef}
        className="pointer-events-none absolute inset-0 bg-[#2E060B]/34 opacity-0 backdrop-blur-[5px] will-change-[opacity]"
      />
    </div>
  );
}
