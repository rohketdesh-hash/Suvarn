import { useState, useEffect, useCallback } from 'react';
import { User } from 'firebase/auth';
import { Language } from '../data/recipes';
import {
  DriveFile,
  listDriveFiles,
  downloadDriveTextFile,
  deleteDriveFile,
  createDriveTextFile,
} from '../services/googleDrive';
import { getAccessToken } from '../services/googleAuth';
import { GoogleSignInButton } from './GoogleSignInButton';
import { DriveConfirmRequest } from './DriveConfirmModal';

interface GoogleDriveDrawerProps {
  isOpen: boolean;
  language: Language;
  user: User | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  onLogin: () => Promise<boolean>;
  onLogout: () => Promise<void>;
  onRequireConfirm: (req: DriveConfirmRequest) => void;
  onShowToast: (msg: string) => void;
  onClose: () => void;
  onImportWeeklyPlanJson?: (jsonText: string) => boolean;
}

export function GoogleDriveDrawer({
  isOpen,
  language,
  user,
  needsAuth,
  isLoggingIn,
  onLogin,
  onLogout,
  onRequireConfirm,
  onShowToast,
  onClose,
  onImportWeeklyPlanJson,
}: GoogleDriveDrawerProps) {
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [driveSearch, setDriveSearch] = useState('');
  const [previewFile, setPreviewFile] = useState<{ file: DriveFile; content: string } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [showNewNoteForm, setShowNewNoteForm] = useState(false);

  const fetchFiles = useCallback(async (searchOverride?: string) => {
    const token = await getAccessToken();
    if (!token) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await listDriveFiles(token, {
        query: searchOverride !== undefined ? searchOverride : driveSearch,
        pageSize: 25,
      });
      setFiles(list);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to load Google Drive files.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  }, [driveSearch]);

  useEffect(() => {
    if (isOpen && !needsAuth) {
      fetchFiles();
    }
  }, [isOpen, needsAuth, fetchFiles]);

  if (!isOpen) return null;

  const handleOpenPreview = async (file: DriveFile) => {
    const token = await getAccessToken();
    if (!token) {
      onShowToast(language === 'mr' ? 'कृपया पुन्हा Google Sign-In करा.' : 'Please sign in with Google first.');
      return;
    }
    setPreviewLoading(true);
    try {
      const text = await downloadDriveTextFile(token, file.id, file.mimeType);
      setPreviewFile({ file, content: text });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Preview unavailable for this file type.';
      onShowToast(msg);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleRequestDelete = (file: DriveFile) => {
    onRequireConfirm({
      title: language === 'mr' ? 'Google Drive मधून फाइल हटवायची का?' : 'Delete File from Google Drive?',
      description:
        language === 'mr'
          ? 'ही फाइल तुमच्या Google Drive मधून कायमस्वरूपी हटवली जाईल. ही कृती पूर्ववत करता येणार नाही.'
          : 'This will permanently delete the selected file from your Google Drive. This action cannot be undone.',
      itemName: file.name,
      confirmLabel: language === 'mr' ? 'होय, फाइल हटवा' : 'Delete File',
      isDestructive: true,
      onConfirm: async () => {
        const token = await getAccessToken();
        if (!token) throw new Error('Please sign in with Google first.');
        await deleteDriveFile(token, file.id);
        setFiles((prev) => prev.filter((f) => f.id !== file.id));
        if (previewFile?.file.id === file.id) setPreviewFile(null);
        onShowToast(
          language === 'mr' ? `"${file.name}" हटवली आहे.` : `Deleted "${file.name}" from Drive.`
        );
      },
    });
  };

  const handleRequestCreateNote = () => {
    const cleanTitle = newNoteTitle.trim() || 'Suvarn-Sakhi-Kitchen-Note.txt';
    const finalName = cleanTitle.endsWith('.txt') ? cleanTitle : `${cleanTitle}.txt`;
    const content = newNoteContent.trim();
    if (!content) {
      onShowToast(language === 'mr' ? 'कृपया नोटमध्ये मजकूर लिहा.' : 'Please enter note content.');
      return;
    }

    onRequireConfirm({
      title: language === 'mr' ? 'Google Drive मध्ये नोट सेव्ह करायची का?' : 'Save Kitchen Note to Google Drive?',
      description:
        language === 'mr'
          ? 'ही नवीन किचन नोट तुमच्या Google Drive मध्ये सेव्ह केली जाईल.'
          : 'This will create a new text file in your Google Drive.',
      itemName: finalName,
      confirmLabel: language === 'mr' ? 'Drive मध्ये सेव्ह करा' : 'Save to Drive',
      onConfirm: async () => {
        const token = await getAccessToken();
        if (!token) throw new Error('Please sign in with Google first.');
        const created = await createDriveTextFile(token, finalName, content);
        setFiles((prev) => [created, ...prev]);
        setNewNoteTitle('');
        setNewNoteContent('');
        setShowNewNoteForm(false);
        onShowToast(
          language === 'mr' ? `"${created.name}" Drive मध्ये सेव्ह झाली!` : `Saved "${created.name}" to Google Drive!`
        );
      },
    });
  };

  const formatFileIcon = (mimeType: string) => {
    if (mimeType.includes('folder')) return 'folder';
    if (mimeType.includes('spreadsheet') || mimeType.includes('csv')) return 'table_view';
    if (mimeType.includes('document')) return 'description';
    if (mimeType.includes('json')) return 'data_object';
    if (mimeType.includes('image')) return 'image';
    return 'article';
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-background/50 backdrop-blur-sm">
      <div
        className="w-full max-w-xl bg-surface-container-lowest h-full shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drive-drawer-title"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-xl bg-primary-fixed text-primary shrink-0">
              <span className="material-symbols-outlined text-[24px]">add_to_drive</span>
            </div>
            <div className="min-w-0">
              <h2 id="drive-drawer-title" className="font-headline text-[20px] font-bold text-on-surface truncate">
                {language === 'mr' ? 'Google Drive किचन व्हॉल्ट' : 'Google Drive Kitchen Vault'}
              </h2>
              <p className="text-[12px] text-outline truncate">
                {user && !needsAuth
                  ? user.email || user.displayName || 'Connected to Google Drive'
                  : language === 'mr'
                  ? 'तुमच्या रेसिपीज व डबा चार्ट Drive मध्ये सुरक्षित ठेवा'
                  : 'Save & browse recipes, tiffin charts, and grocery lists'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Drive Vault"
            className="p-2 rounded-full bg-surface-container hover:bg-surface-container-high cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {needsAuth ? (
            <div className="p-8 rounded-2xl bg-surface-container-low text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[36px]">cloud_sync</span>
              </div>
              <h3 className="font-headline text-[22px] font-bold text-on-surface">
                {language === 'mr'
                  ? 'Google Drive कनेक्ट करा'
                  : 'Connect Your Google Drive'}
              </h3>
              <p className="text-[14px] text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                {language === 'mr'
                  ? 'तुमच्या आवडत्या रेसिपीज, ५ दिवसांचा डबा चार्ट आणि किराणा यादी थेट Google Drive मध्ये सेव्ह व उघडण्यासाठी साइन इन करा.'
                  : 'Sign in with Google to save recipe cards, sync your 5-day tiffin schedule, and browse your kitchen files.'}
              </p>
              <div className="pt-2 flex justify-center">
                <GoogleSignInButton
                  onClick={() => {
                    void onLogin();
                  }}
                  disabled={isLoggingIn}
                  label={isLoggingIn ? 'Connecting...' : 'Sign in with Google'}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Account & Quick Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-2.5 min-w-0">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Google User'}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-fixed shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[14px] shrink-0">
                      {(user?.displayName || user?.email || 'G')[0].toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-on-surface truncate">
                      {user?.displayName || 'Google Account'}
                    </p>
                    <p className="text-[11px] text-tertiary font-medium truncate">
                      {user?.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewNoteForm((s) => !s)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]">note_add</span>
                    <span>{language === 'mr' ? 'नवीन नोट' : 'New Note'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void onLogout();
                    }}
                    className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant text-[12px] font-semibold hover:bg-surface-container-high cursor-pointer whitespace-nowrap"
                  >
                    Sign out
                  </button>
                </div>
              </div>

              {/* New Kitchen Note Form */}
              {showNewNoteForm && (
                <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40 space-y-3">
                  <h4 className="font-headline text-[16px] font-bold text-on-surface">
                    {language === 'mr' ? 'Drive मध्ये नवीन किचन नोट तयार करा' : 'Create Kitchen Note in Drive'}
                  </h4>
                  <input
                    type="text"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    placeholder="File name (e.g., Sunday-Vatan-Prep.txt)"
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-lowest text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  />
                  <textarea
                    rows={4}
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    placeholder={
                      language === 'mr'
                        ? 'येथे तुमची रेसिपी किंवा किराणा यादी लिहा...'
                        : 'Write your recipe notes, masala tips, or grocery items...'
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-surface-container-lowest text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewNoteForm(false)}
                      className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold text-on-surface-variant hover:bg-surface-container cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleRequestCreateNote}
                      className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container cursor-pointer"
                    >
                      Save to Google Drive
                    </button>
                  </div>
                </div>
              )}

              {/* Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void fetchFiles(driveSearch);
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    search
                  </span>
                  <input
                    type="text"
                    value={driveSearch}
                    onChange={(e) => setDriveSearch(e.target.value)}
                    placeholder={
                      language === 'mr'
                        ? 'Google Drive मधील फाइल्स शोधा...'
                        : 'Search files in your Google Drive...'
                    }
                    className="w-full pl-9 pr-4 py-2 rounded-full bg-surface-container-low text-[13px] text-on-surface outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface text-[12px] font-semibold hover:bg-surface-container-highest cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDriveSearch('');
                    void fetchFiles('');
                  }}
                  aria-label="Refresh Drive files"
                  className="p-2 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">refresh</span>
                </button>
              </form>

              {/* Inline File Preview */}
              {previewFile && (
                <div className="p-4 rounded-2xl bg-surface-container-low border border-primary/25 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-primary uppercase">
                        Drive File Preview
                      </span>
                      <h4 className="font-semibold text-[15px] text-on-surface truncate">
                        {previewFile.file.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {onImportWeeklyPlanJson &&
                        previewFile.file.name.includes('Weekly-Tiffin-Plan') && (
                          <button
                            type="button"
                            onClick={() => {
                              const ok = onImportWeeklyPlanJson(previewFile.content);
                              if (ok) {
                                onShowToast(
                                  language === 'mr'
                                    ? 'Drive मधील आठवड्याचा डबा चार्ट लागू केला!'
                                    : 'Loaded weekly tiffin plan from Drive!'
                                );
                                onClose();
                              } else {
                                onShowToast('Could not parse weekly plan JSON.');
                              }
                            }}
                            className="px-3 py-1 rounded-full bg-tertiary text-on-tertiary text-[11px] font-semibold cursor-pointer"
                          >
                            Apply to Planner
                          </button>
                        )}
                      <button
                        type="button"
                        onClick={() => setPreviewFile(null)}
                        className="p-1.5 rounded-full hover:bg-surface-container cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                  </div>
                  <pre className="p-3 rounded-xl bg-surface-container-lowest text-[12px] text-on-surface-variant whitespace-pre-wrap max-h-56 overflow-y-auto font-mono">
                    {previewFile.content}
                  </pre>
                </div>
              )}

              {/* Error State */}
              {errorMsg && (
                <div className="p-4 rounded-2xl bg-error-container text-on-error-container text-[13px] flex items-center justify-between gap-2">
                  <span>{errorMsg}</span>
                  <button
                    type="button"
                    onClick={() => void fetchFiles()}
                    className="font-bold underline shrink-0 cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* File List */}
              {loading ? (
                <div className="py-10 text-center text-[14px] text-outline">
                  Loading files from Google Drive...
                </div>
              ) : files.length === 0 ? (
                <div className="py-10 text-center space-y-2 bg-surface-container-low rounded-2xl p-6">
                  <span className="material-symbols-outlined text-[36px] text-outline">
                    folder_open
                  </span>
                  <p className="text-[14px] font-semibold text-on-surface">
                    {language === 'mr' ? 'कोणत्याही फाइल्स आढळल्या नाहीत.' : 'No Drive files found.'}
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    Save any recipe card, weekly plan, or kitchen note to see it here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {files.map((file) => {
                    const canPreview =
                      file.mimeType.startsWith('text/') ||
                      file.mimeType === 'application/json' ||
                      file.mimeType === 'application/vnd.google-apps.document' ||
                      file.mimeType === 'application/vnd.google-apps.spreadsheet';
                    return (
                      <li
                        key={file.id}
                        className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors"
                      >
                        <div className="w-10 h-10 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[20px]">
                            {formatFileIcon(file.mimeType)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[14px] font-semibold text-on-surface truncate">
                            {file.name}
                          </p>
                          <p className="text-[11px] text-outline truncate tabular-nums">
                            {file.modifiedTime
                              ? `Updated ${new Date(file.modifiedTime).toLocaleDateString()}`
                              : file.mimeType}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {canPreview && (
                            <button
                              type="button"
                              disabled={previewLoading}
                              onClick={() => void handleOpenPreview(file)}
                              aria-label={`Preview ${file.name}`}
                              className="p-2 rounded-full text-primary hover:bg-primary-fixed/50 cursor-pointer"
                              title="Preview content"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                visibility
                              </span>
                            </button>
                          )}
                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${file.name} in Google Drive`}
                              className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high"
                              title="Open in Google Drive"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                open_in_new
                              </span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRequestDelete(file)}
                            aria-label={`Delete ${file.name}`}
                            className="p-2 rounded-full text-outline hover:text-secondary hover:bg-secondary-fixed/40 cursor-pointer"
                            title="Delete from Drive"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
