"use client"

import { useEffect, useRef, type ReactNode } from "react"

interface ScrollObserverProps {
  children: ReactNode
  className?: string
}

export default function ScrollObserver({ children, className = "" }: ScrollObserverProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("opacity-0")
          entry.target.classList.add("opacity-100")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`opacity-0 transition-opacity duration-700 ${className}`}>
      {children}
    </div>
  )
}
