import React from 'react';
import { Clock, ExternalLink, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { SectionHeading } from '../components/SectionHeading';
import { getCardClassName } from '../lib/cardClass';

export const ContactPage: React.FC = () => {
  const { t, ui, siteData } = useSite();
  const { contact, social, schoolInfo, theme } = siteData;
  const cardCls = getCardClassName(theme.cardStyle);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <SectionHeading title={ui.contactHeading} subtitle={t(schoolInfo.schoolName)} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Campus & Verified Contact Details */}
        <div className={`lg:col-span-7 p-6 sm:p-8 space-y-6 ${cardCls}`}>
          <dl className="space-y-5">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[var(--brand-primary)] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  {ui.addressLabel}
                </dt>
                <dd className="mt-1 text-base text-stone-900 dark:text-slate-100">
                  {t(contact.address)}
                </dd>
                {contact.mapLink && (
                  <a
                    href={contact.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
                  >
                    <span>{ui.openMapLink}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--site-border)]">
              <Phone className="w-5 h-5 text-[var(--brand-primary)] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  {ui.phoneLabel}
                </dt>
                <dd className="mt-1 text-base font-mono-tabular text-stone-900 dark:text-slate-100">
                  {contact.phone}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--site-border)]">
              <Mail className="w-5 h-5 text-[var(--brand-primary)] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  {ui.emailLabel}
                </dt>
                <dd className="mt-1 text-base text-stone-900 dark:text-slate-100">
                  {contact.email}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--site-border)]">
              <Clock className="w-5 h-5 text-[var(--brand-primary)] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <dt className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  {ui.officeHoursLabel}
                </dt>
                <dd className="mt-1 text-base text-stone-900 dark:text-slate-100">
                  {t(contact.officeHours)}
                </dd>
              </div>
            </div>
          </dl>

          <div className="pt-4 border-t border-[var(--site-border)] text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
            {t(contact.visitNote)}
          </div>
        </div>

        {/* Official Social & Public Directory Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`p-6 sm:p-8 space-y-4 ${cardCls}`}>
            <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-slate-100">
              {ui.verifiedReferences}
            </h2>
            <div className="space-y-3">
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 border border-[var(--site-border)] rounded-[var(--btn-radius)] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-900 dark:text-slate-100">
                  <Youtube className="w-4 h-4 text-red-600" aria-hidden="true" />
                  <span>YouTube (@modelschool2089)</span>
                </span>
                <ExternalLink className="w-4 h-4 text-stone-400" aria-hidden="true" />
              </a>

              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 border border-[var(--site-border)] rounded-[var(--btn-radius)] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-900 dark:text-slate-100">
                  <Instagram className="w-4 h-4 text-pink-600" aria-hidden="true" />
                  <span>Instagram (@modelschool_official25)</span>
                </span>
                <ExternalLink className="w-4 h-4 text-stone-400" aria-hidden="true" />
              </a>

              <a
                href={social.googleReference}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 border border-[var(--site-border)] rounded-[var(--btn-radius)] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-900 dark:text-slate-100">
                  <MapPin className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                  <span>Google School Reference</span>
                </span>
                <ExternalLink className="w-4 h-4 text-stone-400" aria-hidden="true" />
              </a>

              <a
                href={social.schoolDirectory}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 border border-[var(--site-border)] rounded-[var(--btn-radius)] hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-stone-900 dark:text-slate-100">
                  <ExternalLink className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>schools.org.in (UDISE 24170308307)</span>
                </span>
                <ExternalLink className="w-4 h-4 text-stone-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
