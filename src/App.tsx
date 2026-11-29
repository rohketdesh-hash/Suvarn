import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  DEFAULT_WEEKLY_TIFFIN_PLAN,
  Language,
  NavTab,
  QuickFilterId,
  Recipe,
  RECIPE_BOOKLETS,
  RECIPES,
  TiffinDayPlan,
} from './data/recipes';
import {
  initAuth,
  googleSignIn,
  getAccessToken,
  logout,
} from './services/googleAuth';
import {
  createDriveTextFile,
  listDriveFiles,
  updateDriveFileContent,
} from './services/googleDrive';
import { Header } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { QuickRecipesView } from './components/QuickRecipesView';
import { WeeklyPlannerView } from './components/WeeklyPlannerView';
import { MasalaGuidesView } from './components/MasalaGuidesView';
import { RecipeBooksView } from './components/RecipeBooksView';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import { EmergencyMealModal } from './components/EmergencyMealModal';
import { SavedDrawer } from './components/SavedDrawer';
import { GoogleDriveDrawer } from './components/GoogleDriveDrawer';
import { DriveConfirmModal, DriveConfirmRequest } from './components/DriveConfirmModal';
import { Footer } from './components/Footer';

const DEFAULT_SAVED_IDS = [
  'matar-pohe',
  'methi-thepla',
  'moong-masala-poha',
  'palak-paneer-roll',
  'bhajani-thalipeeth',
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [language, setLanguage] = useState<Language>('mr');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilterId>('all');
  const [weeklyPlan, setWeeklyPlan] = useState<TiffinDayPlan[]>(DEFAULT_WEEKLY_TIFFIN_PLAN);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('suvarn_sakhi_saved');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SAVED_IDS;
  });

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [cookModeOnOpen, setCookModeOnOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isDriveOpen, setIsDriveOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Google Workspace Auth State
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Confirmation dialog state for mutating/destructive Google Drive operations
  const [confirmRequest, setConfirmRequest] = useState<DriveConfirmRequest | null>(null);
  const [isConfirmBusy, setIsConfirmBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('suvarn_sakhi_saved', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const handleGoogleLogin = async (): Promise<boolean> => {
    setIsLoggingIn(true);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setNeedsAuth(false);
        showToast(
          language === 'mr'
            ? 'Google Drive यशस्वीरित्या जोडले गेले!'
            : 'Connected to Google Drive!'
        );
        return true;
      }
      return false;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google sign-in failed.';
      showToast(message);
      return false;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    showToast(language === 'mr' ? 'Google खात्यातून लॉग आउट झाले.' : 'Signed out of Google Drive.');
  };

  const ensureDriveTokenOrOpenAuth = async (): Promise<string | null> => {
    const token = await getAccessToken();
    if (!token || needsAuth) {
      setIsDriveOpen(true);
      showToast(
        language === 'mr'
          ? 'कृपया आधी Google Drive मध्ये Sign in करा.'
          : 'Please sign in with Google to save files to Drive.'
      );
      return null;
    }
    return token;
  };

  const executeConfirmedDriveAction = async () => {
    if (!confirmRequest) return;
    setIsConfirmBusy(true);
    try {
      await confirmRequest.onConfirm();
      setConfirmRequest(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google Drive action failed.';
      showToast(message);
    } finally {
      setIsConfirmBusy(false);
    }
  };

  const handleSaveRecipeToDrive = async (recipe: Recipe) => {
    const token = await ensureDriveTokenOrOpenAuth();
    if (!token) return;

    const fileName = `Suvarn-Sakhi-${recipe.id}.txt`;
    const content = [
      `SUVARN SAKHI (सुवर्ण सखी) — RECIPE CARD`,
      `==========================================`,
      `${recipe.titleMr} (${recipe.titleEn})`,
      `Prep & Cook: ${recipe.totalMins} mins | Servings: ${recipe.servings}`,
      `Night Prep: ${recipe.nightPrepMr} / ${recipe.nightPrepEn}`,
      '',
      'INGREDIENTS:',
      ...recipe.ingredients.map((i) => `- ${i.textMr} (${i.textEn})`),
      '',
      'STEPS:',
      ...recipe.steps.map(
        (s) => `${s.stepNumber}. ${s.titleMr} (${s.titleEn})\n   ${s.instructionMr}\n   ${s.instructionEn}`
      ),
    ].join('\n');

    setConfirmRequest({
      title: language === 'mr' ? 'रेसिपी कार्ड Google Drive मध्ये सेव्ह करायचे का?' : 'Save Recipe Card to Google Drive?',
      description:
        language === 'mr'
          ? 'ही पाककृती तुमच्या Google Drive मध्ये टेक्स्ट फाइल म्हणून सेव्ह केली जाईल.'
          : 'This will create a printable recipe card file in your Google Drive.',
      itemName: fileName,
      confirmLabel: language === 'mr' ? 'Drive मध्ये सेव्ह करा' : 'Save to Drive',
      onConfirm: async () => {
        const freshToken = await getAccessToken();
        if (!freshToken) throw new Error('Please sign in with Google again.');
        await createDriveTextFile(freshToken, fileName, content);
        showToast(
          language === 'mr'
            ? `"${fileName}" Google Drive मध्ये सेव्ह झाले!`
            : `Saved "${fileName}" to Google Drive!`
        );
      },
    });
  };

  const handleSaveWeeklyPlanToDrive = async () => {
    const token = await ensureDriveTokenOrOpenAuth();
    if (!token) return;

    const fileName = 'Suvarn-Sakhi-Weekly-Tiffin-Plan.json';
    const payload = JSON.stringify({ updatedAt: new Date().toISOString(), plan: weeklyPlan }, null, 2);

    setConfirmRequest({
      title: language === 'mr' ? 'डबा चार्ट Google Drive मध्ये सेव्ह/अपडेट करायचा का?' : 'Save Weekly Tiffin Plan to Google Drive?',
      description:
        language === 'mr'
          ? 'तुमचा सोमवार ते शुक्रवार डबा चार्ट Google Drive मध्ये सेव्ह (किंवा आधीच्या फाइलवर अपडेट) केला जाईल.'
          : 'This will save or update your 5-Day School Tiffin Plan in your Google Drive.',
      itemName: fileName,
      confirmLabel: language === 'mr' ? 'Drive मध्ये सेव्ह करा' : 'Save Plan to Drive',
      onConfirm: async () => {
        const freshToken = await getAccessToken();
        if (!freshToken) throw new Error('Please sign in with Google again.');
        const existing = await listDriveFiles(freshToken, { query: fileName, pageSize: 5 });
        const exact = existing.find((f) => f.name === fileName);
        if (exact) {
          await updateDriveFileContent(freshToken, exact.id, payload, 'application/json; charset=utf-8');
          showToast(
            language === 'mr'
              ? 'आठवड्याचा डबा चार्ट Google Drive वर अपडेट झाला!'
              : 'Updated your Weekly Tiffin Plan on Google Drive!'
          );
        } else {
          await createDriveTextFile(freshToken, fileName, payload, 'application/json; charset=utf-8');
          showToast(
            language === 'mr'
              ? 'आठवड्याचा डबा चार्ट Google Drive मध्ये सेव्ह झाला!'
              : 'Saved Weekly Tiffin Plan to Google Drive!'
          );
        }
      },
    });
  };

  const handleSaveBookletToDrive = async (bookletId: string) => {
    const token = await ensureDriveTokenOrOpenAuth();
    if (!token) return;

    const booklet = RECIPE_BOOKLETS.find((b) => b.id === bookletId) || RECIPE_BOOKLETS[0];
    const fileName = `Suvarn-Sakhi-${booklet.id}-Guide.txt`;
    const content = buildBookletText(booklet.id);

    setConfirmRequest({
      title: language === 'mr' ? 'ई-पुस्तिका Google Drive मध्ये सेव्ह करायची का?' : 'Save E-Booklet to Google Drive?',
      description:
        language === 'mr'
          ? 'ही सुवर्ण सखी रेसिपी पुस्तिका तुमच्या Google Drive मध्ये सेव्ह केली जाईल.'
          : 'This will save a copy of this kitchen guide to your Google Drive.',
      itemName: fileName,
      confirmLabel: language === 'mr' ? 'Drive मध्ये सेव्ह करा' : 'Save to Drive',
      onConfirm: async () => {
        const freshToken = await getAccessToken();
        if (!freshToken) throw new Error('Please sign in with Google again.');
        await createDriveTextFile(freshToken, fileName, content);
        showToast(
          language === 'mr'
            ? `"${fileName}" Google Drive मध्ये सेव्ह झाले!`
            : `Saved "${fileName}" to Google Drive!`
        );
      },
    });
  };

  const handleImportWeeklyPlanJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText);
      const candidate = Array.isArray(parsed) ? parsed : parsed?.plan;
      if (Array.isArray(candidate) && candidate.length > 0 && candidate[0].dayKey) {
        setWeeklyPlan(candidate as TiffinDayPlan[]);
        setActiveTab('weekly-meal-planner');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      showToast(
        exists
          ? language === 'mr'
            ? 'रेसिपी संग्रहातून काढली.'
            : 'Removed from saved recipes.'
          : language === 'mr'
          ? 'रेसिपी जतन केली आहे!'
          : 'Recipe saved to Mom’s Kitchen!'
      );
      return next;
    });
  };

  const handleNavigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickFilterJump = (filter: QuickFilterId) => {
    setQuickFilter(filter);
    setActiveTab(filter === 'school-tiffin' ? 'busy-mom-tiffin-box' : 'quick-20-min-recipes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRecipe = (recipe: Recipe, cookMode = false) => {
    setSelectedRecipe(recipe);
    setCookModeOnOpen(cookMode);
  };

  const buildBookletText = (bookletId: string) => {
    const booklet = RECIPE_BOOKLETS.find((b) => b.id === bookletId) || RECIPE_BOOKLETS[0];
    const title = language === 'mr' ? booklet.titleMr : booklet.titleEn;
    return [
      `SUVARN SAKHI (सुवर्ण सखी) — ${title}`,
      `${booklet.subtitleMr}`,
      `${booklet.subtitleEn}`,
      '',
      '--- INCLUDED HIGHLIGHTS ---',
      ...(language === 'mr' ? booklet.highlightsMr : booklet.highlightsEn).map(
        (h, i) => `${i + 1}. ${h}`
      ),
      '',
      '--- QUICK 15-MIN RECIPES SUMMARY ---',
      ...RECIPES.slice(0, 5).map(
        (r) =>
          `\n* ${r.titleMr} (${r.titleEn}) - ${r.totalMins} mins\n  Night Prep: ${r.nightPrepMr}`
      ),
    ].join('\n');
  };

  const handleDownloadBooklet = (bookletId: string) => {
    const booklet = RECIPE_BOOKLETS.find((b) => b.id === bookletId) || RECIPE_BOOKLETS[0];
    const content = buildBookletText(bookletId);

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${booklet.id}-suvarn-sakhi-guide.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(
      language === 'mr'
        ? `"${booklet.titleMr}" गाईड डाऊनलोड होत आहे!`
        : `Downloading "${booklet.titleEn}"!`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeTab={activeTab}
        onSelectTab={handleNavigateTab}
        language={language}
        onChangeLanguage={setLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onSelectRecipe={(r) => handleOpenRecipe(r, false)}
        isDriveConnected={!needsAuth && Boolean(user)}
        onOpenDrive={() => setIsDriveOpen(true)}
      />

      <main className="w-full pt-32 flex-1">
        {activeTab === 'home' && (
          <HomeHub
            language={language}
            onChangeLanguage={setLanguage}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenRecipe={handleOpenRecipe}
            onNavigateTab={handleNavigateTab}
            onQuickFilterJump={handleQuickFilterJump}
            onDownloadBooklet={handleDownloadBooklet}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'quick-20-min-recipes' && (
          <QuickRecipesView
            mode="quick"
            language={language}
            activeFilter={quickFilter}
            onChangeFilter={setQuickFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenRecipe={handleOpenRecipe}
          />
        )}

        {activeTab === 'busy-mom-tiffin-box' && (
          <QuickRecipesView
            mode="tiffin"
            language={language}
            activeFilter={quickFilter}
            onChangeFilter={setQuickFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenRecipe={handleOpenRecipe}
          />
        )}

        {activeTab === 'weekly-meal-planner' && (
          <WeeklyPlannerView
            language={language}
            plan={weeklyPlan}
            onChangePlan={setWeeklyPlan}
            onOpenRecipe={handleOpenRecipe}
            onSavePlanToDrive={handleSaveWeeklyPlanToDrive}
            onOpenDrive={() => setIsDriveOpen(true)}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'traditional-masala-guides' && (
          <MasalaGuidesView language={language} onShowToast={showToast} />
        )}

        {activeTab === 'recipe-books-and-pdfs' && (
          <RecipeBooksView
            language={language}
            onDownloadBooklet={handleDownloadBooklet}
            onSaveBookletToDrive={handleSaveBookletToDrive}
          />
        )}
      </main>

      <Footer
        language={language}
        onNavigateTab={handleNavigateTab}
        onShowToast={showToast}
      />

      {/* Interactive Modals & Drawers */}
      <RecipeDetailModal
        recipe={selectedRecipe}
        initialCookMode={cookModeOnOpen}
        language={language}
        isSaved={selectedRecipe ? savedIds.includes(selectedRecipe.id) : false}
        onToggleSave={handleToggleSave}
        onSaveToDrive={handleSaveRecipeToDrive}
        onClose={() => setSelectedRecipe(null)}
        onShowToast={showToast}
      />

      <EmergencyMealModal
        isOpen={isEmergencyOpen}
        language={language}
        onClose={() => setIsEmergencyOpen(false)}
        onSelectRecipe={handleOpenRecipe}
      />

      <SavedDrawer
        isOpen={isSavedOpen}
        language={language}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onSelectRecipe={handleOpenRecipe}
        onClose={() => setIsSavedOpen(false)}
      />

      <GoogleDriveDrawer
        isOpen={isDriveOpen}
        language={language}
        user={user}
        needsAuth={needsAuth}
        isLoggingIn={isLoggingIn}
        onLogin={handleGoogleLogin}
        onLogout={handleGoogleLogout}
        onRequireConfirm={(req) => setConfirmRequest(req)}
        onShowToast={showToast}
        onClose={() => setIsDriveOpen(false)}
        onImportWeeklyPlanJson={handleImportWeeklyPlanJson}
      />

      <DriveConfirmModal
        request={confirmRequest}
        language={language}
        isBusy={isConfirmBusy}
        onCancel={() => {
          if (!isConfirmBusy) setConfirmRequest(null);
        }}
        onConfirm={() => {
          void executeConfirmedDriveAction();
        }}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[80] flex items-center gap-2.5 px-5 py-3 rounded-full bg-inverse-surface text-inverse-on-surface shadow-xl text-[13px] font-semibold"
        >
          <span className="material-symbols-outlined text-primary-fixed text-[18px]">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
