// app/auth/signin/page.jsx
"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { setUserCookie } from "@/lib/auth-utils"
import { useAuth } from "@/hooks/use-auth"

// Debug: Check if useAuth is available
console.log('useAuth import:', typeof useAuth)

const ADMIN_EMAIL = "jaimilpatel2005@gmail.com"

function getSafeReturnTo(searchParams) {
  const raw = searchParams.get("returnTo") || "/"
  try {
    const url = new URL(raw, "http://localhost")
    return url.pathname.startsWith("/") ? url.pathname + (url.search || "") + (url.hash || "") : "/"
  } catch {
    return "/"
  }
}

export default function AuthSignInPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const returnTo = useMemo(() => getSafeReturnTo(searchParams), [searchParams])
  
  // Define login function directly to avoid hook issues
  const login = (userData) => {
    setUserCookie(userData)
    localStorage.setItem("user", JSON.stringify(userData))
    // Dispatch custom event to trigger immediate updates across components
    window.dispatchEvent(new CustomEvent('authChange', { detail: { user: userData } }))
  }

  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState("signin")
  const [formError, setFormError] = useState("")
  const [checkedAdmin, setCheckedAdmin] = useState(false)

  useEffect(() => {
    // Check if admin user is already logged in and redirect to dashboard
    if (!checkedAdmin) {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser)
          if (user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
            router.replace("/admin")
            return
          }
        } catch {
          // Invalid stored user, continue to signin
        }
      }
      setCheckedAdmin(true)
    }
  }, [checkedAdmin, router])

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError("")
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = formData.get("name") || ""
    const email = formData.get("email") || ""
    const password = formData.get("password") || ""

    if (!email || !password || (mode === "signup" && !name)) {
      setFormError("Please fill all required fields.")
      toast.error("Please fill all required fields.")
      return
    }

    setLoading(true)
    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/signin"
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
        credentials: "include",
      })
      const data = await res.json()

      console.log("Sign-in - API Response:", data)
      console.log("Sign-in - Response status:", res.status)
      console.log("Sign-in - User email from API:", data.email)
      console.log("Sign-in - ADMIN_EMAIL constant:", ADMIN_EMAIL)
      console.log("Sign-in - Email comparison:", data.email === ADMIN_EMAIL)

      if (!res.ok) {
        const errorMsg = data?.error || "Authentication failed"
        setFormError(errorMsg)
        toast.error(errorMsg)
        return
      }

      const successMsg = mode === "signup" ? `Account created! Welcome, ${data.name}!` : `Signed in as ${data.name}!`
      toast.success(successMsg)

      // Store user data in localStorage and update AuthProvider state
      const normalizedEmail = (data.email || "").trim()
      const userData = {
        id: data.id,
        name: data.name,
        email: normalizedEmail
      }
      
      setUserCookie(userData)
      login(userData) // This will immediately update the header

      // Redirect admin to dashboard, others to homepage
      if (normalizedEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        console.log("Sign-in: Redirecting admin to dashboard...")
        console.log("Sign-in: User data being stored:", { id: data.id, name: data.name, email: data.email })
        router.replace("/admin")
      } else {
        console.log("Sign-in: Redirecting regular user to homepage...")
        router.replace(returnTo || "/")
      }
    } catch (err) {
      const errorMsg = err.message || "Authentication failed"
      setFormError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-7rem)] flex flex-col items-center justify-center px-4">
      <Card className="w-full max-w-md smooth-colors border-2 border-blue-400/40 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Healthify
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">Sign in or create an account</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {formError && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
              {formError}
            </div>
          )}

          <Tabs
            value={mode}
            onValueChange={(v) => {
              setMode(v)
            }}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email</Label>
                  <Input id="signin-email" name="email" type="email" required placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signin-password">Password</Label>
                  <Input id="signin-password" name="password" type="password" required placeholder="Your password" />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full name</Label>
                  <Input id="signup-name" name="name" required placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" name="email" type="email" required placeholder="you@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    name="password"
                    type="password"
                    required
                    placeholder="Create a password"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Create account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="text-xs text-muted-foreground text-center">
            After Authentication You'll Be Redirected To The Main Page
          </div>
        </CardContent>
      </Card>
    </div>
  )
}