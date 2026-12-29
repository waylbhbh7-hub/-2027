export type CardTemplateId = 'velvet-cream' | 'royal-night' | 'blush-gold';

export interface CardData {

  from: string;

  to: string;

  message: string;

  template: CardTemplateId;
}

export interface CardTemplateMeta {
  id: CardTemplateId;
  name: string;
  swatchClass: string;
}

export const CARD_TEMPLATES: CardTemplateMeta[] = [
  {
    id: 'velvet-cream',
    name: 'كريمي كلاسيك',
    swatchClass:
      'bg-[linear-gradient(160deg,#FAF3E6_0%,#EBDDC5_100%)] border-[#C9A227]/60',
  },
  {
    id: 'royal-night',
    name: 'ليل دهبي',
    swatchClass:
      'bg-[linear-gradient(160deg,#4A0E14_0%,#240408_100%)] border-[#E0B856]/75',
  },
  {
    id: 'blush-gold',
    name: 'ورد ودهب',
    swatchClass:
      'bg-[linear-gradient(160deg,#FBF2EC_0%,#EED4CE_100%)] border-[#A63D50]/65',
  },
];

export const DEFAULT_CARD: CardData = {
  from: 'مريم',
  to: '',
  message:
    'كل سنة وإنت طيب وبخير، يارب تكون سنة 2027 مليانة فرحة وراحة بال وتحقق فيها كل اللي نفسك فيه.',
  template: 'velvet-cream',
};

const VALID_TEMPLATES = new Set<CardTemplateId>([
  'velvet-cream',
  'royal-night',
  'blush-gold',
]);

export function readCardFromUrl(): CardData {
  const params = new URLSearchParams(window.location.search);
  const rawFrom = (params.get('from') || '').trim().slice(0, 24);
  const rawTo = (params.get('to') || params.get('name') || '')
    .trim()
    .slice(0, 24);
  const rawMsg = (params.get('msg') || '').trim().slice(0, 180);
  const rawTemplate = (params.get('t') || '') as CardTemplateId;

  return {
    from: rawFrom || DEFAULT_CARD.from,
    to: rawTo,
    message: rawMsg || DEFAULT_CARD.message,
    template: VALID_TEMPLATES.has(rawTemplate)
      ? rawTemplate
      : DEFAULT_CARD.template,
  };
}

export function buildShareUrl(card: CardData): string {
  const url = new URL(window.location.href);
  url.search = '';

  const from = card.from.trim().slice(0, 24);
  const to = card.to.trim().slice(0, 24);
  const msg = card.message.trim().slice(0, 180);

  if (from && from !== DEFAULT_CARD.from) url.searchParams.set('from', from);
  if (to) url.searchParams.set('to', to);
  if (msg && msg !== DEFAULT_CARD.message) url.searchParams.set('msg', msg);
  if (card.template !== DEFAULT_CARD.template) {
    url.searchParams.set('t', card.template);
  }

  return url.toString();
}
