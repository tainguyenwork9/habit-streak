# StreakUp - Ứng dụng Theo dõi Thói quen Kiên trì (Gamified Habit Tracker)

StreakUp là ứng dụng Web giúp bạn xây dựng và duy trì các thói quen hàng ngày một cách kiên trì thông qua cơ chế trò chơi hóa (gamification) như tích lũy điểm kinh nghiệm (XP), thăng cấp (level) và mở khóa các danh hiệu kiên trì. Dự án sử dụng mô hình Full-stack với giao diện hiện đại, bóng bẩy (glassmorphism) và dữ liệu được đồng bộ trực tiếp với MySQL.

---

## 🚀 Công Nghệ Sử Dụng (Tech Stack)

### Frontend
- **Core:** React 19, Vite
- **Styling:** Tailwind CSS (Vanilla CSS & utility-first)
- **Icons:** Lucide React, Google Material Symbols

### Backend
- **Core:** Node.js, Express
- **Database:** MySQL (sử dụng thư viện `mysql2` hỗ trợ Promise & Connection Pool)
- **Utilities:** `dotenv` (quản lý biến môi trường), `cors` (cho phép gọi chéo nguồn)

### Công cụ lập trình (Dev Tools)
- **Concurrently:** Hỗ trợ khởi chạy song song cả server frontend và backend bằng duy nhất một câu lệnh ở root.
- **Oxlint:** Bộ linter siêu nhanh để kiểm tra lỗi cú pháp và chuẩn hóa code JS/JSX.

---

## 📁 Cấu Trúc Thư Mục Dự Án

Dự án được tổ chức theo cấu trúc module hóa chuẩn công nghiệp:

```text
Roadto5K/
├── backend/                  # Mã nguồn server Node.js & Express
│   ├── src/
│   │   ├── config/           # Cấu hình kết nối cơ sở dữ liệu MySQL
│   │   ├── controllers/      # Hàm xử lý logic API nghiệp vụ
│   │   ├── routes/           # Định tuyến các endpoints API
│   │   └── app.js            # Thiết lập middleware Express
│   ├── .env.example          # File mẫu cấu hình biến môi trường kết nối DB
│   ├── database.sql          # Script khởi tạo cơ sở dữ liệu & bảng MySQL
│   ├── server.js             # File chạy khởi tạo Express server
│   └── package.json
├── src/                      # Mã nguồn ứng dụng React (Frontend)
│   ├── components/           # Các Component React dùng chung & các Tab view
│   ├── services/             # Quản lý API Client (gọi fetch API tập trung)
│   ├── utils/                # Các hàm phụ trợ và hằng số
│   ├── App.jsx               # Router & Layout chính của ứng dụng
│   ├── index.css             # Cấu hình Tailwind CSS & Custom Theme CSS
│   ├── main.jsx              # Điểm bắt đầu (Render React DOM)
│   └── vite-env.d.ts
├── index.html                # HTML entrypoint cho Vite
├── tailwind.config.js        # Cấu hình Tailwind CSS
├── vite.config.js            # Cấu hình Vite bundler
├── .gitignore                # Quản lý các file bỏ qua không commit lên git
└── README.md                 # Tài liệu hướng dẫn sử dụng dự án (đang xem)
```

---

## ⚙️ Hướng Dẫn Cài Đặt & Chạy Dự Án

### Yêu Cầu Hệ Thống
- Đã cài đặt **Node.js** (Khuyến nghị bản LTS mới nhất).
- Đã cài đặt **MySQL Server** và đang chạy cục bộ.

### Các Bước Cài Đặt

1. **Cài đặt các gói thư viện (dependencies) cho cả Frontend và Backend:**
   Chạy lệnh sau tại thư mục gốc của dự án:
   ```bash
   npm run install-all
   ```

2. **Khởi tạo Cơ sở dữ liệu MySQL:**
   - Đăng nhập vào trình quản lý MySQL (MySQL Workbench, phpMyAdmin, hoặc Terminal).
   - Chạy các lệnh SQL trong file [backend/database.sql](file:///e:/Roadto5K/backend/database.sql) để tạo cơ sở dữ liệu `streakup` cùng các bảng: `users`, `habits` và `habit_logs`.

3. **Cấu hình biến môi trường cho Backend:**
   - Vào thư mục `backend/`, copy file `.env.example` thành file `.env`:
     ```bash
     cp .env.example .env
     ```
   - Mở file `.env` vừa tạo và điền thông tin tài khoản MySQL của bạn:
     ```env
     PORT=5000
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=your_mysql_password
     DB_PORT=3306
     ```

4. **Khởi động dự án ở chế độ Development:**
   Chạy lệnh sau tại thư mục gốc của dự án:
   ```bash
   npm run dev
   ```
   *Lệnh này sẽ tự động khởi động server Backend tại cổng `5000` và client Frontend Vite tại cổng `3000`.*

5. **Truy cập ứng dụng:**
   Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Các Lệnh Scripts Trong Dự Án

Tại thư mục gốc, bạn có thể chạy các lệnh sau:
- `npm run install-all`: Cài đặt dependencies cho cả thư mục root và thư mục `backend`.
- `npm run dev`: Chạy đồng thời cả frontend dev server và backend API server.
- `npm run lint`: Chạy công cụ kiểm tra tĩnh oxlint để soát lỗi cú pháp nhanh chóng.
- `npm run build`: Tạo bản build production tối ưu cho frontend đặt tại thư mục `dist/`.
- `npm run preview`: Chạy thử bản build production cục bộ.
