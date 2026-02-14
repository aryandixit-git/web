import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

type LayoutContextType = {
  sidebarCollapsed: boolean
  setSidebarCollapsed: (v: boolean) => void
  toggleSidebar: () => void
}

const LayoutContext = createContext<LayoutContextType | null>(null)

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((c) => !c)
  }, [])
  return (
    <LayoutContext.Provider
      value={{ sidebarCollapsed, setSidebarCollapsed, toggleSidebar }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error('useLayout must be used within LayoutProvider')
  return ctx
}
