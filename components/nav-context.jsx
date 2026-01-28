"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

const NavContext = createContext({
  collapsed: false,
  toggle: () => {},
})

export function useNav() {
  return useContext(NavContext)
}

export function NavProvider({ children }) {
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    try {
      const v = localStorage.getItem("sidebar:collapsed")
      if (v != null) setCollapsed(v === "true")
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem("sidebar:collapsed", String(collapsed))
    } catch {}
  }, [collapsed])

  const value = useMemo(
    () => ({
      collapsed,
      toggle: () => setCollapsed((c) => !c),
    }),
    [collapsed],
  )

  return (
    <NavContext.Provider value={value}>
      <div style={{ ["--sidebar-w"]: collapsed ? "64px" : "240px" }}>{children}</div>
    </NavContext.Provider>
  )
}
