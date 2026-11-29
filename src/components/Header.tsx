import { useState, useRef, useEffect } from 'react';
import { BRAND_ASSETS, Language, NavTab, Recipe, RECIPES } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenEmergency: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  isDriveConnected: boolean;
  onOpenDrive: () => void;
}

const NAV_ITEMS: { id: NavTab; labelMr: string; labelEn: string }[] = [
  { id: 'home', labelMr: 'Home (मुख्यपृष्ठ)', labelEn: 'Home (मुख्यपृष्ठ)' },
  { id: 'quick-20-min-recipes', labelMr: 'Quick 20-Min Recipes (झटपट पाककृती)', labelEn: 'Quick 20-Min Recipes' },
  { id: 'busy-mom-tiffin-box', labelMr: 'Busy Mom Tiffin Box (मुलांचा डबा & टिफिन)', labelEn: 'Busy Mom Tiffin Box' },
  { id: 'weekly-meal-planner', labelMr: 'Weekly Meal Planner (आठवड्याचे नियोजन)', labelEn: 'Weekly Meal Planner' },
  { id: 'traditional-masala-guides', labelMr: 'Traditional Masala Guides (घरगुती मसाले)', labelEn: 'Traditional Masala Guides' },
  { id: 'recipe-books-and-pdfs', labelMr: 'Recipe Books & PDFs (रेसिपी पुस्तके)', labelEn: 'Recipe Books & PDFs' },
];

export function Header({
  activeTab,
  onSelectTab,
  language,
  onChangeLanguage,
  searchQuery,
  onSearchChange,
  savedCount,
  onOpenSaved,
  onOpenEmergency,
  onSelectRecipe,
  isDriveConnected,
  onOpenDrive,
}: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmed = searchQuery.trim().toLowerCase();
  const searchResults = trimmed
    ? RECIPES.filter(
        (r) =>
          r.titleMr.toLowerCase().includes(trimmed) ||
          r.titleEn.toLowerCase().includes(trimmed) ||
          r.shortDescMr.toLowerCase().includes(trimmed) ||
          r.shortDescEn.toLowerCase().includes(trimmed) ||
          r.ingredients.some(
            (i) => i.textMr.toLowerCase().includes(trimmed) || i.textEn.toLowerCase().includes(trimmed)
          )
      )
    : [];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_2px_12px_rgba(141,75,0,0.06)]">
      <div className="h-20 w-full max-w-[1440px] mx-auto px-5 sm:px-10 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-3 shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-xl"
        >
          <SafeImage
            src={BRAND_ASSETS.logo}
            alt="Suvarn Sakhi Logo"
            className="h-10 w-10 rounded-lg object-contain"
            fallbackIcon="soup_kitchen"
          />
          <div className="flex flex-col">
            <span className="font-headline text-[20px] leading-tight font-semibold text-primary tracking-tight whitespace-nowrap">
              Suvarn Sakhi
            </span>
            <span className="text-[11px] leading-4 tracking-[0.04em] text-on-surface-variant font-medium whitespace-nowrap">
              सुवर्ण सखी • पाककला सखी
            </span>
          </div>
        </button>

        {/* Search & Language Switcher */}
        <div ref={searchRef} className="flex-1 max-w-xl mx-2 hidden lg:flex items-center gap-2">
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={
                language === 'mr'
                  ? 'झटपट डबा रेसिपीज, पोहे, थालीपीठ, मसाले शोधा...'
                  : 'Search 15-min recipes, tiffin ideas, masalas...'
              }
              className="w-full pl-10 pr-9 py-2 bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] rounded-full outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}

            {/* Live Search Dropdown */}
            {searchFocused && trimmed.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-surface-container-lowest rounded-2xl shadow-xl border border-outline-variant/40 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-surface-variant max-h-80 overflow-y-auto">
                    {searchResults.map((recipe) => (
                      <li key={recipe.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectRecipe(recipe);
                            setSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-3 p-3 hover:bg-surface-container-low transition-colors text-left"
                        >
                          <SafeImage
                            src={recipe.image}
                            alt={recipe.titleEn}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                            fallbackIcon="restaurant"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-[14px] text-on-surface truncate">
                              {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                            </p>
                            <p className="text-[12px] text-outline truncate">
                              {recipe.totalMins} mins · ★ {recipe.rating}
                            </p>
                          </div>
                          <span className="material-symbols-outlined text-primary text-[18px]">
                            arrow_forward
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center text-[13px] text-on-surface-variant">
                    {language === 'mr'
                      ? `"${searchQuery}" साठी रेसिपी सापडली नाही. पोहे, थेपला किंवा मसाला शोधून पहा.`
                      : `No recipes matched "${searchQuery}". Try Pohe, Thepla, Pulao, or Masala.`}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Language Segmented Control */}
          <div className="flex items-center p-1 bg-surface-container rounded-full shrink-0">
            <button
              type="button"
              onClick={() => onChangeLanguage('mr')}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.04em] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'mr'
                  ? 'bg-primary text-on-primary shadow-[0_1px_4px_rgba(141,75,0,0.2)]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              मराठी
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.04em] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-primary text-on-primary shadow-[0_1px_4px_rgba(141,75,0,0.2)]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Mobile quick language switch */}
          <button
            type="button"
            onClick={() => onChangeLanguage(language === 'mr' ? 'en' : 'mr')}
            className="lg:hidden px-2.5 py-1.5 rounded-full bg-surface-container text-primary text-[11px] font-semibold whitespace-nowrap shrink-0"
          >
            {language === 'mr' ? 'EN' : 'मराठी'}
          </button>

          <button
            type="button"
            onClick={onOpenEmergency}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-on-secondary hover:bg-secondary-container text-[13px] font-semibold transition-all shadow-[0_2px_8px_rgba(182,25,26,0.2)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
            <span>{language === 'mr' ? 'Emergency 10-Min Meal' : 'Emergency 10-Min Meal'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenDrive}
            aria-label="Google Drive Kitchen Vault"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDriveConnected
                ? 'bg-tertiary-fixed/40 text-on-tertiary-fixed hover:bg-tertiary-fixed/60'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">add_to_drive</span>
            <span className="hidden md:inline">
              {isDriveConnected
                ? language === 'mr'
                  ? 'Drive जोडले'
                  : 'Drive Connected'
                : language === 'mr'
                ? 'Google Drive'
                : 'Google Drive'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            aria-label="Saved Recipes"
            className="relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">bookmark_heart</span>
            <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary tabular-nums">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="flex items-center gap-2 pl-2 border-l border-outline-variant/30 text-left cursor-pointer"
          >
            <SafeImage
              src={BRAND_ASSETS.profileAvatar}
              alt="Aai / Mom's Kitchen Profile"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-fixed"
              fallbackIcon="person"
            />
            <div className="hidden xl:flex flex-col">
              <span className="text-[13px] text-on-surface font-semibold leading-tight whitespace-nowrap">
                Aai / Mom's Kitchen
              </span>
              <span className="text-[11px] text-tertiary font-medium whitespace-nowrap">
                घरची सुगरण
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Sub-navigation bar */}
      <div className="w-full bg-surface-container-low/95 shadow-[0_1px_4px_rgba(141,75,0,0.04)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 overflow-x-auto no-scrollbar">
          <nav className="flex items-center gap-2 py-2 shrink-0" aria-label="Primary Kitchen Sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-1.5 rounded-full text-[13px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold shadow-[0_2px_8px_rgba(141,75,0,0.2)]'
                      : 'font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {language === 'mr' ? item.labelMr : item.labelEn}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
