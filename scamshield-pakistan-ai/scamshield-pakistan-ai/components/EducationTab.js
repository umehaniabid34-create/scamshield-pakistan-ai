import { t } from "../lib/i18n";
import { SCAM_CATEGORIES } from "../lib/scamTypes";

export default function EducationTab({ lang }) {
  const categories = SCAM_CATEGORIES.filter((c) => c.id !== "other");

  return (
    <div>
      <p className="text-sm text-mist-400 mb-6">{t(lang, "learnIntro")}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((c) => (
          <div key={c.id} className="rounded-2xl border border-ink-600 bg-ink-800/50 p-5">
            <h4 className="font-display font-semibold text-mist-100 mb-3">{c.label[lang]}</h4>
            <div className="text-xs uppercase tracking-wide text-mist-400 mb-2">{t(lang, "redFlagsLabel")}</div>
            <ul className="space-y-1.5">
              {c.redFlags[lang].map((flag, i) => (
                <li key={i} className="text-sm text-mist-300 flex gap-2">
                  <span className="text-danger">•</span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-safe/30 bg-safe/5 p-5">
        <h4 className="font-display font-semibold text-safe mb-2">{t(lang, "helplineTitle")}</h4>
        <p className="text-sm text-mist-200">{t(lang, "helplineBody")}</p>
      </div>
    </div>
  );
}
