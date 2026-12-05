"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

type SaveFilePickerWindow = Window & {
  showSaveFilePicker?: (options: {
    suggestedName: string;
    types: { description: string; accept: Record<string, string[]> }[];
  }) => Promise<{
    createWritable: () => Promise<{
      write: (data: Blob) => Promise<void>;
      close: () => Promise<void>;
    }>;
  }>;
};

const supportedTypes = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

export default function PlanViewer({ planId }: { planId: string }) {
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileData, setFileData] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState("Fit-Pro-Program.pdf");
  const [mimeType, setMimeType] = useState("application/pdf");
  const [error, setError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let objectUrl = "";

    async function loadPlan() {
      try {
        const response = await fetch(`/api/plans/${encodeURIComponent(planId)}?view=1`, { cache: "no-store" });
        if (!response.ok) {
          const result = await response.json().catch(() => null);
          throw new Error(result?.error || "دریافت برنامه انجام نشد.");
        }
        const contentType = response.headers.get("Content-Type")?.split(";")[0].trim() || "";
        if (!supportedTypes.has(contentType)) throw new Error("نوع فایل برنامه پشتیبانی نمی‌شود.");
        const file = await response.blob();
        const encodedName = response.headers.get("Content-Disposition")?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
        let name = `Fit-Pro-Program.${contentType === "application/pdf" ? "pdf" : contentType === "image/jpeg" ? "jpg" : contentType.split("/")[1]}`;
        if (encodedName) {
          try { name = decodeURIComponent(encodedName); } catch { /* Keep the safe fallback filename. */ }
        }

        objectUrl = URL.createObjectURL(file);
        if (cancelled) {
          URL.revokeObjectURL(objectUrl);
          return;
        }
        setFileData(file);
        setFileName(name);
        setMimeType(contentType);
        setPreviewUrl(objectUrl);
      } catch (cause) {
        if (!cancelled) setError(cause instanceof Error ? cause.message : "بارگذاری برنامه انجام نشد.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadPlan();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [planId]);

  async function downloadPlan() {
    if (!previewUrl || !fileData) return;
    setDownloadError("");
    const pickerWindow = window as SaveFilePickerWindow;
    if (pickerWindow.showSaveFilePicker) {
      try {
        const accept: Record<string, string[]> = mimeType === "application/pdf"
          ? { "application/pdf": [".pdf"] }
          : mimeType === "image/jpeg"
            ? { "image/jpeg": [".jpg", ".jpeg"] }
            : mimeType === "image/png"
              ? { "image/png": [".png"] }
              : { "image/webp": [".webp"] };
        const handle = await pickerWindow.showSaveFilePicker({
          suggestedName: fileName,
          types: [{ description: mimeType === "application/pdf" ? "PDF" : "تصویر برنامه", accept }],
        });
        const writable = await handle.createWritable();
        await writable.write(fileData);
        await writable.close();
        return;
      } catch (cause) {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        // If the save picker is unavailable in an embedded browser, use a regular download.
      }
    }

    const link = document.createElement("a");
    link.href = previewUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  const isImage = mimeType.startsWith("image/");
  const displayName = fileName.replace(/\.(pdf|jpe?g|png|webp)$/i, "");

  return <main className="plan-viewer-page" dir="rtl">
    <div className="plan-viewer-toolbar">
      <Link className="btn light small" href="/dashboard">بازگشت به پنل</Link>
      <div className="plan-viewer-title"><span>Hamrah-Tan / برنامهٔ اختصاصی</span><h1>{displayName}</h1></div>
      <button className="btn small" type="button" onClick={downloadPlan} disabled={!previewUrl}>{isImage ? "دانلود تصویر" : "دانلود PDF"}</button>
    </div>
    {downloadError && <div className="plan-viewer-download-error" role="alert">ذخیرهٔ فایل انجام نشد: {downloadError}</div>}
    {error ? <section className="plan-viewer-message" role="alert"><b>برنامه باز نشد</b><p>{error}</p><Link className="btn small" href="/dashboard">بازگشت به پنل</Link></section> : loading ? <section className="plan-viewer-message" aria-live="polite">در حال بارگذاری برنامه…</section> : isImage ? <section className="plan-viewer-image-wrap"><Image className="plan-viewer-image" src={previewUrl} alt={displayName || "تصویر برنامهٔ تمرینی شما"} fill unoptimized sizes="(max-width: 600px) 100vw, 1480px" /></section> : <iframe className="plan-viewer-frame" src={previewUrl} title="برنامهٔ تمرینی شما" />}
  </main>;
}
