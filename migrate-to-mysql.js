// Migrate Script - Chuyển data từ localStorage sang MySQL
// Chạy script này trong browser console của trang web (F12)

const API_BASE = 'http://localhost:4000/api'

async function migrateLocalStorageToMySQL() {
  console.log('🚀 Bắt đầu migration từ localStorage → MySQL...')
  
  try {
    // 1. Migrate Subscribers
    console.log('\n📧 Migrating subscribers...')
    const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]')
    let subscriberCount = 0
    
    for (const sub of subscribers) {
      const sources = Array.isArray(sub.sources) ? sub.sources : [sub.source || 'unknown']
      
      for (const source of sources) {
        try {
          await fetch(`${API_BASE}/subscribers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: sub.email, source })
          })
          subscriberCount++
        } catch (error) {
          console.error(`Failed to migrate subscriber ${sub.email}:`, error)
        }
      }
    }
    console.log(`✅ Migrated ${subscriberCount} subscriber entries`)

    // 2. Migrate Users (excluding admin)
    console.log('\n👥 Migrating users...')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    let userCount = 0
    
    for (const user of users) {
      // Skip admin user (will be created by seed script)
      if (user.email === 'admin@manutd.com') continue
      
      try {
        // Note: Password in localStorage is plain text, will be hashed by backend
        await fetch(`${API_BASE}/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email,
            password: user.password, // Will be hashed by backend
            firstName: user.firstName || '',
            lastName: user.lastName || ''
          })
        })
        userCount++
      } catch (error) {
        console.error(`Failed to migrate user ${user.email}:`, error)
      }
    }
    console.log(`✅ Migrated ${userCount} users`)

    // 3. Migrate Orders (customers)
    console.log('\n📦 Migrating orders...')
    const customers = JSON.parse(localStorage.getItem('manutd_customers') || '[]')
    const customerCarts = JSON.parse(localStorage.getItem('customerCarts') || '{}')
    let orderCount = 0
    
    for (const customer of customers) {
      const cartItems = customerCarts[customer.id] || []
      
      // Transform cart items to order items format
      const items = cartItems.map(item => ({
        product_name: item.name,
        size: item.size,
        quantity: item.quantity,
        price: item.price
      }))
      
      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      
      try {
        await fetch(`${API_BASE}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            first_name: customer.firstName,
            last_name: customer.lastName,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            city: customer.city,
            postcode: customer.postcode,
            country: customer.country,
            status: customer.status,
            items,
            total
          })
        })
        orderCount++
      } catch (error) {
        console.error(`Failed to migrate order for ${customer.email}:`, error)
      }
    }
    console.log(`✅ Migrated ${orderCount} orders`)

    console.log('\n✨ Migration completed successfully!')
    console.log('\n📊 Summary:')
    console.log(`   - Subscribers: ${subscriberCount}`)
    console.log(`   - Users: ${userCount}`)
    console.log(`   - Orders: ${orderCount}`)
    console.log('\n⚠️  Bạn có thể xóa localStorage cũ nếu muốn:')
    console.log('   localStorage.clear()')
    
  } catch (error) {
    console.error('❌ Migration failed:', error)
  }
}

// Run migration
migrateLocalStorageToMySQL()
