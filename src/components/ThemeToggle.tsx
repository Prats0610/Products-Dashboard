'use client'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [dark, setDark] = useState(false)
  useEffect(()=>{
    setMounted(true)
    setDark(document.documentElement.classList.contains('dark'))
  },[])
  useEffect(()=>{
    if (!mounted) return
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  },[dark, mounted])
  useEffect(()=>{
    const saved = localStorage.getItem('theme')
    if (saved) document.documentElement.classList.toggle('dark', saved==='dark')
  },[])
  if (!mounted) return null
  return (
    <button aria-label="Toggle theme" onClick={()=>setDark(v=>!v)} className="btn-outline">
      {dark ? <Sun size={16}/> : <Moon size={16}/>}
    </button>
  )
}
