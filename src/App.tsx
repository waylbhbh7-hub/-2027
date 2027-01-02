import { useEffect, useState } from 'react';
import { Check, MapPin, Share2 } from 'lucide-react';
import { CalendarCard } from './components/CalendarCard';
import { CoverGate } from './components/CoverGate';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GuestbookSection } from './components/GuestbookSection';
import { MusicPlayer } from './components/MusicPlayer';
import { FiligreeCorner, GoldDivider, LotusCornerImage } from './components/Ornaments';
import { RsvpModal } from './components/RsvpModal';
import { ScrollReveal } from './components/ScrollReveal';
import { getShareUrl, WEDDING } from './config/wedding';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function getCountdownParts(): CountdownParts {
  const target = new Date(WEDDING.dateIso).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, started: false };
}

function InvitationContent() {
  const [opened, setOpened] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [countdown, setCountdown] = useState<CountdownParts>(() => getCountdownParts());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleShare = async () => {
    const shareUrl = getShareUrl();
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'دعوة زفاف 2027 | كرم وأمنية',
          text: `كارت دعوة زفاف 2027 لكرم وأمنية · الأحد 17 يناير 2027 · ${WEDDING.venueName} – قاعة ${WEDDING.hallName}`,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2600);
    } catch {
      setCopiedShare(false);
    }
  };

  return (
    <div className="min-h-dvh w-full bg-gradient-to-b from-[#EED6DD] via-[#F4E1E7] to-[#E9CCD5] sm:py-6">
      {!opened && (
        <CoverGate
          onStartOpen={() => setMusicStarted(true)}
          onOpenComplete={() => {
            setOpened(true);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      )}

      <main
        className={`invitation-paper relative mx-auto w-full max-w-[460px] overflow-x-clip shadow-[0_20px_70px_rgba(120,52,72,0.2)] sm:rounded-[30px] ${
          opened ? 'opacity-100' : 'pointer-events-none max-h-dvh overflow-hidden opacity-0'
        } transition-opacity duration-500`}
      >
        <section className="relative flex min-h-[92dvh] flex-col items-center justify-center px-7 py-16 text-center">
          <div className="relative w-full rounded-2xl border border-[#C9A96E]/55 px-6 py-20 sm:px-8">
            <FiligreeCorner corner="tl" />
            <FiligreeCorner corner="tr" />
            <FiligreeCorner corner="bl" />
            <FiligreeCorner corner="br" />

            <LotusCornerImage
              position="top-left"
              className="absolute -left-14 -top-14 h-48 w-48 sm:h-52 sm:w-52"
            />
            <LotusCornerImage
              position="bottom-right"
              className="absolute -bottom-14 -right-14 h-48 w-48 sm:h-52 sm:w-52"
            />

            <div className="relative z-10 animate-fade-up">
              <p className="font-editorial text-xs font-semibold uppercase tracking-[0.26em] text-[#8B6B74]">
                {WEDDING.eyebrow}
              </p>

              <h1 className="font-script mt-7 text-[66px] leading-[0.98] text-[#9E455F] sm:text-[74px]">
                {WEDDING.groom}
              </h1>
              <span className="font-script block py-1 text-4xl text-[#C9A96E]">&amp;</span>
              <h2 className="font-script text-[66px] leading-[0.98] text-[#9E455F] sm:text-[74px]">
                {WEDDING.bride}
              </h2>

              <GoldDivider className="mt-9" />

              <p className="mt-5 font-editorial text-lg font-medium tracking-[0.06em] text-[#7C5863] tabular-nums">
                {WEDDING.dateFull}
              </p>
            </div>
          </div>
        </section>

        <section className="relative px-7 pb-16 pt-4 text-center">
          <LotusCornerImage
            position="edge-left"
            className="absolute -left-16 bottom-6 h-40 w-40 opacity-80"
          />

          <ScrollReveal className="relative z-10">
            <h3 className="font-editorial text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]">
              {WEDDING.ceremonyTitle}
            </h3>

            <p className="mx-auto mt-4 max-w-[300px] font-editorial text-base font-medium uppercase leading-relaxed tracking-[0.1em] text-[#7C5863]">
              {WEDDING.ceremonyLead}
            </p>

            <div className="mt-10 space-y-5">
              <div>
                <p className="font-script text-[56px] leading-[1.02] text-[#9E455F]">
                  {WEDDING.groom}
                </p>
                <p className="mt-1 font-editorial text-xs font-semibold uppercase tracking-[0.22em] text-[#8B6B74]">
                  Groom
                </p>
              </div>

              <p className="font-script text-4xl text-[#C9A96E]">&amp;</p>

              <div>
                <p className="font-script text-[56px] leading-[1.02] text-[#9E455F]">
                  {WEDDING.bride}
                </p>
                <p className="mt-1 font-editorial text-xs font-semibold uppercase tracking-[0.22em] text-[#8B6B74]">
                  Bride
                </p>
              </div>
            </div>
          </ScrollReveal>
        </section>

        <section className="relative px-6 py-12 text-center">
          <LotusCornerImage
            position="edge-right"
            className="absolute -right-14 -top-10 h-36 w-36 opacity-80"
          />

          <ScrollReveal>
            <h3 className="relative z-10 font-editorial text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]">
              Photo Gallery
            </h3>
          </ScrollReveal>

          <div className="relative z-10 mt-7 grid grid-cols-2 gap-3">
            <ScrollReveal
              delayMs={60}
              className="overflow-hidden rounded-2xl bg-[#F4E6EB] shadow-[0_10px_26px_rgba(120,52,72,0.12)]"
            >
              <img
                src={WEDDING.assets.galleryCouple}
                alt="Bride and groom seen from behind walking hand in hand"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full min-h-[260px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </ScrollReveal>

            <div className="flex flex-col gap-3">
              <ScrollReveal
                delayMs={140}
                className="flex-1 overflow-hidden rounded-2xl bg-[#F4E6EB] shadow-[0_10px_26px_rgba(120,52,72,0.12)]"
              >
                <img
                  src={WEDDING.assets.galleryBouquet}
                  alt="Blush pink lotus and rose bridal bouquet"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[124px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </ScrollReveal>
              <ScrollReveal
                delayMs={220}
                className="flex-1 overflow-hidden rounded-2xl bg-[#F4E6EB] shadow-[0_10px_26px_rgba(120,52,72,0.12)]"
              >
                <img
                  src={WEDDING.assets.galleryRings}
                  alt="Bride and groom hands holding a pink lotus blossom"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[124px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="relative px-7 py-14 text-center">
          <ScrollReveal>
            <h3 className="font-editorial text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]">
              {WEDDING.partyTitle}
            </h3>

            <p className="mt-4 font-editorial text-sm font-semibold uppercase tracking-[0.14em] text-[#7C5863]">
              {WEDDING.partyLead}
            </p>

            <p className="mt-3 font-editorial text-3xl font-semibold tracking-wide text-[#9E455F] tabular-nums">
              {WEDDING.timeLabel}
            </p>

            <div className="mx-auto mt-6 flex max-w-[320px] items-center justify-center gap-4">
              <span className="font-editorial text-sm font-semibold uppercase tracking-[0.14em] text-[#7C5863]">
                {WEDDING.dayOfWeek}
              </span>
              <span className="h-9 w-px bg-[#C9A96E]" aria-hidden="true" />
              <span className="font-editorial text-4xl font-semibold leading-none text-[#9E455F] tabular-nums">
                {WEDDING.dayNumber}
              </span>
              <span className="h-9 w-px bg-[#C9A96E]" aria-hidden="true" />
              <span className="font-editorial text-sm font-semibold uppercase tracking-[0.14em] text-[#7C5863]">
                {WEDDING.monthName}
              </span>
            </div>

            <p className="mt-2 font-editorial text-2xl font-medium tracking-[0.08em] text-[#9E455F] tabular-nums">
              {WEDDING.year}
            </p>

            <div className="mx-auto mt-7 grid max-w-[280px] grid-cols-2 gap-6">
              <div>
                <p className="font-editorial text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5863]">
                  Welcome
                </p>
                <p className="mt-1 font-editorial text-xl font-semibold text-[#9E455F] tabular-nums">
                  {WEDDING.welcomeLabel}
                </p>
              </div>
              <div>
                <p className="font-editorial text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5863]">
                  Ceremony
                </p>
                <p className="mt-1 font-editorial text-xl font-semibold text-[#9E455F] tabular-nums">
                  {WEDDING.ceremonyLabel}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-editorial text-sm font-semibold uppercase tracking-[0.2em] text-[#7C5863]">
                Countdown
              </p>
              <p className="mt-2 font-editorial text-xl font-medium text-[#5B3540] tabular-nums">
                {countdown.started
                  ? 'Today is our wedding day!'
                  : `${countdown.days} days ${countdown.hours} hours ${countdown.minutes} min ${countdown.seconds} sec`}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="mt-8">
            <CalendarCard onConfirmClick={() => setRsvpOpen(true)} />
          </ScrollReveal>
        </section>

        <section className="relative px-7 py-12 text-center">
          <ScrollReveal>
            <h3 className="font-editorial text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]">
              Wedding Venue
            </h3>

            <p className="mt-3 font-editorial text-2xl font-semibold text-[#5B3540]">
              {WEDDING.venueName}
            </p>
            <p className="mt-0.5 font-editorial text-lg font-medium text-[#9E455F]">
              {WEDDING.hallName}
            </p>

            <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#E7CED6] bg-gradient-to-br from-[#FBF0F4] via-[#F7E5EC] to-[#EFE0E6] p-7 shadow-[0_10px_28px_rgba(158,69,95,0.08)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#A84F6A] shadow-sm">
                <MapPin className="h-6 w-6" strokeWidth={1.8} />
              </div>

              <p className="mt-3 font-editorial text-xl font-semibold text-[#5B3540]">
                {WEDDING.venueName} · {WEDDING.hallName}
              </p>
              <p className="mt-1 text-xs text-[#7C5863]">
                Sunday, {WEDDING.dateFull} · {WEDDING.timeLabel}
              </p>

              <a
                href={WEDDING.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#9E455F] shadow-[0_4px_14px_rgba(120,52,72,0.14)] ring-1 ring-[#E4C6D0] transition hover:bg-[#9E455F] hover:text-white hover:ring-[#9E455F]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Open in Maps</span>
              </a>
            </div>
          </ScrollReveal>
        </section>

        <section className="px-7 py-10 text-center">
          <ScrollReveal>
            <GoldDivider className="mb-8" />

            <h3 className="font-editorial text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]">
              Dress Code
            </h3>
            <p className="mt-2 font-editorial text-base text-[#7C5863]">
              {WEDDING.dressCodeNote}
            </p>

            <div className="mt-6 flex items-center justify-center gap-3.5">
              {WEDDING.dressCode.map((swatch) => (
                <span
                  key={swatch.name}
                  title={swatch.name}
                  aria-label={swatch.name}
                  className="h-11 w-11 rounded-full shadow-[0_6px_14px_rgba(120,52,72,0.16)] ring-2 ring-white transition-transform duration-300 hover:scale-110"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
          </ScrollReveal>
        </section>

        <ScrollReveal className="px-6 py-10">
          <GuestbookSection />
        </ScrollReveal>

        <footer className="relative px-7 pb-20 pt-10 text-center">
          <ScrollReveal>
            <div className="relative rounded-2xl border border-[#C9A96E]/45 px-6 py-10">
              <FiligreeCorner corner="tl" />
              <FiligreeCorner corner="tr" />
              <FiligreeCorner corner="bl" />
              <FiligreeCorner corner="br" />

              <p className="font-editorial text-lg font-medium leading-relaxed text-[#7C5863]">
                {WEDDING.closingQuote}
              </p>

              <p className="mt-3 font-script text-4xl text-[#9E455F]">
                {WEDDING.groom} &amp; {WEDDING.bride}
              </p>

              <button
                type="button"
                onClick={handleShare}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFC1CB] bg-white px-5 py-2 text-xs font-semibold text-[#9E455F] shadow-xs transition hover:bg-[#F9EDF1] active:scale-95"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share Invitation</span>
                  </>
                )}
              </button>
            </div>
          </ScrollReveal>
        </footer>
      </main>

      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
      <MusicPlayer src={WEDDING.backgroundAudio} autoPlaySignal={musicStarted} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <InvitationContent />
    </ErrorBoundary>
  );
}
