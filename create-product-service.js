const fs = require('fs');
const path = require('path');

const productServiceCode = `const API_BASE = import.meta.env.VITE_APP_API_BASE || 'http://localhost:4000/api'

export const fetchProducts = async () => {
  try {
    const response = await fetch(\`\${API_BASE}/products\`)
    if (!response.ok) throw new Error('Failed to fetch products')
    const data = await response.json()
    console.log('Fetched products:', data.products?.length || 0)
    return data.products || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export const fetchProductById = async (id) => {
  try {
    const response = await fetch(\`\${API_BASE}/products/\${id}\`)
    if (!response.ok) throw new Error('Product not found')
    const data = await response.json()
    console.log('Fetched product:', data.product?.name)
    return data.product || null
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export const getSizesForProduct = (product) => {
  if (!product) return []
  const category = product.category?.toLowerCase() || ''
  if (category.includes('jersey') || category.includes('shirt')) {
    return ['S', 'M', 'L', 'XL', 'XXL']
  }
  if (category.includes('shoe') || category.includes('boot')) {
    return ['39', '40', '41', '42', '43', '44', '45']
  }
  return ['One Size']
}

export const getCategorySlug = (categoryName) => {
  if (!categoryName) return 'all'
  return categoryName.toLowerCase().replace(/\\s+/g, '-')
}
`;

const targetPath = 'C:\\\\Users\\\\Administrator\\\\Desktop\\\\Man_U\\\\manutd-store\\\\src\\\\services\\\\productService.js';
fs.writeFileSync(targetPath, productServiceCode, 'utf8');
console.log('✅ productService.js created');
