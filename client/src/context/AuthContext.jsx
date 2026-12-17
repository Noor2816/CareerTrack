import { createContext, useState, useContext, useEffect, useCallback } from 'react'

const API_BASE = 'http://localhost:5000'

const AuthContext = createContext(null)

const STORAGE_TOKEN = 'careerTrackToken'
const STORAGE_USER = 'careerTrackUser'

function readStoredAuth() {
  try {
    const token = localStorage.getItem(STORAGE_TOKEN)
    const user = JSON.parse(localStorage.getItem(STORAGE_USER))
    if (token && user) {
      return { token, user }
    }
  } catch (err) {
    // ignore corrupted storage
  }
  return null
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const stored = readStoredAuth()
    return stored ? stored.token : null
  })
  const [user, setUser] = useState(() => {
    const stored = readStoredAuth()
    return stored ? stored.user : null
  })
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => token !== null
  )

  // Restore from localStorage on mount (handles refresh)
  useEffect(() => {
    if (!token) {
      const stored = readStoredAuth()
      if (stored) {
        setToken(stored.token)
        setUser(stored.user)
        setIsAuthenticated(true)
      }
    }
  }, [])

  const persistAuth = (newToken, newUser) => {
    setToken(newToken)
    setUser(newUser)
    setIsAuthenticated(true)
    localStorage.setItem(STORAGE_TOKEN, newToken)
    localStorage.setItem(STORAGE_USER, JSON.stringify(newUser))
  }

  const login = async (email, password) => {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.message || 'Login failed')
    }

    persistAuth(data.token, data.user)
    return data
  }

  const register = async (name, email, password) => {
    const response = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed')
    }

    persistAuth(data.token, data.user)
    return data
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_TOKEN)
    localStorage.removeItem(STORAGE_USER)
    setToken(null)
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
