import React, { useEffect, useState } from 'react'

const THEME_KEY = 'site-theme'

function getPreferredTheme() {
  const stored = typeof window !== 'undefined' && window.localStorage.getItem(THEME_KEY)
  if (stored) return stored
  if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getPreferredTheme)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = theme
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch (e) {}
  }, [theme])

  return (
    <button
      aria-label="Toggle color theme"
      className="theme-toggle"
      onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
    >
      {theme === 'light' ? '🌞' : '🌙'}
    </button>
  )
}

export default ThemeToggle
