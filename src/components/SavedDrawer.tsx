import { Language, Recipe, RECIPES } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface SavedDrawerProps {
  isOpen: boolean;
  language: Language;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectRecipe: (recipe: Recipe, cookMode?: boolean) => void;
  onClose: () => void;
}

export function SavedDrawer({
  isOpen,
  language,
  savedIds,
  onToggleSave,
  onSelectRecipe,
  onClose,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  const savedRecipes = RECIPES.filter((r) => savedIds.includes(r.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-background/50 backdrop-blur-sm">
      <div
        className="w-full max-w-md bg-surface-container-lowest h-full shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="saved-drawer-title"
      >
        <div className="px-6 py-5 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
          <div>
            <h2 id="saved-drawer-title" className="font-headline text-[20px] font-bold text-on-surface">
              {language === 'mr' ? 'जतन केलेल्या रेसिपीज (Saved)' : "Mom's Saved Recipes"}
            </h2>
            <p className="text-[12px] text-outline tabular-nums">
              {savedRecipes.length} {language === 'mr' ? 'पाककृती संग्रहित' : 'recipes saved in your kitchen box'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved recipes drawer"
            className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedRecipes.length === 0 ? (
            <div className="text-center py-14 space-y-2">
              <span className="material-symbols-outlined text-[40px] text-outline">
                bookmark_border
              </span>
              <p className="text-[15px] font-semibold text-on-surface">
                {language === 'mr' ? 'अजून एकही रेसिपी सेव्ह केलेली नाही.' : 'No saved recipes yet.'}
              </p>
              <p className="text-[13px] text-on-surface-variant">
                Tap the bookmark icon on any tiffin or quick recipe card to keep it handy here.
              </p>
            </div>
          ) : (
            savedRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors"
              >
                <SafeImage
                  src={recipe.image}
                  alt={recipe.imageAlt}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 cursor-pointer"
                  fallbackLabel={recipe.titleMr}
                />
                <div
                  onClick={() => {
                    onClose();
                    onSelectRecipe(recipe, false);
                  }}
                  className="flex-1 min-w-0 cursor-pointer"
                >
                  <span className="text-[11px] font-semibold text-primary tabular-nums">
                    {recipe.totalMins} mins · ★ {recipe.rating}
                  </span>
                  <h3 className="font-headline text-[15px] font-semibold text-on-surface truncate">
                    {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                  </h3>
                  <span className="text-[12px] text-on-surface-variant hover:text-primary">
                    {language === 'mr' ? 'कृती उघडा →' : 'Open recipe →'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSave(recipe.id)}
                  aria-label={`Remove ${recipe.titleEn}`}
                  className="p-2 rounded-full text-outline hover:text-secondary hover:bg-secondary-fixed/40 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
