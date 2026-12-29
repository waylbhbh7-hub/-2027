import {useEffect, useRef, useState} from 'react';
import {Check, Copy, Eye, X} from 'lucide-react';
import {
  CARD_TEMPLATES,
  buildShareUrl,
  buildShareUrlAsync,
  type CardData,
  type CardTemplateId,
} from '../config/cardTemplates';
import {CardFace} from './CardFace';

interface CreateCardModalProps {
  isOpen: boolean;
  initialCard: CardData;
  onClose: () => void;
  onApply: (nextCard: CardData) => void;
}

export function CreateCardModal({
  isOpen,
  initialCard,
  onClose,
  onApply,
}: CreateCardModalProps) {
  const [from, setFrom] = useState(initialCard.from);
  const [to, setTo] = useState(initialCard.to);
  const [message, setMessage] = useState(initialCard.message);
  const [template, setTemplate] = useState<CardTemplateId>(
    initialCard.template,
  );
  const [copied, setCopied] = useState(false);
  const shareUrlRef = useRef<string>('');

  const cleanedFrom = from.trim().replace(/^[\s—–-]+|[\s—–-]+$/gu, '');
  const cleanedTo = to.trim().replace(/^[\s—–-]+|[\s—–-]+$/gu, '');

  const draftCard: CardData = {
    from: cleanedFrom || 'مريم',
    to: cleanedTo,
    message: message.trim() || initialCard.message,
    template,
  };

  useEffect(() => {
    if (!isOpen) return;
    setFrom(initialCard.from);
    setTo(initialCard.to);
    setMessage(initialCard.message);
    setTemplate(initialCard.template);
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, initialCard, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const current: CardData = {
      from: cleanedFrom || 'مريم',
      to: cleanedTo,
      message: message.trim() || initialCard.message,
      template,
    };
    shareUrlRef.current = buildShareUrl(current);
    buildShareUrlAsync(current).then((url) => {
      if (active) shareUrlRef.current = url;
    });
    return () => {
      active = false;
    };
  }, [isOpen, cleanedFrom, cleanedTo, message, template, initialCard.message]);

  if (!isOpen) return null;

  const handleCopyShareLink = async () => {
    const shareUrl = shareUrlRef.current || buildShareUrl(draftCard);
    try {
      if (navigator.share) {
        await navigator.share({
          title: `ليك رسالة من ${draftCard.from}`,
          text: draftCard.to
            ? `ليك رسالة من ${draftCard.from} إلى ${draftCard.to}`
            : `ليك رسالة من ${draftCard.from}`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      void 0;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePreview = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(draftCard);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#140104]/78 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-card-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-t-[24px] border border-[#E0B856]/40 bg-[#2E060B]/96 shadow-[0_24px_60px_rgba(8,0,2,0.85)] sm:rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >

        <div className="flex items-center justify-between border-b border-[#E0B856]/18 px-5 py-3.5">
          <h2
            id="create-card-title"
            className="type-title gold-foil-text text-xl"
          >
            اعمل كارت باسمك
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة إنشاء الكارت"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#4A0E14]/60 text-[#F3E9D2] transition-colors hover:border-[#E0B856]/60 hover:text-[#F3CF70]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={handlePreview}
          className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4 pb-safe"
        >

          <div className="mx-auto w-full max-w-[300px]">
            <div className="relative w-full" style={{aspectRatio: '618 / 437'}}>
              <CardFace card={{from, to, message, template}} compact />
            </div>
          </div>

          <div>
            <p className="mb-2 font-sans text-xs font-semibold text-[#F3CF70]/90">
              اختر شكل الكارت
            </p>
            <div className="grid grid-cols-3 gap-2">
              {CARD_TEMPLATES.map((tpl) => {
                const active = template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setTemplate(tpl.id)}
                    aria-pressed={active}
                    className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 transition-all ${
                      active
                        ? 'border-[#F3CF70] bg-[#4A0E14]/85 shadow-[0_0_16px_rgba(201,162,39,0.25)]'
                        : 'border-[#F3E9D2]/15 bg-[#200307]/65 hover:border-[#E0B856]/45'
                    }`}
                  >
                    <span
                      className={`h-7 w-full rounded-md border ${tpl.swatchClass}`}
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[11px] font-bold leading-none text-[#F3E9D2]">
                      {tpl.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="card-from"
                className="font-sans text-xs font-semibold text-[#F3E9D2]/88"
              >
                ليك رسالة من
              </label>
              <input
                id="card-from"
                type="text"
                maxLength={24}
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="اسمك"
                className="rounded-xl border border-[#E0B856]/30 bg-[#1D0206]/80 px-3 py-2 text-sm font-semibold text-[#F3E9D2] placeholder:text-[#F3E9D2]/35 focus:border-[#F3CF70] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="card-to"
                className="font-sans text-xs font-semibold text-[#F3E9D2]/88"
              >
                إلى (المستلم)
              </label>
              <input
                id="card-to"
                type="text"
                maxLength={24}
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="اسم حبيبك"
                className="rounded-xl border border-[#E0B856]/30 bg-[#1D0206]/80 px-3 py-2 text-sm font-semibold text-[#F3E9D2] placeholder:text-[#F3E9D2]/35 focus:border-[#F3CF70] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="card-message"
                className="font-sans text-xs font-semibold text-[#F3E9D2]/88"
              >
                الكلام اللي جوه الورقة
              </label>
              <span className="font-sans text-[11px] font-semibold text-[#F3E9D2]/45 tabular-nums">
                {message.length}/180
              </span>
            </div>
            <textarea
              id="card-message"
              rows={3}
              maxLength={180}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك هنا..."
              className="resize-none rounded-xl border border-[#E0B856]/30 bg-[#1D0206]/80 px-3 py-2 text-sm font-semibold leading-relaxed text-[#F3E9D2] placeholder:text-[#F3E9D2]/35 focus:border-[#F3CF70] focus:outline-none"
            />
          </div>

          <div className="mt-1 grid grid-cols-2 gap-2.5">
            <button
              type="submit"
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(180deg,#FBE9AC_0%,#E0B856_100%)] px-4 py-2.5 font-sans text-[13px] font-bold text-[#2E060B] shadow-[0_8px_22px_rgba(14,1,3,0.48)] transition-transform hover:brightness-105 active:scale-[0.98]"
            >
              <Eye className="h-4 w-4" />
              شوف الكارت
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E0B856]/60 bg-[#4A0E14]/75 px-4 py-2.5 font-sans text-[13px] font-bold text-[#F3CF70] transition-colors hover:bg-[#5E121A] active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  تم نسخ الرابط
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  مشاركة الرابط
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
