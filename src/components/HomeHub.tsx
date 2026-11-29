import { useState } from 'react';
import {
  BRAND_ASSETS,
  FRIDGE_INGREDIENTS,
  Language,
  NavTab,
  QuickFilterId,
  Recipe,
  RECIPES,
  SMART_MOM_HACKS,
} from '../data/recipes';
import { SafeImage } from './SafeImage';

interface HomeHubProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenRecipe: (recipe: Recipe, startCookingMode?: boolean) => void;
  onNavigateTab: (tab: NavTab) => void;
  onQuickFilterJump: (filter: QuickFilterId) => void;
  onDownloadBooklet: (bookletId: string) => void;
  onShowToast: (msg: string) => void;
}

export function HomeHub({
  language,
  onChangeLanguage,
  savedIds,
  onToggleSave,
  onOpenRecipe,
  onNavigateTab,
  onQuickFilterJump,
  onDownloadBooklet,
  onShowToast,
}: HomeHubProps) {
  const [selectedFridge, setSelectedFridge] = useState<string[]>(['onion', 'potato']);
  const [solverTriggered, setSolverTriggered] = useState(false);
  const [activeQuickPill, setActiveQuickPill] = useState<QuickFilterId>('under-15');
  const [momsAgreedCount, setMomsAgreedCount] = useState(48);
  const [hasAgreed, setHasAgreed] = useState(false);

  const heroRecipe = RECIPES.find((r) => r.id === 'matar-pohe') || RECIPES[0];
  const tiffinCards = RECIPES.filter((r) => r.isTiffinCard);
  const spotlightRecipe = RECIPES.find((r) => r.id === 'bhajani-thalipeeth') || RECIPES[5];

  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    spotlightRecipe.ingredients.forEach((ing) => {
      if (ing.defaultChecked) initial[ing.id] = true;
    });
    return initial;
  });

  const toggleFridgeIngredient = (id: string) => {
    setSelectedFridge((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Compute matching recipes for the Fridge Magic Solver
  const matchedRecipes = RECIPES.map((recipe) => {
    const overlap = recipe.fridgeKeys.filter((k) => selectedFridge.includes(k));
    return { recipe, matchCount: overlap.length, matchedKeys: overlap };
  })
    .filter((entry) => entry.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount || a.recipe.totalMins - b.recipe.totalMins)
    .slice(0, 3);

  const handleWhatsAppShare = async (recipe: Recipe) => {
    const title = language === 'mr' ? recipe.titleMr : recipe.titleEn;
    const text = `Suvarn Sakhi Recipe: ${title} (${recipe.totalMins} mins)\nPrep: ${recipe.prepTimeText}\nNight Prep: ${
      language === 'mr' ? recipe.nightPrepMr : recipe.nightPrepEn
    }`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      onShowToast(
        language === 'mr'
          ? 'WhatsApp शेअरिंगसाठी रेसिपी कॉपी केली आहे!'
          : 'Recipe summary copied for WhatsApp sharing!'
      );
    } catch {
      onShowToast(
        language === 'mr'
          ? 'WhatsApp शेअरिंगसाठी रेसिपी तयार आहे!'
          : 'Recipe ready to share on WhatsApp!'
      );
    }
  };

  const quickPills: { id: QuickFilterId; icon: string; label: string }[] = [
    { id: 'under-15', icon: 'timer', label: '< 15 Mins Meal' },
    { id: 'school-tiffin', icon: 'lunch_dining', label: 'School Tiffin (डबा स्पेशल)' },
    { id: 'one-pot', icon: 'find_replace', label: 'One-Pot Cooker (कुकर स्पेशल)' },
    { id: 'no-onion-garlic', icon: 'eco', label: 'No Onion-Garlic (बिना कांदा-लसूण)' },
    { id: 'traditional', icon: 'spa', label: 'पारंपरिक महाराष्ट्रीयन' },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Section 1: Warm Hero Banner & Interactive Fridge Solver */}
      <section className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-6 pb-10 overflow-hidden">
        {/* Ambient Spice Glow */}
        <div className="absolute -top-24 right-10 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/2 left-4 w-72 h-72 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Overline Tag */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-surface-container-high shadow-sm">
              <span className="material-symbols-outlined material-symbols-filled text-primary text-[18px]">
                soup_kitchen
              </span>
              <span className="text-[11px] leading-4 tracking-wider font-semibold text-primary uppercase">
                अन्नपूर्णा मातेचा आशीर्वाद • घरची सुगरण
              </span>
            </div>

            {/* Bilingual Headline */}
            <h1 className="font-display text-[36px] sm:text-[48px] font-bold text-on-surface tracking-[-0.02em] leading-[1.16] text-balance">
              {language === 'mr' ? (
                <>
                  कमी वेळेत,{' '}
                  <span className="text-primary underline decoration-primary-fixed decoration-wavy underline-offset-8">
                    घरची चवदार
                  </span>{' '}
                  मेजवानी!
                </>
              ) : (
                <>
                  Wholesome{' '}
                  <span className="text-primary underline decoration-primary-fixed decoration-wavy underline-offset-8">
                    Homemade Meals
                  </span>{' '}
                  in 15 Minutes!
                </>
              )}
            </h1>

            <p className="font-headline text-[20px] leading-7 text-on-surface-variant font-medium">
              Quick, Wholesome &amp; Authentic Maharashtrian Cooking for Every Busy Mom.
            </p>

            {/* Supporting Copy */}
            <p className="text-[16px] leading-6 text-outline max-w-xl">
              {language === 'mr'
                ? 'सकाळची धावपळ असो वा मुलांचा डबा — आजीच्या पारंपरिक वाटण युक्त्या, १५ मिनिटांत होणाऱ्या पौष्टिक पाककृती आणि झटपट स्वयंपाकघर नियोजन आता तुमच्या हाती.'
                : 'Whether it is a 6:30 AM school rush or evening tiffin prep—master grandmother-approved vatan hacks, 15-minute nourishing recipes, and stress-free weekly planning.'}
            </p>

            {/* Quick Filter Pill Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-on-surface-variant mr-1">
                {language === 'mr' ? 'त्वरित पर्याय:' : 'Quick Filters:'}
              </span>
              {quickPills.map((pill) => {
                const active = activeQuickPill === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => {
                      setActiveQuickPill(pill.id);
                      onQuickFilterJump(pill.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">{pill.icon}</span>
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Visual Feature: Daily Inspiration Mosaic */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl bg-surface-container-low p-3">
              <div className="relative w-full h-[360px] rounded-xl overflow-hidden">
                <SafeImage
                  src={heroRecipe.image}
                  alt={heroRecipe.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={heroRecipe.titleMr}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent" />

                {/* Floating Tag in Hero Image */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/95 backdrop-blur-md shadow-md">
                  <span className="material-symbols-outlined text-tertiary text-[16px]">
                    trending_up
                  </span>
                  <span className="text-[11px] text-on-surface font-semibold">
                    Today's Trending Recipe
                  </span>
                </div>

                {/* Bottom Content on Image */}
                <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
                  <div className="flex flex-col text-surface-container-lowest">
                    <span className="font-headline text-[20px] font-semibold leading-tight">
                      {language === 'mr' ? heroRecipe.titleMr : heroRecipe.titleEn}
                    </span>
                    <span className="text-[14px] text-surface-container-high mt-0.5 tabular-nums">
                      Ready in {heroRecipe.totalMins} Mins • {heroRecipe.rating} ★ (
                      {heroRecipe.reviewsCount.toLocaleString()} reviews)
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Cook Matar Pohe"
                    onClick={() => onOpenRecipe(heroRecipe, true)}
                    className="p-3 rounded-full bg-primary text-on-primary shadow-lg hover:bg-primary-container transition-transform hover:scale-105 cursor-pointer shrink-0"
                  >
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* Quick Stats Card */}
              <div className="flex items-center justify-around py-3 px-2 mt-2 bg-surface-container-lowest rounded-lg shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">timer</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-outline">कमाल वेळ</span>
                    <span className="text-[13px] text-on-surface font-bold">१५ मिनिटे</span>
                  </div>
                </div>
                <div className="w-px h-8 bg-surface-variant" />
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[22px]">favorite</span>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-outline">आईच्या पसंतीस</span>
                    <span className="text-[13px] text-on-surface font-bold">९९% मुलांचा डबा फस्त</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* "What's In Your Fridge?" Interactive Solver Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-surface-container-low shadow-md relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-xl">
              <div className="p-3 rounded-xl bg-primary-fixed text-primary shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[32px]">kitchen</span>
              </div>
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-headline text-[20px] font-semibold text-on-surface">
                    {language === 'mr' ? 'फ्रीजमध्ये काय साहित्य आहे?' : "What's In Your Fridge?"}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-semibold">
                    Magic Solver
                  </span>
                </div>
                <p className="text-[14px] text-on-surface-variant mt-1">
                  Select 2–3 ingredients you have at home right now, and get an authentic 15-minute
                  quick recipe immediately!
                </p>
              </div>
            </div>

            {/* Ingredient Chips & Action */}
            <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div
                id="fridge-chips"
                className="flex-1 flex flex-wrap items-center gap-2 p-2.5 bg-surface-container-lowest rounded-xl shadow-inner"
              >
                {FRIDGE_INGREDIENTS.slice(0, 6).map((item) => {
                  const selected = selectedFridge.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        toggleFridgeIngredient(item.id);
                        setSolverTriggered(true);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {selected ? 'check_circle' : 'add'}
                      </span>
                      <span>{language === 'mr' ? item.labelMr : item.labelEn}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setSolverTriggered(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-[15px] font-semibold shadow-md hover:bg-primary-container shrink-0 transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                <span>{language === 'mr' ? 'रेसिपी सुचवा (Suggest)' : 'Suggest Recipes'}</span>
              </button>
            </div>
          </div>

          {/* Dynamic Magic Solver Suggestions */}
          {solverTriggered && (
            <div className="mt-5 pt-5 border-t border-outline-variant/40">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[14px] font-semibold text-on-surface">
                  {selectedFridge.length === 0
                    ? language === 'mr'
                      ? 'कृपया वरून किमान १-२ साहित्य निवडा.'
                      : 'Please pick at least 1–2 ingredients above.'
                    : language === 'mr'
                    ? `निवडलेल्या साहित्यावरून झटपट सुचवलेल्या रेसिपीज (${matchedRecipes.length}):`
                    : `Instant Recipe Matches from Your Pantry (${matchedRecipes.length}):`}
                </p>
                <button
                  type="button"
                  onClick={() => setSolverTriggered(false)}
                  className="text-[12px] font-semibold text-outline hover:text-on-surface cursor-pointer"
                >
                  {language === 'mr' ? 'लपवा' : 'Hide'}
                </button>
              </div>
              {matchedRecipes.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {matchedRecipes.map(({ recipe, matchCount }) => (
                    <div
                      key={recipe.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all"
                    >
                      <SafeImage
                        src={recipe.image}
                        alt={recipe.titleEn}
                        className="w-16 h-16 rounded-lg object-cover shrink-0"
                        fallbackLabel={recipe.titleEn}
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-semibold text-tertiary block">
                          {matchCount} {language === 'mr' ? 'साहित्य जुळले' : 'ingredients matched'} ·{' '}
                          {recipe.totalMins} mins
                        </span>
                        <h4 className="font-semibold text-[15px] text-on-surface truncate">
                          {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onOpenRecipe(recipe, false)}
                          className="text-[12px] font-semibold text-primary hover:underline mt-0.5 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{language === 'mr' ? 'कृती पहा' : 'View Recipe'}</span>
                          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 2: Today's Morning Rush Tiffin Box (आजचा सकाळचा डबा) */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-secondary text-[13px] font-bold tracking-wide uppercase">
              <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                lunch_dining
              </span>
              <span>School &amp; Office Lunchboxes</span>
            </div>
            <h2 className="font-headline text-[32px] leading-10 font-semibold text-on-surface tracking-tight mt-1">
              आजचा सकाळचा डबा (Today's Morning Rush)
            </h2>
            <p className="text-[16px] text-on-surface-variant">
              Healthy, non-soggy tiffin ideas that kids bring back empty with pure smile.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('weekly-meal-planner')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-high text-primary hover:bg-surface-container-highest text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_view_week</span>
              <span>View 5-Day Tiffin Schedule</span>
            </button>
          </div>
        </div>

        {/* 4 Tiffin Meal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tiffinCards.map((recipe) => {
            const isSaved = savedIds.includes(recipe.id);
            return (
              <article
                key={recipe.id}
                className="flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              >
                <div
                  onClick={() => onOpenRecipe(recipe, false)}
                  className="relative h-48 w-full overflow-hidden bg-surface-container cursor-pointer"
                >
                  <SafeImage
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={recipe.titleMr}
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-[11px] font-bold flex items-center gap-1 ${
                      recipe.badgeTone === 'tertiary' ? 'text-tertiary' : 'text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {recipe.badgeIcon}
                    </span>
                    {language === 'mr' ? recipe.badgeMr : recipe.badgeEn}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-on-background/70 backdrop-blur-sm text-surface-container-lowest text-[11px] font-semibold tabular-nums">
                    {recipe.totalMins} Mins
                  </span>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-outline text-[11px] font-semibold mb-1 tabular-nums">
                    <span>{recipe.prepTimeText}</span>
                    <span className="text-primary font-semibold">
                      ★ {recipe.rating} ({recipe.reviewsCount.toLocaleString()})
                    </span>
                  </div>

                  <h3
                    onClick={() => onOpenRecipe(recipe, false)}
                    className="font-headline text-[20px] font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug cursor-pointer"
                  >
                    {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mt-1 line-clamp-2">
                    {language === 'mr' ? recipe.shortDescMr : recipe.shortDescEn}
                  </p>

                  {/* Night Before Prep Box */}
                  <div className="mt-4 p-2.5 rounded-xl bg-surface-container-low flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                      bedtime
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[11px] text-secondary font-bold">
                        रात्रीची पूर्वतयारी (Night Prep):
                      </span>
                      <span className="text-[12px] text-on-surface-variant leading-tight mt-0.5">
                        {language === 'mr' ? recipe.nightPrepMr : recipe.nightPrepEn}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-3 mt-4 border-t border-surface-variant flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenRecipe(recipe, false)}
                      className="text-primary text-[13px] font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <span>{language === 'mr' ? 'कृती पहा (View Recipe)' : 'View Recipe'}</span>
                      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(recipe.id)}
                      aria-label={`Bookmark ${recipe.titleEn}`}
                      className={`p-2 rounded-full transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-primary-fixed text-primary'
                          : 'hover:bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          isSaved ? 'material-symbols-filled' : ''
                        }`}
                      >
                        {isSaved ? 'bookmark_added' : 'bookmark_add'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Curated Recipe Collections (आजीच्या खास पाककृती व नियोजन) */}
      <section className="w-full bg-surface-container-low py-10 my-6">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[13px] text-primary uppercase font-bold tracking-wider">
              पारंपरिक वारसा व सुलभ तंत्र
            </span>
            <h2 className="font-headline text-[32px] leading-10 font-semibold text-on-surface tracking-tight mt-1">
              Curated Mom Collections (आजीचा वारसा)
            </h2>
            <p className="text-[16px] text-on-surface-variant mt-2">
              Time-tested culinary secrets perfected over generations to make everyday cooking
              intuitive and joyful.
            </p>
          </div>

          {/* Bento-style Curated Triad */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Collection 1: Masala Hacks */}
            <div className="flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md hover:shadow-lg transition-all relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center mb-4 shadow-sm">
                <span className="material-symbols-outlined text-[28px]">drive_file_rename</span>
              </div>
              <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                Secret Spice Ratios
              </span>
              <h3 className="font-headline text-[24px] leading-8 font-semibold text-on-surface mt-1 mb-2">
                Aaji's Secret Masala Hacks (आजीचा गोडा मसाला व वाटण ट्रिक्स)
              </h3>
              <p className="text-[14px] text-on-surface-variant mb-4">
                Master the golden ratios: Sun-drying secrets, zero-preservative longevity, and the
                magic coconut-onion vatan that saves 20 mins every morning.
              </p>
              <ul className="space-y-2 mb-6 text-[14px] text-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>15-Day Onion-Coconut Vatan Preservation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>Authentic Goda Masala Step-by-Step Ratios</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>Kala Masala vs Malvani: Which curry when?</span>
                </li>
              </ul>
              <div className="mt-auto pt-2 border-t border-surface-variant">
                <button
                  type="button"
                  onClick={() => onNavigateTab('traditional-masala-guides')}
                  className="inline-flex items-center gap-2 text-[13px] text-primary font-bold hover:gap-3 transition-all cursor-pointer"
                >
                  <span>मसाले गाईड वाचा (Read Guide)</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Collection 2: 5-Day School Tiffin Planner */}
            <div className="flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md hover:shadow-lg transition-all relative overflow-hidden ring-2 ring-primary/20">
              <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
                Most Popular
              </div>
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center mb-4 shadow-sm">
                <span className="material-symbols-outlined text-[28px]">calendar_month</span>
              </div>
              <span className="text-[11px] text-tertiary font-bold uppercase tracking-wider">
                Weekly Stress Relief
              </span>
              <h3 className="font-headline text-[24px] leading-8 font-semibold text-on-surface mt-1 mb-2">
                5-Day School Tiffin Planner (सोमवार ते शुक्रवार डबा चार्ट)
              </h3>
              <p className="text-[14px] text-on-surface-variant mb-4">
                Say goodbye to 6:30 AM panic! A nutrition-balanced 5-day school menu with
                ready-to-shop Sunday grocery checklist.
              </p>
              <div className="space-y-2 mb-6 text-[14px] bg-surface-container-low p-3 rounded-xl">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-primary">सोमवार:</span>
                  <span className="text-on-surface-variant">पौष्टिक थालीपीठ + लोणी</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-primary">बुधवार:</span>
                  <span className="text-on-surface-variant">मुगाच्या डाळीची खांडवी / धिरडे</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-primary">शुक्रवार:</span>
                  <span className="text-on-surface-variant">गाजर-मटार पुलाव + लाडू</span>
                </div>
              </div>
              <div className="mt-auto pt-2 border-t border-surface-variant">
                <button
                  type="button"
                  onClick={() => onNavigateTab('weekly-meal-planner')}
                  className="inline-flex items-center gap-2 text-[13px] text-primary font-bold hover:gap-3 transition-all cursor-pointer"
                >
                  <span>पूर्ण चार्ट पहा (Get Full Planner)</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Collection 3: Sunday Maharashtrian Feast */}
            <div className="flex flex-col bg-surface-container-lowest rounded-2xl p-6 shadow-md hover:shadow-lg transition-all relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center mb-4 shadow-sm">
                <span className="material-symbols-outlined text-[28px]">local_dining</span>
              </div>
              <span className="text-[11px] text-secondary font-bold uppercase tracking-wider">
                Family Weekend Special
              </span>
              <h3 className="font-headline text-[24px] leading-8 font-semibold text-on-surface mt-1 mb-2">
                Sunday Maharashtrian Feast (रविवार स्पेशल पारंपरिक बेत)
              </h3>
              <p className="text-[14px] text-on-surface-variant mb-4">
                Soft melt-in-the-mouth Puran Poli with Katachi Amti, crispy piping-hot Kanda Bhaji,
                and steaming Indrayani fragrant rice.
              </p>
              <ul className="space-y-2 mb-6 text-[14px] text-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>Smooth Puran Texture without lumps</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>Tangy &amp; Spicy Katachi Amti Tempering</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                  <span>Secrets to crisp non-oily Kanda Bhaji</span>
                </li>
              </ul>
              <div className="mt-auto pt-2 border-t border-surface-variant">
                <button
                  type="button"
                  onClick={() => onQuickFilterJump('traditional')}
                  className="inline-flex items-center gap-2 text-[13px] text-primary font-bold hover:gap-3 transition-all cursor-pointer"
                >
                  <span>संपूर्ण थाळी पाककृती (Explore Feast)</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Deep-Dive Featured Recipe Card with Interactive Actions */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Spotlight Recipe Card Container */}
          <div className="w-full lg:w-2/3 bg-surface-container-lowest rounded-2xl shadow-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-surface-variant">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-[11px] font-bold uppercase">
                  Spotlight Recipe of the Week
                </span>
                <div className="flex items-center text-primary font-bold text-[14px]">
                  ★★★★★
                  <span className="text-on-surface ml-1 font-semibold tabular-nums">
                    {spotlightRecipe.rating}
                  </span>
                  <span className="text-outline text-[11px] font-normal ml-1 tabular-nums">
                    ({spotlightRecipe.reviewsCount.toLocaleString()}+ Mothers Tested)
                  </span>
                </div>
              </div>

              {/* Bilingual Toggle Switch */}
              <div className="flex items-center gap-1 p-1 bg-surface-container rounded-full">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('mr')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    language === 'mr'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  मराठी
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Recipe Content Body */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
              <div className="md:col-span-5 h-64 md:h-auto min-h-[260px] rounded-xl overflow-hidden relative">
                <SafeImage
                  src={spotlightRecipe.image}
                  alt={spotlightRecipe.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={spotlightRecipe.titleMr}
                />
              </div>

              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-headline text-[28px] sm:text-[32px] leading-10 font-semibold text-on-surface">
                    {language === 'mr' ? spotlightRecipe.titleMr : spotlightRecipe.titleEn}
                  </h3>
                  <p className="text-[16px] text-on-surface-variant mt-2">
                    {language === 'mr' ? spotlightRecipe.shortDescMr : spotlightRecipe.shortDescEn}
                  </p>

                  {/* Cooking Specs Metrics */}
                  <div className="grid grid-cols-3 gap-2 my-4 text-center">
                    <div className="p-2.5 rounded-lg bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Prep Time</span>
                      <span className="font-headline text-[18px] text-primary font-bold tabular-nums">
                        {spotlightRecipe.prepTimeText}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Cook Time</span>
                      <span className="font-headline text-[18px] text-primary font-bold tabular-nums">
                        {spotlightRecipe.cookTimeText}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Skill Level</span>
                      <span className="font-headline text-[18px] text-tertiary font-bold">
                        {language === 'mr'
                          ? spotlightRecipe.skillLevelMr
                          : spotlightRecipe.skillLevelEn}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Bar: Cook Mode, WhatsApp, Print */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenRecipe(spotlightRecipe, true)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold shadow-md hover:bg-primary-container transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">outdoor_grill</span>
                    <span>Start Step-by-Step Cooking</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppShare(spotlightRecipe)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-tertiary text-on-tertiary text-[13px] font-semibold hover:bg-tertiary-container shadow-sm transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">share</span>
                    <span>WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface text-[13px] font-semibold hover:bg-surface-container-high transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]">print</span>
                    <span>Print Card</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Ingredients Scannable Checklist */}
            <div className="mt-6 p-4 rounded-xl bg-surface-container-low">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-headline text-[20px] font-semibold text-on-surface">
                  साहित्य (Ingredients Checklist)
                </span>
                <span className="text-[11px] text-outline">Click to cross-off while cooking</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px]">
                {spotlightRecipe.ingredients.map((ing) => {
                  const isChecked = !!checkedIngredients[ing.id];
                  return (
                    <label
                      key={ing.id}
                      className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-container-lowest cursor-pointer hover:bg-surface-variant/40 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          setCheckedIngredients((prev) => ({
                            ...prev,
                            [ing.id]: !prev[ing.id],
                          }))
                        }
                        className="w-4 h-4 accent-tertiary rounded cursor-pointer"
                      />
                      <span className={isChecked ? 'line-through text-outline' : 'text-on-surface'}>
                        {language === 'mr' ? ing.textMr : ing.textEn}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Community Mom Reviews & Smart Hacks */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {/* Community Testimonial Card */}
            <div className="p-6 rounded-2xl bg-surface-container-low shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <SafeImage
                  src={BRAND_ASSETS.supriyaAvatar}
                  alt="Supriya Deshpande"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary"
                  fallbackIcon="person"
                />
                <div className="flex flex-col">
                  <span className="font-headline text-[20px] font-semibold text-on-surface leading-tight">
                    सुप्रिया देशपांडे
                  </span>
                  <span className="text-[11px] font-semibold text-tertiary">
                    पुणे • Verified Working Mom
                  </span>
                </div>
              </div>
              <p className="text-[16px] text-on-surface-variant italic leading-relaxed">
                "गेल्या ६ महिन्यांपासून माझ्या दोन्ही मुलांचा डबा सुवर्ण सखीच्या टिफिन चार्टवरूनच
                तयार होतो. सकाळी ६:०० वाजता स्वयंपाकघरात होणारा गोंधळ आणि विचार आता पूर्ण थांबला
                आहे!"
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-outline">
                <span>Reviewed 2 days ago</span>
                <button
                  type="button"
                  onClick={() => {
                    if (!hasAgreed) {
                      setMomsAgreedCount((c) => c + 1);
                      setHasAgreed(true);
                    } else {
                      setMomsAgreedCount((c) => c - 1);
                      setHasAgreed(false);
                    }
                  }}
                  className={`font-bold px-2.5 py-1 rounded-full transition-colors cursor-pointer tabular-nums ${
                    hasAgreed
                      ? 'bg-primary text-on-primary'
                      : 'text-primary hover:bg-primary-fixed/50'
                  }`}
                >
                  👍 {momsAgreedCount} moms agreed
                </button>
              </div>
            </div>

            {/* Smart Hacks Box */}
            <div className="p-6 rounded-2xl bg-surface-container-lowest shadow-md">
              <div className="flex items-center gap-2 text-primary font-bold mb-3 font-headline text-[20px]">
                <span className="material-symbols-outlined text-[24px]">tips_and_updates</span>
                <span>आईसाठी ५ मिनिटांची जादू (Smart Hacks)</span>
              </div>
              <ul className="space-y-3 text-[14px] text-on-surface-variant">
                {SMART_MOM_HACKS.map((hack, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-tertiary text-[18px] shrink-0 mt-0.5">
                      check_circle
                    </span>
                    <span>
                      <strong className="text-on-surface">
                        {language === 'mr' ? hack.titleMr : hack.titleEn}
                      </strong>{' '}
                      {language === 'mr' ? hack.descMr : hack.descEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Downloadable Digital Recipe Booklets Spotlight */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 pt-4 pb-10">
        <div className="rounded-3xl bg-gradient-to-r from-primary-container via-primary to-primary-container text-on-primary-container p-8 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-surface-container-lowest text-[11px] font-bold w-fit">
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                <span>मोफत डिजिटल ई-पुस्तिका (100% Free Mom E-Books)</span>
              </span>
              <h2 className="font-headline text-[28px] sm:text-[32px] leading-tight font-semibold text-surface-container-lowest tracking-tight">
                डाऊनलोड करा: "सुवर्ण सखी ३० दिवसांचा सकाळचा डबा गाईड"
              </h2>
              <p className="text-[16px] text-surface-container-lowest/90 max-w-2xl">
                Get instant access to print-ready kitchen charts, 30 wholesome tiffin box formulas,
                and secret grandmother masala measurements formatted for mobile and fridge-magnet
                printouts.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onDownloadBooklet('tiffin-30-days')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-lowest text-primary text-[15px] font-semibold shadow-lg hover:bg-surface-container-low transition-all cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]">download</span>
                  <span>मोफत PDF डाऊनलोड करा (Download PDF)</span>
                </button>
                <span className="text-[11px] font-semibold text-surface-container-lowest/85 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">lock_reset</span>
                  No spam. Direct instant WhatsApp &amp; PDF download.
                </span>
              </div>
            </div>

            {/* Visual Booklet Cover */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigateTab('recipe-books-and-pdfs')}
                className="w-64 h-80 rounded-xl bg-surface-container-lowest text-on-surface shadow-2xl p-4 flex flex-col justify-between transform rotate-2 hover:rotate-0 transition-transform duration-300 text-left cursor-pointer"
              >
                <div className="flex items-center justify-between border-b border-surface-variant pb-2">
                  <span className="text-[11px] text-primary font-bold">Suvarn Sakhi Edition</span>
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    auto_stories
                  </span>
                </div>
                <div className="my-auto text-center">
                  <span className="font-display text-[48px] text-primary font-bold leading-none block mb-1">
                    ३०
                  </span>
                  <span className="font-headline text-[20px] text-on-surface block font-bold leading-tight">
                    दिवस, ३० नवीन डबा रेसिपीज
                  </span>
                  <p className="text-[11px] text-outline mt-2">Printable Kitchen Wall Guide</p>
                </div>
                <div className="bg-surface-container-low p-2 rounded-lg text-center text-[11px] font-semibold text-on-surface-variant">
                  ★ ४.९ रेटिंग • २८,०००+ डाऊनलोड्स
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
