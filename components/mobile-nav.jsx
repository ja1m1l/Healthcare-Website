"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Pill, ScanSearch, Stethoscope, Bot, BookHeart, Store, LayoutList, Info, LogIn } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

const items = [
  { href: "/", label: "About", icon: Info },
  { href: "/medicines", label: "Medicines", icon: Pill },
  { href: "/symptoms", label: "Symptoms", icon: ScanSearch },
  { href: "/ai/diagnosis", label: "AI Diagnosis", icon: Stethoscope },
  { href: "/ai/assistant", label: "AI Assistant", icon: Bot },
  { href: "/diseases", label: "Diseases", icon: BookHeart },
  { href: "/store", label: "Store", icon: Store },
  { href: "/store/checkout", label: "Checkout", icon: LayoutList },
  { href: "/auth/signin", label: "Sign in", icon: LogIn },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? "Close menu" : "Open menu"}
        className="w-9 px-0"
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="h-[1.2rem] w-[1.2rem]" /> : <Menu className="h-[1.2rem] w-[1.2rem]" />}
      </Button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            {/* Panel */}
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-72 bg-background border-r z-[60] p-3"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between px-1 py-1.5 border-b">
                <div className="font-bold">Healthify</div>
                <Button variant="ghost" size="icon" aria-label="Close" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="mt-3">
                <ul className="space-y-1">
                  {items.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-md text-sm smooth-colors",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-secondary hover:text-foreground text-muted-foreground",
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
