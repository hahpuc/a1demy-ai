# A1demy AI · Web giới thiệu dịch vụ

Web giới thiệu dịch vụ AI cho doanh nghiệp của A1demy: đào tạo, tư vấn triển khai, xây công cụ AI, và trang con Private AI Hub (A1demy × FirstCom Digital).

- Trang chính: https://ongchuecom.github.io/a1demy-ai/
- Private AI Hub: https://ongchuecom.github.io/a1demy-ai/private-ai-hub/
- Trợ lý Hedgy: https://ongchuecom.github.io/a1demy-ai/hedgy/ (bản tĩnh của https://hedgy.fractal.vn/)

## Cấu trúc

```
index.html                    Trang chính
private-ai-hub/index.html     Trang Private AI Hub
hedgy/index.html              Trang Trợ lý Hedgy (menu "Trợ lý Hedgy" ở trang chính)
assets/
  css/a1demy.css              Biến màu, reset, chữ, nút, header, footer dùng chung cho trang chính và Private AI Hub
  css/home.css                CSS riêng trang chính (tương tự private-ai-hub.css, hedgy.css)
  js/home.js                  JS trang chính (tương tự private-ai-hub.js, hedgy.js), mỗi trang một file
  img/home/                   Ảnh trang chính: thư viện chương trình, ảnh chụp công cụ, mã QR, ảnh bìa video
  img/private-ai-hub/         Ảnh bìa video AI Engine (cũng là nền slide Private AI Hub ở trang chính)
  img/hedgy/                  Logo, mascot, ảnh, ảnh bìa video của Hedgy
  video/hero.mp4              Video nền slide đầu: trung tâm điều hành AI (1280px, không tiếng, ~6 MB)
  video/ai-engine.mp4         Video demo "Cỗ máy AI Engine" 3 phút, có tiếng (~4.7 MB)
  video/hedgy/                7 video demo của Hedgy (~44 MB)
scripts/check.py              Kiểm tra đường dẫn, ảnh base64, CSS/JS viết trong trang, alt ảnh
CLAUDE.md, .claude/           Hướng dẫn và quyền cho Claude Code
.nojekyll                     Tắt Jekyll của GitHub Pages
```

Không có bước build. HTML, CSS, JavaScript thuần, không framework, không thư viện ngoài. Font tải từ Google Fonts: Unbounded (tiêu đề), Be Vietnam Pro (chữ thường), JetBrains Mono (nhãn kỹ thuật). Quy ước code chi tiết: `CLAUDE.md`.

## Chạy thử và kiểm tra

```bash
python3 -m http.server 8765 --bind 127.0.0.1   # mở http://127.0.0.1:8765/
python3 scripts/check.py                         # phải ra 0 lỗi trước khi đưa lên web
```

## Đưa lên web

GitHub Pages đang chạy từ nhánh `gh-pages` (thư mục gốc). Nhánh `main` và `gh-pages` đang giống nhau.

```bash
git push origin main
git push origin main:gh-pages   # cập nhật web, khoảng 1 phút sau là thấy
```

Nếu muốn gọn hơn: vào Settings › Pages, đổi Source sang nhánh `main`, sau đó chỉ cần push `main`.

## Trang Hedgy

Nội dung chép từ site Hedgy trên hệ thống Hedgehog (https://hedgy.fractal.vn/, chỉnh ở app.fractal.vn › CMS). Sửa nội dung bên đó thì phải sửa tay ở đây; dữ liệu hội thoại và 7 tab video nằm trong mảng `SCENARIOS` và `CASES` của `assets/js/hedgy.js`.

Tạm bỏ khung chat "Hỏi thử" với chatbot Hedgy (bản gốc có). Muốn gắn lại: nhúng widget `https://app.fractal.vn/widgets/chat-widget.iife.js` với `data-mode="panel"`, và thêm `https://ongchuecom.github.io` vào bot Hedgy › tab Nhúng › Allowed origins, không thì bot từ chối (403 `origin_not_allowed`). `assets/img/hedgy/hedgy-wave.svg` để sẵn cho khung này.

## Hệ màu

Khai báo ở `:root` của `assets/css/a1demy.css` (Hedgy có bộ biến riêng trong `hedgy.css`). Tên biến còn giữ từ bản cũ (`--green`, `--orange`) nhưng giá trị đã đổi:

| Vai trò | Biến | Màu |
|---|---|---|
| Nền chính (ngà) | `--bg` | `#FAF9F5` |
| Nền xen kẽ (Aqua Splash nhạt) | `--soft` | `#EDF6F7` |
| Nền xen kẽ (be ấm) | `--soft2` | `#F5ECE4` |
| Chữ | `--ink` | `#141413` |
| Chữ phụ | `--muted` | `#5E5D59` |
| Màu chính, cam đất (nền nút, khối) | `--green` / `--orange` | `#D97757` / `#C96442` |
| Màu chính, chữ đậm | `--green-d` / `--orange-d` | `#B9552F` / `#A9472A` |
| Màu phụ Aqua Splash (Pantone 2027, 14-4812) | `--aqua` / `--aqua-soft` / `--aqua-pale` / `--aqua-line` | `#88CED8` / `#E3F3F5` / `#D7EFF2` / `#2A8C99` |
| Chữ trên nền Aqua | `--aqua-d` / `--aqua-dd` | `#16606A` / `#0F4F57` |

## Các phần của trang chính

1. Slider đầu trang, 7 slide: video trung tâm AI, Private AI Hub, Dropship 2027, AI Bootcamp, học tại Trung Quốc, đào tạo tại kho, workshop hằng tháng. Ảnh nền slide 3–7 dùng lại ảnh của phần Chương trình (cùng file trong `assets/img/home/`).
2. Dải chữ chạy.
3. AI vận hành: bảng "AI agent đang làm việc" là mô phỏng, nội dung lấy từ mảng `L` trong `assets/js/home.js`.
4. Dịch vụ (3 thẻ) và dải dẫn sang Private AI Hub.
5. Công cụ AI: sơ đồ 7 bộ phận, dữ liệu ở mảng `D` trong `assets/js/home.js`.
6. Dự án: bảng xếp hạng đội quảng cáo (mô phỏng, kèm 2 ảnh chụp thật đã ẩn tên) và biểu đồ dự báo nhập hàng (minh họa).
7. Nền tảng và đối tác: Fractal (mã QR tới showcase.fractal.vn), PrivOS, Beehexa.
8. Chương trình đào tạo: dải ảnh kéo ngang.
9. Về A1demy, chuyên gia, Vì sao chọn A1demy.
10. Đặt lịch tư vấn.

## Việc dev nên làm tiếp

- **Nối form đăng ký ở Private AI Hub.** Hiện bấm gửi chỉ mở email soạn sẵn tới firstcomdigital@gmail.com (cuối `assets/js/private-ai-hub.js`). Cần nối webhook n8n hoặc Telegram, hoặc Google Sheets, và giữ lại phần báo lỗi khi thiếu họ tên hoặc số điện thoại.
- **Tên miền riêng.** Nếu dùng ai.a1demy.vn hay tên miền tương tự: thêm file `CNAME` và trỏ DNS theo hướng dẫn GitHub Pages.
- **SEO và chia sẻ.** Thêm thẻ `og:image`, `og:title`, `og:description`, favicon, logo thật của A1demy (đầu trang đang dùng logo dựng bằng CSS).
- **Đo lường.** Gắn Google Analytics hoặc Meta Pixel nếu cần.
- **Nội dung chờ xác nhận:** ngày diễn ra sự kiện Dropship 2027; tên người trình diễn trong ảnh sự kiện; sự đồng ý của người xuất hiện trong ảnh sự kiện và ảnh kho.

## Lưu ý nội dung

- Các số trong bảng agent, bảng quảng cáo và biểu đồ dự báo là mô phỏng hoặc minh họa, trên trang đã ghi chú. Không thay bằng số thật của khách khi chưa được đồng ý.
- Ảnh chụp dashboard quảng cáo đã che tên nhân sự, tên đội, tên khách. Nếu thay ảnh mới, cũng phải che trước khi đưa lên.
- Kho đang để công khai, nên không commit khóa API, webhook bí mật hay dữ liệu khách vào đây.
