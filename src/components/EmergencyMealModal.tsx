import { Language, Recipe, RECIPES } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface EmergencyMealModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onSelectRecipe: (recipe: Recipe, cookMode?: boolean) => void;
}

export function EmergencyMealModal({
  isOpen,
  language,
  onClose,
  onSelectRecipe,
}: EmergencyMealModalProps) {
  if (!isOpen) return null;

  const emergencyRecipes = RECIPES.filter((r) => r.isEmergency || r.totalMins <= 12);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
    >
      <div className="w-full max-w-2xl bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
        <div className="px-6 py-5 bg-secondary text-on-secondary flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[28px]">local_fire_department</span>
            <div>
              <h2 id="emergency-modal-title" className="font-headline text-[22px] font-bold">
                {language === 'mr'
                  ? 'सकाळची गडबड? १० मिनिटांत झटपट डबा!'
                  : 'Emergency 10-Min Morning Rescue'}
              </h2>
              <p className="text-[13px] text-on-secondary/90">
                Woke up late? Pick a zero-stress pantry meal ready before the school bus arrives.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close emergency meal modal"
            className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {emergencyRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors"
            >
              <SafeImage
                src={recipe.image}
                alt={recipe.imageAlt}
                className="w-full sm:w-24 h-36 sm:h-24 rounded-xl object-cover shrink-0"
                fallbackLabel={recipe.titleMr}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-bold text-secondary">
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  <span className="tabular-nums">{recipe.totalMins} MINS TOTAL</span>
                </div>
                <h3 className="font-headline text-[18px] font-bold text-on-surface mt-0.5">
                  {language === 'mr' ? recipe.titleMr : recipe.titleEn}
                </h3>
                <p className="text-[13px] text-on-surface-variant line-clamp-2 mt-0.5">
                  {language === 'mr' ? recipe.shortDescMr : recipe.shortDescEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectRecipe(recipe, true);
                }}
                className="px-4 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container shrink-0 cursor-pointer whitespace-nowrap"
              >
                Start Cook Mode
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
