"use client";

import { useState, type FormEvent } from "react";
import { API_URL } from "@/lib/config";

type Status = "idle" | "loading" | "success" | "error";

function isValidUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function ShortenerForm() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [shortUrl, setShortUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidUrl(url)) {
      setStatus("error");
      setErrorMessage(
        "لطفاً یک آدرس معتبر وارد کنید (مثال: https://example.com)",
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    setCopied(false);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: url }),
      });

      if (!response.ok) {
        throw new Error();
      }

      const data: { shortUrl: string } = await response.json();
      setShortUrl(data.shortUrl);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "مشکلی در ساخت لینک کوتاه پیش آمد. لطفاً دوباره تلاش کنید.",
      );
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="url" className="sr-only">
          آدرس لینک
        </label>
        <input
          id="url"
          type="url"
          dir="ltr"
          required
          placeholder="https://example.com/path"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          className="w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-left text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-100 dark:focus:ring-slate-100/10"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
        >
          {status === "loading" ? "در حال کوتاه‌سازی..." : "کوتاه کن"}
        </button>
      </form>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600 dark:text-red-400">
          {errorMessage}
        </p>
      )}

      {status === "success" && shortUrl && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/60">
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="flex-1 truncate text-left text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            {shortUrl}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            {copied ? "کپی شد" : "کپی"}
          </button>
        </div>
      )}
    </div>
  );
}
