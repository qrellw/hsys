# Bản Production Vercel (`app/`) — An toàn API Key

Thư mục `app/` chứa bản web hoàn chỉnh build từ file gốc [`../index (3).html`](../index%20(3).html) (giữ nguyên 100% file gốc để `git pull` không bị xung đột) kèm Serverless Proxy [`api/gemini.js`](api/gemini.js) giúp **giấu toàn bộ API key trên server Vercel** và chạy được ngay trên mọi thiết bị không cần nhập mật khẩu hay nhập key.

## Kiến trúc bảo mật
- **Frontend (`app/index.html`)**: Hoàn toàn **không chứa bất kỳ API key nào**. Khi chạy trên Vercel (`http://` hoặc `https://`), trình duyệt gửi yêu cầu về cùng domain `POST /api/gemini`.
- **Backend (`app/api/gemini.js`)**: Đọc pool key từ biến môi trường bí mật `GEMINI_KEYS` trên Vercel, **khóa cứng 1 model duy nhất `gemini-3.8-flash`**, tự xoay vòng qua tất cả key và tự đổi key khác nếu gặp `429` hoặc lỗi key.
- **Chế độ mở trực tiếp file (`file://`)**: Nếu mở offline không qua Vercel, vẫn có thể dán key cá nhân vào mục **🤖 Cài đặt AI (Gemini)** (`localStorage`).

---

## Cách Deploy lên Vercel (2 cách)

### Cách 1: Deploy qua GitHub (tự động build lại khi push)
1. Đẩy thư mục `app/` (đã chạy `build.ps1`) lên GitHub — hoàn toàn an toàn vì không còn key nào trong code.
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → chọn repository `hsys_dttt`.
3. Ở mục **Root Directory**, bấm **Edit** và chọn **`app`**.
4. Mở mục **Environment Variables**, thêm biến:
   - **Name:** `GEMINI_KEYS`
   - **Value:** dán 10 API key của bạn, cách nhau bằng dấu phẩy `,` hoặc xuống dòng (không cần dấu ngoặc kép).
   - Áp dụng cho **Production, Preview, Development**.
5. Bấm **Deploy**. Xong! Mở link `https://<ten-project>.vercel.app` từ điện thoại hay máy khác đều dùng được ngay.

### Cách 2: Deploy thẳng từ máy bằng Vercel CLI (không cần đẩy `app/` lên GitHub)
Chạy trong thư mục `app/`:
```powershell
cd app
npx vercel
```
Sau đó thêm `GEMINI_KEYS` trên Vercel Dashboard (**Project → Settings → Environment Variables**) hoặc bằng CLI:
```powershell
npx vercel env add GEMINI_KEYS production
npx vercel --prod
```

---

## Đồng bộ sau khi `git pull`
Khi file gốc `index (3).html` ở thư mục cha có cập nhật mới từ Git:
1. Nhấp đúp `app/rebuild.bat` (hoặc chạy `powershell -NoProfile -ExecutionPolicy Bypass -File .\app\build.ps1`).
2. Deploy lại lên Vercel (push lên GitHub hoặc chạy `cd app; npx vercel --prod`).
