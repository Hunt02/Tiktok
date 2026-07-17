# DECK — Tải TikTok không watermark

Web app tải video / ảnh (slideshow) / mp3 từ TikTok, không watermark, không quảng cáo.
Dùng Next.js (App Router), deploy free trên Vercel, chạy tốt trên điện thoại.

## Cách hoạt động

- `/api/resolve`: nhận link TikTok, gọi API công khai của **tikwm.com** (dịch vụ mở, không cần key)
  để lấy link video gốc không watermark, link nhạc nền, hoặc danh sách ảnh (nếu là bài đăng dạng ảnh).
- `/api/download`: proxy tải file về server rồi trả cho trình duyệt kèm header
  `Content-Disposition: attachment`, để điện thoại tải file thẳng xuống thay vì mở tab preview.

> Lưu ý: tikwm.com là dịch vụ bên thứ ba miễn phí, có thể thỉnh thoảng chậm hoặc đổi cấu trúc API.
> Nếu sau này họ đổi, chỉ cần sửa lại phần map dữ liệu trong `app/api/resolve/route.js`.

## Chạy thử ở máy

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Deploy lên Vercel (miễn phí)

**Cách 1 — qua GitHub (khuyên dùng):**
1. Tạo repo GitHub mới, push toàn bộ thư mục này lên.
2. Vào https://vercel.com → **Add New Project** → chọn repo vừa push.
3. Vercel tự nhận diện Next.js, không cần chỉnh gì thêm → bấm **Deploy**.
4. Sau ~1 phút có link dạng `https://ten-du-an.vercel.app`, mở trên điện thoại dùng như app luôn
   (có thể "Add to Home Screen" để dùng như app thật).

**Cách 2 — qua CLI (không cần GitHub):**
```bash
npm install -g vercel
vercel login
vercel --prod
```
Làm theo hướng dẫn trên terminal là xong.

## Cấu trúc project

```
app/
  layout.js            # layout gốc, font, meta
  page.js              # giao diện chính
  globals.css          # style + font
  api/resolve/route.js # gọi tikwm để lấy link gốc
  api/download/route.js# proxy tải file về máy
```

## Giới hạn cần biết

- Chỉ hoạt động với link TikTok công khai (không phải video private).
- Với video dài / server tikwm quá tải, lần tải đầu có thể chậm vài giây — bình thường.
- Chỉ nên dùng để tải nội dung bạn có quyền sử dụng.
