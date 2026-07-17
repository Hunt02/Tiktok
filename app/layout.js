import "./globals.css";

export const metadata = {
  title: "Hung Tien — Tải TikTok không watermark",
  description: "Dán link TikTok, tải video, ảnh, mp3 gốc — không watermark, không quảng cáo.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0F14",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="font-display">{children}</body>
    </html>
  );
}
