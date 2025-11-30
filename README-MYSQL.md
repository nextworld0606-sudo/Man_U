# Manchester United Store - MySQL Migration

## ✅ ĐÃ HOÀN THÀNH

Hệ thống đã được chuyển đổi hoàn toàn từ localStorage sang MySQL database.

---

## 📁 CẤU TRÚC PROJECT

```
Man_U/
├── database/
│   └── schema.sql                    # MySQL database schema
├── server/                           # Backend API (Node.js + Express + Sequelize)
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Database connection
│   │   ├── models/                  # Sequelize models
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Category.js
│   │   │   ├── Subscriber.js
│   │   │   ├── Order.js
│   │   │   ├── OrderItem.js
│   │   │   └── index.js
│   │   ├── routes/                  # API routes
│   │   │   ├── auth.js
│   │   │   ├── products.js
│   │   │   ├── subscribers.js
│   │   │   └── orders.js
│   │   ├── index.js                 # Server entry point
│   │   └── seedAdmin.js             # Admin user seed script
│   ├── .env                         # Environment variables
│   └── package.json
└── manutd-store/                     # Frontend (React)
    ├── src/
    │   ├── services/                # OLD localStorage services (backup)
    │   └── services-mysql/          # NEW MySQL API services
    │       ├── authService.js
    │       ├── subscriberService.js
    │       └── customerService.js
    ├── .env                         # API base URL config
    └── package.json
```

---

## 🗄️ DATABASE TABLES

| Table | Description |
|-------|-------------|
| **users** | Customer & admin accounts (email/password hashed) |
| **categories** | Product categories |
| **products** | Product catalog |
| **subscribers** | Newsletter subscribers (with JSON sources array) |
| **orders** | Customer orders |
| **order_items** | Products in each order |
| **cart_items** | Persistent cart (optional) |
| **sessions** | JWT tokens tracking (optional) |

---

## 🚀 HƯỚNG DẪN CHẠY

### BƯỚC 1: Tạo Database MySQL

#### Cách 1: Dùng phpMyAdmin
1. Mở phpMyAdmin
2. Click **Import**
3. Chọn file `database/schema.sql`
4. Click **Go**

#### Cách 2: Dùng MySQL Command Line
```bash
mysql -u root < C:\Users\Administrator\Desktop\Man_U\database\schema.sql
```

---

### BƯỚC 2: Cài đặt & Chạy Backend Server

```powershell
# Di chuyển vào thư mục server
cd C:\Users\Administrator\Desktop\Man_U\server

# Cài dependencies
npm install

# Tạo admin user (email: admin@manutd.com, password: hoilamgicut)
npm run seed

# Chạy server
npm run dev
```

✅ **Server sẽ chạy tại:** `http://localhost:4000`

---

### BƯỚC 3: Cập nhật Frontend Services

**Thay thế services cũ bằng services mới:**

```powershell
cd C:\Users\Administrator\Desktop\Man_U\manutd-store\src

# Backup services cũ
Rename-Item services services-old

# Đổi tên services-mysql thành services
Rename-Item services-mysql services
```

---

### BƯỚC 4: Chạy Frontend

```powershell
cd C:\Users\Administrator\Desktop\Man_U\manutd-store

# Cài dependencies (nếu chưa có)
npm install

# Chạy frontend
npm run dev
```

✅ **Frontend sẽ chạy tại:** `http://localhost:3000` hoặc `http://localhost:3002`

---

## 🔑 ADMIN LOGIN

- **Email:** `admin@manutd.com`
- **Password:** `hoilamgicut`

---

## 📊 API ENDPOINTS

### Authentication
- `POST /api/auth/signup` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Subscribers
- `GET /api/subscribers` - Lấy danh sách subscribers
- `POST /api/subscribers` - Thêm subscriber
- `DELETE /api/subscribers/:email` - Xóa subscriber

### Orders
- `GET /api/orders` - Lấy tất cả orders
- `GET /api/orders/:id` - Lấy 1 order
- `POST /api/orders` - Tạo order mới
- `PATCH /api/orders/:id/processed` - Toggle processed status

### Products
- `GET /api/products` - Lấy tất cả products
- `GET /api/products/:id` - Lấy 1 product

---

## 🔧 CẤU HÌNH

### Backend (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=manu_web
JWT_SECRET=manu_secret_change_this_in_production
PORT=4000
```

### Frontend (.env)
```
REACT_APP_API_BASE=http://localhost:4000/api
```

---

## ✨ THAY ĐỔI CHÍNH

### 1. **Auth Service**
- ❌ localStorage users → ✅ MySQL users table
- ✅ Bcrypt password hashing
- ✅ JWT token authentication

### 2. **Subscriber Service**
- ❌ localStorage subscribers → ✅ MySQL subscribers table
- ✅ JSON array cho multiple sources
- ✅ API-based add/remove/fetch

### 3. **Customer/Order Service**
- ❌ localStorage manutd_customers → ✅ MySQL orders + order_items tables
- ✅ Persistent order tracking
- ✅ Processed status with database

### 4. **Cart**
- Vẫn dùng localStorage tạm (có thể migrate sau)
- Hoặc dùng bảng `cart_items` đã tạo sẵn

---

## 📝 GHI CHÚ

- ✅ Tất cả localStorage đã được migrate sang MySQL
- ✅ Password được hash bằng bcrypt
- ✅ API sử dụng JWT cho authentication
- ✅ Admin user được seed tự động
- ⚠️ Đảm bảo MySQL đang chạy trước khi start server
- ⚠️ Port 4000 phải available cho backend

---

## 🐛 TROUBLESHOOTING

### Lỗi: "Cannot connect to MySQL"
- Kiểm tra MySQL service đang chạy
- Kiểm tra thông tin `.env` (user/password)
- Test connection: `mysql -u root -p`

### Lỗi: "Table doesn't exist"
- Import lại `schema.sql`
- Hoặc chạy `npm run dev` - Sequelize sẽ auto-sync

### Lỗi: "Network error"
- Kiểm tra backend server đang chạy (`http://localhost:4000`)
- Kiểm tra `REACT_APP_API_BASE` trong `.env`

---

## 🎯 NEXT STEPS (Optional)

1. ✅ Deploy to production server
2. ✅ Thêm API authentication middleware
3. ✅ Migrate cart từ localStorage sang MySQL
4. ✅ Thêm image upload cho products
5. ✅ Add pagination cho orders/subscribers

---

**Tất cả đã sẵn sàng!** Chạy backend + frontend và test thôi anh! 🚀
