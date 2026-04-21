import { useEffect, useMemo, useRef, useState } from 'react'
import { useMode } from '../context/ModeContext.jsx'

function PointerGlow() {
  const { isChaos } = useMode()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [trail, setTrail] = useState({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const frame = useRef(null)
  const finePointer = useMemo(() => window.matchMedia?.('(pointer: fine)').matches ?? true, [])

  useEffect(() => {
    const updatePosition = (event) => {
      target.current = { x: event.clientX, y: event.clientY }
    }

    const animate = () => {
      setPosition((current) => {
        const nextX = current.x + (target.current.x - current.x) * 0.18
        const nextY = current.y + (target.current.y - current.y) * 0.18
        setTrail({ x: current.x, y: current.y })
        return { x: nextX, y: nextY }
      })
      frame.current = window.requestAnimationFrame(animate)
    }

    frame.current = window.requestAnimationFrame(animate)
    window.addEventListener('pointermove', updatePosition)
    return () => {
      window.removeEventListener('pointermove', updatePosition)
      if (frame.current) {
        window.cancelAnimationFrame(frame.current)
      }
    }
  }, [])

  if (!isChaos || !finePointer) {
    return null
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[2] h-36 w-36 rounded-full border border-[color-mix(in_srgb,var(--accent)_55%,transparent)] blur-[0.5px]"
        style={{
          transform: `translate3d(${position.x - 72}px, ${position.y - 72}px, 0)`,
          boxShadow: '0 0 40px color-mix(in srgb, var(--accent) 28%, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[2] h-4 w-4 rounded-full bg-[var(--accent)] shadow-[0_0_30px_color-mix(in_srgb,var(--accent)_65%,transparent)]"
        style={{
          transform: `translate3d(${trail.x - 8}px, ${trail.y - 8}px, 0)`,
        }}
      />
    </>
  )
}

export default PointerGlow