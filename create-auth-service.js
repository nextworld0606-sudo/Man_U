const fs = require('fs');

const authServiceCode = `const API_BASE = import.meta.env.VITE_APP_API_BASE || 'http://localhost:4000/api'

export const login = async (email, password) => {
  try {
    const response = await fetch(\`\${API_BASE}/auth/login\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Login failed')
    }
    const data = await response.json()
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    console.log('Login successful:', data.user.email)
    return { success: true, user: data.user }
  } catch (error) {
    console.error('Login error:', error)
    return { success: false, message: error.message }
  }
}

export const signup = async (name, email, password) => {
  try {
    const response = await fetch(\`\${API_BASE}/auth/signup\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Signup failed')
    }
    const data = await response.json()
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    console.log('Signup successful:', data.user.email)
    return { success: true, user: data.user }
  } catch (error) {
    console.error('Signup error:', error)
    return { success: false, message: error.message }
  }
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  console.log('Logged out')
}

export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  } catch {
    return null
  }
}

export const getToken = () => {
  return localStorage.getItem('token')
}

export const isAuthenticated = () => {
  return !!getToken()
}

export const isAdmin = () => {
  const user = getCurrentUser()
  return user?.role === 'admin'
}

export const requireAuth = (navigate) => {
  if (!isAuthenticated()) {
    navigate('/login')
    return false
  }
  return true
}

export const requireAdmin = (navigate) => {
  if (!isAuthenticated()) {
    navigate('/login')
    return false
  }
  if (!isAdmin()) {
    navigate('/')
    return false
  }
  return true
}
`;

const targetPath = 'C:\\\\Users\\\\Administrator\\\\Desktop\\\\Man_U\\\\manutd-store\\\\src\\\\services\\\\authService.js';
fs.writeFileSync(targetPath, authServiceCode, 'utf8');
console.log('✅ authService.js created');
