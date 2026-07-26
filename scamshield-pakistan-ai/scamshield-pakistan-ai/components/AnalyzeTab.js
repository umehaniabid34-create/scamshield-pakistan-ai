"use client";

import { useRef, useState } from "react";
import { t } from "../lib/i18n";
import { getCategoryById } from "../lib/scamTypes";
import ScoreGauge from "./ScoreGauge";
import { addReport } from "../lib/storage";

function highlightFlags(text, flags) {
  if (!flags || flags.length === 0) return text;
  let parts = [{ text, flagged: false }];
  flags.forEach((flag) => {
    if (!flag) return;
    parts = parts.flatMap((part) => {
      if (part.flagged) return [part];
      const idx = part.text.toLowerCase().indexOf(flag.toLowerCase());
      if (idx === -1) return [part];
      return [
        { text: part.text.slice(0, idx), flagged: false },
        { text: part.text.slice(idx, idx + flag.length), flagged: true },
        { text: part.text.slice(idx + flag.length), flagged: false },
      ];
    });
  });
  return parts.map((p, i) =>
    p.flagged ? (
      <mark className="flag" key={i}>
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    )
  );
}

export default function AnalyzeTab({ lang }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null); // { base64, mediaType, previewUrl }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef(null);

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(t(lang, "imageTooBig"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.split(",")[1];
      setImage({ base64, mediaType: file.type, previewUrl: dataUrl });
      setError("");
    };
    reader.readAsDataURL(file);
  }

  async function handleAnalyze() {
    setError("");
    setResult(null);
    setSaved(false);
    if (!text.trim() && !image) {
      setError(t(lang, "errorEmpty"));
      return;
    }
    setLoading(true);
    try {
      const payload = image
        ? { mode: "image", imageBase64: image.base64, mediaType: image.mediaType }
        : { mode: "text", text };

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.error === "missing_api_key") {
          setError(t(lang, "errorApiKey"));
        } else {
          setError(t(lang, "errorGeneric"));
        }
        setLoading(false);
        return;
      }

      const data = await res.json();
      setResult(data.result);
    } catch {
      setError(t(lang, "errorGeneric"));
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setText("");
    setImage(null);
    setResult(null);
    setError("");
    setSaved(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSave() {
    if (!result) return;
    addReport({
      inputPreview: image ? "[screenshot]" : text.slice(0, 160),
      ...result,
    });
    setSaved(true);
  }

  const category = result ? getCategoryById(result.scam_type) : null;
  const verdictColor =
    result?.scam_score >= 70 ? "text-danger" : result?.scam_score >= 40 ? "text-warn" : "text-safe";

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-mist-300">{t(lang, "pasteLabel")}</label>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (image) setImage(null);
            }}
            placeholder={t(lang, "pastePlaceholder")}
            rows={7}
            className="mt-2 w-full resize-none rounded-xl border border-ink-600 bg-ink-800 p-4 text-sm text-mist-100 placeholder:text-mist-400/60 focus:border-safe/60"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-mist-400">
          <div className="h-px flex-1 bg-ink-600" />
          {t(lang, "orUpload")}
          <div className="h-px flex-1 bg-ink-600" />
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
            id="screenshot-upload"
          />
          <label
            htmlFor="screenshot-upload"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink-600 bg-ink-800/60 px-4 py-3 text-sm text-mist-300 hover:border-safe/50"
          >
            {image ? t(lang, "changeImage") : t(lang, "chooseImage")}
          </label>
          {image && (
            <img
              src={image.previewUrl}
              alt="screenshot preview"
              className="mt-3 max-h-56 w-full rounded-lg object-contain border border-ink-600"
            />
          )}
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <div className="flex gap-3">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="flex-1 rounded-xl bg-safe px-4 py-3 text-sm font-semibold text-ink-950 transition hover:bg-safe/90 disabled:opacity-60"
          >
            {loading ? t(lang, "analyzing") : t(lang, "analyzeBtn")}
          </button>
          <button
            onClick={handleClear}
            className="rounded-xl border border-ink-600 px-4 py-3 text-sm text-mist-300 hover:border-mist-400"
          >
            {t(lang, "clearBtn")}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-ink-600 bg-ink-800/60 p-6 shadow-card min-h-[320px] flex flex-col">
        <h3 className="font-display text-lg font-semibold text-mist-100 mb-2">{t(lang, "resultHeading")}</h3>
        {!result && !loading && (
          <div className="flex flex-1 items-center justify-center text-center text-sm text-mist-400">
            {lang === "ur"
              ? "Message ya screenshot check karo, result yahan nazar aayega."
              : "Check a message or screenshot — the result will appear here."}
          </div>
        )}
        {loading && (
          <div className="flex flex-1 items-center justify-center text-sm text-mist-400 animate-pulse">
            {t(lang, "analyzing")}
          </div>
        )}
        {result && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <ScoreGauge score={result.scam_score} verdictLabel={t(lang, `verdict.${result.verdict}`)} />
            </div>

            <div>
              <div className="text-xs uppercase tracking-wide text-mist-400">{t(lang, "scamType")}</div>
              <div className={`font-semibold ${verdictColor}`}>{category?.label[lang]}</div>
            </div>

            {!image && text && (
              <div>
                <div className="text-xs uppercase tracking-wide text-mist-400 mb-1">{t(lang, "flaggedPhrases")}</div>
                <p className="text-sm leading-relaxed text-mist-300 whitespace-pre-wrap">
                  {result.flagged_phrases?.length ? highlightFlags(text, result.flagged_phrases) : t(lang, "noFlagged")}
                </p>
              </div>
            )}

            <div>
              <div className="text-xs uppercase tracking-wide text-mist-400">{t(lang, "whyLabel")}</div>
              <p className="text-sm text-mist-200">{result.reasoning}</p>
            </div>

            <div>
              <div className="text-xs uppercase tracking-wide text-mist-400">{t(lang, "actionLabel")}</div>
              <p className="text-sm text-mist-200">{result.recommended_action}</p>
            </div>

            <button
              onClick={handleSave}
              disabled={saved}
              className="w-full rounded-xl border border-safe/50 px-4 py-2.5 text-sm font-medium text-safe hover:bg-safe/10 disabled:opacity-50"
            >
              {saved ? `✓ ${t(lang, "saved")}` : t(lang, "saveReport")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
