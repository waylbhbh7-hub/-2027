import { useMemo, useState, type CSSProperties } from 'react';
import { Heart } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { GoldDivider, LotusCornerImage } from './Ornaments';

interface CoverGateProps {
  onOpenComplete: () => void;
  onStartOpen: () => void;
}

interface PetalSpec {
  id: number;
  left: string;
  top: string;
  driftX: string;
  driftY: string;
  spin: string;
  delay: string;
  duration: string;
  size: number;
}

export function CoverGate({ onOpenComplete, onStartOpen }: CoverGateProps) {
  const [opening, setOpening] = useState(false);

  const petals = useMemo<PetalSpec[]>(() => {
    return Array.from({ length: 28 }, (_, idx) => {
      const spread = (idx - 13.5) * 16 + ((idx % 5) - 2) * 14;
      const drop = 160 + (idx % 6) * 48 + Math.floor(idx / 7) * 30;
      const spin = (idx % 2 === 0 ? 1 : -1) * (140 + (idx % 4) * 55);
      return {
        id: idx,
        left: `${50 + ((idx % 7) - 3) * 4}%`,
        top: `${64 + (idx % 3) * 4}%`,
        driftX: `${spread}px`,
        driftY: `${drop}px`,
        spin: `${spin}deg`,
        delay: `${(idx % 9) * 0.045}s`,
        duration: `${1.25 + (idx % 5) * 0.14}s`,
        size: 16 + (idx % 4) * 6,
      };
    });
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartOpen();
    window.setTimeout(() => {
      onOpenComplete();
    }, 950);
  };

  return (
    <div
      className={`cover-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5 py-8 transition-opacity duration-700 ${
        opening ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`relative w-full max-w-[390px] overflow-hidden rounded-[28px] bg-[#FFFFFF] px-7 py-12 text-center shadow-[0_26px_70px_rgba(92,33,52,0.34)] transition-all duration-700 ${
          opening ? 'scale-[0.96] -translate-y-4' : 'scale-100 translate-y-0'
        }`}
      >
        <LotusCornerImage
          position="top-left"
          className="absolute -left-8 -top-6 h-44 w-44 opacity-95 sm:h-48 sm:w-48"
        />
        <LotusCornerImage
          position="bottom-right"
          className="absolute -bottom-8 -right-8 h-44 w-44 opacity-95 sm:h-48 sm:w-48"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#B35A75] to-[#983F59] text-white shadow-[0_10px_24px_rgba(158,69,95,0.35)] ring-4 ring-[#F9E8EE]">
            <Heart className="h-7 w-7 fill-white text-white" strokeWidth={1.6} />
          </div>

          <h1 className="font-script text-[52px] leading-[1.02] text-[#9E455F] sm:text-[56px]">
            {WEDDING.groom}
          </h1>
          <span className="font-script -my-1 text-3xl text-[#C9A96E]">&amp;</span>
          <h2 className="font-script text-[52px] leading-[1.02] text-[#9E455F] sm:text-[56px]">
            {WEDDING.bride}
          </h2>

          <GoldDivider className="my-5" />

          <p className="font-editorial text-xl font-semibold tracking-[0.04em] text-[#9E455F] tabular-nums">
            {WEDDING.dateFull}
          </p>

          <p className="mt-2 font-editorial text-lg tracking-[0.03em] text-[#7C5863]">
            {WEDDING.coverSubtitle}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className="animate-soft-pulse mt-8 min-w-[168px] cursor-pointer rounded-full bg-[#A84F6A] px-10 py-3.5 text-sm font-semibold tracking-[0.08em] text-white transition-all duration-200 hover:bg-[#8C3D55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A84F6A] focus-visible:ring-offset-2 active:scale-95"
          >
            Open
          </button>
        </div>
      </div>

      {opening && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
          {petals.map((petal) => {
            const style = {
              left: petal.left,
              top: petal.top,
              animationDelay: petal.delay,
              '--drift-x': petal.driftX,
              '--drift-y': petal.driftY,
              '--spin': petal.spin,
              '--dur': petal.duration,
            } as CSSProperties;
            return (
              <span
                key={petal.id}
                style={style}
                className="animate-petal-fall absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span
                  className="block rounded-full bg-gradient-to-br from-[#FCD6E2] via-[#F29CB8] to-[#D96D91] shadow-[0_2px_6px_rgba(158,69,95,0.28)]"
                  style={{
                    width: `${petal.size}px`,
                    height: `${Math.round(petal.size * 0.72)}px`,
                    borderRadius: '70% 30% 70% 30%',
                  }}
                />
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
