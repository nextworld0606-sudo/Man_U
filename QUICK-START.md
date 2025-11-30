# 🚀 HƯỚNG DẪN CHẠY NHANH - MySQL Version

## ⚡ CHUẨN BỊ

1. ✅ Đảm bảo MySQL đang chạy (XAMPP / WAMP / MySQL Workbench)
2. ✅ Port 4000 available cho backend
3. ✅ Port 3000/3002 available cho frontend

---

## 📝 TỪNG BƯỚC

### 1️⃣ TẠO DATABASE

**Mở phpMyAdmin và chạy:**

**Step 1: Tạo cấu trúc database**
```sql
-- Copy toàn bộ nội dung file: database/schema.sql
-- Paste vào SQL tab và Execute
```

**Step 2: Thêm dữ liệu sản phẩm**
```sql
-- Copy toàn bộ nội dung file: database/seed-products.sql
-- Paste vào SQL tab và Execute
```

Hoặc dùng command line:
```powershell
mysql -u root < C:\Users\Administrator\Desktop\Man_U\database\schema.sql
mysql -u root manu_web < C:\Users\Administrator\Desktop\Man_U\database\seed-products.sql
```

✅ **Kiểm tra:** Vào phpMyAdmin → database `manu_web` → table `products` → should have 6 products

---

### 2️⃣ CÀI ĐẶT & CHẠY BACKEND

```powershell
# Vào thư mục server
cd C:\Users\Administrator\Desktop\Man_U\server

# Cài packages
npm install

# Tạo admin user
npm run seed

# Chạy server
npm run dev
```

**Kết quả:** Server chạy tại `http://localhost:4000` ✅

---

### 3️⃣ THAY SERVICES FRONTEND

```powershell
cd C:\Users\Administrator\Desktop\Man_U\manutd-store\src

# Backup services cũ
Rename-Item services services-old

# Dùng services mới
Rename-Item services-mysql services
```

---

### 4️⃣ CHẠY FRONTEND

```powershell
cd C:\Users\Administrator\Desktop\Man_U\manutd-store

# Cài packages (nếu chưa)
npm install

# Chạy dev server
npm run dev
```

**Kết quả:** Web chạy tại `http://localhost:3000` hoặc `3002` ✅

---

## 🔐 LOGIN ADMIN

- **URL:** `http://localhost:3000/admin`
- **Email:** `admin@manutd.com`
- **Password:** `hoilamgicut`

---

## 📦 MIGRATE DATA CŨ (Optional)

Nếu muốn giữ data cũ từ localStorage:

1. Mở website: `http://localhost:3000`
2. Mở Console (F12)
3. Chạy script:

```javascript
// Copy toàn bộ nội dung file: migrate-to-mysql.js
// Paste vào Console và Enter
```

---

## ✅ KIỂM TRA

- [ ] Backend chạy: `http://localhost:4000/api/health`
- [ ] Frontend chạy: `http://localhost:3000`
- [ ] Login admin thành công
- [ ] Tạo order mới → kiểm tra MySQL
- [ ] Subscribe email → kiểm tra MySQL

---

## 🐛 LỖI THƯỜNG GẶP

### "Cannot connect to database"
→ Kiểm tra MySQL đang chạy
→ Kiểm tra file `server/.env`

### "Network error"
→ Backend chưa chạy
→ Check `http://localhost:4000/api/health`

### "401 Unauthorized"
→ Token expired
→ Login lại

---

**DONE!** 🎉
