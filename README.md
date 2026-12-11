# Hello React – Khung dự án nhóm (Vite + React)

## Chạy dự án

Repo gồm 2 app React (npm workspaces): **client** (trang người dùng), **admin** (trang quản trị), và **server** (API nhỏ nối MySQL).

Lần đầu:
1. Bật **MySQL** trong XAMPP.
2. Tạo database: `/Applications/XAMPP/xamppfiles/bin/mysql -uroot < server/schema.sql` (hoặc dán `server/schema.sql` vào phpMyAdmin).
3. `cp server/.env.example server/.env` rồi sửa user/mật khẩu MySQL nếu khác.

```bash
npm install            # chạy 1 lần ở thư mục gốc, cài cho cả 3
npm run dev            # bật cả 3 cùng lúc (Ctrl + C để tắt hết)
npm run dev:client     # hoặc từng app: client http://localhost:5173
npm run dev:admin      #               admin  http://localhost:5174
npm run dev:server     #               API    http://localhost:3000/api/members
npm run build          # build cả 2 → client/dist, admin/dist
npm run build:client   # hoặc build riêng từng app
npm run lint           # kiểm tra code cả 2 app
```

Cài thư viện cho riêng 1 app: `npm install <tên-gói> -w client` (hoặc `-w admin`).

## 1. Cấu trúc thư mục

```
hello-react/
├── package.json          # Gốc: khai báo workspaces + scripts chạy từng app
├── package-lock.json     # 1 file khóa phiên bản chung cho cả repo
├── .oxlintrc.json        # Lint dùng chung
├── .gitignore
├── client/               # APP NGƯỜI DÙNG (deploy 1 link riêng)
│   ├── package.json      # Thư viện của client
│   ├── index.html
│   ├── vite.config.js    # cổng 5173
│   ├── public/
│   └── src/
│       ├── main.jsx      # Điểm khởi động: gắn <App /> vào #root
│       ├── App.jsx       # Ghép Header + trang + Footer
│       ├── index.css
│       ├── assets/       # Ảnh, icon import trong code
│       ├── components/   # Header, Footer, Clock...
│       ├── pages/        # Mỗi file = 1 trang
│       └── services/     # Gọi API
├── server/               # API: NƠI DUY NHẤT KẾT NỐI MYSQL
│   ├── server.js         # ⭐ kết nối DB (pool) + các API GET/POST/DELETE /api/members
│   ├── schema.sql        # tạo database + bảng members
│   ├── .env              # mật khẩu DB (không commit, đã có trong .gitignore)
│   └── .env.example      # mẫu .env cho cả nhóm
└── admin/                # APP QUẢN TRỊ (deploy 1 link riêng)
    ├── package.json
    ├── index.html        # có noindex: Google không index trang admin
    ├── vite.config.js    # cổng 5174
    ├── public/
    └── src/
        ├── main.jsx
        ├── App.jsx       # Layout Sidebar + trang đang chọn
        ├── index.css
        ├── components/   # Sidebar...
        ├── pages/        # Dashboard, Members...
        └── services/     # Gọi API
```

**Luồng chạy (mỗi app):** `index.html` → `src/main.jsx` → `<App />` → `components/` + `pages/` → (`pages` gọi `services/` lấy dữ liệu)

Quy tắc: `client/` và `admin/` **không import code của nhau**, và **không kết nối MySQL trực tiếp** (trình duyệt không làm được, và sẽ lộ mật khẩu DB). Hai app gọi `fetch('/api/...')` → Vite chuyển sang `server/` → server chạy SQL:

```mermaid
flowchart LR
  C[client :5173] -- fetch /api --> S[server :3000]
  A[admin :5174] -- fetch /api --> S
  S -- SQL --> D[(MySQL XAMPP)]
```

Thêm 1 chức năng mới (vd: bài viết) = thêm bảng trong `schema.sql` → thêm API trong `server.js` → thêm hàm trong `services/` → dùng trong `pages/`.

Quy ước: tên component viết hoa chữ đầu (`Header.jsx`), mỗi file một component, `export default`.

## 2. Virtual DOM

React không sửa trực tiếp trang web mỗi lần dữ liệu đổi. Nó giữ một bản sao nhẹ của giao diện trong bộ nhớ (Virtual DOM), so sánh bản cũ với bản mới rồi chỉ sửa đúng chỗ khác nhau trên DOM thật.

```mermaid
flowchart LR
  A[State thay đổi<br/>setNow] --> B[Render lại component<br/>→ Virtual DOM mới]
  B --> C{Diffing<br/>so với Virtual DOM cũ}
  C --> D[Tìm ra chỗ khác:<br/>chỉ text giờ]
  D --> E[Reconciliation<br/>cập nhật đúng node đó<br/>trên DOM thật]
```

**Thử ngay:** chạy `npm run dev`, mở DevTools (F12) → tab *Elements*. Trong khung đồng hồ ([client/src/components/Clock.jsx](client/src/components/Clock.jsx)) chỉ dòng giờ nhấp nháy mỗi giây, dòng "Đoạn này không đổi" thì không → đó là Virtual DOM chỉ cập nhật phần thay đổi.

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
| Root Directory / Base directory | `client` | `admin` |
| Build command | `npm run build` | `npm run build` |
| Output / Publish directory | `dist` | `dist` |

### Vercel
1. Vào https://vercel.com → *Sign up with GitHub*.
2. *Add New → Project* → chọn repo → *Root Directory* chọn `client` → *Deploy*.
3. Làm lại bước 2 với *Root Directory* = `admin` → được link admin riêng.

### Netlify
1. Vào https://netlify.com → đăng nhập bằng GitHub.
2. *Add new site → Import an existing project* → chọn repo.
3. Base directory: `client`, Build command: `npm run build`, Publish directory: `client/dist` → *Deploy*.
4. Tạo site thứ 2 với Base directory `admin`, Publish `admin/dist`.

### Build lỗi?
Mở tab *Deployments* (Vercel) / *Deploys* (Netlify) → xem *Build log*. Lỗi hay gặp:
- Sai hoa/thường tên file khi import (`./header.jsx` vs `Header.jsx`) — máy Windows/Mac chạy được nhưng server Linux báo lỗi.
- Quên commit file mới, hoặc thư viện chưa có trong `package.json`.
- Luôn chạy `npm run build` ở máy trước khi push.
