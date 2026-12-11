# Hello React – Khung dự án nhóm (Vite + React)

## Chạy dự án

Monorepo (npm workspaces) gồm 3 app + 1 package dùng chung:

| | Thư mục | Công nghệ | Cổng |
|---|---|---|---|
| Trang người dùng | `apps/client` | React + Vite | 5173 |
| Trang quản trị (cần đăng nhập) | `apps/admin` | React + Vite | 5174 |
| API | `apps/api` | Node.js + Express + MySQL | 3000 |
| Code dùng chung | `packages/shared` | JS thuần | — |

### Lần đầu cài đặt

```bash
npm install                                   # 1 lần ở thư mục gốc, cài cho tất cả
cp apps/api/.env.example apps/api/.env        # rồi điền user/mật khẩu MySQL + JWT_SECRET
npm run db:seed                               # tạo database, bảng và dữ liệu mẫu (bật MySQL trong XAMPP trước)
npm run create-user -- admin <mật-khẩu>       # tạo tài khoản đăng nhập admin (≥ 8 ký tự)
```

### Lệnh hằng ngày

```bash
npm run dev            # bật cả 3 (Ctrl + C để tắt hết)
npm run dev:client     # hoặc từng app
npm run dev:admin
npm run dev:api
npm run db:migrate     # chạy migration mới (sau khi pull code có file migrations/ mới)
npm run build          # build client + admin → apps/*/dist
npm run lint
```

Cài thư viện cho 1 app: `cd apps/<app> && npm install <tên-gói>`.

## 1. Cấu trúc thư mục

```
hello-react/
├── package.json              # workspaces + lệnh chạy chung
├── apps/
│   ├── client/src/
│   │   ├── main.jsx          # điểm khởi động
│   │   ├── app/App.jsx       # khung: Header + Footer + khai báo route
│   │   ├── features/         # ⭐ mỗi tính năng 1 thư mục: trang + hàm gọi API của nó
│   │   │   ├── home/         #    HomePage.jsx, Clock.jsx
│   │   │   ├── members/      #    MembersPage.jsx, memberApi.js
│   │   │   ├── about/
│   │   │   └── contact/      #    ContactPage.jsx, contactApi.js
│   │   ├── components/       # chỉ component DÙNG CHUNG nhiều trang: Header, Footer
│   │   └── assets/
│   ├── admin/src/
│   │   ├── main.jsx          # bọc App trong AuthProvider
│   │   ├── app/              # App.jsx (route), AdminLayout.jsx (sidebar + chặn chưa đăng nhập)
│   │   ├── features/
│   │   │   ├── auth/         #    LoginPage, AuthProvider, useAuth, authApi
│   │   │   ├── dashboard/
│   │   │   ├── members/
│   │   │   └── contacts/
│   │   ├── components/       # Sidebar
│   │   └── lib/api.js        # gọi API; hết phiên (401) → về trang đăng nhập
│   └── api/
│       ├── .env              # mật khẩu DB + JWT_SECRET (KHÔNG commit)
│       ├── src/
│       │   ├── server.js     # mở cổng
│       │   ├── app.js        # cấu hình Express, gắn routes + bắt lỗi
│       │   ├── config/       # env.js (đọc .env), ⭐ db.js (KẾT NỐI MYSQL)
│       │   ├── routes/       # URL → controller, gắn requireAuth cho API cần đăng nhập
│       │   ├── controllers/  # nhận request → gọi validator + service → trả response
│       │   ├── services/     # nghiệp vụ (đăng nhập, "không tìm thấy thì báo 404"...)
│       │   ├── repositories/ # CHỈ chứa câu SQL
│       │   ├── validators/   # kiểm tra dữ liệu gửi lên
│       │   ├── middlewares/  # requireAuth, rateLimit (chống dò mật khẩu/spam), errorHandler
│       │   └── utils/        # HttpError, băm mật khẩu
│       ├── migrations/       # 001_..., 002_... thay đổi bảng theo thứ tự
│       ├── seeds/            # dữ liệu mẫu
│       └── scripts/          # migrate.js, createUser.js
└── packages/shared/src/      # dùng chung 3 app: request() gọi API, LIMITS (độ dài tối đa các ô)
```

### Luồng 1 request

```mermaid
flowchart LR
  P[features/.../XxxPage.jsx] --> F[xxxApi.js<br/>fetch /api/...] -- Vite proxy --> R[routes]
  R --> M[middlewares<br/>requireAuth] --> C[controllers] --> V[validators]
  C --> S[services] --> Re[repositories<br/>SQL] --> D[(MySQL<br/>config/db.js)]
```

### Đăng nhập admin

- Mật khẩu băm bằng `scrypt`, DB chỉ lưu `salt:hash`.
- Đăng nhập đúng → server ký **JWT** và lưu vào **cookie httpOnly** (JS trên trang không đọc được → chống XSS lấy trộm; `sameSite: strict` → chống CSRF).
- API công khai: `GET /api/members`, `POST /api/contacts`. Còn lại cần đăng nhập.
- Đăng nhập: tối đa 10 lần / 15 phút / IP. Gửi liên hệ: 5 lần / 10 phút / IP.

### API

| Method | URL | Cần đăng nhập |
|---|---|---|
| POST | `/api/auth/login` · `/api/auth/logout` | — |
| GET | `/api/auth/me` | ✓ |
| GET | `/api/members` | — |
| POST · DELETE | `/api/members` · `/api/members/:id` | ✓ |
| POST | `/api/contacts` | — |
| GET · DELETE | `/api/contacts` · `/api/contacts/count` · `/api/contacts/:id` | ✓ |

### Quy tắc

- Các app **không import code của nhau**. Code dùng chung → `packages/shared`.
- React **không kết nối MySQL**. Chỉ `apps/api/src/repositories` viết SQL.
- Đổi cấu trúc bảng = **thêm** file `migrations/00X_...sql` mới, không sửa file cũ đã chạy.
- Tên component viết hoa (`MembersPage.jsx`), mỗi file một component, `export default`.

### Thêm 1 tính năng mới (vd: bài viết)

1. `apps/api/migrations/004_create_posts.sql` → `npm run db:migrate`
2. API: `repositories/postRepository.js` → `services/postService.js` → `validators/postValidator.js` → `controllers/postController.js` → `routes/postRoutes.js` → gắn vào `routes/index.js`
3. Giao diện: `apps/admin/src/features/posts/` (`PostsPage.jsx` + `postApi.js`) → thêm `<Route>` trong `app/App.jsx` + mục trong `Sidebar.jsx`

## 2. Virtual DOM

React không sửa trực tiếp trang web mỗi lần dữ liệu đổi. Nó giữ một bản sao nhẹ của giao diện trong bộ nhớ (Virtual DOM), so sánh bản cũ với bản mới rồi chỉ sửa đúng chỗ khác nhau trên DOM thật.

```mermaid
flowchart LR
  A[State thay đổi<br/>setNow] --> B[Render lại component<br/>→ Virtual DOM mới]
  B --> C{Diffing<br/>so với Virtual DOM cũ}
  C --> D[Tìm ra chỗ khác:<br/>chỉ text giờ]
  D --> E[Reconciliation<br/>cập nhật đúng node đó<br/>trên DOM thật]
```

**Thử ngay:** chạy `npm run dev`, mở DevTools (F12) → tab *Elements*. Trong khung đồng hồ ([apps/client/src/features/home/Clock.jsx](apps/client/src/features/home/Clock.jsx)) chỉ dòng giờ nhấp nháy mỗi giây, dòng "Đoạn này không đổi" thì không → đó là Virtual DOM chỉ cập nhật phần thay đổi.

## 3. Đưa lên GitHub (làm việc nhóm)

Trưởng nhóm tạo repo trên GitHub, rồi:

```bash
git init
git add .
git commit -m "Khởi tạo dự án React"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

Mỗi thành viên:

```bash
git clone https://github.com/<tai-khoan>/<ten-repo>.git
cd <ten-repo> && npm install
git checkout -b feature/<ten-ban>      # nhánh cá nhân
# ... sửa code ...
git add . && git commit -m "Thêm component Header"
git push -u origin feature/<ten-ban>   # rồi tạo Pull Request vào main
```

## 4. Deploy miễn phí (Vercel / Netlify)

**Build** = `npm run build` biến code React thành HTML/CSS/JS thuần trong `dist/`.
**Deploy** = đưa `dist/` lên máy chủ để có link công khai.
Khi liên kết GitHub repo: mỗi lần `git push` lên `main` → Vercel/Netlify tự build lại → link demo tự cập nhật. Push nhánh khác → có link *Preview* riêng để kiểm thử.

```mermaid
flowchart LR
  A[git push] --> B[GitHub repo] --> C[Vercel/Netlify<br/>npm run build] --> D[dist/] --> E[Link live<br/>xxx.vercel.app]
```

Client và admin là **2 project riêng** trên Vercel/Netlify, cùng trỏ vào 1 repo, chỉ khác thư mục gốc:

| | Client | Admin |
|---|---|---|
| Root Directory / Base directory | `apps/client` | `apps/admin` |
| Build command | `npm run build` | `npm run build` |
| Output / Publish directory | `dist` | `dist` |

### Vercel
1. Vào https://vercel.com → *Sign up with GitHub*.
2. *Add New → Project* → chọn repo → *Root Directory* chọn `apps/client` → *Deploy*.
3. Làm lại bước 2 với *Root Directory* = `apps/admin` → được link admin riêng.

### Netlify
1. Vào https://netlify.com → đăng nhập bằng GitHub.
2. *Add new site → Import an existing project* → chọn repo.
3. Base directory: `apps/client`, Build command: `npm run build`, Publish directory: `apps/client/dist` → *Deploy*.
4. Tạo site thứ 2 với Base directory `apps/admin`, Publish `apps/admin/dist`.

### Build lỗi?
Mở tab *Deployments* (Vercel) / *Deploys* (Netlify) → xem *Build log*. Lỗi hay gặp:
- Sai hoa/thường tên file khi import (`./header.jsx` vs `Header.jsx`) — máy Windows/Mac chạy được nhưng server Linux báo lỗi.
- Quên commit file mới, hoặc thư viện chưa có trong `package.json`.
- Luôn chạy `npm run build` ở máy trước khi push.
