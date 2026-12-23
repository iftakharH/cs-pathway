import { useState } from 'react'
import { setToolState, useGuestState } from '@/lib/store'

/**
 * State for an interactive lab. Stored under `state.tools[key]` so guests keep it in
 * localStorage and signed-in learners sync it with the rest of their state.
 */
export function useLabState<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
): [T, (next: T) => void] {
  const state = useGuestState()
  const [value, setValue] = useState<T>(() => {
    const stored = state.tools[key]
    return stored !== undefined && isValid(stored) ? stored : fallback
  })
  function update(next: T) {
    setValue(next)
    setToolState(key, next)
  }
  return [value, update]
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}
