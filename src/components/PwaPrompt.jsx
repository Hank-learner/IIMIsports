import { useEffect, useState } from "react";

// Listens for the browser's install event and surfaces a custom
// "Install app" button so users can add the PWA to their device.

export default function PwaPrompt() {
  const [deferred, setDeferred] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault(); // stop the default mini-infobar
      setDeferred(e);
    };

    const onInstalled = () => setDeferred(null);

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!deferred || dismissed) return null;

  const install = async () => {
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  return (
    <div className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-brand p-4 text-white shadow-2xl ring-1 ring-white/10 sm:left-auto sm:right-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold text-brand">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">Install IIM Indore Sports</p>
        <p className="truncate text-xs text-white/60">
          Add to your home screen — works offline.
        </p>
      </div>

      <button
        onClick={install}
        className="rounded-md bg-gold px-3 py-1.5 text-sm font-bold text-brand transition hover:brightness-105"
      >
        Install
      </button>

      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="rounded-md p-1 text-white/60 transition hover:text-white"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}