"use client"

import { useEffect, useState } from "react"

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center pointer-events-none">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {/* Logo placeholder container */}
          <div className="w-24 h-24 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-black/50 glow-pulse">
            <span className="text-3xl font-bold neon-text">N</span>
          </div>
          <div className="text-emerald-400 text-sm font-semibold tracking-wider animate-pulse">NURCORE CLOUD</div>
        </div>
      </div>
    </div>
  )
}
