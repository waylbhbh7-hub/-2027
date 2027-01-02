import { Flower2 } from 'lucide-react';
import { WEDDING } from '../config/wedding';

export function LotusCornerImage({
  position,
  className = '',
}: {
  position: 'top-left' | 'bottom-right' | 'edge-left' | 'edge-right';
  className?: string;
}) {
  const src =
    position === 'bottom-right' || position === 'edge-right'
      ? WEDDING.assets.lotusBottomRight
      : WEDDING.assets.lotusTopLeft;

  const extraTransform =
    position === 'edge-left'
      ? 'rotate-[18deg] opacity-90'
      : position === 'edge-right'
        ? '-rotate-[12deg] opacity-90'
        : '';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`lotus-blend select-none object-contain ${extraTransform} ${className}`}
    />
  );
}

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`mx-auto flex items-center justify-center gap-3 text-[#C9A96E] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9A96E]" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#C9A96E]" />
      <Flower2 className="h-4 w-4 text-[#C9A96E]" strokeWidth={1.6} />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#C9A96E]" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9A96E]" />
    </div>
  );
}

export function FiligreeCorner({
  corner,
}: {
  corner: 'tl' | 'tr' | 'bl' | 'br';
}) {
  const posClass = {
    tl: 'top-3 left-3 border-t border-l rounded-tl-md',
    tr: 'top-3 right-3 border-t border-r rounded-tr-md',
    bl: 'bottom-3 left-3 border-b border-l rounded-bl-md',
    br: 'bottom-3 right-3 border-b border-r rounded-br-md',
  }[corner];

  const innerClass = {
    tl: 'top-1 left-1 border-t border-l rounded-tl-sm',
    tr: 'top-1 right-1 border-t border-r rounded-tr-sm',
    bl: 'bottom-1 left-1 border-b border-l rounded-bl-sm',
    br: 'bottom-1 right-1 border-b border-r rounded-br-sm',
  }[corner];

  const dotClass = {
    tl: '-bottom-1 -right-1',
    tr: '-bottom-1 -left-1',
    bl: '-top-1 -right-1',
    br: '-top-1 -left-1',
  }[corner];

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-8 w-8 border-[#C9A96E]/80 ${posClass}`}
    >
      <span className={`absolute h-4 w-4 border-[#C9A96E]/55 ${innerClass}`} />
      <span className={`absolute h-1.5 w-1.5 rotate-45 bg-[#C9A96E]/75 ${dotClass}`} />
    </span>
  );
}

export function GroomScriptName({ className = 'h-[1.28em]' }: { className?: string }) {
  return (
    <img
      src={WEDDING.assets.wordmarkKaram}
      alt={WEDDING.groom}
      draggable={false}
      referrerPolicy="no-referrer"
      className={`mx-auto inline-block w-auto select-none object-contain align-middle ${className}`}
    />
  );
}

export function BrideScriptName({ className = 'h-[1.12em]' }: { className?: string }) {
  return (
    <img
      src={WEDDING.assets.wordmarkOmnia}
      alt={WEDDING.bride}
      draggable={false}
      referrerPolicy="no-referrer"
      className={`mx-auto inline-block w-auto select-none object-contain align-middle ${className}`}
    />
  );
}
