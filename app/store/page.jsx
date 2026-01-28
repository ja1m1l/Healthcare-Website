"use client"

import MedicineStore from "@/components/medicine-store"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function StorePage() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cart")
      const c = raw ? JSON.parse(raw) : []
      setCount(Array.isArray(c) ? c.reduce((n, it) => n + (it.quantity || 1), 0) : 0)
    } catch {}
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Medicine Store</h1>
        <Link href="/store/checkout">
          <Button variant="secondary">Go to Checkout {count > 0 ? `(${count})` : ""}</Button>
        </Link>
      </div>
      <MedicineStore />
    </div>
  )
}
