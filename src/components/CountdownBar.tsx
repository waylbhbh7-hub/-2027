import {useEffect, useState} from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

const TARGET_2027 = new Date('2027-01-01T00:00:00').getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_2027 - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true};
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {days, hours, minutes, seconds, arrived: false};
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

interface CountdownBarProps {

  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function CountdownBar({containerRef}: CountdownBarProps) {
  const [time, setTime] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    {label: 'يوم', value: pad2(time.days)},
    {label: 'ساعة', value: pad2(time.hours)},
    {label: 'دقيقة', value: pad2(time.minutes)},
    {label: 'ثانية', value: pad2(time.seconds)},
  ];

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col items-center gap-2.5 px-3 pb-safe will-change-[transform,opacity] sm:pb-5"
    >
      {!time.arrived && (
        <div className="flex items-center gap-2.5">
          <span
            className="h-px w-8 bg-gradient-to-l from-[#E0B856]/75 to-transparent"
            aria-hidden="true"
          />
          <p
            className="font-display text-[14px] font-medium tracking-wide text-[#F3E9D2]/95 sm:text-[15px]"
            style={{textShadow: '0 2px 10px rgba(14, 1, 3, 0.85)'}}
          >
            فاضل على{' '}
            <span className="font-amiri text-[17px] font-bold text-[#F3CF70]">
              2027
            </span>
          </p>
          <span
            className="h-px w-8 bg-gradient-to-r from-[#E0B856]/75 to-transparent"
            aria-hidden="true"
          />
        </div>
      )}

      {time.arrived ? (
        <div className="flex w-full max-w-[300px] items-center justify-center rounded-full border border-[#E0B856]/45 bg-[#2E060B]/70 px-6 py-2.5 backdrop-blur-md shadow-[0_12px_32px_rgba(14,1,3,0.65)]">
          <p className="type-title gold-foil-text text-xl tracking-wide">
            أهلاً بعام 2027
          </p>
        </div>
      ) : (
        <div
          className="flex w-full max-w-[356px] items-center justify-center gap-1.5 min-[390px]:gap-2 sm:gap-2.5"
          dir="rtl"
        >
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              className="flex items-center gap-1.5 min-[390px]:gap-2 sm:gap-2.5"
            >
              <div
                className="relative flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full border border-[#E0B856]/60 bg-[#2A050A]/72 backdrop-blur-md min-[390px]:h-[68px] min-[390px]:w-[68px] sm:h-[74px] sm:w-[74px]"
                style={{
                  boxShadow:
                    '0 10px 26px rgba(10, 0, 2, 0.65), inset 0 1px 0 rgba(251, 233, 172, 0.35), 0 0 18px rgba(201, 162, 39, 0.14)',
                }}
              >

                <span
                  className="pointer-events-none absolute -top-[2px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#FBE9AC]"
                  style={{boxShadow: '0 0 8px 2px rgba(243, 207, 112, 0.78)'}}
                  aria-hidden="true"
                />
                <span
                  dir="ltr"
                  className="font-amiri text-[22px] font-bold leading-none tabular-nums text-[#F4CF72] min-[390px]:text-[24px] sm:text-[26px]"
                  style={{textShadow: '0 2px 8px rgba(12, 1, 3, 0.75)'}}
                >
                  {unit.value}
                </span>
                <span className="mt-1 font-sans text-[10px] font-semibold leading-none text-[#F3E9D2]/88 min-[390px]:text-[10.5px] sm:text-[11px]">
                  {unit.label}
                </span>
              </div>

              {idx < units.length - 1 && (
                <div
                  className="flex flex-col items-center gap-1"
                  aria-hidden="true"
                >
                  <span className="h-3.5 w-px bg-gradient-to-b from-transparent via-[#E0B856]/45 to-transparent" />
                  <span className="h-1 w-1 rotate-45 bg-[#E8C962]/80" />
                  <span className="h-3.5 w-px bg-gradient-to-b from-[#E0B856]/45 via-transparent to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div
        className="flex w-[62%] max-w-[210px] items-center gap-2 opacity-85"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-l from-[#E0B856]/60 to-transparent" />
        <span className="h-1 w-1 rotate-45 border border-[#F3CF70]/80" />
        <span className="h-px flex-1 bg-gradient-to-r from-[#E0B856]/60 to-transparent" />
      </div>
    </div>
  );
}
