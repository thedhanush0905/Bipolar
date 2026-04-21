import { createContext, useContext, useEffect, useMemo } from 'react'

const ModeContext = createContext(null)

export function ModeProvider({ children }) {
  const mode = 'chaos'

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    document.documentElement.style.colorScheme = 'dark'
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      isChaos: true,
      isCalm: false,
      setMode: () => {},
      toggleMode: () => {},
    }),
    [],
  )

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>
}

export function useMode() {
  const context = useContext(ModeContext)

  if (!context) {
    throw new Error('useMode must be used within ModeProvider')
  }

  return context
}