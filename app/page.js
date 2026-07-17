"use client";

import { useState } from "react";

function downloadHref(url, filename) {
  return `/api/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Không đọc được link này.");
      setData(json);
    } catch (err) {
      setError(err.message || "Có lỗi xảy ra, thử lại nhé.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-deck grain flex flex-col items-center px-5 py-10">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 flex items-baseline justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-paper">
            DE<span className="text-amber">CK</span>
          </h1>
          <span className="font-mono text-[11px] text-paper/40 tracking-wider">
            NO WATERMARK · NO ADS
          </span>
        </div>

        {/* Cassette slot / input */}
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="rounded-2xl border border-line bg-panel p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
            <label className="font-mono text-[11px] text-amber/80 tracking-widest block mb-2">
              LINK TIKTOK
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.tiktok.com/@..."
                className="flex-1 bg-deck border border-line rounded-lg px-3 py-3 text-sm font-mono text-paper placeholder:text-paper/30 focus:border-amber outline-none"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
              />
              <button
                type="submit"
                disabled={loading}
                className="shrink-0 rounded-lg bg-amber text-deck font-display font-semibold text-sm px-4 py-3 disabled:opacity-50 active:scale-95 transition"
              >
                {loading ? "..." : "Nạp"}
              </button>
            </div>
          </div>
        </form>

        {/* Reels — loading state */}
        {loading && (
          <div className="flex items-center justify-center gap-6 py-10">
            <Reel />
            <div className="flex items-end gap-1 h-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="vu-bar w-1.5 bg-signal rounded-sm h-full origin-bottom"
                  style={{ animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </div>
            <Reel />
          </div>
        )}

        {error && (
          <p className="font-mono text-sm text-red-400 border border-red-900/50 bg-red-950/30 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {/* Result panel */}
        {data && !loading && (
          <div className="rounded-2xl border border-line bg-panel overflow-hidden">
            <div className="flex gap-3 p-4 border-b border-line">
              {data.cover && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.cover}
                  alt=""
                  className="w-16 h-20 object-cover rounded-lg border border-line shrink-0"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm text-paper leading-snug line-clamp-3">
                  {data.title || "Không có tiêu đề"}
                </p>
                {data.author && (
                  <p className="font-mono text-[11px] text-paper/40 mt-1">@{data.author}</p>
                )}
              </div>
            </div>

            <div className="p-3 flex flex-col gap-2">
              {data.video && (
                <DownloadRow
                  tag="VIDEO"
                  label="Tải video (không watermark)"
                  href={downloadHref(data.video, `${data.id || "tiktok"}.mp4`)}
                />
              )}
              {data.audio && (
                <DownloadRow
                  tag="AUDIO"
                  label="Tải nhạc nền (mp3)"
                  href={downloadHref(data.audio, `${data.id || "tiktok"}.mp3`)}
                />
              )}
              {data.images && data.images.length > 0 &&
                data.images.map((img, i) => (
                  <DownloadRow
                    key={i}
                    tag="PHOTO"
                    label={`Tải ảnh ${i + 1}/${data.images.length}`}
                    href={downloadHref(img, `${data.id || "tiktok"}_${i + 1}.jpg`)}
                  />
                ))}
            </div>
          </div>
        )}

        {!data && !loading && !error && (
          <p className="font-mono text-[11px] text-paper/30 text-center mt-8 leading-relaxed">
            Dán link video hoặc ảnh TikTok vào ô trên, bấm Nạp.
            <br />
            Hỗ trợ video, slideshow ảnh, và tách nhạc nền mp3.
          </p>
        )}
      </div>
    </main>
  );
}

function Reel() {
  return (
    <div className="reel w-9 h-9 rounded-full border-2 border-paper/20 relative">
      <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-amber" />
      <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-paper/30" />
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-paper/30" />
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-paper/30" />
      <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-paper/30" />
    </div>
  );
}

function DownloadRow({ tag, label, href }) {
  return (
    <a
      href={href}
      className="flex items-center justify-between rounded-lg border border-line bg-deck px-3 py-3 active:scale-[0.98] transition group"
    >
      <span className="flex items-center gap-3">
        <span className="font-mono text-[10px] text-amber border border-amberDim rounded px-1.5 py-0.5 tracking-wider">
          {tag}
        </span>
        <span className="text-sm text-paper">{label}</span>
      </span>
      <span className="text-signal font-mono text-xs">↓</span>
    </a>
  );
}
