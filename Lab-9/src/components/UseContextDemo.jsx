import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext()

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))
  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

function ThemedCard() {
  const { theme } = useContext(ThemeContext)
  const styles = {
    padding: '20px',
    borderRadius: '8px',
    margin: '12px 0',
    background: theme === 'light' ? '#fff' : '#1e1e2e',
    color: theme === 'light' ? '#333' : '#e0e0e0',
    border: `2px solid ${theme === 'light' ? '#ddd' : '#444'}`,
  }
  return (
    <div style={styles}>
      <h3>Themed Card</h3>
      <p>The current theme is <strong>{theme}</strong>.</p>
      <p>This component reads the theme from context.</p>
    </div>
  )
}

function ThemeToggleButton() {
  const { theme, toggle } = useContext(ThemeContext)
  return (
    <button onClick={toggle}>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
    </button>
  )
}

function UseContextDemo() {
  return (
    <ThemeProvider>
      <h2>useContext - Theme Switcher</h2>
      <ThemeToggleButton />
      <ThemedCard />
      <ThemedCard />
    </ThemeProvider>
  )
}

export default UseContextDemo
