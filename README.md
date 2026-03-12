# LUMIÈRE — Landing page thời trang

Landing page giới thiệu bán quần áo, giao diện hiện đại. Tech: **Vite**, **React**, **TailwindCSS**, **pnpm**.

## Chạy local

```bash
pnpm install
pnpm dev
```

Mở [http://localhost:5173](http://localhost:5173).

## Build

```bash
pnpm build
pnpm preview   # xem bản build
```

## Deploy tự động (GitHub + Vercel)

1. **Đẩy source lên GitHub**
   - Tạo repo mới trên [github.com](https://github.com/new) (ví dụ: `demo-web`).
   - Trong thư mục project:
   ```bash
   git init
   git add .
   git commit -m "Initial: landing LUMIÈRE"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```

2. **Deploy bằng Vercel**
   - Vào [vercel.com](https://vercel.com) → **Add New** → **Project**.
   - **Import** repo GitHub vừa tạo.
   - Vercel tự nhận Vite; giữ **Build Command**: `pnpm run build`, **Output Directory**: `dist`.
   - Bấm **Deploy**. Mỗi lần push lên `main` sẽ tự deploy lại.

Đã cấu hình sẵn `vercel.json` (framework: vite, SPA rewrite).
