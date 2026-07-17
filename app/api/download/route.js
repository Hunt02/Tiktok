export const runtime = "nodejs";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const src = searchParams.get("url");
  const filename = searchParams.get("filename") || "download";

  if (!src) {
    return new Response("Thiếu tham số url", { status: 400 });
  }

  let allowed;
  try {
    allowed = new URL(src);
  } catch {
    return new Response("URL không hợp lệ", { status: 400 });
  }
  if (!/tikwm\.com|tiktokcdn|muscdn|tiktokv\.com/i.test(allowed.hostname)) {
    return new Response("Nguồn không được phép", { status: 403 });
  }

  const upstream = await fetch(src, {
    headers: { "User-Agent": "Mozilla/5.0 (Deck/1.0)" },
  });

  if (!upstream.ok || !upstream.body) {
    return new Response("Không tải được file gốc", { status: 502 });
  }

  const contentType = upstream.headers.get("content-type") || "application/octet-stream";

  return new Response(upstream.body, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
