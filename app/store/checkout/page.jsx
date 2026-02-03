// app/store/checkout/page.jsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { useAuth } from "@/hooks/use-auth"

function CheckoutContent() {
  const [cart, setCart] = useState([])
  const [address, setAddress] = useState("")
  const [payment, setPayment] = useState("card")
  const [loading, setLoading] = useState(false)
  const [userEmail, setUserEmail] = useState(null) // This will need to be fetched from an API if needed
  // Removed: const { user } = useAuth() // No longer needed
  const router = useRouter()

  useEffect(() => {
    try {
      const raw = localStorage.getItem("cart")
      setCart(raw ? JSON.parse(raw) : [])
      const adr = localStorage.getItem("shippingAddress")
      if (adr) setAddress(adr)
      // Removed: if (user?.email) setUserEmail(user.email) // User info will come from API or server props
    } catch {}
  }, []) // Removed 'user' from dependency array

  useEffect(() => {
    localStorage.setItem("shippingAddress", address)
  }, [address])

  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.quantity, 0), [cart])
  const shipping = subtotal > 500 ? 0 : subtotal > 0 ? 50 : 0
  const total = subtotal + shipping

  function updateQty(id, qty) {
    setCart((prev) => {
      const next = prev
        .map((c) => (c.id === id ? { ...c, quantity: Math.max(0, qty) } : c))
        .filter((c) => c.quantity > 0)
      localStorage.setItem("cart", JSON.stringify(next))
      
      // Dispatch custom event for real-time updates asynchronously
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: next }))
      }, 0)
      
      return next
    })
  }

  async function placeOrder() {
    if (cart.length === 0) {
      toast.error("Cart is empty")
      return
    }
    if (!address.trim()) {
      toast.error("Please add a shipping address")
      return
    }
    setLoading(true)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
          totalAmount: total,
          shippingAddress: address,
          userEmail, // This will be null unless explicitly fetched. Consider getting it on the server.
          paymentMethod: payment,
        }),
        credentials: 'include', // <--- Added for cookie handling
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Checkout failed")
      toast.success("Order placed successfully")
      localStorage.removeItem("cart")
      localStorage.removeItem("shippingAddress")
      setCart([])
      setAddress("")
      
      // Dispatch cart updated event to notify header asynchronously
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: [] }))
      }, 0)
      
      setTimeout(() => router.push("/orders"), 1000)
    } catch (err) {
      toast.error(err.message || "Checkout failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="smooth-colors border-2 border-blue-400/40 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label>Payment method</Label>
          <Tabs value={payment} onValueChange={setPayment}>
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="card">Card</TabsTrigger>
              <TabsTrigger value="upi">UPI</TabsTrigger>
              <TabsTrigger value="cash">Cash</TabsTrigger>
            </TabsList>
            <TabsContent value="card" className="text-sm text-muted-foreground">
              We'll process your card securely.
            </TabsContent>
            <TabsContent value="upi" className="text-sm text-muted-foreground">
              You'll be asked to enter your UPI after placing the order.
            </TabsContent>
            <TabsContent value="cash" className="text-sm text-muted-foreground">
              Pay with cash on delivery.
            </TabsContent>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="address">Shipping address</Label>
            <Input
              id="address"
              placeholder="Street, City, ZIP"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <Button
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
            onClick={placeOrder}
            disabled={loading || cart.length === 0}
          >
            {loading ? "Placing order..." : "Place order"}
          </Button>
        </CardContent>
      </Card>

      <Card className="smooth-colors border-2 border-green-400/40 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20">
        <CardHeader>
          <CardTitle className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Billing Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {cart.length === 0 ? (
              <p className="text-sm text-muted-foreground">Your cart is empty.</p>
            ) : (
              cart.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2">
                  <div className="text-sm flex-1">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-muted-foreground">₹ {(c.price * c.quantity).toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" onClick={() => updateQty(c.id, c.quantity - 1)}>
                      {"-"}
                    </Button>
                    <div className="w-8 text-center text-sm">{c.quantity}</div>
                    <Button size="icon" variant="outline" onClick={() => updateQty(c.id, c.quantity + 1)}>
                      {"+"}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹ ${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-semibold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              <span>Total</span>
              <span>₹ {total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function CheckoutPage() {
  return <CheckoutContent />; // Directly render CheckoutContent
}