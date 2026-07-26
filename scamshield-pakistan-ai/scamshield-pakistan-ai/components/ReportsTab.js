"use client";

import { useEffect, useState } from "react";
import { t } from "../lib/i18n";
import { getCategoryById } from "../lib/scamTypes";
import { getReports, deleteReport } from "../lib/storage";

export default function ReportsTab({ lang }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    setReports(getReports());
  }, []);

  function handleDelete(id) {
    setReports(deleteReport(id));
  }

  return (
    <div>
      <p className="text-sm text-mist-400 mb-6">{t(lang, "reportsIntro")}</p>
      {reports.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-600 p-10 text-center text-sm text-mist-400">
          {t(lang, "reportsEmpty")}
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((r) => {
            const category = getCategoryById(r.scam_type);
            const color = r.scam_score >= 70 ? "text-danger" : r.scam_score >= 40 ? "text-warn" : "text-safe";
            return (
              <div
                key={r.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-ink-600 bg-ink-800/50 p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono font-bold ${color}`}>{r.scam_score}</span>
                    <span className="text-sm font-medium text-mist-100 truncate">{category.label[lang]}</span>
                  </div>
                  <p className="text-xs text-mist-400 truncate mt-1">{r.inputPreview}</p>
                  <p className="text-[11px] text-mist-400/70 mt-1">{new Date(r.savedAt).toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="shrink-0 rounded-lg border border-ink-600 px-3 py-1.5 text-xs text-mist-300 hover:border-danger hover:text-danger"
                >
                  {t(lang, "delete")}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
