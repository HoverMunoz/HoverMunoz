import React, {useEffect, useState} from 'react'

export default function ThemeToggle(){
  const [theme,setTheme] = useState(() => (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'neon')
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  },[theme])

  return (
    <button className="theme-toggle" onClick={()=>setTheme(t=> t==='neon' ? 'dark' : 'neon')} aria-label="Toggle theme">
      {theme === 'neon' ? '🌙' : '✨'}
    </button>
  )
}
