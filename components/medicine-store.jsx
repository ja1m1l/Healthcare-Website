// components/medicine-store.jsx
"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
// REMOVED: The 'sql' import is no longer needed here as data is fetched from an API route.
// import { sql } from "@/lib/supabase" 

export default function MedicineStore() {
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState("")

  const [medicines, setMedicines] = useState([]);
  const [loadingMedicines, setLoadingMedicines] = useState(true);
  const [errorLoadingMedicines, setErrorLoadingMedicines] = useState(null);

  useEffect(() => {
    // Fetch cart from local storage
    try {
      const raw = localStorage.getItem("cart");
      setCart(raw ? JSON.parse(raw) : []);
    } catch (e) {
      console.error("Failed to load cart from local storage", e);
    }

    // Fetch medicines from the new API route
    async function fetchMedicines() {
      try {
        setLoadingMedicines(true);
        const response = await fetch("/api/medicines"); // Fetch from the new API route
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setMedicines(data);
      } catch (error) {
        console.error("Error fetching medicines:", error);
        setErrorLoadingMedicines("Failed to load medicines. Please try again later.");
      } finally {
        setLoadingMedicines(false);
      }
    }
    fetchMedicines();
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return medicines;
    return medicines.filter((i) => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
  }, [query, medicines]) // Added medicines to dependency array

  function addToCart(item) {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id)
      if (idx >= 0) {
        const cp = [...prev]
        cp[idx] = { ...cp[idx], quantity: cp[idx].quantity + 1 }
        return cp
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const count = cart.reduce((n, it) => n + (it.quantity || 1), 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Input
          placeholder="Search medicines..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-sm"
        />
        <Link href="/store/checkout">
          <Button variant="secondary">Checkout {count > 0 ? `(${count})` : ""}</Button>
        </Link>
      </div>

      {loadingMedicines && <p>Loading medicines...</p>}
      {errorLoadingMedicines && <p className="text-red-500">Error: {errorLoadingMedicines}</p>}

      {!loadingMedicines && !errorLoadingMedicines && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const colors = [
              "from-blue-500/10 to-cyan-500/10 border-blue-400/40 shadow-blue-accent hover:shadow-xl hover:shadow-blue-500/30",
              "from-pink-500/10 to-red-500/10 border-pink-400/40 shadow-pink-accent hover:shadow-xl hover:shadow-pink-500/30",
              "from-purple-500/10 to-pink-500/10 border-purple-400/40 shadow-purple-accent hover:shadow-xl hover:shadow-purple-500/30",
              "from-green-500/10 to-emerald-500/10 border-green-400/40 shadow-md hover:shadow-xl hover:shadow-green-500/30",
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <Card
                key={item.id}
                className={`overflow-hidden smooth-colors group border-2 bg-gradient-to-br ${colorClass} transition-all`}
              >
                <CardHeader>
                  <CardTitle className="text-base bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="relative w-full h-36 bg-secondary rounded-md overflow-hidden">
                    <Image
                      src={item.img || "/placeholder.svg?height=144&width=320&query=medicine"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <div className="max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 text-xs text-muted-foreground">
                      {item.desc}
                    </div>
                  </div>
                  <div className="text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    ₹ {item.price.toFixed(2)}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    size="sm"
                    onClick={() => addToCart(item)}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/30"
                  >
                    Add to cart
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  )
}