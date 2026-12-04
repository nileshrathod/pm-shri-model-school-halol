import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { BilingualInput, ConfirmDeleteButton, ImagePickerField } from './AdminHelpers';
import type {
  AcademicStream,
  ContactInfo,
  FacilityItem,
  HomepageSettings,
  NavItem,
  SchoolInfo,
  SocialLinks,
} from '../../types/site';

const VALID_ROUTES = [
  '/',
  '/about',
  '/academics',
  '/news',
  '/events',
  '/videos',
  '/gallery',
  '/achievements',
  '/documents',
  '/contact',
];

function isValidRoute(path: string): boolean {
  if (VALID_ROUTES.includes(path)) {
    return true;
  }
  return path.startsWith('/news/');
}

export const AdminHomepageEditor: React.FC = () => {
  const { lang, siteData, updateSiteData } = useSite();
  const [form, setForm] = useState<HomepageSettings>(() => siteData.homepage);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteData((prev) => ({ ...prev, homepage: form }));
    setSavedMsg(lang === 'gu' ? 'હોમપેજ સેટિંગ્સ સાચવ્યા!' : 'Homepage settings saved locally!');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'હોમપેજ સેટિંગ્સ' : 'Homepage Settings'}
        </h2>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
          {lang === 'gu'
            ? 'હીરો વિભાગનું શીર્ષક, પેટાશીર્ષક, ફોટો, બટન ટેક્સ્ટ અને હોમપેજ વિભાગોની દૃશ્યતા નિયંત્રિત કરો.'
            : 'Edit hero heading, subtitle, hero photograph, button labels, and visible homepage sections.'}
        </p>
      </div>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-5">
        <BilingualInput
          label={lang === 'gu' ? 'હીરો કિકર (ઉપશીર્ષક)' : 'Hero Top Kicker'}
          value={form.heroKicker}
          onChange={(heroKicker) => setForm({ ...form, heroKicker })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'મુખ્ય હીરો શીર્ષક' : 'Hero Main Heading'}
          value={form.heroTitle}
          onChange={(heroTitle) => setForm({ ...form, heroTitle })}
          required
        />
        <BilingualInput
          label={lang === 'gu' ? 'હીરો પેટાશીર્ષક' : 'Hero Subtitle'}
          value={form.heroSubtitle}
          onChange={(heroSubtitle) => setForm({ ...form, heroSubtitle })}
          multiline
          rows={3}
        />
        <ImagePickerField
          label={lang === 'gu' ? 'હીરો બેનર ફોટો' : 'Hero Photograph'}
          value={form.heroImage}
          onChange={(heroImage) => setForm({ ...form, heroImage })}
          lang={lang}
        />
        <BilingualInput
          label={lang === 'gu' ? 'પ્રાથમિક બટન ટેક્સ્ટ' : 'Primary Button Label'}
          value={form.primaryCtaLabel}
          onChange={(primaryCtaLabel) => setForm({ ...form, primaryCtaLabel })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'સેકન્ડરી બટન ટેક્સ્ટ' : 'Secondary Button Label'}
          value={form.secondaryCtaLabel}
          onChange={(secondaryCtaLabel) => setForm({ ...form, secondaryCtaLabel })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'શાળા પરિચય વિભાગ શીર્ષક' : 'About Section Heading'}
          value={form.aboutSectionHeading}
          onChange={(aboutSectionHeading) => setForm({ ...form, aboutSectionHeading })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'વિશેષ અવતરણ (Quote)' : 'Featured Institutional Quote'}
          value={form.featuredQuote}
          onChange={(featuredQuote) => setForm({ ...form, featuredQuote })}
          multiline
          rows={2}
        />
      </div>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <h3 className="text-sm font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'હોમપેજ વિભાગો દર્શાવો / છુપાવો' : 'Visible Homepage Sections'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(
            [
              ['showAnnouncements', lang === 'gu' ? 'તાજેતરની જાહેરાતો' : 'Latest Announcements'],
              ['showAcademics', lang === 'gu' ? 'શૈક્ષણિક વિભાગો' : 'Academic Highlights'],
              ['showNews', lang === 'gu' ? 'શાળા સમાચાર' : 'Latest News'],
              ['showAchievements', lang === 'gu' ? 'વિશેષ સિદ્ધિઓ' : 'Featured Achievements'],
              ['showEvents', lang === 'gu' ? 'આગામી કાર્યક્રમો' : 'Upcoming Events'],
              ['showGallery', lang === 'gu' ? 'ફોટો ગેલેરી' : 'Featured Gallery'],
              ['showVideos', lang === 'gu' ? 'YouTube વિડિયો' : 'YouTube Showcase'],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center gap-2.5 p-3 border border-[var(--site-border)] rounded-md cursor-pointer text-sm"
            >
              <input
                type="checkbox"
                checked={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                className="w-4 h-4 accent-[var(--brand-primary)]"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'હોમપેજ સાચવો' : 'Save Homepage Settings'}</span>
        </button>
        {savedMsg && <span className="text-xs text-emerald-700 dark:text-emerald-300">{savedMsg}</span>}
      </div>
    </form>
  );
};

export const AdminSchoolInfoEditor: React.FC = () => {
  const { lang, siteData, updateSiteData } = useSite();
  const [form, setForm] = useState<SchoolInfo>(() => siteData.schoolInfo);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteData((prev) => ({ ...prev, schoolInfo: form }));
    setSavedMsg(lang === 'gu' ? 'શાળાની માહિતી સાચવી!' : 'School information saved locally!');
  };

  const addStream = () => {
    const newStream: AcademicStream = {
      id: `stream-${Date.now()}`,
      title: { en: 'New Academic Program', gu: 'નવો શૈક્ષણિક વિભાગ' },
      grades: { en: 'Classes', gu: 'ધોરણ' },
      description: { en: 'Program description', gu: 'વિભાગની વિગત' },
    };
    setForm({ ...form, academicStreams: [...form.academicStreams, newStream] });
  };

  const addFacility = () => {
    const newFac: FacilityItem = {
      id: `fac-${Date.now()}`,
      title: { en: 'New Facility', gu: 'નવી સુવિધા' },
      description: { en: 'Facility description', gu: 'સુવિધાની વિગત' },
      image: 'asset:campus-hero',
    };
    setForm({ ...form, facilities: [...form.facilities, newFac] });
  };

  const inputCls =
    'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100';

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'શાળાની માહિતી અને વિભાગો' : 'School Information & Academics'}
        </h2>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
          {lang === 'gu'
            ? 'શાળાનું નામ, લોગો, દ્રષ્ટિ, ધ્યેય, આચાર્યશ્રીનો સંદેશ, પીએમ શ્રી વિગતો અને સુવિધાઓ અપડેટ કરો.'
            : 'Update official school details, logo, vision, mission, principal message, PM SHRI info, academic streams, and facilities.'}
        </p>
      </div>

      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-5">
        <BilingualInput
          label={lang === 'gu' ? 'શાળાનું નામ' : 'School Name'}
          value={form.schoolName}
          onChange={(schoolName) => setForm({ ...form, schoolName })}
          required
        />
        <BilingualInput
          label={lang === 'gu' ? 'ટેગલાઇન' : 'Tagline'}
          value={form.tagline}
          onChange={(tagline) => setForm({ ...form, tagline })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">UDISE Code</label>
            <input
              type="text"
              value={form.udiseCode}
              onChange={(e) => setForm({ ...form, udiseCode: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              {lang === 'gu' ? 'સ્થાપના વર્ષ' : 'Established Year'}
            </label>
            <input
              type="text"
              value={form.establishedYear}
              onChange={(e) => setForm({ ...form, establishedYear: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              {lang === 'gu' ? 'લોગો શોર્ટ કોડ' : 'Logo Monogram Text'}
            </label>
            <input
              type="text"
              value={form.logoText}
              onChange={(e) => setForm({ ...form, logoText: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <ImagePickerField
          label={lang === 'gu' ? 'શાળાનો લોગો (વૈકલ્પિક)' : 'School Logo Image (Optional)'}
          value={form.logoImage}
          onChange={(logoImage) => setForm({ ...form, logoImage })}
          lang={lang}
        />

        <BilingualInput
          label={lang === 'gu' ? 'ધોરણ' : 'Classes Taught'}
          value={form.classesTaught}
          onChange={(classesTaught) => setForm({ ...form, classesTaught })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'શિક્ષણનું માધ્યમ' : 'Medium of Instruction'}
          value={form.mediumOfInstruction}
          onChange={(mediumOfInstruction) => setForm({ ...form, mediumOfInstruction })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'શાળા પરિચય' : 'About the School'}
          value={form.aboutIntro}
          onChange={(aboutIntro) => setForm({ ...form, aboutIntro })}
          multiline
          rows={4}
        />
        <BilingualInput
          label={lang === 'gu' ? 'દ્રષ્ટિ (Vision)' : 'Vision'}
          value={form.vision}
          onChange={(vision) => setForm({ ...form, vision })}
          multiline
          rows={2}
        />
        <BilingualInput
          label={lang === 'gu' ? 'ધ્યેય (Mission)' : 'Mission'}
          value={form.mission}
          onChange={(mission) => setForm({ ...form, mission })}
          multiline
          rows={2}
        />
        <BilingualInput
          label={lang === 'gu' ? 'પીએમ શ્રી પહેલ માહિતી' : 'PM SHRI Initiative Overview'}
          value={form.pmShriOverview}
          onChange={(pmShriOverview) => setForm({ ...form, pmShriOverview })}
          multiline
          rows={3}
        />
        <BilingualInput
          label={lang === 'gu' ? 'આચાર્યશ્રીનું નામ' : 'Principal Name'}
          value={form.principalName}
          onChange={(principalName) => setForm({ ...form, principalName })}
        />
        <BilingualInput
          label={lang === 'gu' ? 'આચાર્યશ્રીનો સંદેશ' : "Principal's Message"}
          value={form.principalMessage}
          onChange={(principalMessage) => setForm({ ...form, principalMessage })}
          multiline
          rows={3}
        />
        <BilingualInput
          label={lang === 'gu' ? 'શાળા નેતૃત્વ નોંધ' : 'Leadership & Governance Note'}
          value={form.leadershipNote}
          onChange={(leadershipNote) => setForm({ ...form, leadershipNote })}
          multiline
          rows={2}
        />
        <BilingualInput
          label={lang === 'gu' ? 'પ્રવેશ અંગે માહિતી' : 'Admissions Overview'}
          value={form.admissionsOverview}
          onChange={(admissionsOverview) => setForm({ ...form, admissionsOverview })}
          multiline
          rows={2}
        />
      </div>

      {/* Academic Streams */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'શૈક્ષણિક વિભાગો' : 'Academic Streams'}
          </h3>
          <button
            type="button"
            onClick={addStream}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'gu' ? 'ઉમેરો' : 'Add Stream'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {form.academicStreams.map((stream, index) => (
            <div key={stream.id} className="p-4 border border-[var(--site-border)] rounded-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono-tabular text-stone-500">#{index + 1}</span>
                <ConfirmDeleteButton
                  labelDelete={lang === 'gu' ? 'કાઢો' : 'Remove'}
                  labelConfirm={lang === 'gu' ? 'ખાતરી?' : 'Confirm'}
                  labelCancel={lang === 'gu' ? 'રદ' : 'Cancel'}
                  onConfirm={() =>
                    setForm({
                      ...form,
                      academicStreams: form.academicStreams.filter((s) => s.id !== stream.id),
                    })
                  }
                />
              </div>
              <BilingualInput
                label={lang === 'gu' ? 'વિભાગ શીર્ષક' : 'Stream Title'}
                value={stream.title}
                onChange={(title) => {
                  const copy = [...form.academicStreams];
                  copy[index] = { ...stream, title };
                  setForm({ ...form, academicStreams: copy });
                }}
              />
              <BilingualInput
                label={lang === 'gu' ? 'ધોરણ' : 'Grades'}
                value={stream.grades}
                onChange={(grades) => {
                  const copy = [...form.academicStreams];
                  copy[index] = { ...stream, grades };
                  setForm({ ...form, academicStreams: copy });
                }}
              />
              <BilingualInput
                label={lang === 'gu' ? 'વર્ણન' : 'Description'}
                value={stream.description}
                onChange={(description) => {
                  const copy = [...form.academicStreams];
                  copy[index] = { ...stream, description };
                  setForm({ ...form, academicStreams: copy });
                }}
                multiline
                rows={2}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Facilities */}
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'શાળા સુવિધાઓ' : 'Infrastructure & Facilities'}
          </h3>
          <button
            type="button"
            onClick={addFacility}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'gu' ? 'સુવિધા ઉમેરો' : 'Add Facility'}</span>
          </button>
        </div>
        <div className="space-y-4">
          {form.facilities.map((fac, index) => (
            <div key={fac.id} className="p-4 border border-[var(--site-border)] rounded-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono-tabular text-stone-500">#{index + 1}</span>
                <ConfirmDeleteButton
                  labelDelete={lang === 'gu' ? 'કાઢો' : 'Remove'}
                  labelConfirm={lang === 'gu' ? 'ખાતરી?' : 'Confirm'}
                  labelCancel={lang === 'gu' ? 'રદ' : 'Cancel'}
                  onConfirm={() =>
                    setForm({
                      ...form,
                      facilities: form.facilities.filter((f) => f.id !== fac.id),
                    })
                  }
                />
              </div>
              <BilingualInput
                label={lang === 'gu' ? 'સુવિધા નામ' : 'Facility Name'}
                value={fac.title}
                onChange={(title) => {
                  const copy = [...form.facilities];
                  copy[index] = { ...fac, title };
                  setForm({ ...form, facilities: copy });
                }}
              />
              <BilingualInput
                label={lang === 'gu' ? 'વર્ણન' : 'Description'}
                value={fac.description}
                onChange={(description) => {
                  const copy = [...form.facilities];
                  copy[index] = { ...fac, description };
                  setForm({ ...form, facilities: copy });
                }}
                multiline
                rows={2}
              />
              <ImagePickerField
                label={lang === 'gu' ? 'સુવિધા ફોટો' : 'Facility Image'}
                value={fac.image}
                onChange={(image) => {
                  const copy = [...form.facilities];
                  copy[index] = { ...fac, image };
                  setForm({ ...form, facilities: copy });
                }}
                lang={lang}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'શાળાની માહિતી સાચવો' : 'Save School Information'}</span>
        </button>
        {savedMsg && <span className="text-xs text-emerald-700 dark:text-emerald-300">{savedMsg}</span>}
      </div>
    </form>
  );
};

export const AdminNavigationEditor: React.FC = () => {
  const { lang, t, siteData, updateSiteData } = useSite();
  const [items, setItems] = useState<NavItem[]>(() =>
    [...siteData.navigation].sort((a, b) => a.order - b.order)
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) {
      return;
    }
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setItems(copy.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const addMenuItem = () => {
    const next: NavItem = {
      id: `nav-${Date.now()}`,
      label: { en: 'New Link', gu: 'નવી લિંક' },
      path: '/about',
      enabled: true,
      order: items.length + 1,
      children: [],
    };
    setItems([...items, next]);
  };

  const handleSave = () => {
    setErrorMsg('');
    for (const item of items) {
      if (!isValidRoute(item.path)) {
        setErrorMsg(
          lang === 'gu'
            ? `અમાન્ય રૂટ "${item.path}". માન્ય રૂટ્સ: ${VALID_ROUTES.join(', ')}`
            : `Invalid route "${item.path}". Allowed routes: ${VALID_ROUTES.join(', ')}`
        );
        return;
      }
      for (const child of item.children || []) {
        if (!isValidRoute(child.path)) {
          setErrorMsg(`Invalid submenu route "${child.path}".`);
          return;
        }
      }
    }
    updateSiteData((prev) => ({
      ...prev,
      navigation: items.map((item, idx) => ({ ...item, order: idx + 1 })),
    }));
    setSavedMsg(lang === 'gu' ? 'મેનુ સેટિંગ્સ સાચવ્યા!' : 'Navigation settings saved locally!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
            {lang === 'gu' ? 'મેનુ અને નેવિગેશન સેટિંગ્સ' : 'Menu & Navigation Settings'}
          </h2>
          <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
            {lang === 'gu'
              ? 'મેનુ લેબલ, ક્રમ, સક્રિય સ્થિતિ અને ડ્રોપડાઉન સબમેનુ સંચાલિત કરો.'
              : 'Edit bilingual navigation labels, reorder items, toggle visibility, validate routes, and manage dropdown items.'}
          </p>
        </div>
        <button
          type="button"
          onClick={addMenuItem}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'gu' ? 'મેનુ આઇટમ ઉમેરો' : 'Add Menu Item'}</span>
        </button>
      </div>

      {/* Live Preview */}
      <div className="p-4 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-700 dark:text-slate-300">
            {lang === 'gu' ? 'નેવિગેશન પૂર્વાવલોકન' : 'Live Navigation Preview'}
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setPreviewDevice('desktop')}
              className={`px-2.5 py-1 text-xs rounded ${
                previewDevice === 'desktop'
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'border border-[var(--site-border)]'
              }`}
            >
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice('mobile')}
              className={`px-2.5 py-1 text-xs rounded ${
                previewDevice === 'mobile'
                  ? 'bg-[var(--brand-primary)] text-white'
                  : 'border border-[var(--site-border)]'
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {previewDevice === 'desktop' ? (
          <div className="p-3 border border-[var(--site-border)] rounded flex items-center justify-between gap-4 overflow-x-auto">
            <span className="font-editorial font-bold text-sm whitespace-nowrap">
              {t(siteData.schoolInfo.schoolName)}
            </span>
            <div className="flex items-center gap-4 text-xs font-medium">
              {items
                .filter((i) => i.enabled)
                .map((i) => (
                  <span key={i.id} className="whitespace-nowrap">
                    {t(i.label)}
                    {i.children && i.children.filter((c) => c.enabled).length > 0 ? ' ▾' : ''}
                  </span>
                ))}
            </div>
          </div>
        ) : (
          <div className="max-w-xs p-3 border border-[var(--site-border)] rounded space-y-1.5 text-xs">
            {items
              .filter((i) => i.enabled)
              .map((i) => (
                <div key={i.id} className="border-b border-[var(--site-border)] last:border-b-0 pb-1">
                  <p className="font-semibold">{t(i.label)}</p>
                  {i.children?.filter((c) => c.enabled).map((c) => (
                    <p key={c.id} className="pl-3 text-stone-500">
                      — {t(c.label)}
                    </p>
                  ))}
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Menu Items List */}
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = { ...item, enabled: e.target.checked };
                    setItems(copy);
                  }}
                  className="w-4 h-4 accent-[var(--brand-primary)]"
                />
                <span>{lang === 'gu' ? 'સક્રિય' : 'Enabled'}</span>
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move down"
                  className="p-1.5 border border-[var(--site-border)] rounded disabled:opacity-40"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <ConfirmDeleteButton
                  labelDelete={lang === 'gu' ? 'કાઢો' : 'Delete'}
                  labelConfirm={lang === 'gu' ? 'ખાતરી?' : 'Confirm'}
                  labelCancel={lang === 'gu' ? 'રદ' : 'Cancel'}
                  onConfirm={() => setItems(items.filter((i) => i.id !== item.id))}
                />
              </div>
            </div>

            <BilingualInput
              label={lang === 'gu' ? 'મેનુ નામ' : 'Menu Label'}
              value={item.label}
              onChange={(label) => {
                const copy = [...items];
                copy[idx] = { ...item, label };
                setItems(copy);
              }}
            />

            <div>
              <label className="block text-xs font-semibold mb-1">
                {lang === 'gu' ? 'પેજ રૂટ (Destination)' : 'Destination Route'}
              </label>
              <select
                value={item.path}
                onChange={(e) => {
                  const copy = [...items];
                  copy[idx] = { ...item, path: e.target.value };
                  setItems(copy);
                }}
                className="w-full sm:w-72 px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md"
              >
                {VALID_ROUTES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Submenu Dropdown Children */}
            <div className="pt-3 border-t border-[var(--site-border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                  {lang === 'gu' ? 'ડ્રોપડાઉન સબમેનુ આઇટમ્સ' : 'Dropdown Submenu Items'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const copy = [...items];
                    const children = [...(item.children || [])];
                    children.push({
                      id: `sub-${Date.now()}`,
                      label: { en: 'Sub Item', gu: 'પેટા લિંક' },
                      path: '/about',
                      enabled: true,
                    });
                    copy[idx] = { ...item, children };
                    setItems(copy);
                  }}
                  className="text-xs text-[var(--brand-primary)] font-medium hover:underline"
                >
                  + {lang === 'gu' ? 'સબમેનુ ઉમેરો' : 'Add Dropdown Item'}
                </button>
              </div>

              {(item.children || []).map((child, cIdx) => (
                <div
                  key={child.id}
                  className="p-3 border border-[var(--site-border)] rounded space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={child.enabled}
                        onChange={(e) => {
                          const copy = [...items];
                          const children = [...(item.children || [])];
                          children[cIdx] = { ...child, enabled: e.target.checked };
                          copy[idx] = { ...item, children };
                          setItems(copy);
                        }}
                      />
                      <span>{lang === 'gu' ? 'સક્રિય' : 'Enabled'}</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...items];
                        const children = (item.children || []).filter((c) => c.id !== child.id);
                        copy[idx] = { ...item, children };
                        setItems(copy);
                      }}
                      className="text-xs text-red-600 inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{lang === 'gu' ? 'કાઢો' : 'Remove'}</span>
                    </button>
                  </div>
                  <BilingualInput
                    label={lang === 'gu' ? 'સબમેનુ નામ' : 'Submenu Label'}
                    value={child.label}
                    onChange={(label) => {
                      const copy = [...items];
                      const children = [...(item.children || [])];
                      children[cIdx] = { ...child, label };
                      copy[idx] = { ...item, children };
                      setItems(copy);
                    }}
                  />
                  <select
                    value={child.path}
                    onChange={(e) => {
                      const copy = [...items];
                      const children = [...(item.children || [])];
                      children[cIdx] = { ...child, path: e.target.value };
                      copy[idx] = { ...item, children };
                      setItems(copy);
                    }}
                    className="w-full sm:w-64 px-2.5 py-1.5 text-xs bg-[var(--site-surface)] border border-[var(--site-border)] rounded"
                  >
                    {VALID_ROUTES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'નેવિગેશન સાચવો' : 'Save Navigation'}</span>
        </button>
        {savedMsg && <span className="text-xs text-emerald-700 dark:text-emerald-300">{savedMsg}</span>}
      </div>
    </div>
  );
};

export const AdminSocialEditor: React.FC = () => {
  const { lang, siteData, updateSiteData } = useSite();
  const [form, setForm] = useState<SocialLinks>(() => siteData.social);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteData((prev) => ({ ...prev, social: form }));
    setSavedMsg(lang === 'gu' ? 'સોશિયલ લિંક્સ સાચવી!' : 'Social links saved locally!');
  };

  const restoreVerified = () => {
    setForm({
      instagram: 'https://www.instagram.com/modelschool_official25/',
      youtube: 'https://www.youtube.com/@modelschool2089',
      googleReference: 'https://share.google/JUvOqdNzbiw9sAFBj',
      schoolDirectory:
        'https://schools.org.in/panch-mahals/24170308307/model-school-halol.html',
    });
  };

  const inputCls =
    'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100';

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'સોશિયલ મીડિયા અને સત્તાવાર લિંક્સ' : 'Social Media & Official Links'}
        </h2>
      </div>
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <div>
          <label className="block text-xs font-semibold mb-1">YouTube Channel URL</label>
          <input
            type="url"
            value={form.youtube}
            onChange={(e) => setForm({ ...form, youtube: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Instagram URL</label>
          <input
            type="url"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Google School Reference URL</label>
          <input
            type="url"
            value={form.googleReference}
            onChange={(e) => setForm({ ...form, googleReference: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">School Directory URL (schools.org.in)</label>
          <input
            type="url"
            value={form.schoolDirectory}
            onChange={(e) => setForm({ ...form, schoolDirectory: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'લિંક્સ સાચવો' : 'Save Social Links'}</span>
        </button>
        <button
          type="button"
          onClick={restoreVerified}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm border border-[var(--site-border)] rounded-md hover:bg-stone-100 dark:hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'ચકાસાયેલ લિંક્સ પાછી લાવો' : 'Restore Verified Links'}</span>
        </button>
        {savedMsg && <span className="text-xs text-emerald-700 dark:text-emerald-300">{savedMsg}</span>}
      </div>
    </form>
  );
};

export const AdminContactEditor: React.FC = () => {
  const { lang, siteData, updateSiteData } = useSite();
  const [form, setForm] = useState<ContactInfo>(() => siteData.contact);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteData((prev) => ({ ...prev, contact: form }));
    setSavedMsg(lang === 'gu' ? 'સંપર્ક માહિતી સાચવી!' : 'Contact information saved locally!');
  };

  const inputCls =
    'w-full px-3 py-2 text-sm bg-[var(--site-surface)] border border-[var(--site-border)] rounded-md text-stone-900 dark:text-slate-100';

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-stone-900 dark:text-slate-100">
          {lang === 'gu' ? 'સંપર્ક માહિતી' : 'Contact Information'}
        </h2>
        <p className="text-sm text-stone-600 dark:text-slate-300 mt-1">
          {lang === 'gu'
            ? 'ફક્ત ચકાસાયેલ સત્તાવાર ટેલિફોન, ઈમેઈલ, સરનામું અને શાળા સમય જ ઉમેરો.'
            : 'Enter only verified official telephone numbers, email addresses, campus address, and office hours.'}
        </p>
      </div>
      <div className="p-5 sm:p-6 border border-[var(--site-border)] rounded-lg bg-[var(--site-surface)] space-y-4">
        <BilingualInput
          label={lang === 'gu' ? 'શાળાનું સરનામું' : 'Campus Address'}
          value={form.address}
          onChange={(address) => setForm({ ...form, address })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">
              {lang === 'gu' ? 'ટેલિફોન નંબર' : 'Telephone Number'}
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              {lang === 'gu' ? 'સત્તાવાર ઈમેઈલ' : 'Official Email'}
            </label>
            <input
              type="text"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
        <BilingualInput
          label={lang === 'gu' ? 'શાળા અને કાર્યાલય સમય' : 'Office & School Hours'}
          value={form.officeHours}
          onChange={(officeHours) => setForm({ ...form, officeHours })}
        />
        <div>
          <label className="block text-xs font-semibold mb-1">
            {lang === 'gu' ? 'નકશા લિંક (Google Map Reference)' : 'Map Reference URL'}
          </label>
          <input
            type="url"
            value={form.mapLink}
            onChange={(e) => setForm({ ...form, mapLink: e.target.value })}
            className={inputCls}
          />
        </div>
        <BilingualInput
          label={lang === 'gu' ? 'મુલાકાતીઓ માટે નોંધ' : 'Visitor Guidance Note'}
          value={form.visitNote}
          onChange={(visitNote) => setForm({ ...form, visitNote })}
          multiline
          rows={2}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="site-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સંપર્ક વિગતો સાચવો' : 'Save Contact Information'}</span>
        </button>
        {savedMsg && <span className="text-xs text-emerald-700 dark:text-emerald-300">{savedMsg}</span>}
      </div>
    </form>
  );
};
