"use client";

import { useEffect, useState } from "react";
import { t } from "../lib/i18n";
import { SCAM_CATEGORIES } from "../lib/scamTypes";
import { getReports } from "../lib/storage";

export default function TrendsTab({ lang }) {
  const [localCounts, setLocalCounts] = useState({});

  useEffect(() => {
    const reports = getReports();
    const counts = {};
    reports.forEach((r) => {
      counts[r.scam_type] = (counts[r.scam_type] || 0) + 1;
    });
    setLocalCounts(counts);
  }, []);

  const combined = SCAM_CATEGORIES.map((c) => ({
    ...c,
    total: c.seedCount + (localCounts[c.id] || 0),
    local: localCounts[c.id] || 0,
  })).sort((a, b) => b.total - a.total);

  const max = Math.max(...combined.map((c) => c.total));
  const totalLocal = Object.values(localCounts).reduce((a, b) => a + b, 0);

  return (
    <div>
      <p className="text-sm text-mist-400 mb-1">{t(lang, "trendsIntro")}</p>
      {totalLocal > 0 && (
        <p className="text-xs text-safe mb-6">
          +{totalLocal} {t(lang, "trendsLocalNote")}
        </p>
      )}
      {totalLocal === 0 && <div className="mb-6" />}
      <div className="space-y-4">
        {combined.map((c) => (
          <div key={c.id}>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-mist-200">{c.label[lang]}</span>
              <span className="font-mono text-mist-400">{c.total}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-ink-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-safe to-danger"
                style={{ width: `${(c.total / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
