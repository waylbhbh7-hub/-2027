import { useMemo, useState } from 'react';
import { CalendarPlus, Check, Heart } from 'lucide-react';
import { downloadWeddingIcs, WEDDING } from '../config/wedding';
import { FiligreeCorner } from './Ornaments';

interface CalendarCardProps {
  onConfirmClick: () => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function CalendarCard({ onConfirmClick }: CalendarCardProps) {
  const [savedIcs, setSavedIcs] = useState(false);

  const cells = useMemo(() => {
    const firstWeekdaySundayZero = new Date(WEDDING.year, WEDDING.monthIndex, 1).getDay();
    const leadingBlanks = (firstWeekdaySundayZero + 6) % 7;
    const daysInMonth = new Date(WEDDING.year, WEDDING.monthIndex + 1, 0).getDate();

    const list: Array<number | null> = [];
    for (let i = 0; i < leadingBlanks; i += 1) {
      list.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      list.push(day);
    }
    return list;
  }, []);

  const handleAddToCalendar = () => {
    downloadWeddingIcs();
    setSavedIcs(true);
    window.setTimeout(() => setSavedIcs(false), 3200);
  };

  return (
    <div className="w-full">
      <div className="relative mx-auto w-full rounded-2xl border border-[#C9A96E]/65 bg-white/85 px-5 py-7 shadow-[0_12px_36px_rgba(158,69,95,0.08)] backdrop-blur-xs">
        <FiligreeCorner corner="tl" />
        <FiligreeCorner corner="tr" />
        <FiligreeCorner corner="bl" />
        <FiligreeCorner corner="br" />

        <h4 className="font-editorial text-center text-2xl font-semibold tracking-[0.02em] text-[#9E455F]">
          {WEDDING.monthName} {WEDDING.year}
        </h4>

        <div className="mt-5 grid grid-cols-7 gap-y-2 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="font-editorial text-sm font-semibold tracking-wide text-[#7C5863]"
            >
              {day}
            </div>
          ))}

          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-9" />;
            }
            const isWeddingDay = day === WEDDING.dayNumber;
            return (
              <div
                key={day}
                className="relative flex h-9 items-center justify-center tabular-nums"
              >
                {isWeddingDay ? (
                  <span
                    aria-label={`${WEDDING.monthName} ${day}, ${WEDDING.year} - Wedding Day`}
                    className="relative inline-flex h-9 w-9 items-center justify-center"
                  >
                    <Heart
                      className="h-8 w-8 fill-[#A84F6A] text-[#A84F6A] drop-shadow-[0_4px_10px_rgba(168,79,106,0.38)]"
                      strokeWidth={1.5}
                    />
                    <span className="absolute -translate-y-[1px] text-xs font-bold text-white">
                      {day}
                    </span>
                  </span>
                ) : (
                  <span className="font-editorial text-base font-medium text-[#5B3540]">
                    {day}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={handleAddToCalendar}
          className="inline-flex cursor-pointer items-center gap-2 border-b border-[#9E455F]/55 pb-0.5 font-editorial text-base font-semibold text-[#9E455F] transition hover:border-[#9E455F] hover:text-[#7D3148]"
        >
          {savedIcs ? (
            <>
              <Check className="h-4 w-4" />
              <span>Calendar File Downloaded</span>
            </>
          ) : (
            <>
              <CalendarPlus className="h-4 w-4" />
              <span>Add to Calendar</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onConfirmClick}
          className="cursor-pointer rounded-full bg-[#A84F6A] px-9 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(158,69,95,0.28)] transition hover:bg-[#8C3D55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A84F6A] focus-visible:ring-offset-2 active:scale-95"
        >
          Confirm Attendance
        </button>
      </div>
    </div>
  );
}
