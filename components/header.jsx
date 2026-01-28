// components/header.jsx
"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, ShoppingCart, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import MobileNav from "./mobile-nav"
import { useMobile } from "@/hooks/use-mobile"
import { useRouter } from "next/navigation"

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)
  const { theme, setTheme } = useTheme()
  const isMobile = useMobile()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    // Fetch user status from the API route
    async function fetchUserStatus() {
      try {
        const res = await fetch("/api/auth/status", {
          credentials: "include", // Essential to send HttpOnly cookie
        })
        if (res.ok) {
          const data = await res.json()
          if (data.isAuthenticated) {
            setUser(data.user)
          } else {
            setUser(null)
          }
        } else {
          setUser(null)
        }
      } catch (error) {
        console.error("Error fetching user status:", error)
        setUser(null)
      }
    }
    fetchUserStatus()
  }, []) // Empty dependency array means this runs once on mount

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/signout", {
        method: "POST",
        credentials: "include", // Essential to send HttpOnly cookie to be cleared
      })
      if (res.ok) {
        setUser(null)
        router.push("/")
      } else {
        console.error("Logout failed on server.")
      }
    } catch (error) {
      console.error("Error during logout:", error)
    }
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-teal-400/50 bg-gradient-to-r from-slate-800 via-teal-700 to-slate-800 text-white h-14 shadow-2xl shadow-teal-600/40">
      <div className="container mx-auto px-4 h-full">
        <div className="flex h-full items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <span className="font-bold text-lg drop-shadow-lg bg-gradient-to-r from-cyan-300 via-teal-300 to-blue-300 bg-clip-text text-transparent">
                Healthify
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {!isMobile && (
              <>
                <Button
                  size="icon"
                  aria-label="Toggle Theme"
                  className="w-9 px-0 bg-white/15 hover:bg-white/30 border-2 border-white/40 text-white transition-all"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? (
                    <Sun className="h-[1.2rem] w-[1.2rem]" />
                  ) : (
                    <Moon className="h-[1.2rem] w-[1.2rem]" />
                  )}
                  <span className="sr-only">Toggle Theme</span>
                </Button>

                <Link href="/store/checkout">
                  <Button
                    size="icon"
                    aria-label="Cart"
                    className="bg-white/15 hover:bg-white/30 border-2 border-white/40 text-white transition-all"
                  >
                    <ShoppingCart className="h-[1.2rem] w-[1.2rem]" />
                  </Button>
                </Link>

                {user ? (
                  <>
                    <span className="text-sm font-semibold hidden sm:inline drop-shadow-lg bg-gradient-to-r from-yellow-300 to-amber-300 bg-clip-text text-transparent">
                      Welcome, {user.name}!
                    </span>
                    <Button
                      size="sm"
                      onClick={handleLogout}
                      className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white border-0 shadow-lg shadow-red-600/40 font-semibold"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <Link href="/auth/signin">
                    <Button
                      size="sm"
                      className="bg-white/15 hover:bg-white/30 border-2 border-white/40 text-white transition-all font-semibold"
                    >
                      Sign in
                    </Button>
                  </Link>
                )}
              </>
            )}
            {isMobile && <MobileNav />}
          </div>
        </div>
      </div>
    </header>
  )
}