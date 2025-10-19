import { useCallback, useState } from 'react'

/**
 * useToggle
 * A tiny hook to toggle a boolean value.
 * Usage: const [value, toggle, setValue] = useToggle(initial = false)
 * - toggle() toggles the value
 * - toggle(true/false) sets the value explicitly
 * - setValue is the raw setter from useState
 */
export default function useToggle(initial = false) {
  const [value, setValue] = useState(Boolean(initial))

  const toggle = useCallback((next) => {
    // if a boolean is provided, set it explicitly
    if (typeof next === 'boolean') {
      setValue(next)
      return
    }

    // otherwise flip
    setValue((v) => !v)
  }, [])

  return [value, toggle, setValue]
}
