import { useState, useEffect } from 'react';
import { Language, Recipe } from '../data/recipes';
import { SafeImage } from './SafeImage';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  initialCookMode?: boolean;
  language: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSaveToDrive: (recipe: Recipe) => void;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export function RecipeDetailModal({
  recipe,
  initialCookMode = false,
  language,
  isSaved,
  onToggleSave,
  onSaveToDrive,
  onClose,
  onShowToast,
}: RecipeDetailModalProps) {
  const [cookMode, setCookMode] = useState(initialCookMode);
  const [servingsScale, setServingsScale] = useState<number>(1);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [timerRemaining, setTimerRemaining] = useState<number | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setCookMode(initialCookMode);
    setCurrentStepIdx(0);
    setServingsScale(1);
    setTimerRunning(false);
    if (recipe && recipe.steps[0]?.timerSeconds) {
      setTimerRemaining(recipe.steps[0].timerSeconds);
    } else {
      setTimerRemaining(null);
    }
    if (recipe) {
      const init: Record<string, boolean> = {};
      recipe.ingredients.forEach((i) => {
        if (i.defaultChecked) init[i.id] = true;
      });
      setChecked(init);
    }
  }, [recipe, initialCookMode]);

  useEffect(() => {
    if (!timerRunning || timerRemaining === null) return;
    if (timerRemaining <= 0) {
      setTimerRunning(false);
      onShowToast(language === 'mr' ? 'टायमर पूर्ण झाला!' : 'Step timer complete!');
      return;
    }
    const id = window.setInterval(() => {
      setTimerRemaining((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerRemaining, language, onShowToast]);

  if (!recipe) return null;

  const activeStep = recipe.steps[currentStepIdx] || recipe.steps[0];

  const selectStep = (idx: number) => {
    setCurrentStepIdx(idx);
    setTimerRunning(false);
    const secs = recipe.steps[idx]?.timerSeconds ?? null;
    setTimerRemaining(secs);
  };

  const formatSecs = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCopyWhatsApp = async () => {
    const title = language === 'mr' ? recipe.titleMr : recipe.titleEn;
    const ingList = recipe.ingredients
      .map((i) => `• ${language === 'mr' ? i.textMr : i.textEn}`)
      .join('\n');
    const summary = `*Suvarn Sakhi — ${title}* (${recipe.totalMins} mins)\n\n${ingList}\n\nNight Prep: ${
      language === 'mr' ? recipe.nightPrepMr : recipe.nightPrepEn
    }`;
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(summary);
      onShowToast(
        language === 'mr' ? 'WhatsApp साठी संपूर्ण रेसिपी कॉपी केली!' : 'Full recipe copied for WhatsApp!'
      );
    } catch {
      onShowToast(language === 'mr' ? 'रेसिपी शेअरसाठी तयार आहे!' : 'Recipe ready to share!');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/60 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
    >
      <div className="w-full max-w-4xl bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-surface-container-low border-b border-outline-variant/40 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-[11px] font-bold whitespace-nowrap">
              {recipe.totalMins} Mins
            </span>
            <h2
              id="recipe-modal-title"
              className="font-headline text-[18px] sm:text-[22px] font-semibold text-on-surface truncate"
            >
              {language === 'mr' ? recipe.titleMr : recipe.titleEn}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(recipe.id)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isSaved ? 'bookmark_added' : 'bookmark_add'}
              </span>
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close recipe modal"
              className="p-2 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Mode Switch Bar */}
        <div className="flex items-center justify-between gap-3 px-6 py-3 bg-surface border-b border-surface-variant shrink-0">
          <div className="flex items-center gap-1 p-1 bg-surface-container rounded-full">
            <button
              type="button"
              onClick={() => setCookMode(false)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                !cookMode ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              {language === 'mr' ? 'साहित्य व माहिती' : 'Overview & Ingredients'}
            </button>
            <button
              type="button"
              onClick={() => setCookMode(true)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                cookMode ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">outdoor_grill</span>
              <span>{language === 'mr' ? 'Step-by-Step कुक मोड' : 'Step-by-Step Cook Mode'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSaveToDrive(recipe)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary-fixed text-primary text-[12px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[15px]">add_to_drive</span>
              <span>Save to Drive</span>
            </button>
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-tertiary text-on-tertiary text-[12px] font-semibold hover:bg-tertiary-container cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[15px]">share</span>
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container text-on-surface text-[12px] font-semibold hover:bg-surface-container-high cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[15px]">print</span>
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {!cookMode ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 h-56 md:h-64 rounded-2xl overflow-hidden bg-surface-container">
                  <SafeImage
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackLabel={recipe.titleMr}
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <p className="text-[16px] text-on-surface-variant leading-relaxed">
                    {language === 'mr' ? recipe.shortDescMr : recipe.shortDescEn}
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 rounded-xl bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Prep &amp; Cook</span>
                      <span className="font-headline text-[16px] font-bold text-primary tabular-nums">
                        {recipe.totalMins} Mins
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Servings</span>
                      <span className="font-headline text-[16px] font-bold text-on-surface tabular-nums">
                        {recipe.servings * servingsScale} Plates
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-container-low">
                      <span className="text-[11px] text-outline block">Skill</span>
                      <span className="font-headline text-[16px] font-bold text-tertiary">
                        {language === 'mr' ? recipe.skillLevelMr : recipe.skillLevelEn}
                      </span>
                    </div>
                  </div>
                  {/* Night Before Prep */}
                  <div className="p-3.5 rounded-xl bg-secondary-fixed/40 flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                      bedtime
                    </span>
                    <div>
                      <span className="text-[12px] font-bold text-secondary block">
                        रात्रीची पूर्वतयारी (Night-Before Prep Tip)
                      </span>
                      <span className="text-[13px] text-on-surface">
                        {language === 'mr' ? recipe.nightPrepMr : recipe.nightPrepEn}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Serving Scaler + Ingredients Checklist */}
              <div className="p-5 rounded-2xl bg-surface-container-low">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="font-headline text-[20px] font-semibold text-on-surface">
                    {language === 'mr' ? 'साहित्य (Ingredients Checklist)' : 'Ingredients Checklist'}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] text-outline mr-1">Scale:</span>
                    {[1, 2, 4].map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => setServingsScale(scale)}
                        className={`px-2.5 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                          servingsScale === scale
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-lowest text-on-surface-variant'
                        }`}
                      >
                        {scale}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {recipe.ingredients.map((ing) => {
                    const isChecked = !!checked[ing.id];
                    const numeric = parseFloat(ing.amount);
                    const scaledAmount =
                      !isNaN(numeric) && servingsScale !== 1
                        ? `${Number((numeric * servingsScale).toFixed(1))} ${
                            language === 'mr' ? ing.unitMr : ing.unitEn
                          }`
                        : null;
                    return (
                      <label
                        key={ing.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-surface-container-lowest cursor-pointer hover:bg-surface-variant/40"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() =>
                              setChecked((prev) => ({ ...prev, [ing.id]: !prev[ing.id] }))
                            }
                            className="w-4 h-4 accent-tertiary rounded"
                          />
                          <span
                            className={`text-[14px] ${
                              isChecked ? 'line-through text-outline' : 'text-on-surface'
                            }`}
                          >
                            {language === 'mr' ? ing.textMr : ing.textEn}
                          </span>
                        </div>
                        {scaledAmount && (
                          <span className="text-[12px] font-semibold text-primary shrink-0 tabular-nums">
                            {scaledAmount}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Steps Preview */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-headline text-[20px] font-semibold text-on-surface">
                    {language === 'mr' ? 'कृती (Cooking Steps)' : 'Cooking Steps'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setCookMode(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                    <span>Launch Guided Cook Mode</span>
                  </button>
                </div>
                <ol className="space-y-3">
                  {recipe.steps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-low"
                    >
                      <span className="w-7 h-7 rounded-full bg-primary text-on-primary font-bold text-[13px] flex items-center justify-center shrink-0 tabular-nums">
                        {step.stepNumber}
                      </span>
                      <div>
                        <h4 className="font-semibold text-[15px] text-on-surface">
                          {language === 'mr' ? step.titleMr : step.titleEn}
                        </h4>
                        <p className="text-[14px] text-on-surface-variant mt-1">
                          {language === 'mr' ? step.instructionMr : step.instructionEn}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            /* Hands-Free Step-by-Step Cook Mode */
            <div className="space-y-6">
              {/* Step Progress Dots */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {recipe.steps.map((st, idx) => (
                  <button
                    key={st.stepNumber}
                    type="button"
                    onClick={() => selectStep(idx)}
                    className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      idx === currentStepIdx
                        ? 'bg-primary text-on-primary shadow-sm'
                        : idx < currentStepIdx
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    Step {st.stepNumber}: {language === 'mr' ? st.titleMr : st.titleEn}
                  </button>
                ))}
              </div>

              {/* Active Step Focus Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low space-y-5">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-[13px] font-bold text-primary uppercase tracking-wider">
                    Step {activeStep.stepNumber} of {recipe.steps.length}
                  </span>

                  {timerRemaining !== null && (
                    <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        timer
                      </span>
                      <span className="font-headline text-[18px] font-bold text-on-surface tabular-nums">
                        {formatSecs(timerRemaining)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTimerRunning((r) => !r)}
                        className="ml-2 px-3 py-1 rounded-full bg-primary text-on-primary text-[12px] font-semibold cursor-pointer"
                      >
                        {timerRunning ? 'Pause' : 'Start Timer'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setTimerRemaining(activeStep.timerSeconds ?? 0);
                        }}
                        className="px-2 py-1 text-[12px] text-outline hover:text-on-surface cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="font-headline text-[26px] sm:text-[30px] font-bold text-on-surface">
                  {language === 'mr' ? activeStep.titleMr : activeStep.titleEn}
                </h3>
                <p className="text-[18px] leading-relaxed text-on-surface-variant">
                  {language === 'mr' ? activeStep.instructionMr : activeStep.instructionEn}
                </p>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/40">
                  <button
                    type="button"
                    disabled={currentStepIdx === 0}
                    onClick={() => selectStep(currentStepIdx - 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-semibold text-[14px] disabled:opacity-40 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                    <span>Previous Step</span>
                  </button>

                  {currentStepIdx < recipe.steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => selectStep(currentStepIdx + 1)}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[14px] hover:bg-primary-container shadow-md cursor-pointer"
                    >
                      <span>Next Step</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onShowToast(
                          language === 'mr'
                            ? 'शाब्बास! चविष्ट पदार्थ तयार आहे!'
                            : 'Dish complete! Ready to pack & serve!'
                        );
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-tertiary text-on-tertiary font-semibold text-[14px] hover:bg-tertiary-container shadow-md cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                      <span>{language === 'mr' ? 'रेसिपी पूर्ण झाली!' : 'Finish Cooking'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
