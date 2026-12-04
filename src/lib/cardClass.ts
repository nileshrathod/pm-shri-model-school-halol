import type { CardStyle } from '../types/site';

export function getCardClassName(cardStyle: CardStyle, extra = ''): string {
  const base = 'bg-[var(--site-surface)] rounded-[var(--card-radius)] transition-colors';
  switch (cardStyle) {
    case 'elevated':
      return `${base} shadow-md border border-[var(--site-border)]/70 ${extra}`.trim();
    case 'flat':
      return `${base} border border-transparent bg-stone-100/80 dark:bg-slate-900/70 ${extra}`.trim();
    case 'bordered':
    default:
      return `${base} border border-[var(--site-border)] ${extra}`.trim();
  }
}
