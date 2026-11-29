# NICKY CV — Public Developer Portfolio (`cvnicky.github.io`)

Website hồ sơ nhà phát triển game độc lập công khai dành cho **NICKY CV**, tối ưu sẵn cho **Google Search Indexing**, **Mục lục rõ ràng**, **Tìm kiếm công khai**, và **liên hệ nhà phát hành quốc tế**.

## 1. Cấu trúc thư mục

- `index.html` — Trang chính công khai với mục lục (`#toc`), tìm kiếm game nội bộ (`#portfolio`), dữ liệu có cấu trúc JSON-LD (`ProfilePage`, `Person`, `VideoGame`), Open Graph & Twitter Card.
- `styles.css` — Giao diện tối giản, tương phản cao, hỗ trợ desktop và mobile.
- `script.js` — Chuyển ngôn ngữ `EN / VI`, tìm kiếm & lọc game theo nền tảng (`CrazyGames`, `Playgama`, `Y8`, `VK Play`), sao chép nhanh Email / Telegram.
- `robots.txt` — Cho phép mọi công cụ tìm kiếm (`Allow: /`) và trỏ tới `sitemap.xml`.
- `sitemap.xml` — Sơ đồ trang để Google Search Console lập chỉ mục nhanh.
- `favicon.svg`, `og-card.svg`, `site.webmanifest`, `404.html`, `.nojekyll`.

## 2. Thông tin công khai đã cấu hình

- **Brand / Developer:** NICKY CV — Independent Game Developer (Vietnam)
- **Email:** `quanvanvi2004@gmail.com`
- **Telegram:** `@cvnicky` (`https://t.me/cvnicky`)
- **Portfolio Links:**
  - Dragon Fighters: Arena — https://www.crazygames.com/game/dragon-fighters-arena
  - Lacoria: Castle Defense — https://playgama.com/game/lacoria-castle-defense
  - Lacoria Castle Defense — https://www.y8.com/games/lacoria_castle_defense
  - SmashSite.io — https://playgama.com/game/smashsite-io
  - Ironblood — https://vkplay.ru/play/game/ironblood-50239

## 3. Cách đưa lên GitHub Pages (`cvnicky.github.io`)

1. Đăng nhập GitHub bằng tài khoản có username `cvnicky` (nếu dùng username khác, đổi `cvnicky.github.io` thành `<username>.github.io` trong `index.html`, `robots.txt`, `sitemap.xml` và `og-card.svg`).
2. Tạo repository **Public** tên chính xác là `cvnicky.github.io`.
3. Đưa toàn bộ các file trong thư mục `cvnicky.github.io/` này lên nhánh `main` của repository đó.
4. Vào **Settings → Pages** trên GitHub, chọn **Source: Deploy from a branch**, nhánh `main` / `/ (root)`.
5. Sau 1–3 phút, truy cập `https://cvnicky.github.io/`.

## 4. Đăng ký Google Search Console & lập chỉ mục công khai

1. Mở [Google Search Console](https://search.google.com/search-console/), chọn **Add property → URL prefix** và nhập `https://cvnicky.github.io/`.
2. Chọn phương thức xác minh **HTML tag**, lấy mã `google-site-verification`, bỏ chú thích dòng sau trong `<head>` của `index.html` và dán mã của bạn vào:
   ```html
   <meta name="google-site-verification" content="MA_XAC_MINH_CUA_BAN">
   ```
3. Push lại lên GitHub và bấm **Verify** trong Search Console.
4. Vào mục **Sitemaps**, gửi `sitemap.xml` (`https://cvnicky.github.io/sitemap.xml`).
5. Dùng **URL Inspection** nhập `https://cvnicky.github.io/` và bấm **Request Indexing**.
6. Sau vài ngày đến vài tuần, kiểm tra trên Google bằng:
   ```text
   site:cvnicky.github.io
   ```
