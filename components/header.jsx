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
import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const { theme, setTheme } = useTheme()
  const isMobile = useIsMobile()
  const router = useRouter()
  const { user, signOut } = useAuth()

  useEffect(() => {
    setMounted(true)
    
    // Load cart count from localStorage
    const loadCartCount = () => {
      try {
        const cart = localStorage.getItem("cart")
        if (cart) {
          const cartItems = JSON.parse(cart)
          const count = cartItems.reduce((total, item) => total + (item.quantity || 1), 0)
          setCartCount(count)
        }
      } catch (error) {
        console.error("Error loading cart count:", error)
        setCartCount(0)
      }
    }

    loadCartCount()

    // Listen for cart changes
    const handleCartChange = () => {
      loadCartCount()
    }

    // Listen for storage events (for cross-tab updates)
    window.addEventListener('storage', handleCartChange)
    
    // Custom event for cart updates within the same tab
    window.addEventListener('cartUpdated', handleCartChange)

    return () => {
      window.removeEventListener('storage', handleCartChange)
      window.removeEventListener('cartUpdated', handleCartChange)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await signOut()
      toast.success("Logged out successfully")
      // Page refresh is handled in the useAuth hook
    } catch (error) {
      toast.error("Failed to logout")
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
                  className="h-9 w-9 relative"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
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