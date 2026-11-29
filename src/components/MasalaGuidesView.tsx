import { useState } from 'react';
import { Language, MASALA_GUIDES } from '../data/recipes';

interface MasalaGuidesViewProps {
  language: Language;
  onShowToast: (msg: string) => void;
}

export function MasalaGuidesView({ language, onShowToast }: MasalaGuidesViewProps) {
  const [selectedMasalaId, setSelectedMasalaId] = useState(MASALA_GUIDES[0].id);
  const [batchGrams, setBatchGrams] = useState<number>(500);

  const activeMasala =
    MASALA_GUIDES.find((m) => m.id === selectedMasalaId) || MASALA_GUIDES[0];

  const batchSizes = [
    { grams: 250, label: '250g (Small Jar)' },
    { grams: 500, label: '500g (Family Pack)' },
    { grams: 1000, label: '1 kg (Annual)' },
    { grams: 2000, label: '2 kg (Joint Family)' },
  ];

  const handleCopySpiceList = async () => {
    const lines = activeMasala.spices
      .map((s) => {
        const scaled = Math.round((s.gramsPerKg * batchGrams) / 1000);
        return `• ${language === 'mr' ? s.nameMr : s.nameEn}: ${scaled}g`;
      })
      .join('\n');
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `*${language === 'mr' ? activeMasala.nameMr : activeMasala.nameEn} (${batchGrams}g Batch)*\n\n${lines}`
        );
      }
      onShowToast(
        language === 'mr'
          ? 'मसाल्याचे अचूक प्रमाण कॉपी केले आहे!'
          : 'Scaled masala proportions copied!'
      );
    } catch {
      onShowToast('Masala proportions ready!');
    }
  };

  return (
    <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-8 space-y-10">
      <div>
        <span className="text-[12px] font-bold uppercase tracking-wider text-secondary">
          Aaji's Heritage Pantry &amp; Spice Ratios
        </span>
        <h1 className="font-headline text-[32px] sm:text-[36px] font-bold text-on-surface tracking-tight mt-1">
          {language === 'mr'
            ? 'पारंपरिक घरगुती मसाले व वाटण गाईड (Traditional Masala Guides)'
            : 'Traditional Maharashtrian Masala & Vatan Guides'}
        </h1>
        <p className="text-[16px] text-on-surface-variant mt-1 max-w-2xl">
          Sun-dried golden spice proportions and 15-day zero-preservative vatan preservation hacks
          from Aaji's kitchen.
        </p>
      </div>

      {/* Masala Selector Tabs */}
      <div className="flex flex-wrap items-center gap-3">
        {MASALA_GUIDES.map((m) => {
          const active = m.id === activeMasala.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMasalaId(m.id)}
              className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-primary text-on-primary shadow-md'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {language === 'mr' ? m.nameMr : m.nameEn}
            </button>
          );
        })}
      </div>

      {/* Interactive Gharghuti Masala Ratio Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl p-6 shadow-md space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-surface-variant pb-4">
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface">
                {language === 'mr' ? activeMasala.nameMr : activeMasala.nameEn}
              </h2>
              <p className="text-[14px] text-on-surface-variant mt-1">
                {language === 'mr' ? activeMasala.taglineMr : activeMasala.taglineEn}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySpiceList}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-tertiary text-on-tertiary text-[13px] font-semibold hover:bg-tertiary-container cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              <span>Copy Scaled List</span>
            </button>
          </div>

          {/* Batch Size Controls */}
          <div className="p-4 rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-3">
            <span className="text-[14px] font-semibold text-on-surface">
              {language === 'mr'
                ? 'घरगुती मसाला प्रमाण कॅल्क्युलेटर (Batch Size):'
                : 'Select Masala Batch Weight:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {batchSizes.map((b) => (
                <button
                  key={b.grams}
                  type="button"
                  onClick={() => setBatchGrams(b.grams)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold cursor-pointer tabular-nums ${
                    batchGrams === b.grams
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scaled Proportions Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-surface-variant text-[12px] text-outline uppercase">
                  <th className="py-2.5 pr-4">मसाला जिन्नस (Spice)</th>
                  <th className="py-2.5 px-4">भाजण्याची पद्धत (Roasting Method)</th>
                  <th className="py-2.5 pl-4 text-right">प्रमाण ({batchGrams}g साठी)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-variant/60 text-[14px]">
                {activeMasala.spices.map((spice) => {
                  const grams = Math.round((spice.gramsPerKg * batchGrams) / 1000);
                  return (
                    <tr key={spice.nameEn} className="hover:bg-surface-container-low/50">
                      <td className="py-3 pr-4 font-semibold text-on-surface">
                        {language === 'mr' ? spice.nameMr : spice.nameEn}
                      </td>
                      <td className="py-3 px-4 text-on-surface-variant">
                        {language === 'mr' ? spice.roastNoteMr : spice.roastNoteEn}
                      </td>
                      <td className="py-3 pl-4 text-right font-headline font-bold text-primary tabular-nums">
                        {grams} g
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-xl bg-primary-fixed/40 flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[22px] shrink-0">
              tips_and_updates
            </span>
            <div className="text-[14px]">
              <span className="font-bold text-primary block">आजीची खास टीप (Aaji's Secret):</span>
              <span className="text-on-surface">
                {language === 'mr' ? activeMasala.secretTipMr : activeMasala.secretTipEn}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: 15-Day Vatan Preservation & Storage Guide */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-surface-container-low shadow-md space-y-4">
            <div className="flex items-center gap-2 text-primary font-headline text-[20px] font-bold">
              <span className="material-symbols-outlined text-[24px]">ac_unit</span>
              <span>१५ दिवसांचे झटपट वाटण तंत्र</span>
            </div>
            <p className="text-[14px] text-on-surface-variant">
              Save 20 minutes every single morning by preparing one batch of roasted Onion-Coconut
              Vatan on Sunday afternoon:
            </p>
            <ol className="space-y-3 text-[14px] text-on-surface">
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-[12px] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span>
                  भाजलेला उभा कांदा, सुके खोबरे, आले-लसूण व कोथिंबीर पाणी न घालता बारीक वाटा.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-[12px] font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <span>
                  कढईत २ चमचे तेलावर हे वाटण ५ मिनिटे मंद आचेवर परतून पूर्ण थंड होऊ द्या.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-[12px] font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <span>
                  बर्फाच्या ट्रेमध्ये छोटे चौकोनी क्यूब्स करून फ्रीझरमध्ये ठेवा—लागेल तेव्हा थेट फोडणीत १ क्यूब टाका!
                </span>
              </li>
            </ol>
          </div>

          <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-md space-y-3">
            <h3 className="font-headline text-[18px] font-bold text-on-surface">
              Storage &amp; Pairing Quick Reference
            </h3>
            <div className="text-[13px] space-y-2 text-on-surface-variant">
              <p>
                <strong className="text-on-surface">Shelf Life:</strong>{' '}
                {language === 'mr' ? activeMasala.shelfLifeMr : activeMasala.shelfLifeEn}
              </p>
              <p>
                <strong className="text-on-surface">Best Dishes:</strong>{' '}
                {language === 'mr' ? activeMasala.bestForMr : activeMasala.bestForEn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
