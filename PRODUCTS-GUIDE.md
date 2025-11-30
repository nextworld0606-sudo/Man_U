# 🎯 HƯỚNG DẪN SỬ DỤNG PRODUCTS TỪ MYSQL

## ✅ ĐÃ THÊM VÀO HỆ THỐNG

### 📦 Files đã tạo:

1. **`database/seed-products.sql`** - SQL script insert 6 sản phẩm vào MySQL
2. **`src/services-mysql/productService.js`** - Service fetch products từ API
3. **`src/context/CartContext-MySQL.jsx`** - CartContext version mới dùng MySQL

---

## 🗄️ SẢN PHẨM TRONG DATABASE

| ID | Tên Sản Phẩm | Giá | Category |
|----|--------------|-----|----------|
| 1 | Manchester United Home Jersey 2024/25 | $95 | Jerseys |
| 2 | Manchester United Away Jersey 2024/25 | $85 | Jerseys |
| 3 | Manchester United Third Jersey 2024/25 | $99 | Jerseys |
| 4 | Manchester United Goalkeeper Jersey 24/25 | $89 | Jerseys |
| 5 | Manchester United Training Jersey | $59 | Training |
| 6 | Manchester United Kids Home Jersey 24/25 | $65 | Kids |

**Đặc điểm:**
- ✅ Tất cả có hình ảnh thật từ CDN Manchester United
- ✅ Mô tả chi tiết (materials, fit, style)
- ✅ Multiple images cho mỗi sản phẩm (JSON array)
- ✅ Sizes đầy đủ
- ✅ Stock = 100 items mỗi sản phẩm

---

## 🚀 CÁCH SỬ DỤNG

### OPTION 1: Test Backend API trực tiếp

```powershell
# 1. Import products vào MySQL
# Mở phpMyAdmin → Import → chọn database/seed-products.sql

# 2. Start backend server
cd C:\Users\Administrator\Desktop\Man_U\server
npm install
npm run seed
npm run dev
```

**Test API:**
```powershell
# Lấy tất cả products
curl http://localhost:4000/api/products

# Lấy 1 product
curl http://localhost:4000/api/products/1
```

---

### OPTION 2: Sử dụng trong Frontend

#### Cách 1: Thay thế hoàn toàn (Recommended)

```powershell
cd C:\Users\Administrator\Desktop\Man_U\manutd-store\src

# Backup files cũ
Rename-Item api\products.js api\products-old.js
Rename-Item context\CartContext.jsx context\CartContext-old.jsx

# Copy files mới
Copy-Item services-mysql\productService.js api\products.js
Copy-Item context\CartContext-MySQL.jsx context\CartContext.jsx
```

#### Cách 2: Test song song (Safe)

Tạo file mới `src/api/products-mysql.js`:
```javascript
export { fetchProducts, fetchProductById, products } from '../services-mysql/productService'
```

Sau đó trong các component cần dùng:
```javascript
// Thay vì
import { products } from '../api/products'

// Dùng
import { products } from '../api/products-mysql'
```

---

### OPTION 3: Dùng Hook tùy chỉnh

Tạo file `src/hooks/useProducts.js`:
```javascript
import { useState, useEffect } from 'react'
import { fetchProducts } from '../services-mysql/productService'

export const useProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  return { products, loading, error }
}
```

Sử dụng trong component:
```javascript
import { useProducts } from '../hooks/useProducts'

function ProductGrid() {
  const { products, loading, error } = useProducts()
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div className={styles.grid}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

---

## 🔧 CẤU TRÚC DỮ LIỆU

### MySQL Table Structure:
```sql
products (
  id INT PRIMARY KEY,
  name VARCHAR(255),
  slug VARCHAR(255),
  description TEXT,
  price DECIMAL(10,2),
  image_url VARCHAR(1024),
  images JSON,  -- Array of image URLs
  category_id INT,
  stock INT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```

### Frontend Object Format:
```javascript
{
  id: "1",  // String
  name: "Manchester United Home Jersey 2024/25",
  price: 95,  // Number
  description: "Ice-cold Manchester United style...",
  images: [
    "https://mufc-live.cdn.scayle.cloud/images/...",
    "https://mufc-live.cdn.scayle.cloud/images/...",
    // ...
  ],
  image: "https://mufc-live.cdn.scayle.cloud/images/...",  // First image
  sizes: ["S", "M", "L", "XL", "XXL"],
  category: "jerseys"
}
```

---

## 📊 API ENDPOINTS

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Lấy tất cả sản phẩm |
| GET | `/api/products/:id` | Lấy 1 sản phẩm theo ID |

**Response Example:**
```json
[
  {
    "id": 1,
    "name": "Manchester United Home Jersey 2024/25",
    "slug": "man-utd-home-jersey-2024-25",
    "description": "Ice-cold Manchester United style...",
    "price": "95.00",
    "image_url": "https://mufc-live.cdn.scayle.cloud/...",
    "images": ["url1", "url2", "url3"],
    "category_id": 1,
    "stock": 100,
    "created_at": "2025-11-29T...",
    "updated_at": "2025-11-29T..."
  }
]
```

---

## ✨ TÍCH HỢP VỚI TRANG WEB

### 1. Home Page - Product Grid
```javascript
// src/pages/Home/Home.jsx
import { useProducts } from '../../hooks/useProducts'

const { products } = useProducts()

<ProductGrid products={products} />
```

### 2. Product Detail Page
```javascript
// src/pages/ProductDetail/ProductDetail.jsx
import { fetchProductById } from '../../services-mysql/productService'

const product = await fetchProductById(productId)
```

### 3. Cart Context
```javascript
// Đã tích hợp sẵn trong CartContext-MySQL.jsx
// Products sẽ tự động load khi app khởi động
```

### 4. Admin Page
```javascript
// Future: Thêm CRUD cho products
// POST /api/products - Tạo sản phẩm mới
// PUT /api/products/:id - Update sản phẩm
// DELETE /api/products/:id - Xóa sản phẩm
```

---

## 🎨 BENEFITS

✅ **Real-time updates** - Admin thay đổi DB → web update ngay  
✅ **Scalable** - Dễ thêm sản phẩm mới qua SQL  
✅ **Consistent** - Single source of truth  
✅ **SEO-friendly** - Server-side data  
✅ **Faster** - Cache được ở backend  

---

## 🐛 TROUBLESHOOTING

### Lỗi: Products array empty
→ Backend chưa chạy  
→ Check `http://localhost:4000/api/products`

### Lỗi: Images không hiển thị
→ JSON parse error  
→ Check `images` column format trong MySQL

### Lỗi: CORS error
→ Backend cần config CORS  
→ Đã config sẵn trong `server/src/index.js`

---

## 📝 NEXT STEPS

1. ✅ Import `database/seed-products.sql` vào MySQL
2. ✅ Start backend server
3. ✅ Test API endpoints
4. ✅ Thay services trong frontend
5. ✅ Test trang web → products load từ MySQL

**All ready!** 🚀
