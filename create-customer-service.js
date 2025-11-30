const fs = require('fs');
const path = require('path');

const customerServiceCode = `const API_BASE = import.meta.env.VITE_APP_API_BASE || 'http://localhost:4000/api'

export const CustomerStatus = {
  INFO_FILLED: 'info_filled',
  PAID: 'paid'
}

export const saveCustomerData = async (customerData, status = CustomerStatus.INFO_FILLED) => {
  try {
    const token = localStorage.getItem('token')
    const orderData = {
      customerName: customerData.name || 'Guest',
      customerEmail: customerData.email,
      customerPhone: customerData.phone || '',
      shippingAddress: customerData.address || '',
      shippingCity: customerData.city || '',
      shippingPostalCode: customerData.postalCode || '',
      paymentMethod: customerData.paymentMethod || 'cash',
      items: customerData.items || [],
      totalAmount: customerData.totalAmount || 0,
      status: status
    }
    const response = await fetch(\`\${API_BASE}/orders\`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': \`Bearer \${token}\` })
      },
      body: JSON.stringify(orderData)
    })
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Failed to create order' }))
      throw new Error(errorData.message || 'Failed to save customer data')
    }
    const data = await response.json()
    console.log('Order created:', data.order?.id)
    return { success: true, order: data.order }
  } catch (error) {
    console.error('Error saving customer data:', error)
    return { success: false, message: error.message }
  }
}

export const getAllCustomers = async () => {
  try {
    const token = localStorage.getItem('token')
    const response = await fetch(\`\${API_BASE}/orders\`, {
      headers: {
        ...(token && { 'Authorization': \`Bearer \${token}\` })
      }
    })
    if (!response.ok) {
      throw new Error('Failed to fetch customers')
    }
    const data = await response.json()
    console.log('Fetched orders:', data.orders?.length || 0, 'orders')
    return data.orders || []
  } catch (error) {
    console.error('Error fetching customers:', error)
    return []
  }
}

export const getCustomerStats = async () => {
  try {
    const customers = await getAllCustomers()
    return {
      total: customers.length,
      paid: customers.filter(c => c.status === CustomerStatus.PAID).length,
      pending: customers.filter(c => c.status === CustomerStatus.INFO_FILLED).length,
      totalRevenue: customers.filter(c => c.status === CustomerStatus.PAID).reduce((sum, c) => sum + (parseFloat(c.totalAmount) || 0), 0)
    }
  } catch (error) {
    console.error('Error getting customer stats:', error)
    return { total: 0, paid: 0, pending: 0, totalRevenue: 0 }
  }
}

export const downloadCustomersCSV = async (status) => {
  try {
    const customers = await getAllCustomers()
    const filtered = status ? customers.filter(c => c.status === status) : customers
    if (filtered.length === 0) {
      alert('No customers to export')
      return
    }
    const headers = ['Order ID', 'Name', 'Email', 'Phone', 'Address', 'City', 'Postal Code', 'Payment Method', 'Total Amount', 'Status', 'Created At']
    const rows = filtered.map(c => [
      c.id, c.customerName, c.customerEmail, c.customerPhone,
      c.shippingAddress, c.shippingCity, c.shippingPostalCode,
      c.paymentMethod, c.totalAmount, c.status,
      new Date(c.createdAt).toLocaleString()
    ])
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => \`"\${cell}"\`).join(','))
    ].join('\\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = \`customers_\${status || 'all'}_\${Date.now()}.csv\`
    link.click()
    console.log('CSV downloaded:', filtered.length, 'customers')
  } catch (error) {
    console.error('Error downloading CSV:', error)
    alert('Failed to download CSV')
  }
}
`;

const targetPath = 'C:\\\\Users\\\\Administrator\\\\Desktop\\\\Man_U\\\\manutd-store\\\\src\\\\services\\\\customerService.js';
fs.writeFileSync(targetPath, customerServiceCode, 'utf8');
console.log('✅ customerService.js created successfully at:', targetPath);
