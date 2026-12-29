import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {Check, PenLine, Share2, X} from 'lucide-react';
import {SCENE_ASSETS} from '../config/theme';
import {
  buildShareUrl,
  buildShareUrlAsync,
  readCardFromHashAsync,
  readCardFromUrl,
  type CardData,
} from '../config/cardTemplates';
import {CardFace} from './CardFace';
import {CreateCardModal} from './CreateCardModal';

interface EnvelopeHeroProps {
  blurOverlayRef: React.RefObject<HTMLDivElement | null>;
  countdownRef: React.RefObject<HTMLDivElement | null>;
  onFirstOpen?: () => void;
}

export function EnvelopeHero({
  blurOverlayRef,
  countdownRef,
  onFirstOpen,
}: EnvelopeHeroProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [card, setCard] = useState<CardData>(() => readCardFromUrl());
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const envRigRef = useRef<HTMLDivElement>(null);
  const floatGroupRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const interiorBackRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const pocketFrontRef = useRef<HTMLDivElement>(null);
  const cardSlotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const idleRef = useRef<gsap.core.Tween | null>(null);
  const shareUrlRef = useRef<string>('');

  const isCreamTemplate = card.template === 'velvet-cream';
  const cardCenterXPercent = isCreamTemplate ? -52.4 : -50;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const ctx = gsap.context(() => {
      gsap.set(headerRef.current, {autoAlpha: 1, y: 0});
      gsap.set(floatGroupRef.current, {y: 0, rotation: 0});
      gsap.set(envRigRef.current, {yPercent: 0, scale: 1, autoAlpha: 1});
      gsap.set(sealRef.current, {
        autoAlpha: 1,
        scale: 1,
        xPercent: -50,
        yPercent: -50,
        y: 0,
        rotation: 0,
        zIndex: 42,
      });

      gsap.set([interiorBackRef.current, pocketFrontRef.current], {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
      });
      gsap.set(flapRef.current, {
        autoAlpha: 1,
        rotateX: -180,
        yPercent: 0,
        scale: 1,
        transformOrigin: '50% 100%',
        transformPerspective: 1100,
        backfaceVisibility: 'visible',
        zIndex: 35,
      });
      gsap.set(cardSlotRef.current, {
        overflow: 'hidden',
        zIndex: 20,
      });
      gsap.set(cardRef.current, {
        xPercent: cardCenterXPercent,
        yPercent: 64,
        scale: 0.86,
        rotation: 0,
        autoAlpha: 0,
      });
      gsap.set(actionsRef.current, {autoAlpha: 0, y: 18});
      gsap.set(closeBtnRef.current, {autoAlpha: 0, scale: 0.85});

      if (blurOverlayRef.current) {
        gsap.set(blurOverlayRef.current, {opacity: 0});
      }
      if (countdownRef.current) {
        gsap.set(countdownRef.current, {autoAlpha: 1, y: 0});
      }

      if (!prefersReducedMotion) {
        idleRef.current = gsap.to(floatGroupRef.current, {
          y: -5,
          duration: 3.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      const tl = gsap.timeline({
        paused: true,
        defaults: {ease: 'power2.inOut'},
        onReverseComplete: () => {
          setIsOpen(false);
          if (!prefersReducedMotion && idleRef.current) {
            idleRef.current.restart();
          }
        },
      });

      tl.to(
        headerRef.current,
        {autoAlpha: 0, y: -14, duration: 0.42, ease: 'power2.in'},
        0,
      )
        .to(
          countdownRef.current,
          {autoAlpha: 0, y: 16, duration: 0.42, ease: 'power2.in'},
          0,
        )
        .to(
          blurOverlayRef.current,
          {opacity: 1, duration: 0.72, ease: 'power2.out'},
          0.08,
        )

        .to(
          envRigRef.current,
          {scale: 0.97, duration: 0.16, ease: 'power2.out'},
          0,
        )
        .to(
          sealRef.current,
          {
            scale: 1.18,
            y: -30,
            rotation: -16,
            autoAlpha: 0,
            duration: 0.48,
            ease: 'back.in(1.3)',
          },
          0.08,
        )
        .to(
          envRigRef.current,
          {scale: 1, duration: 0.3, ease: 'power2.out'},
          0.18,
        )

        .to(
          envRigRef.current,
          {yPercent: 22, duration: 0.96, ease: 'power2.inOut'},
          0.36,
        )

        .to(
          flapRef.current,
          {
            rotateX: 0,
            duration: 0.84,
            ease: 'power2.inOut',
          },
          0.36,
        )

        .set(flapRef.current, {zIndex: 10}, 0.78)

        .set(cardRef.current, {autoAlpha: 1}, 0.88)
        .to(
          cardRef.current,
          {

            yPercent: -11,
            scale: 0.86,
            rotation: 0,
            duration: 0.82,
            ease: 'power2.out',
          },
          0.90,
        )
        .to(
          cardRef.current,
          {

            yPercent: -64,
            scale: 0.88,
            rotation: 0,
            duration: 0.68,
            ease: 'power2.inOut',
          },
          1.70,
        )

        .set(cardSlotRef.current, {overflow: 'visible', zIndex: 50}, 2.38)
        .to(
          [interiorBackRef.current, pocketFrontRef.current, flapRef.current],
          {
            yPercent: 32,
            scale: 0.88,
            autoAlpha: 0,
            duration: 0.68,
            ease: 'power2.inOut',
          },
          2.36,
        )
        .to(
          envRigRef.current,
          {yPercent: 0, duration: 0.78, ease: 'power3.out'},
          2.36,
        )
        .to(
          cardRef.current,
          {
            yPercent: 8,
            scale: 1.04,
            rotation: 0,
            duration: 0.84,
            ease: 'back.out(1.16)',
          },
          2.38,
        )

        .to(
          closeBtnRef.current,
          {autoAlpha: 1, scale: 1, duration: 0.34, ease: 'power2.out'},
          2.56,
        )
        .to(
          actionsRef.current,
          {autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out'},
          2.62,
        )
        .call(() => {
          if (!prefersReducedMotion && idleRef.current) {
            idleRef.current.restart();
          }
        });

      timelineRef.current = tl;
    }, stageRef);

    return () => {
      idleRef.current?.kill();
      timelineRef.current?.kill();
      ctx.revert();
    };
  }, [blurOverlayRef, countdownRef]);

  useEffect(() => {
    let active = true;
    readCardFromHashAsync().then((decoded) => {
      if (active && decoded) {
        setCard(decoded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    shareUrlRef.current = buildShareUrl(card);
    buildShareUrlAsync(card).then((url) => {
      if (active) {
        shareUrlRef.current = url;
      }
    });
    return () => {
      active = false;
    };
  }, [card]);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.set(cardRef.current, {xPercent: cardCenterXPercent});
  }, [cardCenterXPercent]);

  const handleOpen = () => {
    if (isOpen || !timelineRef.current) return;
    onFirstOpen?.();
    setIsOpen(true);
    idleRef.current?.pause();
    timelineRef.current.timeScale(1).play();
  };

  const handleClose = () => {
    if (!isOpen || !timelineRef.current) return;
    idleRef.current?.pause();
    timelineRef.current.timeScale(1.45).reverse();
  };

  const handleShare = async () => {
    const shareUrl = shareUrlRef.current || buildShareUrl(card);
    try {
      if (navigator.share) {
        await navigator.share({
          title: `ليك رسالة من ${card.from}`,
          text: card.to
            ? `ليك رسالة من ${card.from} إلى ${card.to}`
            : `ليك رسالة من ${card.from}`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      void 0;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2200);
    } catch {
      setShareCopied(false);
    }
  };

  const handleApplyCustomCard = (nextCard: CardData) => {
    setCard(nextCard);
    setIsCreateOpen(false);
    const fallbackUrl = buildShareUrl(nextCard);
    window.history.replaceState({}, '', fallbackUrl);
    buildShareUrlAsync(nextCard).then((compressedUrl) => {
      shareUrlRef.current = compressedUrl;
      window.history.replaceState({}, '', compressedUrl);
    });
  };

  return (
    <div
      ref={stageRef}
      className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-24 pt-safe sm:px-6 sm:pb-28"
    >

      {isOpen && (
        <button
          type="button"
          onClick={handleClose}
          aria-label="إغلاق الكارت وإعادته للظرف"
          className="fixed inset-0 z-10 cursor-pointer bg-transparent"
        />
      )}

      <button
        ref={closeBtnRef}
        type="button"
        onClick={handleClose}
        aria-label="إغلاق الكارت"
        className={`fixed top-4 left-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#F3E9D2]/25 bg-[#2E060B]/70 text-[#F3E9D2] backdrop-blur-sm transition-colors hover:border-[#C9A227]/65 hover:bg-[#4A0E14]/90 focus-visible:outline-2 focus-visible:outline-[#C9A227] active:scale-95 sm:top-6 sm:left-6 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <X className="h-5 w-5" />
      </button>

      <div
        ref={headerRef}
        className="pointer-events-none relative z-20 mb-6 flex w-full max-w-[360px] flex-col items-center text-center will-change-[transform,opacity] sm:mb-8"
      >

        <div className="mb-1.5 flex items-center justify-center gap-2.5 sm:mb-2">
          <span
            className="h-px w-8 bg-gradient-to-l from-[#E0B856]/80 to-transparent"
            aria-hidden="true"
          />
          <p
            className="font-display text-[14px] font-medium tracking-wide text-[#F3E9D2]/95 sm:text-[15px]"
            style={{textShadow: '0 2px 10px rgba(14, 1, 3, 0.85)'}}
          >
            بمناسبة عام{' '}
            <span className="font-amiri text-[17px] font-bold text-[#F3CF70]">
              2027
            </span>
          </p>
          <span
            className="h-px w-8 bg-gradient-to-r from-[#E0B856]/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        <h1 className="flex flex-col items-center [text-wrap:balance]">
          <span
            className="gold-foil-text font-display px-2 font-semibold leading-[1.25]"
            style={{fontSize: 'clamp(1.6rem, 6vw, 2.05rem)'}}
          >
            ليك رسالة من
          </span>
          <span
            className="gold-foil-text font-calligraphy -mt-2 px-5 pb-3 pt-1 font-bold leading-[1.22]"
            style={{fontSize: 'clamp(3.35rem, 14.5vw, 4.45rem)'}}
          >
            {card.from}
          </span>
        </h1>

        {card.to && (
          <p
            className="type-recipient mt-1.5 text-lg text-[#F3E9D2]"
            style={{textShadow: '0 2px 10px rgba(18, 2, 4, 0.8)'}}
          >
            إلى {card.to}
          </p>
        )}

        <div
          className="mt-0.5 flex w-[72%] max-w-[240px] items-center gap-2 sm:mt-1"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-gradient-to-l from-[#E0B856]/70 to-transparent" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#F3CF70]/85 bg-[#C9A227]/30" />
          <span className="h-px flex-1 bg-gradient-to-r from-[#E0B856]/70 to-transparent" />
        </div>
      </div>

      <div
        ref={envRigRef}
        className="relative z-20 w-[min(82vw,390px)] will-change-transform"
        style={{aspectRatio: '595 / 326'}}
      >
        <div
          ref={floatGroupRef}
          className="relative h-full w-full will-change-transform"
        >

          <div
            ref={interiorBackRef}
            className="pointer-events-none absolute inset-[2px] z-10 overflow-hidden rounded-[9px]"
            style={{
              background:
                'linear-gradient(180deg, #2A050A 0%, #3E0910 55%, #2B060B 100%)',
              boxShadow:
                '0 28px 54px -10px rgba(8, 0, 2, 0.88), 0 12px 24px -6px rgba(14, 1, 4, 0.74), inset 0 18px 28px rgba(10, 0, 2, 0.52)',
            }}
            aria-hidden="true"
          />

          <div
            ref={flapRef}
            className="pointer-events-none absolute inset-x-0 bottom-full will-change-[transform,opacity]"
            style={{
              aspectRatio: '595 / 254',
            }}
            aria-hidden="true"
          >
            <img
              src={SCENE_ASSETS.envelopeOpenFlap}
              alt=""
              draggable={false}
              className="block h-full w-full object-contain"
              style={{
                filter: 'drop-shadow(0 -8px 14px rgba(10, 0, 2, 0.50))',
              }}
            />
          </div>

          <div
            ref={cardSlotRef}
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{height: '300%'}}
          >
            <div
              ref={cardRef}
              className={`absolute bottom-[6%] left-1/2 will-change-[transform,opacity] ${
                isCreamTemplate ? 'w-[96%]' : 'w-[86%]'
              }`}
              style={{aspectRatio: '618 / 437'}}
            >
              <CardFace card={card} />
            </div>
          </div>

          <div
            ref={pocketFrontRef}
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-b-[10px]"
            aria-hidden="true"
          >
            <img
              src={SCENE_ASSETS.envelopePocket}
              alt="ظرف معايدة عنابي مخملي مزخرف بالدانتيل"
              draggable={false}
              className="block h-full w-full object-contain"
            />
          </div>

          <div
            ref={sealRef}
            className="pointer-events-none absolute will-change-[transform,opacity]"
            style={{left: '50%', top: '72%', width: '24%'}}
          >
            <img
              src={SCENE_ASSETS.waxSealHero}
              alt="ختم شمع أحمر بحرف W ذهبي"
              draggable={false}
              decoding="async"
              className="relative block h-auto w-full object-contain transition-transform duration-200"
              style={{
                filter:
                  'drop-shadow(0 6px 12px rgba(10, 1, 2, 0.72)) drop-shadow(0 1px 2px rgba(10, 1, 2, 0.55))',
              }}
            />
          </div>

          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpen}
            aria-label="افتح ظرف معايدة 2027"
            className={`group absolute inset-0 z-[45] rounded-[10px] bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] ${
              isOpen ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
            }`}
          />
        </div>
      </div>

      <div
        ref={actionsRef}
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-center px-4 pb-safe will-change-[transform,opacity] sm:pb-8 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="grid w-full max-w-[356px] grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#FBE9AC_0%,#E0B856_100%)] px-4 py-3 font-sans text-[13px] font-bold text-[#2E060B] shadow-[0_10px_28px_rgba(10,0,2,0.62)] transition-transform hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3CF70] active:scale-[0.97]"
          >
            {shareCopied ? (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span>تم نسخ الرابط</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 shrink-0" />
                <span>شاركه مع حبيبك</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E0B856]/65 bg-[#2E060B]/82 px-4 py-3 font-sans text-[13px] font-bold text-[#F3CF70] backdrop-blur-md shadow-[0_10px_28px_rgba(10,0,2,0.62)] transition-colors hover:border-[#F3CF70] hover:bg-[#4A0E14]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3CF70] active:scale-[0.97]"
          >
            <PenLine className="h-4 w-4 shrink-0" />
            <span>اعمل زيه</span>
          </button>
        </div>
      </div>

      <CreateCardModal
        isOpen={isCreateOpen}
        initialCard={card}
        onClose={() => setIsCreateOpen(false)}
        onApply={handleApplyCustomCard}
      />
    </div>
  );
}
