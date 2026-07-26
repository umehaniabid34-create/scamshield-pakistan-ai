import { t } from "../lib/i18n";

export default function Header({ lang, onToggleLang }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" className="shrink-0 mt-0.5">
          <path
            d="M20 3 L34 9 V19 C34 28 28 34.5 20 37 C12 34.5 6 28 6 19 V9 Z"
            fill="#161D2B"
            stroke="#2DD4A7"
            strokeWidth="1.5"
          />
          <path d="M13 20.5 L18 25.5 L27.5 14.5" fill="none" stroke="#2DD4A7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <h1 className="font-display text-xl font-bold text-mist-100 leading-tight">{t(lang, "appName")}</h1>
          <p className="text-sm text-mist-400 mt-0.5 max-w-md">{t(lang, "tagline")}</p>
        </div>
      </div>
      <button
        onClick={onToggleLang}
        className="shrink-0 rounded-full border border-ink-600 px-4 py-1.5 text-sm font-medium text-mist-200 hover:border-safe/50"
      >
        {t(lang, "langToggle")}
      </button>
    </header>
  );
}
