import { useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Heart, Minus, Plus, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { WEDDING } from '../config/wedding';

interface RsvpModalProps {
  open: boolean;
  onClose: () => void;
}

export function RsvpModal({ open, onClose }: RsvpModalProps) {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState(true);
  const [guestsCount, setGuestsCount] = useState(1);
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const resetAndClose = () => {
    setErrorMsg('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setErrorMsg('Please enter your name / من فضلك اكتب اسمك');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const payload: Record<string, unknown> = {
      guestName: trimmedName.slice(0, 100),
      attending,
      guestsCount: attending ? Math.min(10, Math.max(1, guestsCount)) : 0,
      createdAt: serverTimestamp(),
    };

    const cleanPhone = phone.trim().slice(0, 30);
    if (cleanPhone) {
      payload.phone = cleanPhone;
    }

    const cleanNote = note.trim().slice(0, 300);
    if (cleanNote) {
      payload.note = cleanNote;
    }

    try {
      await addDoc(collection(db, 'rsvps'), payload);
      setSubmitted(true);
      setGuestName('');
      setPhone('');
      setNote('');
      setGuestsCount(1);
      setAttending(true);
    } catch (error) {
      setErrorMsg('Could not save your response right now. Please try again.');
      handleFirestoreError(error, OperationType.CREATE, 'rsvps');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A1923]/55 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#FFF9FB] p-6 shadow-[0_24px_70px_rgba(58,25,35,0.4)] sm:p-7">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#7C5863] transition hover:bg-[#F7E4EA] hover:text-[#9E455F]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7E4EA] text-[#9E455F]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3
              id="rsvp-modal-title"
              className="mt-4 font-editorial text-3xl font-semibold text-[#9E455F]"
            >
              Thank You!
            </h3>
            <p className="mt-2 font-arabic text-base font-medium text-[#5B3540]" dir="rtl">
              تم تسجيل ردك بنجاح، مستنيينكم تنورونا في فرحنا 💕
            </p>
            <p className="mt-1 text-sm text-[#7C5863]">
              We can&apos;t wait to celebrate {WEDDING.dateFull} with you.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 cursor-pointer rounded-full bg-[#A84F6A] px-9 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8C3D55]"
            >
              Back to Invitation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8 text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A84F6A]">
                <Heart className="h-3.5 w-3.5 fill-[#A84F6A]" />
                <span>RSVP</span>
              </div>
              <h3
                id="rsvp-modal-title"
                className="mt-1 font-editorial text-3xl font-semibold text-[#9E455F]"
              >
                Confirm Attendance
              </h3>
              <p className="mt-0.5 text-xs text-[#7C5863]">
                {WEDDING.dateFull} · {WEDDING.venueName}, {WEDDING.hallName}
              </p>
            </div>

            <div>
              <label
                htmlFor="rsvp-name"
                className="mb-1 block text-xs font-semibold text-[#5B3540]"
              >
                Your Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                dir="auto"
                maxLength={100}
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#E5C9D2] bg-white px-4 py-2.5 text-sm text-[#5B3540] outline-none transition placeholder:text-[#A58992] focus:border-[#A84F6A] focus:ring-2 focus:ring-[#A84F6A]/15"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  attending
                    ? 'border-[#A84F6A] bg-[#A84F6A] text-white shadow-sm'
                    : 'border-[#E5C9D2] bg-white text-[#7C5863] hover:bg-[#FBF1F4]'
                }`}
              >
                Joyfully Attending
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  !attending
                    ? 'border-[#A84F6A] bg-[#A84F6A] text-white shadow-sm'
                    : 'border-[#E5C9D2] bg-white text-[#7C5863] hover:bg-[#FBF1F4]'
                }`}
              >
                Unable to Attend
              </button>
            </div>

            {attending && (
              <div className="flex items-center justify-between rounded-xl border border-[#E5C9D2] bg-white px-4 py-2.5">
                <span className="text-xs font-semibold text-[#5B3540]">
                  Number of Guests
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuestsCount((c) => Math.max(1, c - 1))}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#DFC1CB] text-[#9E455F] transition hover:bg-[#F7E4EA]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-bold text-[#5B3540] tabular-nums">
                    {guestsCount}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => setGuestsCount((c) => Math.min(10, c + 1))}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#DFC1CB] text-[#9E455F] transition hover:bg-[#F7E4EA]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="rsvp-phone"
                className="mb-1 block text-xs font-semibold text-[#5B3540]"
              >
                Phone Number (Optional)
              </label>
              <input
                id="rsvp-phone"
                type="tel"
                dir="ltr"
                maxLength={30}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+20 100 000 0000"
                className="w-full rounded-xl border border-[#E5C9D2] bg-white px-4 py-2.5 text-sm text-[#5B3540] outline-none transition placeholder:text-[#A58992] focus:border-[#A84F6A] focus:ring-2 focus:ring-[#A84F6A]/15"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-note"
                className="mb-1 block text-xs font-semibold text-[#5B3540]"
              >
                Message for the Couple (Optional)
              </label>
              <textarea
                id="rsvp-note"
                dir="auto"
                rows={2}
                maxLength={300}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any note or sweet wish..."
                className="w-full resize-none rounded-xl border border-[#E5C9D2] bg-white px-4 py-2.5 text-sm text-[#5B3540] outline-none transition placeholder:text-[#A58992] focus:border-[#A84F6A] focus:ring-2 focus:ring-[#A84F6A]/15"
              />
            </div>

            {errorMsg && (
              <p className="rounded-lg bg-[#FDF0F3] px-3 py-2 text-xs font-medium text-[#9E2A44]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-full bg-[#A84F6A] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_8px_22px_rgba(158,69,95,0.28)] transition hover:bg-[#8C3D55] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Send Confirmation'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
