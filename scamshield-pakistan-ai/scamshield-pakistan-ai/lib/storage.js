// Reports are stored in the browser's localStorage. ScamShield has no
// account system and no server database - this keeps the app simple to
// deploy (only one env var needed) while still giving each user a real,
// persistent "My Reports" list and a live-updating Trends dashboard.
// See README for this design tradeoff.

const KEY = "scamshield_reports_v1";

export function getReports() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addReport(report) {
  const reports = getReports();
  const withId = {
    ...report,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
  };
  const updated = [withId, ...reports].slice(0, 200);
  window.localStorage.setItem(KEY, JSON.stringify(updated));
  return withId;
}

export function deleteReport(id) {
  const reports = getReports().filter((r) => r.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(reports));
  return reports;
}
