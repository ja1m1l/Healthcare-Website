"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getUserFromStorage, clearUserStorage, setUserCookie } from "@/lib/auth-utils"

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const storedUser = getUserFromStorage()
    setUser(storedUser)
    setLoading(false)
  }, [])

  const logout = () => {
    clearUserStorage()
    setUser(null)
    router.push("/")
  }

  const login = (userData) => {
    setUserCookie(userData)
    setUser(userData)
  }

  return { user, loading, logout, login, isAuthenticated: !!user }
}
