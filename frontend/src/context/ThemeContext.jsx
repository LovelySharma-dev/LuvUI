import React, { createContext, useContext, useEffect, useState } from 'react'

// Create Context
const ThemeContext = createContext({
    theme: "dark",
    toggleTheme: () => {}
})

// Provider Component
export function ThemeProvider  ({children}) {
    const [theme, setTheme] = useState(() => {
        const stored = localStorage.getItem("luv-theme")

        return stored || "dark"
    })

    useEffect(() => {
      const root = document.documentElement

      if(theme === "dark"){
        root.classList.add("dark")
      }
      else{
        root.classList.remove("dark")
      }
    
      localStorage.setItem("luv-theme", theme)
      
    }, [theme])

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark"? "light": "dark"))
    }
    

    
  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)

    if(!context){
        throw new Error("useTheme must be used within ThemeProvider")
    }

    return context
}