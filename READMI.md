# HTML Form Encoding (Mã hóa form HTML)
## Tổng quan
Thuộc tính `enctype` xác định cách dữ liệu form được mã hóa trước khi gửi. Mặc định phương thức `GET` sẽ gửi dữ liệu trên query string, `POST` gửi trong body và tuỳ `enctype` mà body có cấu trúc khác nhau.

## Các kiểu enctype thường gặp

1. application/x-www-form-urlencoded (mặc định)
- Dùng cho form nhập liệu thông thường (login, search, profile, ...)
- Dữ liệu dạng `key=value&key2=value2` (kí tự đặc biệt được percent-encode)
- Không phù hợp để upload file

Ví dụ:
```html
<form method="POST" action="/submit" enctype="application/x-www-form-urlencoded">
  <input name="username" />
  <input name="age" />
  <button type="submit">Gửi</button>
</form>
```

2. multipart/form-data
- Dùng khi form có upload file (`<input type="file">`)
- Tách các field thành nhiều phần (multipart) để chứa dữ liệu nhị phân
- Bắt buộc khi gửi tệp

Ví dụ:
```html
<form method="POST" action="/upload" enctype="multipart/form-data">
  <input name="avatar" type="file" />
  <input name="username" />
  <button type="submit">Upload</button>
</form>
```

3. text/plain
- Gửi dữ liệu dưới dạng plain text, không phổ biến và không an toàn cho hầu hết ứng dụng
- Thường tránh dùng trong sản phẩm

## Xử lý phía server (ví dụ với Express)
- `application/x-www-form-urlencoded`: dùng middleware `express.urlencoded()` hoặc `body-parser`
- `multipart/form-data`: dùng thư viện như `multer` để xử lý file upload

Ví dụ nhanh (Express + multer):
```js
// npm install multer
const express = require('express');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const app = express();

app.use(express.urlencoded({ extended: true })); // cho urlencoded

app.post('/upload', upload.single('avatar'), (req, res) => {
  // req.body -> các field text
  // req.file -> thông tin file đã upload
  res.send('Đã nhận file: ' + (req.file && req.file.originalname));
});
```

## Lưu ý và khuyến nghị
- Luôn validate dữ liệu đầu vào ở server.
- Giới hạn kích thước file và kiểm tra loại file khi dùng multipart.
- Sử dụng HTTPS để tránh rò rỉ dữ liệu khi truyền.
- Với các form đơn giản không upload file, để mặc định `application/x-www-form-urlencoded`.
- Dùng `accept-charset` trên form nếu cần mã hóa ký tự cụ thể.

## Tài liệu tham khảo
- MDN: Form submission and enctype
- Express & Multer docs

## React life cycle
- Bởi vì react là một cái framework được build lên từ những cái component(tích hợp được jsx). Nên khi nói đến react life cycle là nói đến những cái stages mà cái component sẽ đi qua trong cái vòng đời của nó. 
- 3 stage chính:
+ Mount - initialization(set props, initial state) -> render -> componentDidmount(); -> Quá trình để insert component vào DOM.

+ Update - Khi có một change nào đó như là state, props thì nó sẽ update lại
+ Unmount - componentWillUnmount(); Khi mà component không được trùy cập nữa thì nó sẽ bị unmount
