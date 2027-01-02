import { useEffect, useState, type FormEvent } from 'react';
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { Check, Wand2 } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { db, handleFirestoreError, OperationType } from '../firebase';

interface WishItem {
  id: string;
  name: string;
  message: string;
  createdAtMs: number;
  createdAtLabel: string;
}

function formatTimestamp(ts?: Timestamp | null): { ms: number; label: string } {
  const date = ts && typeof ts.toDate === 'function' ? ts.toDate() : new Date();
  const ms = date.getTime();
  const label = date.toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  return { ms, label };
}

export function GuestbookSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [suggestionIdx, setSuggestionIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'wishes';
    const wishesQuery = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      wishesQuery,
      (snapshot) => {
        const next: WishItem[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const { ms, label } = formatTimestamp(data.createdAt as Timestamp | null);
          return {
            id: docSnap.id,
            name: String(data.name ?? ''),
            message: String(data.message ?? ''),
            createdAtMs: ms,
            createdAtLabel: label,
          };
        });
        next.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setWishes(next);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, []);

  const handleMagicWish = () => {
    const nextText = WEDDING.wishSuggestions[suggestionIdx % WEDDING.wishSuggestions.length];
    setMessage(nextText);
    setSuggestionIdx((prev) => prev + 1);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setErrorMsg('Please enter your name and your wishes.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    try {
      await addDoc(collection(db, 'wishes'), {
        name: cleanName.slice(0, 80),
        message: cleanMessage.slice(0, 500),
        isPublic: true,
        createdAt: serverTimestamp(),
      });
      setName('');
      setMessage('');
      setSentNotice(true);
      window.setTimeout(() => setSentNotice(false), 3200);
    } catch (error) {
      setErrorMsg('Could not send your wish right now. Please try again.');
      handleFirestoreError(error, OperationType.CREATE, 'wishes');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="guestbook-heading" className="w-full">
      <h3
        id="guestbook-heading"
        className="font-editorial text-center text-2xl font-semibold uppercase tracking-[0.14em] text-[#9E455F]"
      >
        Guestbook
      </h3>

      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-2xl border border-[#ECD5DC] bg-white/95 p-4 shadow-[0_10px_28px_rgba(158,69,95,0.08)] sm:p-5"
      >
        <div className="space-y-3">
          <input
            type="text"
            dir="auto"
            maxLength={80}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name*"
            aria-label="Enter your name"
            className="w-full rounded-xl border border-[#EDD8DF] bg-[#FFFCFD] px-4 py-3 text-sm text-[#5B3540] outline-none transition placeholder:text-[#A88B95] focus:border-[#A84F6A] focus:bg-white focus:ring-2 focus:ring-[#A84F6A]/15"
          />

          <textarea
            dir="auto"
            rows={4}
            maxLength={500}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your wishes*"
            aria-label="Enter your wishes"
            className="w-full resize-none rounded-xl border border-[#EDD8DF] bg-[#FFFCFD] px-4 py-3 text-sm leading-relaxed text-[#5B3540] outline-none transition placeholder:text-[#A88B95] focus:border-[#A84F6A] focus:bg-white focus:ring-2 focus:ring-[#A84F6A]/15"
          />
        </div>

        {errorMsg && (
          <p className="mt-2.5 text-xs font-medium text-[#9E2A44]">{errorMsg}</p>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleMagicWish}
            title="Suggest a wedding wish"
            aria-label="Suggest a wedding wish"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#EDD8DF] bg-[#FFF8FA] text-[#8E5365] transition hover:border-[#C9A96E] hover:bg-[#F9EDF1] active:scale-95"
          >
            <Wand2 className="h-4 w-4" />
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A84F6A] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_6px_18px_rgba(158,69,95,0.28)] transition hover:bg-[#8C3D55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A84F6A] focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sentNotice ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Wish Sent</span>
              </>
            ) : submitting ? (
              <span>Sending...</span>
            ) : (
              <span>Send Wishes</span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-5 space-y-3">
        {loading ? (
          <div className="rounded-2xl border border-[#F0DFE4] bg-white/80 px-4 py-6 text-center text-xs text-[#9B7E88]">
            Loading wishes...
          </div>
        ) : wishes.length === 0 ? (
          <div className="rounded-2xl border border-[#F0DFE4] bg-white/80 px-4 py-6 text-center text-sm text-[#8F6C77]">
            Be the first to leave a sweet wish for {WEDDING.groom} &amp; {WEDDING.bride}.
          </div>
        ) : (
          wishes.map((wish) => (
            <article
              key={wish.id}
              className="rounded-2xl border border-[#F0DFE4] bg-white/95 px-4 py-3.5 shadow-[0_4px_14px_rgba(158,69,95,0.06)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4
                  dir="auto"
                  className="text-sm font-semibold text-[#9E455F]"
                >
                  {wish.name}
                </h4>
                <time className="shrink-0 text-[11px] text-[#9A7F88] tabular-nums">
                  {wish.createdAtLabel}
                </time>
              </div>
              <p
                dir="auto"
                className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#5B3540]"
              >
                {wish.message}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
