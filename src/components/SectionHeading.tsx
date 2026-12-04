import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  actionLabel,
  actionTo,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-[var(--site-border)]">
      <div className="max-w-2xl">
        {kicker && (
          <p className="text-xs font-medium tracking-wide text-stone-500 dark:text-slate-400 mb-1.5">
            {kicker}
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900 dark:text-slate-100">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--brand-primary)] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
};
