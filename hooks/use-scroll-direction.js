"use client"

import { useEffect, useRef, useState } from "react"

// Returns "up" or "down"
export function useScrollDirection(threshold = 8) {
  const [dir, setDir] = useState("up")
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      const diff = y - lastY.current
      if (Math.abs(diff) > threshold) {
        setDir(diff > 0 ? "down" : "up")
        lastY.current = y
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return dir
}
