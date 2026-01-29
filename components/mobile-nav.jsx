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
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            {/* Panel */}
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-r-2 border-blue-200/50 dark:border-blue-800/50 shadow-2xl z-[60] p-3"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between px-3 py-3 border-b-2 border-blue-200/50 dark:border-blue-800/50 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/50 dark:to-cyan-900/50">
                <div className="font-bold text-lg bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Healthify</div>
                <Button variant="ghost" size="icon" aria-label="Close" onClick={() => setOpen(false)} className="hover:bg-blue-100 dark:hover:bg-blue-900/50">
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
                            "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium border-2 transition-all duration-200",
                            active
                              ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-500 shadow-lg shadow-blue-500/30"
                              : "hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 hover:border-blue-300 dark:hover:from-blue-900/50 dark:hover:to-cyan-900/50 text-muted-foreground hover:text-foreground border-transparent dark:text-gray-300",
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
