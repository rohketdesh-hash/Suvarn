import { useState } from 'react';
import { Language, RECIPE_BOOKLETS, RecipeBooklet } from '../data/recipes';

interface RecipeBooksViewProps {
  language: Language;
  onDownloadBooklet: (bookletId: string) => void;
  onSaveBookletToDrive: (bookletId: string) => void;
}

export function RecipeBooksView({
  language,
  onDownloadBooklet,
  onSaveBookletToDrive,
}: RecipeBooksViewProps) {
  const [previewBooklet, setPreviewBooklet] = useState<RecipeBooklet | null>(null);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-8 space-y-8">
      <div>
        <span className="text-[12px] font-bold uppercase tracking-wider text-primary">
          100% Free Print-Ready Kitchen Guides
        </span>
        <h1 className="font-headline text-[32px] sm:text-[36px] font-bold text-on-surface tracking-tight mt-1">
          {language === 'mr'
            ? 'सुवर्ण सखी रेसिपी पुस्तके व मोफत PDF (Recipe Books & PDFs)'
            : 'Free Mom Recipe Booklets & Printable Fridge Guides'}
        </h1>
        <p className="text-[16px] text-on-surface-variant mt-1 max-w-2xl">
          Download print-ready kitchen schedules, festival naivedya booklets, and masala measurement
          charts designed for your refrigerator door or phone.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {RECIPE_BOOKLETS.map((book) => (
          <article
            key={book.id}
            className="flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-[11px] font-bold">
                {language === 'mr' ? book.badgeMr : book.badgeEn}
              </span>
              <span className="text-[12px] font-semibold text-outline tabular-nums">
                {book.pages} Pages · ★ {book.rating}
              </span>
            </div>

            <h2 className="font-headline text-[22px] font-bold text-on-surface leading-snug">
              {language === 'mr' ? book.titleMr : book.titleEn}
            </h2>
            <p className="text-[14px] text-on-surface-variant mt-2 mb-4">
              {language === 'mr' ? book.subtitleMr : book.subtitleEn}
            </p>

            <ul className="space-y-2 mb-6 text-[13px] text-on-surface">
              {(language === 'mr' ? book.highlightsMr : book.highlightsEn).map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-tertiary text-[18px] shrink-0">
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-4 border-t border-surface-variant flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setPreviewBooklet(book)}
                className="px-3.5 py-2 rounded-full bg-surface-container text-on-surface text-[12px] font-semibold hover:bg-surface-container-high cursor-pointer"
              >
                Preview
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSaveBookletToDrive(book.id)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-surface-container-high text-primary text-[12px] font-semibold hover:bg-primary-fixed cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]">add_to_drive</span>
                  <span>Save to Drive</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDownloadBooklet(book.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Download</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Booklet Preview Drawer */}
      {previewBooklet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-surface-container-lowest rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-primary uppercase">
                  {previewBooklet.downloadsCount} Downloads • {previewBooklet.pages} Pages
                </span>
                <h3 className="font-headline text-[24px] font-bold text-on-surface mt-1">
                  {language === 'mr' ? previewBooklet.titleMr : previewBooklet.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewBooklet(null)}
                className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p className="text-[14px] text-on-surface-variant">
              {language === 'mr' ? previewBooklet.subtitleMr : previewBooklet.subtitleEn}
            </p>

            <div className="p-4 rounded-xl bg-surface-container-low space-y-2">
              <span className="text-[12px] font-bold text-on-surface block">
                Inside this Printable Guide:
              </span>
              {(language === 'mr' ? previewBooklet.highlightsMr : previewBooklet.highlightsEn).map(
                (h, idx) => (
                  <p key={idx} className="text-[14px] text-on-surface-variant flex items-start gap-2">
                    <span className="font-bold text-primary">0{idx + 1}.</span>
                    <span>{h}</span>
                  </p>
                )
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-full bg-surface-container text-on-surface text-[13px] font-semibold cursor-pointer"
              >
                Print View
              </button>
              <button
                type="button"
                onClick={() => {
                  onDownloadBooklet(previewBooklet.id);
                  setPreviewBooklet(null);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Download Printable Copy</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
