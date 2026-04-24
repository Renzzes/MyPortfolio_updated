import { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';

type SwUpdateEvent = CustomEvent<{ registration: ServiceWorkerRegistration }>;

const DISMISS_KEY = 'sw-update-dismissed-at';
const DISMISS_TTL_MS = 4 * 60 * 60 * 1000;

export default function SwUpdatePrompt() {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissedAtRaw = localStorage.getItem(DISMISS_KEY);
    const dismissedAt = dismissedAtRaw ? Number(dismissedAtRaw) : 0;
    const isDismissedRecently = Number.isFinite(dismissedAt) && Date.now() - dismissedAt < DISMISS_TTL_MS;

    const onUpdateAvailable = (event: Event) => {
      if (isDismissedRecently) return;
      const detail = (event as SwUpdateEvent).detail;
      if (!detail?.registration) return;
      setRegistration(detail.registration);
      setOpen(true);
    };

    window.addEventListener('sw-update-available', onUpdateAvailable as EventListener);
    return () => {
      window.removeEventListener('sw-update-available', onUpdateAvailable as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!registration) return;

    const onControllerChange = () => {
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    };
  }, [registration]);

  const closePrompt = () => {
    setOpen(false);
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
  };

  const refreshNow = () => {
    if (!registration?.waiting) return;
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  };

  if (!open || !registration) return null;

  return (
    <div className="fixed right-3 bottom-3 sm:right-5 sm:bottom-5 z-50 w-[min(92vw,22rem)] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-2xl p-3.5">
      <button
        type="button"
        onClick={closePrompt}
        aria-label="Dismiss update notice"
        className="absolute top-2 right-2 p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="pr-8">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          New version available
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Refresh is optional. You can continue using the current version and update any time.
        </p>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={refreshNow}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh now
        </button>
        <button
          type="button"
          onClick={closePrompt}
          className="inline-flex items-center justify-center px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Later
        </button>
      </div>
    </div>
  );
}
