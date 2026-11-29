import { Language } from '../data/recipes';

export interface DriveConfirmRequest {
  title: string;
  description: string;
  itemName?: string;
  confirmLabel: string;
  isDestructive?: boolean;
  onConfirm: () => Promise<void> | void;
}

interface DriveConfirmModalProps {
  request: DriveConfirmRequest | null;
  language: Language;
  isBusy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DriveConfirmModal({
  request,
  language,
  isBusy,
  onCancel,
  onConfirm,
}: DriveConfirmModalProps) {
  if (!request) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-on-background/60 backdrop-blur-sm p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="drive-confirm-title"
    >
      <div className="w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 shadow-2xl border border-outline-variant/40 space-y-4">
        <div className="flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl shrink-0 ${
              request.isDestructive
                ? 'bg-secondary-fixed text-secondary'
                : 'bg-primary-fixed text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">
              {request.isDestructive ? 'delete_forever' : 'cloud_upload'}
            </span>
          </div>
          <div>
            <h3
              id="drive-confirm-title"
              className="font-headline text-[20px] font-bold text-on-surface leading-snug"
            >
              {request.title}
            </h3>
            <p className="text-[14px] text-on-surface-variant mt-1 leading-relaxed">
              {request.description}
            </p>
            {request.itemName && (
              <div className="mt-2.5 px-3 py-2 rounded-xl bg-surface-container-low text-[13px] font-semibold text-on-surface break-all">
                {request.itemName}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-surface-variant">
          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            className="px-4 py-2 rounded-full bg-surface-container text-on-surface text-[13px] font-semibold hover:bg-surface-container-high cursor-pointer disabled:opacity-50"
          >
            {language === 'mr' ? 'रद्द करा (Cancel)' : 'Cancel'}
          </button>
          <button
            type="button"
            disabled={isBusy}
            onClick={onConfirm}
            className={`px-5 py-2 rounded-full text-[13px] font-semibold shadow-sm cursor-pointer disabled:opacity-50 ${
              request.isDestructive
                ? 'bg-secondary text-on-secondary hover:bg-secondary-container'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            {isBusy ? (language === 'mr' ? 'प्रक्रिया सुरू...' : 'Working...') : request.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
