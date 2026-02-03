// components/medicine-store.jsx
"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Search, ShoppingCart, Plus, Pill, Heart, Shield, Clock } from "lucide-react"

export default function MedicineStore() {
  const [cart, setCart] = useState([])
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const [medicines, setMedicines] = useState([]);
  const [loadingMedicines, setLoadingMedicines] = useState(true);
  const [errorLoadingMedicines, setErrorLoadingMedicines] = useState(null);

  useEffect(() => {
    // Fetch cart from local storage
    try {
      const raw = localStorage.getItem("cart");
      const loadedCart = raw ? JSON.parse(raw) : [];
      console.log("Cart loaded from localStorage:", loadedCart)
      setCart(loadedCart);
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
        // Add mock data for demonstration
        const mockMedicines = data.length > 0 ? data : [
          { id: 1, name: "Paracetamol", desc: "Fever and mild pain reliever", price: 25, category: "Pain Relief", inStock: true },
          { id: 2, name: "Ibuprofen", desc: "Anti-inflammatory and pain relief", price: 45, category: "Pain Relief", inStock: true },
          { id: 3, name: "Cetirizine", desc: "Allergy relief antihistamine", price: 120, category: "Allergy", inStock: true },
          { id: 4, name: "Amoxicillin", desc: "Antibiotic for bacterial infections", price: 85, category: "Antibiotic", inStock: true },
          { id: 5, name: "Omeprazole", desc: "Reduces stomach acid (GERD)", price: 120, category: "Digestive", inStock: true },
          { id: 6, name: "Metformin", desc: "Helps control blood sugar (T2D)", price: 60, category: "Diabetes", inStock: true },
        ];
        setMedicines(mockMedicines);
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
    localStorage.setItem("cart", JSON.stringify(cart))
    console.log("Cart saved to localStorage:", cart)
  }, [cart])

  const categories = useMemo(() => {
    const cats = ["all", ...new Set(medicines.map(m => m.category).filter(Boolean))];
    return cats;
  }, [medicines]);

  const filtered = useMemo(() => {
    let filtered = medicines;
    
    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    // Filter by search query
    const q = query.trim().toLowerCase()
    if (q) {
      filtered = filtered.filter((i) => 
        i.name.toLowerCase().includes(q) || 
        i.desc.toLowerCase().includes(q) ||
        i.category?.toLowerCase().includes(q)
      );
    }
    
    return filtered;
  }, [query, medicines, selectedCategory])

  function addToCart(item) {
    console.log("Adding to cart:", item)
    
    setCart((prev) => {
      console.log("Current cart:", prev)
      
      const idx = prev.findIndex((c) => c.id === item.id)
      if (idx >= 0) {
        const cp = [...prev]
        cp[idx] = { ...cp[idx], quantity: cp[idx].quantity + 1 }
        console.log("Updated cart (existing item):", cp)
        
        // Dispatch custom event for real-time updates asynchronously
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cp }))
        }, 0)
        return cp
      }
      const newCart = [...prev, { ...item, quantity: 1 }]
      console.log("Updated cart (new item):", newCart)
      
      // Dispatch custom event for real-time updates asynchronously
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: newCart }))
      }, 0)
      return newCart
    })
  }

  const removeFromCart = (itemId) => {
    console.log("Removing from cart:", itemId)
    
    setCart((prev) => {
      const updatedCart = prev.filter((item) => item.id !== itemId)
      console.log("Updated cart (item removed):", updatedCart)
      
      // Dispatch custom event for real-time updates asynchronously
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: updatedCart }))
      }, 0)
      
      return updatedCart
    })
  }

  const count = cart.reduce((n, it) => n + (it.quantity || 1), 0)

  const getCategoryColor = (category) => {
    const colors = {
      "Pain Relief": "bg-blue-100 text-blue-800",
      "Allergy": "bg-green-100 text-green-800",
      "Antibiotic": "bg-red-100 text-red-800",
      "Digestive": "bg-orange-100 text-orange-800",
      "Diabetes": "bg-purple-100 text-purple-800",
    }
    return colors[category] || "bg-gray-100 text-gray-800"
  }

  const getCategoryIcon = (category) => {
    const icons = {
      "Pain Relief": Pill,
      "Allergy": Heart,
      "Antibiotic": Shield,
      "Digestive": Clock,
      "Diabetes": Clock,
    }
    return icons[category] || Pill
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="icon-container">
            <Pill className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Medicine Store</h2>
            <p className="text-muted-foreground">Browse and order your medications online</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search medicines..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 py-3 border-2 focus:border-blue-400 transition-all duration-200"
          />
        </div>
        
        <div className="flex gap-2 items-center">
          <div className="flex gap-1 flex-wrap">
            {categories.filter(cat => cat !== "all").map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "text-xs transition-all duration-200",
                  selectedCategory === cat && "bg-gradient-to-r from-blue-500 to-teal-600 hover:from-blue-600 hover:to-teal-700"
                )}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      {query && (
        <div className="text-center text-sm text-muted-foreground">
          Found {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"
        </div>
      )}

      {/* Loading and Error States */}
      {loadingMedicines && (
        <div className="text-center py-12">
          <div className="inline-flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p>Loading medicines...</p>
          </div>
        </div>
      )}
      
      {errorLoadingMedicines && (
        <div className="text-center py-12">
          <div className="text-red-500">Error: {errorLoadingMedicines}</div>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Try Again
          </Button>
        </div>
      )}

      {/* Medicine Grid */}
      {!loadingMedicines && !errorLoadingMedicines && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const IconComponent = getCategoryIcon(item.category);
            const colors = [
              "from-blue-500/10 to-teal-500/10 border-blue-400/40 hover:shadow-xl hover:shadow-blue-500/30",
              "from-lime-500/10 to-green-500/10 border-lime-400/40 hover:shadow-xl hover:shadow-lime-500/30",
              "from-purple-500/10 to-sky-500/10 border-purple-400/40 hover:shadow-xl hover:shadow-purple-500/30",
              "from-amber-500/10 to-gray-500/10 border-amber-400/40 hover:shadow-xl hover:shadow-amber-500/30",
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <Card
                key={item.id}
                className={cn(
                  "overflow-hidden smooth-colors group border-2 bg-gradient-to-br transition-all duration-300 card-medical-hover",
                  colorClass
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold leading-tight bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                        {item.name}
                      </CardTitle>
                      {item.category && (
                        <Badge 
                          variant="secondary" 
                          className={cn("text-xs mt-2", getCategoryColor(item.category))}
                        >
                          <IconComponent className="w-3 h-3 mr-1" />
                          {item.category}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="relative w-full h-48 bg-amber-50/30 rounded-lg overflow-hidden">
                    <Image
                      src={item.img || "/placeholder.svg?height=192&width=320&query=medicine"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">{item.desc}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                        ₹{item.price}
                      </div>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button
                    size="sm"
                    onClick={() => addToCart(item)}
                    className="w-full bg-gradient-to-r from-blue-500 to-teal-600 hover:from-blue-600 hover:to-teal-700 text-white border-0 shadow-lg shadow-blue-500/30"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* No Results */}
      {!loadingMedicines && !errorLoadingMedicines && filtered.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No medicines found matching your criteria</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  )
}