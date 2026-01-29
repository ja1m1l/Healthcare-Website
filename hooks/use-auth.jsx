"use client"

import { useState, useEffect, createContext, useContext } from "react"
import { useRouter } from "next/navigation"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for user session on mount
    const checkAuth = async () => {
      try {
        // For now, we'll use a simple mock auth
        // In production, this would check with your auth service
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
          const userData = JSON.parse(storedUser)
          setUser(userData)
          // If user is stored and we're on auth pages, redirect to home
          if (typeof window !== 'undefined') {
            const currentPath = window.location.pathname
            if (currentPath.includes('/auth/')) {
              router.replace('/')
            }
          }
        }
      } catch (error) {
        console.error("Auth check failed:", error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const signIn = async (email, password) => {
    try {
      // Mock sign in - replace with actual auth logic
      const mockUser = {
        id: "1",
        email: email,
        name: "Demo User"
      }
      setUser(mockUser)
      localStorage.setItem("user", JSON.stringify(mockUser))
      
      // Redirect to home page after successful sign in
      router.replace('/')
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  const value = {
    user,
    loading,
    signIn,
    signOut
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
