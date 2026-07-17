export const runtime = "nodejs";

function absolutize(base, maybeRelative) {
  if (!maybeRelative) return null;
  if (maybeRelative.startsWith("http")) return maybeRelative;
  return `${base}${maybeRelative}`;
}

export async function POST(req) {
  try {
    const { url } = await req.json();
    if (!url || !/tiktok\.com/i.test(url)) {
      return Response.json({ error: "Link không hợp lệ, cần là link TikTok." }, { status: 400 });
    }

    const api = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}&hd=1`;
    const res = await fetch(api, {
      headers: { "User-Agent": "Mozilla/5.0 (Deck/1.0)" },
      cache: "no-store",
    });

    if (!res.ok) {
      return Response.json({ error: "Không kết nối được tới dịch vụ giải mã link." }, { status: 502 });
    }

    const json = await res.json();
    if (json.code !== 0 || !json.data) {
      return Response.json({ error: json.msg || "Không đọc được video/ảnh từ link này." }, { status: 422 });
    }

    const d = json.data;
    const base = "https://www.tikwm.com";

    const payload = {
      id: d.id,
      title: d.title,
      author: d.author?.unique_id,
      cover: absolutize(base, d.cover || d.origin_cover),
      video: d.images && d.images.length ? null : absolutize(base, d.play || d.hdplay),
      audio: absolutize(base, d.music),
      images: d.images ? d.images.map((img) => absolutize(base, img)) : [],
    };

    if (!payload.video && !payload.audio && payload.images.length === 0) {
      return Response.json({ error: "Không tìm thấy nội dung để tải." }, { status: 422 });
    }

    return Response.json(payload);
  } catch (err) {
    return Response.json({ error: "Có lỗi xảy ra khi xử lý link." }, { status: 500 });
  }
}
