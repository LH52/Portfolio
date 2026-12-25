import { useEffect, useState } from 'react'

// The id of the section that is crossing the middle of the screen.
export function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])
  return active
}
