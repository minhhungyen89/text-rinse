# Text Rinse / Văn Bản Sạch

A tiny, free, offline text cleaner. Paste text copied from a webpage, PDF, or document, review the cleaned result, then copy or download it.

Một tiện ích miễn phí chạy ngoại tuyến để dọn văn bản sao chép từ trang web, PDF hoặc tài liệu. Dán văn bản, xem trước kết quả rồi sao chép hoặc tải xuống.

## Features / Tính năng

- Runs entirely in your browser. No server, account, analytics, or browser storage.
- English and Vietnamese interface.
- Normalize Unicode to NFC.
- Remove zero-width spaces, word joiners, byte-order marks, and soft hyphens.
- Convert non-breaking spaces to regular spaces.
- Trim line endings and optional repeated spaces.
- Copy the result or download a plain-text file.
- Preserves zero-width joiners and non-joiners used by emoji and some writing systems.

- Chạy hoàn toàn trong trình duyệt, không máy chủ, không tài khoản, không phân tích theo dõi và không lưu văn bản.
- Giao diện tiếng Việt và tiếng Anh.
- Chuẩn hóa Unicode NFC; bỏ một số ký tự định dạng vô hình.
- Có thể sao chép kết quả hoặc tải xuống tệp văn bản.

## Run it / Cách chạy

No build step or package installation is needed. Download or clone this repository, then open index.html in a modern browser. The cleaner itself works offline.

Không cần cài gói hay biên dịch. Tải hoặc clone repo, sau đó mở index.html bằng trình duyệt hiện đại. Phần làm sạch văn bản vẫn hoạt động khi ngoại tuyến.

Clipboard read permission varies by browser and by how the page is opened. If the Paste button is unavailable, focus the input box and use Ctrl+V. You can always copy the result manually from the output box.

## Privacy / Quyền riêng tư

All transformations run locally in the current page. The app does not send, upload, or save the text. You can verify this by reviewing app.js; it has no network requests or third-party dependencies.

Mọi thao tác đều chạy cục bộ trong trang hiện tại. Ứng dụng không gửi, tải lên hay lưu văn bản. Có thể kiểm tra app.js; ứng dụng không gọi mạng và không dùng thư viện bên thứ ba.

## Contributing / Đóng góp

Bug reports, accessibility improvements, translations, and small focused features are welcome. Please describe the problem and a reproducible example without including private text.

Hoan nghênh báo lỗi, cải thiện trợ năng, bản dịch và tính năng nhỏ, tập trung. Khi báo lỗi, hãy mô tả vấn đề và ví dụ có thể tái hiện; đừng đăng văn bản riêng tư.

## License

MIT. See LICENSE.
