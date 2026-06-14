import { useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const TIMEOUT = 300_000

export function useIdleTimeout() {
  const navigate = useNavigate()
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const reset = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => navigate('/'), TIMEOUT)
  }, [navigate])

  useEffect(() => {
    const events = ['pointerdown', 'pointermove', 'touchstart'] as const
    events.forEach((e) => document.addEventListener(e, reset))
    reset()

    return () => {
      if (timer.current) clearTimeout(timer.current)
      events.forEach((e) => document.removeEventListener(e, reset))
    }
  }, [reset])
}
