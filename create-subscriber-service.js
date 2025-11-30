const fs = require('fs');
const path = require('path');

const subscriberServiceCode = `const API_BASE = import.meta.env.VITE_APP_API_BASE || 'http://localhost:4000/api'

export const addSubscriber = async (email, source = 'unknown') => {
  try {
    const response = await fetch(\`\${API_BASE}/subscribers\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source })
    })
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Network error' }))
      throw new Error(errorData.message || 'Failed to add subscriber')
    }
    const data = await response.json()
    console.log('Subscriber added:', data)
    return data
  } catch (error) {
    console.error('Error adding subscriber:', error)
    return { success: false, message: error.message || 'Network error' }
  }
}

export const getAllSubscribers = async () => {
  try {
    const response = await fetch(\`\${API_BASE}/subscribers\`)
    if (!response.ok) throw new Error('Failed to fetch subscribers')
    const data = await response.json()
    console.log('Fetched subscribers:', data.subscribers?.length || 0)
    return data.subscribers || []
  } catch (error) {
    console.error('Error fetching subscribers:', error)
    return []
  }
}

export const removeSubscriber = async (email) => {
  try {
    const response = await fetch(\`\${API_BASE}/subscribers/\${encodeURIComponent(email)}\`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to remove subscriber')
    const data = await response.json()
    console.log('Subscriber removed:', email)
    return data
  } catch (error) {
    console.error('Error removing subscriber:', error)
    return { success: false, message: error.message }
  }
}

export const getSubscriberStats = async () => {
  try {
    const subscribers = await getAllSubscribers()
    return {
      total: subscribers.length,
      bySource: subscribers.reduce((acc, sub) => {
        const sources = Array.isArray(sub.sources) ? sub.sources : JSON.parse(sub.sources || '[]')
        sources.forEach(source => {
          acc[source] = (acc[source] || 0) + 1
        })
        return acc
      }, {})
    }
  } catch (error) {
    console.error('Error getting subscriber stats:', error)
    return { total: 0, bySource: {} }
  }
}
`;

const targetPath = 'C:\\\\Users\\\\Administrator\\\\Desktop\\\\Man_U\\\\manutd-store\\\\src\\\\services\\\\subscriberService.js';
fs.writeFileSync(targetPath, subscriberServiceCode, 'utf8');
console.log('✅ subscriberService.js created');
