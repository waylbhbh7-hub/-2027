import {SCENE_ASSETS} from '../config/theme';
import type {CardData} from '../config/cardTemplates';

interface CardFaceProps {
  card: CardData;

  compact?: boolean;
}

export function CardFace({card, compact = false}: CardFaceProps) {
  const toText = card.to.trim();
  const fromText = card.from.trim();
  const messageText = card.message.trim();

  if (card.template === 'royal-night') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[12px] border border-[#E0B856]/60 px-[9%] py-[8%] text-center"
        style={{
          background:
            'radial-gradient(circle at 50% 28%, #571219 0%, #38080D 62%, #240407 100%)',
          boxShadow:
            '0 18px 34px rgba(8, 0, 2, 0.65), 0 4px 12px rgba(10, 1, 3, 0.42), inset 0 1px 0 rgba(251, 233, 172, 0.25)',
        }}
      >

        <div
          className="pointer-events-none absolute inset-[7px] rounded-[7px] border border-[#E0B856]/40 sm:inset-[9px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-[5px] left-[5px] h-1.5 w-1.5 rotate-45 bg-[#F3CF70]/80 sm:top-[7px] sm:left-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-[5px] right-[5px] h-1.5 w-1.5 rotate-45 bg-[#F3CF70]/80 sm:top-[7px] sm:right-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-[5px] left-[5px] h-1.5 w-1.5 rotate-45 bg-[#F3CF70]/80 sm:bottom-[7px] sm:left-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-[5px] bottom-[5px] h-1.5 w-1.5 rotate-45 bg-[#F3CF70]/80 sm:right-[7px] sm:bottom-[7px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full flex-col items-center">
          {toText ? (
            <p
              className="type-recipient gold-foil-text leading-tight"
              style={{
                fontSize: compact
                  ? 'clamp(0.95rem, 3.6vw, 1.15rem)'
                  : 'clamp(1.1rem, 4.4vw, 1.4rem)',
              }}
            >
              إلى {toText}
            </p>
          ) : (
            <p
              className="font-display font-medium text-[#F3CF70]/85"
              style={{
                fontSize: compact
                  ? 'clamp(0.75rem, 2.8vw, 0.88rem)'
                  : 'clamp(0.85rem, 3.2vw, 1rem)',
              }}
            >
              رسالة خاصة لعام 2027
            </p>
          )}
          <div className="mt-1.5 flex w-24 items-center gap-1.5" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-l from-[#E0B856]/70 to-transparent" />
            <span className="h-1 w-1 rotate-45 bg-[#F3CF70]/85" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#E0B856]/70 to-transparent" />
          </div>
        </div>

        <p
          className="type-card-body relative z-10 my-auto max-w-[96%] whitespace-pre-line leading-[1.68] text-[#F3E9D2]"
          style={{
            fontSize: compact
              ? 'clamp(0.78rem, 2.9vw, 0.94rem)'
              : 'clamp(0.88rem, 3.7vw, 1.12rem)',
          }}
        >
          {messageText}
        </p>

        {fromText && (
          <p
            className="type-signature relative z-10 text-[#F3CF70]"
            style={{
              fontSize: compact
                ? 'clamp(0.88rem, 3.2vw, 1.05rem)'
                : 'clamp(1rem, 4vw, 1.24rem)',
            }}
          >
            — {fromText}
          </p>
        )}
      </div>
    );
  }

  if (card.template === 'blush-gold') {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[12px] border border-[#A63D50]/45 px-[9%] py-[8%] text-center"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, #FFF9F4 0%, #F7ECE5 58%, #EED8D2 100%)',
          boxShadow:
            '0 18px 34px rgba(10, 1, 3, 0.56), 0 4px 10px rgba(10, 1, 3, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
        }}
      >

        <div
          className="pointer-events-none absolute inset-[7px] rounded-[7px] border border-[#A63D50]/30 sm:inset-[9px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-[5px] left-[5px] h-1.5 w-1.5 rotate-45 bg-[#A63D50]/65 sm:top-[7px] sm:left-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-[5px] right-[5px] h-1.5 w-1.5 rotate-45 bg-[#C9A227]/75 sm:top-[7px] sm:right-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-[5px] left-[5px] h-1.5 w-1.5 rotate-45 bg-[#C9A227]/75 sm:bottom-[7px] sm:left-[7px]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-[5px] bottom-[5px] h-1.5 w-1.5 rotate-45 bg-[#A63D50]/65 sm:right-[7px] sm:bottom-[7px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full flex-col items-center">
          {toText ? (
            <p
              className="type-recipient leading-tight text-[#A63D50]"
              style={{
                fontSize: compact
                  ? 'clamp(0.95rem, 3.6vw, 1.15rem)'
                  : 'clamp(1.1rem, 4.4vw, 1.4rem)',
              }}
            >
              إلى {toText}
            </p>
          ) : (
            <p
              className="font-display font-medium text-[#A63D50]"
              style={{
                fontSize: compact
                  ? 'clamp(0.75rem, 2.8vw, 0.88rem)'
                  : 'clamp(0.85rem, 3.2vw, 1rem)',
              }}
            >
              رسالة خاصة لعام 2027
            </p>
          )}
          <div className="mt-1.5 flex w-24 items-center gap-1.5" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-l from-[#A63D50]/55 to-transparent" />
            <span className="h-1 w-1 rotate-45 bg-[#C9A227]" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#A63D50]/55 to-transparent" />
          </div>
        </div>

        <p
          className="type-card-body relative z-10 my-auto max-w-[96%] whitespace-pre-line leading-[1.68] text-[#4A0E14]"
          style={{
            fontSize: compact
              ? 'clamp(0.78rem, 2.9vw, 0.94rem)'
              : 'clamp(0.88rem, 3.7vw, 1.12rem)',
          }}
        >
          {messageText}
        </p>

        {fromText && (
          <p
            className="type-signature relative z-10 text-[#A63D50]"
            style={{
              fontSize: compact
                ? 'clamp(0.88rem, 3.2vw, 1.05rem)'
                : 'clamp(1rem, 4vw, 1.24rem)',
            }}
          >
            — {fromText}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <img
        src={SCENE_ASSETS.cardPaper}
        alt="بطاقة معايدة ورق كريمي مزينة بختم W والنجوم والفيونكة"
        draggable={false}
        className="block h-full w-full object-contain"
        style={{
          filter:
            'drop-shadow(0 18px 34px rgba(10, 1, 3, 0.58)) drop-shadow(0 4px 10px rgba(10, 1, 3, 0.32))',
        }}
      />

      <div
        className="pointer-events-none absolute flex flex-col items-center justify-between text-center"
        style={{
          left: '14.5%',
          right: '17%',
          top: '21%',
          bottom: '13.5%',
        }}
      >
        <div className="flex w-full flex-col items-center">
          {toText && (
            <p
              className="type-recipient leading-tight text-[#4A0E14]"
              style={{
                fontSize: compact
                  ? 'clamp(0.88rem, 3.2vw, 1.08rem)'
                  : 'clamp(1rem, 4vw, 1.32rem)',
              }}
            >
              إلى {toText}
            </p>
          )}
        </div>

        <p
          className="type-card-body my-auto max-w-[98%] whitespace-pre-line leading-[1.62] text-[#4A0E14]"
          style={{
            fontSize: compact
              ? 'clamp(0.72rem, 2.7vw, 0.88rem)'
              : 'clamp(0.82rem, 3.4vw, 1.06rem)',
          }}
        >
          {messageText}
        </p>

        {fromText && (
          <p
            className="type-signature text-[#7B1E28]"
            style={{
              fontSize: compact
                ? 'clamp(0.84rem, 3vw, 1rem)'
                : 'clamp(0.95rem, 3.8vw, 1.2rem)',
            }}
          >
            — {fromText}
          </p>
        )}
      </div>
    </div>
  );
}
