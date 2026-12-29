import {useRef} from 'react';
import {AnimatedScene} from './components/AnimatedScene';
import {CountdownBar} from './components/CountdownBar';
import {EnvelopeHero} from './components/EnvelopeHero';
import {MusicPlayer, type MusicPlayerHandle} from './components/MusicPlayer';

export default function App() {
  const blurOverlayRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const musicRef = useRef<MusicPlayerHandle>(null);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#2E060B]">
      <AnimatedScene blurOverlayRef={blurOverlayRef} />
      <MusicPlayer ref={musicRef} />
      <EnvelopeHero
        blurOverlayRef={blurOverlayRef}
        countdownRef={countdownRef}
        onFirstOpen={() => musicRef.current?.playFromGesture()}
      />
      <CountdownBar containerRef={countdownRef} />
    </main>
  );
}
