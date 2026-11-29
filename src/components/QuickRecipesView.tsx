import { Language, QuickFilterId, Recipe, RECIPES } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface QuickRecipesViewProps {
  mode: 'quick' | 'tiffin';
  language: Language;
  activeFilter: QuickFilterId;
  onChangeFilter: (f: QuickFilterId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenRecipe: (recipe: Recipe, cookMode?: boolean) => void;
}

export function QuickRecipesView({
  mode,
  language,
  activeFilter,
  onChangeFilter,
  searchQuery,
  onSearchChange,
  savedIds,
  onToggleSave,
  onOpenRecipe,
}: QuickRecipesViewProps) {
  const filters: { id: QuickFilterId; labelMr: string; labelEn: string }[] = [
    { id: 'all', labelMr: 'सर्व रेसिपीज', labelEn: 'All Recipes' },
    { id: 'under-15', labelMr: '< १५ मिनिटे', labelEn: '< 15 Mins' },
    { id: 'school-tiffin', labelMr: 'डबा स्पेशल', labelEn: 'School Tiffin' },
    { id: 'one-pot', labelMr: 'कुकर स्पेशल', labelEn: 'One-Pot Cooker' },
    { id: 'no-onion-garlic', labelMr: 'बिना कांदा-लसूण', labelEn: 'No Onion-Garlic' },
    { id: 'traditional', labelMr: 'पारंपरिक महाराष्ट्रीयन', labelEn: 'Traditional' },
  ];

  const q = searchQuery.trim().toLowerCase();
  const filtered = RECIPES.filter((r) => {
    if (mode === 'tiffin' && activeFilter === 'all' && !r.tags.includes('school-tiffin')) {
      return false;
    }
    if (activeFilter !== 'all' && !r.tags.includes(activeFilter)) {
      return false;
    }
    if (q) {
      return (
        r.titleMr.toLowerCase().includes(q) ||
        r.titleEn.toLowerCase().includes(q) ||
        r.shortDescMr.toLowerCase().includes(q) ||
        r.shortDescEn.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-[12px] font-bold uppercase tracking-wider text-secondary">
            {mode === 'tiffin'
              ? 'School & Office Lunchboxes'
              : '10–20 Minute Wholesome Kitchen Solutions'}
          </span>
          <h1 className="font-headline text-[32px] sm:text-[36px] font-bold text-on-surface tracking-tight mt-1">
            {mode === 'tiffin'
              ? language === 'mr'
                ? 'मुलांचा डबा & टिफिन स्पेशल (Busy Mom Tiffin Box)'
                : 'Busy Mom School & Office Tiffin Box'
              : language === 'mr'
              ? 'झटपट २० मिनिटांच्या पाककृती (Quick 20-Min Recipes)'
              : 'Quick 20-Minute Maharashtrian Recipes'}
          </h1>
          <p className="text-[16px] text-on-surface-variant mt-1 max-w-2xl">
            {mode === 'tiffin'
              ? 'Non-soggy, kid-approved tiffin dishes with overnight prep instructions so your 6:30 AM kitchen runs calmly.'
              : 'Authentic everyday dishes crafted for busy mornings—complete with ingredient checklists and step timers.'}
          </p>
        </div>

        {/* Inline search for mobile/tablet convenience */}
        <div className="relative w-full lg:w-72">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={language === 'mr' ? 'रेसिपी शोधा...' : 'Filter by dish or ingredient...'}
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low rounded-full text-[14px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {filters.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onChangeFilter(f.id)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {language === 'mr' ? f.labelMr : f.labelEn}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 rounded-2xl bg-surface-container-low text-center space-y-3">
          <span className="material-symbols-outlined text-[40px] text-outline">search_off</span>
          <h3 className="font-headline text-[20px] font-semibold text-on-surface">
            {language === 'mr' ? 'कोणतीही रेसिपी सापडली नाही' : 'No matching recipes found'}
          </h3>
          <button
            type="button"
            onClick={() => {
              onChangeFilter('all');
              onSearchChange('');
            }}
            className="px-5 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
          >
            {language === 'mr' ? 'सर्व फिल्टर्स रीसेट करा' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((recipe) => {
            const isSaved = savedIds.includes(recipe.id);
            return (
              <article
                key={recipe.id}
                className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              >
                <div
                  onClick={() => onOpenRecipe(recipe, false)}
                  className="relative h-52 w-full overflow-hidden bg-surface-container cursor-pointer"
                >
                  <SafeImage
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={recipe.titleMr}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-primary text-[11px] font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">
                      {recipe.badgeIcon}
                    </span>
                    {language === 'mr' ? recipe.badgeMr : recipe.badgeEn}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-on-background/75 text-surface-container-lowest text-[11px] font-semibold tabular-nums">
                    {recipe.totalMins} Mins
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-outline text-[12px] font-semibold mb-1 tabular-nums">
                    <span>{recipe.prepTimeText}</span>
                    <span className="text-primary">★ {recipe.rating}</span>
                  </div>

                  <h3
                    onClick={() => onOpenRecipe(recipe, false)}
                    className="font-headline text-[20px] font-semibold text-on-surface group-hover:text-primary transition-colors cursor-pointer"
                  >
                    {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mt-1 line-clamp-2">
                    {language === 'mr' ? recipe.shortDescMr : recipe.shortDescEn}
                  </p>

                  <div className="mt-4 p-3 rounded-xl bg-surface-container-low flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                      bedtime
                    </span>
                    <div className="text-[12px]">
                      <span className="font-bold text-secondary block">
                        रात्रीची पूर्वतयारी (Night Prep):
                      </span>
                      <span className="text-on-surface-variant">
                        {language === 'mr' ? recipe.nightPrepMr : recipe.nightPrepEn}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 mt-4 border-t border-surface-variant flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe, false)}
                      className="text-primary text-[13px] font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <span>{language === 'mr' ? 'कृती पहा' : 'View Recipe'}</span>
                      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(recipe, true)}
                        className="px-3 py-1.5 rounded-full bg-primary-fixed text-primary text-[12px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                      >
                        Cook Mode
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(recipe.id)}
                        aria-label={`Save ${recipe.titleEn}`}
                        className={`p-2 rounded-full transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-primary-fixed text-primary'
                            : 'hover:bg-surface-container-high text-on-surface-variant'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {isSaved ? 'bookmark_added' : 'bookmark_add'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
