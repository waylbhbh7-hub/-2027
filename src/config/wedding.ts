import galleryBouquetImg from '../assets/images/gallery_bouquet.webp';
import galleryCoupleImg from '../assets/images/gallery_couple_faceless.webp';
import galleryRingsImg from '../assets/images/gallery_rings.webp';
import lotusBottomRightImg from '../assets/images/lotus_corner_br.webp';
import lotusTopLeftImg from '../assets/images/lotus_corner_tl.webp';
import wordmarkKaramImg from '../assets/images/wordmark_karam.webp';
import wordmarkOmniaImg from '../assets/images/wordmark_omnia.webp';

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export const WEDDING = {
  groom: 'Karam',
  groomAr: 'كرم',
  bride: 'Omnia',
  brideAr: 'أمنية',
  eyebrow: 'The Wedding of',
  coverSubtitle: 'Cordially Invites You',
  ceremonyTitle: 'Wedding Ceremony Info',
  ceremonyLead: 'We joyfully announce the wedding of our children',
  partyTitle: 'Wedding Party Info',
  partyLead: 'The wedding party will take place at:',
  dateIso: '2027-01-17T19:00:00+02:00',
  dateFull: 'January 17, 2027',
  dayOfWeek: 'Sunday',
  dayNumber: 17,
  monthName: 'January',
  monthIndex: 0,
  year: 2027,
  timeLabel: '7:00 PM',
  welcomeLabel: '6:30 PM',
  ceremonyLabel: '7:00 PM',
  venueName: 'City Mark Resort',
  hallName: 'Soul Hall',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=City+Mark+Resort+Soul+Hall',
  closingQuote: 'Your presence would be the greatest gift we could receive!',
  backgroundAudio:
    '/assets/aistudio/Albumaty.Com_mhmwd_alasyly_wakhyra__-_mslsl_atnyn_ghyrna_-_ma_sabryn__1__f537b66c.mp3',
  canonicalUrl: 'https://happy-new-year-2027-hazel.vercel.app/',
  dressCodeNote: 'Romantic blush, rose & champagne tones',
  dressCode: [
    { name: 'Warm Blush', hex: '#D8B7B0' },
    { name: 'Lotus Berry', hex: '#C6436A' },
    { name: 'Dusty Rose', hex: '#E37294' },
    { name: 'Soft Petal', hex: '#F3B2C5' },
    { name: 'Rose Quartz', hex: '#EAA0B7' },
  ] as DressCodeSwatch[],
  assets: {
    lotusTopLeft: lotusTopLeftImg,
    lotusBottomRight: lotusBottomRightImg,
    galleryCouple: galleryCoupleImg,
    galleryBouquet: galleryBouquetImg,
    galleryRings: galleryRingsImg,
    wordmarkKaram: wordmarkKaramImg,
    wordmarkOmnia: wordmarkOmniaImg,
  },
  wishSuggestions: [
    'ألف مبروك يا أحلى عروسين، ربنا يسعدكم ويتمم لكم على خير 💕',
    'بارك الله لكما وبارك عليكما وجمع بينكما في خير ✨',
    'Wishing you a lifetime of love, laughter, and endless blessings together.',
    'May your home always be filled with warmth, peace, and beautiful memories.',
    'ربنا يديم بينكم المودة والرحمة ويجعل أيامكم كلها فرح وسعادة',
  ],
};

export function getShareUrl(): string {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    return `${window.location.origin}/`;
  }
  return WEDDING.canonicalUrl;
}

export function downloadWeddingIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Karam and Omnia Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:karam-omnia-wedding-20270117@wedding-invite',
    'DTSTAMP:20270101T120000Z',
    'DTSTART:20270117T170000Z',
    'DTEND:20270117T220000Z',
    `SUMMARY:Wedding of ${WEDDING.groom} & ${WEDDING.bride}`,
    `LOCATION:${WEDDING.venueName} - ${WEDDING.hallName}`,
    `DESCRIPTION:Join us to celebrate the wedding of ${WEDDING.groom} & ${WEDDING.bride} at ${WEDDING.venueName}, ${WEDDING.hallName}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'Karam-and-Omnia-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
