"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Pill,
  Stethoscope,
  BookHeart,
  Store,
  LayoutList,
  Bot,
  ScanSearch,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useNav } from "@/components/nav-context"
import { Button } from "@/components/ui/button"

const items = [
  {
    href: "/",
    label: "About",
    icon: Info,
    color: "from-blue-500 to-cyan-500",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    href: "/medicines",
    label: "Medicines",
    icon: Pill,
    color: "from-green-500 to-emerald-500",
    textColor: "text-green-600 dark:text-green-400",
  },
  {
    href: "/symptoms",
    label: "Symptoms",
    icon: ScanSearch,
    color: "from-yellow-500 to-orange-500",
    textColor: "text-yellow-600 dark:text-yellow-400",
  },
  {
    href: "/ai/diagnosis",
    label: "AI Diagnosis",
    icon: Stethoscope,
    color: "from-red-500 to-pink-500",
    textColor: "text-red-600 dark:text-red-400",
  },
  {
    href: "/ai/assistant",
    label: "AI Assistant",
    icon: Bot,
    color: "from-purple-500 to-pink-500",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    href: "/diseases",
    label: "Diseases",
    icon: BookHeart,
    color: "from-indigo-500 to-purple-500",
    textColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    href: "/store",
    label: "Store",
    icon: Store,
    color: "from-orange-500 to-red-500",
    textColor: "text-orange-600 dark:text-orange-400",
  },
  {
    href: "/store/checkout",
    label: "Checkout",
    icon: LayoutList,
    color: "from-teal-500 to-blue-500",
    textColor: "text-teal-600 dark:text-teal-400",
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { collapsed, toggle } = useNav()

  return (
    <nav
      className={cn(
        "rounded-lg border border-border/50 card-medical card-medical-hover text-card-foreground p-2 smooth-transform transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-[240px]",
      )}
      aria-label="Primary"
    >
      <div className={cn("mb-2 flex transition-all duration-300", collapsed ? "justify-center" : "justify-end")}>
        <Button
          size="icon"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={toggle}
          variant="outline"
          className="h-8 w-8 hover:bg-muted transition-all duration-200"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 transition-transform duration-300" />
          ) : (
            <ChevronLeft className="h-4 w-4 transition-transform duration-300" />
          )}
          <span className="sr-only">{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
        </Button>
      </div>

      <ul className="space-y-1 transition-all duration-300">
        {items.map(({ href, label, icon: Icon, color, textColor }) => {
          const active = pathname === href
          return (
            <li key={href} className="transition-all duration-300">
              <Link
                href={href}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-300 border-2",
                  active
                    ? `bg-primary text-primary-foreground font-medium shadow-sm border-primary`
                    : `hover:bg-muted text-muted-foreground hover:text-foreground border-transparent`,
                )}
                title={collapsed ? label : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span
                  className={cn(
                    "truncate transition-all duration-300",
                    collapsed ? "opacity-0 w-0" : "opacity-100 w-auto",
                  )}
                >
                  {label}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
