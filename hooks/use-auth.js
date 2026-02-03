"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { getUserFromStorage, clearUserStorage, setUserCookie } from "@/lib/auth-utils"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    function syncAuth() {
      const storedUser = getUserFromStorage()
      if (mounted) {
        setUser(storedUser)
        setLoading(false)
      }
    }

    syncAuth()
    
    // Listen for storage changes to update auth state across tabs
    const handleStorageChange = (e) => {
      if (e.key === 'user') {
        syncAuth()
      }
    }
    
    // Listen for custom auth change events for immediate updates
    const handleAuthChange = (e) => {
      if (mounted) {
        setUser(e.detail.user)
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('authChange', handleAuthChange)
    
    return () => {
      mounted = false
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('authChange', handleAuthChange)
    }
  }, [])

  const login = (userData) => {
    setUserCookie(userData)
    setUser(userData)
    // Dispatch custom event to trigger immediate updates across components
    window.dispatchEvent(new CustomEvent('authChange', { detail: { user: userData } }))
  }

  const logout = async () => {
    try {
      await fetch("/api/auth/signout", { method: "POST", credentials: "include" })
    } catch {
      // ignore
    }
    
    // Clear user storage
    clearUserStorage()
    setUser(null)
    
    // Clear cart items
    localStorage.removeItem("cart")
    localStorage.removeItem("cartItems")
    
    // Dispatch custom event to trigger immediate updates across components
    window.dispatchEvent(new CustomEvent('authChange', { detail: { user: null } }))
    
    // Redirect to signin page after logout
    window.location.href = "/auth/signin"
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
      signOut: logout,
      isAuthenticated: !!user,
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return ctx
}
