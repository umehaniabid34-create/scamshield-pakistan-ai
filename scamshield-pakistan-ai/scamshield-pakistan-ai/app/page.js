"use client";

import { useState } from "react";
import Header from "../components/Header";
import AnalyzeTab from "../components/AnalyzeTab";
import ReportsTab from "../components/ReportsTab";
import TrendsTab from "../components/TrendsTab";
import EducationTab from "../components/EducationTab";
import { t } from "../lib/i18n";

const TABS = [
  { id: "analyze", labelKey: "tabAnalyze" },
  { id: "reports", labelKey: "tabReports" },
  { id: "trends", labelKey: "tabTrends" },
  { id: "learn", labelKey: "tabLearn" },
];

export default function Home() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("analyze");

  return (
    <main className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <Header lang={lang} onToggleLang={() => setLang(lang === "en" ? "ur" : "en")} />

      <nav className="mt-8 flex gap-1 overflow-x-auto rounded-xl border border-ink-600 bg-ink-800/40 p-1 scrollbar-thin">
        {TABS.map((tb) => (
          <button
            key={tb.id}
            onClick={() => setTab(tb.id)}
            className={`flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === tb.id ? "bg-ink-700 text-safe" : "text-mist-400 hover:text-mist-200"
            }`}
          >
            {t(lang, tb.labelKey)}
          </button>
        ))}
      </nav>

      <section className="mt-8">
        {tab === "analyze" && <AnalyzeTab lang={lang} />}
        {tab === "reports" && <ReportsTab lang={lang} />}
        {tab === "trends" && <TrendsTab lang={lang} />}
        {tab === "learn" && <EducationTab lang={lang} />}
      </section>

      <footer className="mt-16 border-t border-ink-700 pt-6 text-xs text-mist-400/80 leading-relaxed">
        {t(lang, "footerNote")}
      </footer>
    </main>
  );
}
