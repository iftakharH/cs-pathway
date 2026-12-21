import { useEffect, useState } from 'react'
import { fetchAuthConfig, type AuthConfig } from '@/lib/api'

/** Fetches which optional sign-in and reset methods this deployment has configured. */
export function useAuthConfig(): AuthConfig | null {
  const [config, setConfig] = useState<AuthConfig | null>(null)

  useEffect(() => {
    let active = true
    fetchAuthConfig()
      .then((value) => {
        if (active) setConfig(value)
      })
      .catch(() => {
        if (active) setConfig({ google: false, github: false, emailReset: false })
      })
    return () => {
      active = false
    }
  }, [])

  return config
}
