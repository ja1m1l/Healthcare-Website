// components/header.jsx
"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, ShoppingCart, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import MobileNav from "./mobile-nav"
import { useIsMobile } from "@/hooks/use-mobile"
import { useRouter } from "next/navigation"

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState(null)
  const { theme, setTheme } = useTheme()
  const isMobile = useIsMobile()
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
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="font-semibold text-xl bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Healthify
            </span>
          </Link>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          {!isMobile && (
            <>
              <Button
                size="icon"
                aria-label="Toggle Theme"
                variant="ghost"
                className="h-9 w-9"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
                <span className="sr-only">Toggle Theme</span>
              </Button>

              <Link href="/store/checkout">
                <Button
                  size="icon"
                  aria-label="Cart"
                  variant="ghost"
                  className="h-9 w-9"
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </Link>

              {user ? (
                <>
                  <div className="flex items-center gap-2 pl-2 border-l border-border">
                    <span className="text-sm text-muted-foreground hidden sm:inline">
                      {user.name}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleLogout}
                      className="gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="hidden sm:inline">Logout</span>
                    </Button>
                  </div>
                </>
              ) : (
                <Link href="/auth/signin">
                  <Button size="sm" variant="default">
                    Sign in
                  </Button>
                </Link>
              )}
            </>
          )}
          {isMobile && <MobileNav />}
        </div>
      </div>
    </header>
  )
}