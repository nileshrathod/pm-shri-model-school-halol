import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { BUNDLED_ASSET_LABELS } from '../../lib/assets';
import { SafeImage } from '../SafeImage';
import type { Language, LocalizedText } from '../../types/site';

interface BilingualInputProps {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  rows?: number;
  required?: boolean;
}

export const BilingualInput: React.FC<BilingualInputProps> = ({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  required = false,
}) => {
  const inputCls =
    'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100 focus:outline-2 focus:outline-[var(--brand-primary)]';

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-stone-700 dark:text-slate-300">
        {label} {required && <span className="text-red-600">*</span>}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-stone-500 dark:text-slate-400 mb-1">
            English
          </label>
          {multiline ? (
            <textarea
              rows={rows}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={inputCls}
            />
          ) : (
            <input
              type="text"
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={inputCls}
            />
          )}
        </div>
        <div>
          <label className="block text-[11px] text-stone-500 dark:text-slate-400 mb-1">
            ગુજરાતી (Gujarati)
          </label>
          {multiline ? (
            <textarea
              rows={rows}
              value={value.gu}
              onChange={(e) => onChange({ ...value, gu: e.target.value })}
              className={inputCls}
            />
          ) : (
            <input
              type="text"
              value={value.gu}
              onChange={(e) => onChange({ ...value, gu: e.target.value })}
              className={inputCls}
            />
          )}
        </div>
      </div>
    </div>
  );
};

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string, fileName?: string) => void;
  lang: Language;
}

export const ImagePickerField: React.FC<ImagePickerFieldProps> = ({
  label,
  value,
  onChange,
  lang,
}) => {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [lastFileName, setLastFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setUploadError(
        lang === 'gu'
          ? 'ફક્ત JPG, JPEG, PNG અથવા WebP ફોટો પસંદ કરો.'
          : 'Please choose a JPG, JPEG, PNG, or WebP image.'
      );
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError(
        lang === 'gu'
          ? 'બ્રાઉઝર પ્રિવ્યુ માટે 2.5 MB થી નાની ફાઇલ પસંદ કરો.'
          : 'Please choose an image smaller than 2.5 MB for local browser preview.'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLastFileName(file.name);
        onChange(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2.5">
      <p className="text-xs font-semibold text-stone-700 dark:text-slate-300">{label}</p>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
        <div className="sm:col-span-4 aspect-[4/3] rounded-md overflow-hidden border border-[var(--site-border)] bg-stone-100 dark:bg-slate-800">
          <SafeImage src={value} alt={label} fallbackTitle={label} />
        </div>
        <div className="sm:col-span-8 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[var(--brand-primary)] text-white rounded-md cursor-pointer hover:brightness-110">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'gu' ? 'ડિવાઇસમાંથી ફોટો પસંદ કરો' : 'Select Photo from Device'}
              </span>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {value && (
              <button
                type="button"
                onClick={() => {
                  setLastFileName('');
                  onChange('');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs border border-[var(--site-border)] rounded-md text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'gu' ? 'દૂર કરો' : 'Clear'}</span>
              </button>
            )}
          </div>

          <div>
            <label className="block text-[11px] text-stone-500 dark:text-slate-400 mb-1">
              {lang === 'gu'
                ? 'બિલ્ટ-ઇન ફોટો પસંદ કરો અથવા રિપોઝિટરી પાથ (દા.ત. uploads/photo.jpg) લખો'
                : 'Choose built-in asset or enter repository path (e.g. uploads/photo.jpg)'}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={value.startsWith('asset:') ? value : ''}
                onChange={(e) => {
                  if (e.target.value) {
                    onChange(e.target.value);
                  }
                }}
                className="px-2.5 py-2 text-xs bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-800 dark:text-slate-100"
              >
                <option value="">
                  {lang === 'gu' ? '-- બિલ્ટ-ઇન ફોટો --' : '-- Built-in Asset --'}
                </option>
                {BUNDLED_ASSET_LABELS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {lang === 'gu' ? item.labelGu : item.labelEn}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={value.startsWith('data:') ? `[Local Preview: ${lastFileName || 'uploaded-image'}]` : value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="uploads/campus-photo.jpg"
                className="flex-1 px-3 py-2 text-xs bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100"
              />
            </div>
          </div>

          {uploadError && <p className="text-xs text-red-600">{uploadError}</p>}

          {value.startsWith('data:') && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300">
              {lang === 'gu'
                ? 'નોંધ: આ ફોટો હાલ ફક્ત તમારા બ્રાઉઝરમાં જ દેખાય છે. કાયમી પ્રકાશન માટે આ ફોટો public/uploads/ માં મૂકીને GitHub પર અપલોડ કરો.'
                : 'Note: Device-selected images preview locally in this browser. Place the actual file in public/uploads/ in your GitHub repo to publish permanently.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

interface ConfirmDeleteButtonProps {
  onConfirm: () => void;
  labelDelete: string;
  labelConfirm: string;
  labelCancel: string;
}

export const ConfirmDeleteButton: React.FC<ConfirmDeleteButtonProps> = ({
  onConfirm,
  labelDelete,
  labelConfirm,
  labelCancel,
}) => {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            onConfirm();
            setConfirming(false);
          }}
          className="px-2.5 py-1.5 text-xs font-semibold bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          {labelConfirm}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="px-2.5 py-1.5 text-xs border border-[var(--site-border)] rounded-md text-stone-700 dark:text-slate-300"
        >
          {labelCancel}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="px-2.5 py-1.5 text-xs font-medium text-red-600 border border-red-200 dark:border-red-900/60 rounded-md hover:bg-red-50 dark:hover:bg-red-950/30"
    >
      {labelDelete}
    </button>
  );
};
