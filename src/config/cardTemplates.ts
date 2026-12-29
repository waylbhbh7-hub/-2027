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

const TEMPLATE_ORDER: CardTemplateId[] = [
  'velvet-cream',
  'royal-night',
  'blush-gold',
];

const VALID_TEMPLATES = new Set<CardTemplateId>(TEMPLATE_ORDER);

const FIELD_SEP = '\x1f';

function cleanText(raw: string, maxLen: number): string {
  return raw.trim().replace(/^[\s—–-]+|[\s—–-]+$/gu, '').slice(0, maxLen);
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function serializeCard(card: CardData): string {
  const tplIdx = Math.max(0, TEMPLATE_ORDER.indexOf(card.template));
  const from = cleanText(card.from, 24);
  const to = cleanText(card.to, 24);
  const msg = card.message.trim().slice(0, 180);
  return [
    String(tplIdx),
    from === DEFAULT_CARD.from ? '' : from,
    to,
    msg === DEFAULT_CARD.message ? '' : msg,
  ].join(FIELD_SEP);
}

function deserializeCard(raw: string): CardData | null {
  const parts = raw.split(FIELD_SEP);
  if (parts.length < 4) return null;
  const tplIdx = Number.parseInt(parts[0], 10);
  const template = TEMPLATE_ORDER[tplIdx] ?? DEFAULT_CARD.template;
  return {
    from: cleanText(parts[1], 24) || DEFAULT_CARD.from,
    to: cleanText(parts[2], 24),
    message: parts.slice(3).join(FIELD_SEP).trim().slice(0, 180) || DEFAULT_CARD.message,
    template,
  };
}

function isDefaultCard(card: CardData): boolean {
  const from = cleanText(card.from, 24) || DEFAULT_CARD.from;
  const to = cleanText(card.to, 24);
  const msg = card.message.trim().slice(0, 180) || DEFAULT_CARD.message;
  return (
    from === DEFAULT_CARD.from &&
    !to &&
    msg === DEFAULT_CARD.message &&
    card.template === DEFAULT_CARD.template
  );
}

async function compressDeflateRaw(data: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const writer = cs.writable.getWriter();
    await writer.write(new Uint8Array(data));
    await writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

async function decompressDeflateRaw(data: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    await writer.write(new Uint8Array(data));
    await writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(buf);
  } catch {
    return null;
  }
}

export function readCardFromUrl(): CardData {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('r')) {
    try {
      const decoded = new TextDecoder().decode(base64UrlToBytes(hash.slice(1)));
      const parsed = deserializeCard(decoded);
      if (parsed) return parsed;
    } catch {
      void 0;
    }
  }

  const params = new URLSearchParams(window.location.search);
  const rawFrom = cleanText(params.get('from') || '', 24);
  const rawTo = cleanText(params.get('to') || params.get('name') || '', 24);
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

export async function readCardFromHashAsync(): Promise<CardData | null> {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash.startsWith('z')) return null;
  try {
    const bytes = base64UrlToBytes(hash.slice(1));
    const inflated = await decompressDeflateRaw(bytes);
    if (!inflated) return null;
    const decoded = new TextDecoder().decode(inflated);
    return deserializeCard(decoded);
  } catch {
    return null;
  }
}

export function buildShareUrl(card: CardData): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  if (isDefaultCard(card)) return base;
  const rawBytes = new TextEncoder().encode(serializeCard(card));
  return `${base}#r${bytesToBase64Url(rawBytes)}`;
}

export async function buildShareUrlAsync(card: CardData): Promise<string> {
  const base = `${window.location.origin}${window.location.pathname}`;
  if (isDefaultCard(card)) return base;
  const rawBytes = new TextEncoder().encode(serializeCard(card));
  const compressed = await compressDeflateRaw(rawBytes);
  if (compressed && compressed.length < rawBytes.length) {
    return `${base}#z${bytesToBase64Url(compressed)}`;
  }
  return `${base}#r${bytesToBase64Url(rawBytes)}`;
}
