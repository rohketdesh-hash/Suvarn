import { useState } from 'react';
import {
  Language,
  Recipe,
  RECIPES,
  TiffinDayPlan,
} from '../data/recipes';

interface WeeklyPlannerViewProps {
  language: Language;
  plan: TiffinDayPlan[];
  onChangePlan: (nextPlan: TiffinDayPlan[]) => void;
  onOpenRecipe: (recipe: Recipe, cookMode?: boolean) => void;
  onSavePlanToDrive: () => void;
  onOpenDrive: () => void;
  onShowToast: (msg: string) => void;
}

export function WeeklyPlannerView({
  language,
  plan,
  onChangePlan,
  onOpenRecipe,
  onSavePlanToDrive,
  onOpenDrive,
  onShowToast,
}: WeeklyPlannerViewProps) {
  const [checkedGroceries, setCheckedGroceries] = useState<Record<string, boolean>>({});

  const getRecipe = (id: string) => RECIPES.find((r) => r.id === id) || RECIPES[0];

  const updateDayRecipe = (dayKey: string, field: 'breakfastId' | 'tiffinId', recipeId: string) => {
    onChangePlan(
      plan.map((d) => (d.dayKey === dayKey ? { ...d, [field]: recipeId } : d))
    );
  };

  // Derive unique grocery items from selected tiffin & breakfast recipes
  const grocerySet = new Map<string, { labelMr: string; labelEn: string }>();
  plan.forEach((day) => {
    [getRecipe(day.breakfastId), getRecipe(day.tiffinId)].forEach((rec) => {
      rec.ingredients.forEach((ing) => {
        if (!grocerySet.has(ing.textEn)) {
          grocerySet.set(ing.textEn, { labelMr: ing.textMr, labelEn: ing.textEn });
        }
      });
    });
  });
  const groceries = Array.from(grocerySet.entries());

  const handleCopyGroceryList = async () => {
    const text = groceries
      .map(([key, val]) => `☐ ${language === 'mr' ? val.labelMr : val.labelEn}`)
      .join('\n');
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`*Suvarn Sakhi — Sunday Grocery List*\n\n${text}`);
      }
      onShowToast(
        language === 'mr'
          ? 'रविवारची किराणा यादी WhatsApp साठी कॉपी केली!'
          : 'Sunday Grocery Checklist copied for WhatsApp!'
      );
    } catch {
      onShowToast(language === 'mr' ? 'किराणा यादी तयार आहे!' : 'Grocery list ready!');
    }
  };

  return (
    <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 py-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[12px] font-bold uppercase tracking-wider text-tertiary">
            Monday to Friday Stress Relief
          </span>
          <h1 className="font-headline text-[32px] sm:text-[36px] font-bold text-on-surface tracking-tight mt-1">
            {language === 'mr'
              ? 'आठवड्याचा सकाळचा डबा चार्ट (5-Day School Tiffin Planner)'
              : '5-Day School Tiffin & Morning Planner'}
          </h1>
          <p className="text-[16px] text-on-surface-variant mt-1 max-w-2xl">
            Customize your Monday–Friday menu below. Your Sunday grocery checklist updates
            automatically!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onSavePlanToDrive}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-fixed text-primary text-[13px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">add_to_drive</span>
            <span>{language === 'mr' ? 'Drive मध्ये सेव्ह करा' : 'Save Plan to Drive'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenDrive}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-[13px] font-semibold hover:bg-surface-container-highest cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">folder_open</span>
            <span>{language === 'mr' ? 'Drive मधून लोड करा' : 'Load from Drive'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-[13px] font-semibold hover:bg-surface-container-highest cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>Print Fridge Chart</span>
          </button>
          <button
            type="button"
            onClick={handleCopyGroceryList}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container shadow-md cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">content_copy</span>
            <span>Copy Grocery List</span>
          </button>
        </div>
      </div>

      {/* 5-Day Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {plan.map((day) => {
          const breakfast = getRecipe(day.breakfastId);
          const tiffin = getRecipe(day.tiffinId);
          return (
            <div
              key={day.dayKey}
              className="flex flex-col bg-surface-container-lowest rounded-2xl p-4 shadow-md border border-outline-variant/20"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-variant">
                <div>
                  <span className="font-headline text-[20px] font-bold text-primary block leading-tight">
                    {language === 'mr' ? day.dayMr : day.dayEn}
                  </span>
                  <span className="text-[11px] font-semibold text-outline">
                    {language === 'mr' ? day.dayEn : day.dayMr}
                  </span>
                </div>
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  lunch_dining
                </span>
              </div>

              {/* Breakfast Selector */}
              <div className="mb-4">
                <label className="text-[11px] font-bold text-outline uppercase block mb-1">
                  सकाळचा नाश्ता (Breakfast)
                </label>
                <select
                  value={day.breakfastId}
                  onChange={(e) => updateDayRecipe(day.dayKey, 'breakfastId', e.target.value)}
                  className="w-full p-2 rounded-lg bg-surface-container-low text-[13px] font-semibold text-on-surface outline-none focus:ring-2 focus:ring-primary"
                >
                  {RECIPES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {language === 'mr' ? r.titleMr : r.titleEn}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onOpenRecipe(breakfast, false)}
                  className="text-[12px] text-primary font-semibold hover:underline mt-1 inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{breakfast.totalMins} mins • कृती पहा</span>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                </button>
              </div>

              {/* School Tiffin Selector */}
              <div className="mb-4">
                <label className="text-[11px] font-bold text-tertiary uppercase block mb-1">
                  मुलांचा डबा (School Tiffin)
                </label>
                <select
                  value={day.tiffinId}
                  onChange={(e) => updateDayRecipe(day.dayKey, 'tiffinId', e.target.value)}
                  className="w-full p-2 rounded-lg bg-tertiary-fixed/25 text-[13px] font-semibold text-on-surface outline-none focus:ring-2 focus:ring-tertiary"
                >
                  {RECIPES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {language === 'mr' ? r.titleMr : r.titleEn}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onOpenRecipe(tiffin, false)}
                  className="text-[12px] text-tertiary font-semibold hover:underline mt-1 inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{tiffin.totalMins} mins • कृती पहा</span>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                </button>
              </div>

              {/* Short Break Snack */}
              <div className="p-2.5 rounded-xl bg-surface-container-low text-[12px] mb-3">
                <span className="font-bold text-on-surface block">शॉर्ट ब्रेक खाऊ:</span>
                <span className="text-on-surface-variant">
                  {language === 'mr' ? day.snackMr : day.snackEn}
                </span>
              </div>

              {/* Night Prep Note */}
              <div className="mt-auto p-2.5 rounded-xl bg-secondary-fixed/30 flex items-start gap-2 text-[12px]">
                <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                  bedtime
                </span>
                <span className="text-on-surface-variant leading-snug">
                  {language === 'mr' ? day.nightPrepMr : day.nightPrepEn}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Auto-Synced Sunday Grocery Checklist */}
      <div className="p-6 rounded-2xl bg-surface-container-low shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-headline text-[24px] font-semibold text-on-surface">
              रविवारची किराणा यादी (Sunday Grocery Checklist)
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Auto-generated from your 5-day menu ({groceries.length} items). Check off what you
              already have in your kitchen!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckedGroceries({})}
            className="text-[13px] font-semibold text-primary hover:underline cursor-pointer"
          >
            Reset Checked Items
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {groceries.map(([key, val]) => {
            const done = !!checkedGroceries[key];
            return (
              <label
                key={key}
                className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-container-lowest cursor-pointer hover:bg-surface-variant/40 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() =>
                    setCheckedGroceries((prev) => ({ ...prev, [key]: !prev[key] }))
                  }
                  className="w-4 h-4 accent-tertiary rounded"
                />
                <span className={`text-[14px] ${done ? 'line-through text-outline' : 'text-on-surface'}`}>
                  {language === 'mr' ? val.labelMr : val.labelEn}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </section>
  );
}
