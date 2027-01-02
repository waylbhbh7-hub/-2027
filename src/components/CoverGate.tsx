import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { BrideScriptName, FiligreeCorner, GoldDivider, GroomScriptName, LotusCornerImage } from './Ornaments';

interface CoverGateProps {
  onOpenComplete: () => void;
  onStartOpen: () => void;
  onDoorsOpen?: () => void;
}

interface ParticleSpec {
  id: number;
  size: number;
  kind: 'petal' | 'spark';
  dx: number;
  dy: number;
  spin: number;
}

const MOTES = [
  { id: 1, left: '12%', top: '18%', size: 7 },
  { id: 2, left: '84%', top: '16%', size: 6 },
  { id: 3, left: '20%', top: '76%', size: 8 },
  { id: 4, left: '79%', top: '80%', size: 6 },
  { id: 5, left: '9%', top: '48%', size: 5 },
  { id: 6, left: '90%', top: '50%', size: 6 },
];

export function CoverGate({ onOpenComplete, onStartOpen, onDoorsOpen }: CoverGateProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const doorLeftRef = useRef<HTMLDivElement | null>(null);
  const doorRightRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLSpanElement | null>(null);
  const shockRef = useRef<HTMLSpanElement | null>(null);
  const lotusTlRef = useRef<HTMLDivElement | null>(null);
  const lotusBrRef = useRef<HTMLDivElement | null>(null);
  const particleWrapRef = useRef<HTMLDivElement | null>(null);
  const [opening, setOpening] = useState(false);

  const particles = useMemo<ParticleSpec[]>(() => {
    return Array.from({ length: 36 }, (_, idx) => {
      const angle = (idx / 36) * Math.PI * 2 + (idx % 3) * 0.12;
      const speed = 150 + (idx % 6) * 58;
      const isSpark = idx % 4 === 0;
      return {
        id: idx,
        size: isSpark ? 9 + (idx % 3) * 3 : 15 + (idx % 4) * 5,
        kind: isSpark ? 'spark' : 'petal',
        dx: Math.round(Math.cos(angle) * speed),
        dy: Math.round(Math.sin(angle) * speed - 40),
        spin: (idx % 2 === 0 ? 1 : -1) * (180 + (idx % 5) * 60),
      };
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 44,
          scale: 0.9,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
        });
      }

      if (lotusTlRef.current) {
        gsap.from(lotusTlRef.current, {
          scale: 0.65,
          rotation: -14,
          opacity: 0,
          duration: 1.1,
          delay: 0.2,
          ease: 'back.out(1.4)',
        });
        gsap.to(lotusTlRef.current, {
          rotation: 4,
          y: 6,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (lotusBrRef.current) {
        gsap.from(lotusBrRef.current, {
          scale: 0.65,
          rotation: 14,
          opacity: 0,
          duration: 1.1,
          delay: 0.25,
          ease: 'back.out(1.4)',
        });
        gsap.to(lotusBrRef.current, {
          rotation: -4,
          y: -6,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (haloRef.current) {
        gsap.to(haloRef.current, {
          scale: 1.32,
          opacity: 0.22,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (sealRef.current) {
        gsap.to(sealRef.current, {
          scale: 1.06,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      gsap.to('.cover-mote', {
        y: -24,
        x: 10,
        opacity: 0.9,
        duration: 3.2,
        stagger: { each: 0.35, from: 'random' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onStartOpen();

    const tl = gsap.timeline({
      onComplete: () => {
        onOpenComplete();
      },
    });

    if (sealRef.current) {
      tl.to(
        sealRef.current,
        {
          scale: 1.38,
          duration: 0.26,
          ease: 'back.out(2.2)',
        },
        0
      ).to(
        sealRef.current,
        {
          scale: 0.95,
          duration: 0.2,
          ease: 'power2.in',
        },
        0.24
      );
    }

    if (shockRef.current) {
      tl.fromTo(
        shockRef.current,
        { scale: 0.4, opacity: 0.95 },
        { scale: 5.2, opacity: 0, duration: 0.85, ease: 'power3.out' },
        0.06
      );
    }

    if (particleWrapRef.current) {
      const nodes = particleWrapRef.current.querySelectorAll<HTMLElement>('.gsap-particle');
      nodes.forEach((node, idx) => {
        const spec = particles[idx];
        tl.fromTo(
          node,
          { x: 0, y: 0, scale: 0.2, opacity: 0, rotation: 0 },
          {
            x: spec.dx,
            y: spec.dy,
            scale: 1.1,
            opacity: 1,
            rotation: spec.spin * 0.55,
            duration: 0.52,
            ease: 'power3.out',
          },
          0.12 + (idx % 6) * 0.025
        ).to(
          node,
          {
            y: spec.dy + 220,
            x: spec.dx * 1.25,
            rotation: spec.spin,
            scale: 0.65,
            opacity: 0,
            duration: 0.95,
            ease: 'power1.in',
          },
          0.56 + (idx % 6) * 0.025
        );
      });
    }

    if (cardRef.current) {
      tl.to(
        cardRef.current,
        {
          scale: 1.045,
          y: -12,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.05
      ).to(
        cardRef.current,
        {
          scale: 0.72,
          y: 36,
          opacity: 0,
          duration: 0.48,
          ease: 'power3.in',
        },
        0.24
      );
    }

    if (doorLeftRef.current && doorRightRef.current) {
      tl.call(
        () => {
          onDoorsOpen?.();
        },
        [],
        0.42
      )
        .to(
          doorLeftRef.current,
          {
            xPercent: -102,
            duration: 1.08,
            ease: 'power4.inOut',
          },
          0.42
        ).to(
        doorRightRef.current,
        {
          xPercent: 102,
          duration: 1.08,
          ease: 'power4.inOut',
        },
        0.42
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        opening ? 'pointer-events-none' : ''
      }`}
    >
      <div
        ref={doorLeftRef}
        aria-hidden="true"
        className="silk-door-left fixed inset-y-0 left-0 w-1/2 border-r border-[#F3D79F]/85 shadow-[inset_-14px_0_38px_rgba(92,33,52,0.2)] will-change-transform"
      />
      <div
        ref={doorRightRef}
        aria-hidden="true"
        className="silk-door-right fixed inset-y-0 right-0 w-1/2 border-l border-[#F3D79F]/85 shadow-[inset_14px_0_38px_rgba(92,33,52,0.2)] will-change-transform"
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {MOTES.map((mote) => (
          <span
            key={mote.id}
            className="cover-mote absolute rounded-full bg-[#FFF2CE]/70 opacity-30"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
            }}
          />
        ))}
      </div>

      <div
        ref={cardRef}
        className="relative z-10 mx-5 w-full max-w-[392px] overflow-hidden rounded-[28px] border border-[#E7C98A]/70 bg-[#FFFFFF] p-2.5 shadow-[0_30px_80px_rgba(88,28,48,0.36)] will-change-transform"
      >
        <div className="relative overflow-hidden rounded-[21px] border border-[#C9A96E]/40 bg-gradient-to-b from-[#FFFFFF] via-[#FFFDFE] to-[#FFF7FA] px-6 py-11 text-center">
          <FiligreeCorner corner="tl" />
          <FiligreeCorner corner="tr" />
          <FiligreeCorner corner="bl" />
          <FiligreeCorner corner="br" />

          <div
            ref={lotusTlRef}
            className="pointer-events-none absolute -left-8 -top-6 h-44 w-44 will-change-transform sm:h-48 sm:w-48"
          >
            <LotusCornerImage position="top-left" className="h-full w-full" />
          </div>
          <div
            ref={lotusBrRef}
            className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 will-change-transform sm:h-48 sm:w-48"
          >
            <LotusCornerImage position="bottom-right" className="h-full w-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center">
              <span
                ref={haloRef}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#E3B86C]/50 to-[#EFA6BD]/60"
              />
              <div
                ref={sealRef}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#BA5E7A] via-[#A24460] to-[#87324B] text-white shadow-[0_12px_28px_rgba(140,48,76,0.42)] ring-2 ring-[#F2D398]/90 ring-offset-2 ring-offset-white will-change-transform"
              >
                <Heart className="h-7 w-7 fill-white text-white" strokeWidth={1.6} />
              </div>
            </div>

            <p className="font-editorial text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A747E]">
              {WEDDING.eyebrow}
            </p>

            <h1 className="mt-3 flex justify-center">
              <GroomScriptName className="h-[68px] sm:h-[74px]" />
            </h1>
            <span className="font-script -my-1 text-3xl text-[#C9A96E]">&amp;</span>
            <h2 className="flex justify-center">
              <BrideScriptName className="h-[60px] sm:h-[64px]" />
            </h2>

            <GoldDivider className="my-5" />

            <p className="font-editorial text-xl font-semibold tracking-[0.04em] text-[#9E455F] tabular-nums">
              {WEDDING.dateFull}
            </p>

            <p className="mt-1.5 font-editorial text-base tracking-[0.04em] text-[#7C5863]">
              {WEDDING.coverSubtitle}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="btn-shimmer mt-8 inline-flex min-w-[184px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#B05470] via-[#9E455F] to-[#8B3952] px-9 py-3.5 text-sm font-semibold tracking-[0.12em] text-white shadow-[0_12px_26px_rgba(158,69,95,0.38)] ring-1 ring-[#F4D9A3]/55 transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A84F6A] focus-visible:ring-offset-2 active:scale-95"
            >
              <span>Open</span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={particleWrapRef}
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        <span
          ref={shockRef}
          className="fixed left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F5DAA0] bg-[#FCE6EC]/35 opacity-0 will-change-transform"
        />

        {particles.map((p) => (
          <span
            key={p.id}
            className="gsap-particle fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 will-change-transform"
          >
            {p.kind === 'spark' ? (
              <span
                className="block rotate-45 bg-gradient-to-br from-[#FFF6D6] via-[#E8C06A] to-[#C99B42] shadow-[0_0_8px_rgba(232,192,106,0.9)]"
                style={{ width: `${p.size}px`, height: `${p.size}px` }}
              />
            ) : (
              <span
                className="block bg-gradient-to-br from-[#FDE2EB] via-[#F29CB8] to-[#D46288] shadow-[0_2px_8px_rgba(158,69,95,0.28)]"
                style={{
                  width: `${p.size}px`,
                  height: `${Math.round(p.size * 0.72)}px`,
                  borderRadius: '72% 28% 72% 28%',
                }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
