# A1demy AI: web giới thiệu dịch vụ

Site tĩnh của A1demy (đào tạo, tư vấn, xây công cụ AI cho doanh nghiệp), chạy trên GitHub Pages:
https://ongchuecom.github.io/a1demy-ai/. HTML, CSS, JavaScript thuần, **không có bước build, không framework,
không thư viện ngoài** (chỉ Google Fonts). Nội dung tiếng Việt có dấu. Hệ màu, phần mô phỏng và ghi chú nội dung
nằm trong `README.md`.

## Cấu trúc

```
index.html                  Trang chính             → assets/css/a1demy.css + home.css, assets/js/home.js
private-ai-hub/index.html   Private AI Hub          → assets/css/a1demy.css + private-ai-hub.css, assets/js/private-ai-hub.js
hedgy/index.html            Trợ lý Hedgy            → assets/css/hedgy.css, assets/js/hedgy.js (thương hiệu riêng)
assets/css/a1demy.css       Biến màu, reset, chữ, nút, header, footer dùng chung cho 2 trang A1demy
assets/img/<trang>/         Ảnh theo trang (home, private-ai-hub, hedgy)
assets/video/               Video (hero.mp4, ai-engine.mp4, hedgy/*.mp4)
scripts/check.py            Kiểm tra đường dẫn, ảnh base64, CSS/JS viết trong trang, alt ảnh
```

Mỗi trang là `<thư-mục>/index.html` để đường dẫn đẹp (`/hedgy/`). **Không đổi đường dẫn của trang đã đưa lên**:
link đã được gửi đi nơi khác.

## Quy ước

- **Không viết CSS/JS vào trang.** Không có `<style>` hay `<script>` không có `src`. CSS của trang ở
  `assets/css/<trang>.css`, JS ở `assets/js/<trang>.js`; trang trong thư mục con trỏ tới bằng `../assets/…`.
- **CSS:** trang A1demy nạp `a1demy.css` trước rồi tới CSS của trang. Rule mà cả trang chính lẫn Hub cùng dùng
  thì đặt ở `a1demy.css`, rule riêng của một trang thì để trong file của trang đó. Màu lấy từ biến ở `:root` của
  `a1demy.css` (`--green` / `--orange` là hai sắc cam đất, tên giữ từ bản cũ; `--aqua*` là màu phụ). Không thêm
  `!important` để vá màu: sửa thẳng rule gốc. Hedgy là thương hiệu khác, có biến riêng trong `hedgy.css`, không
  nạp `a1demy.css`.
- **JS:** mỗi trang một file, bọc trong `(function(){ … })()`, không tạo biến toàn cục, không dùng `import`
  (để mở file trực tiếp vẫn chạy). Mọi hiệu ứng phải tôn trọng `prefers-reduced-motion` (biến `reduce` đầu file).
  Dữ liệu mô phỏng (mảng `L`, `D` ở trang chính, `SCENARIOS`, `CASES` ở Hedgy) nằm đầu từng khối.
- **Ảnh:** luôn là file trong `assets/img/<trang>/`, tên tiếng Anh kebab-case theo nội dung (`warehouse-packing.jpg`),
  không nhúng base64. Ảnh dưới màn hình đầu có `loading="lazy"`. Mọi `<img>` có `alt` (ảnh trang trí: `alt=""`).
  JPEG gốc đã nén kỹ, chuyển WebP gần như không nhẹ hơn: đừng nén lại.
- **Định dạng:** CSS/JS theo `.prettierrc` (`npx prettier@3 --write "assets/**/*.{css,js}"`). Không chạy Prettier
  cho HTML: nó đổi khoảng trắng giữa các phần tử inline và làm lệch giao diện.
- **Nội dung:** số liệu trong bảng agent, bảng quảng cáo, biểu đồ dự báo là mô phỏng, trên trang đã ghi chú; không
  thay bằng số thật của khách khi chưa được đồng ý. Ảnh chụp dashboard phải che tên trước khi đưa lên.
- **Repo công khai:** không commit khóa API, webhook bí mật, dữ liệu khách.

## Thêm một trang

1. `ten-trang/index.html`, chép `<head>` của trang gần nhất (font, `../assets/css/a1demy.css` nếu là trang A1demy).
2. `assets/css/ten-trang.css`, `assets/js/ten-trang.js`, ảnh vào `assets/img/ten-trang/`.
3. Thêm mục vào menu `.nav ul` của `index.html` nếu cần, và dòng vào bảng Cấu trúc ở trên + `README.md`.

## Kiểm tra trước khi báo xong

```bash
python3 scripts/check.py                          # phải 0 lỗi
python3 -m http.server 8765 --bind 127.0.0.1      # rồi mở http://127.0.0.1:8765/ (video cần server, không mở file://)
```

Xem trang đã sửa ở bề ngang 1280 px và 375 px: không tràn ngang, không lỗi trong console, không file 404.
Sửa CSS dùng chung thì xem cả trang chính lẫn Private AI Hub.

## Đưa lên web

GitHub Pages chạy từ nhánh `gh-pages` (thư mục gốc). Làm trên nhánh riêng, gộp vào `main`, rồi:

```bash
git push origin main
git push origin main:gh-pages   # khoảng 1 phút sau web cập nhật
```

Push lên `gh-pages` là đưa lên web ngay: luôn hỏi người dùng trước.
