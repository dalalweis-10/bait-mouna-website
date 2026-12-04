import { useEffect, useState } from 'react'
import { getGrandmothers } from '../services/grandmothersService'

const loadingState = { data: [], loading: true, error: false }

export function useGrandmothers({ enabled = true } = {}) {
  const [result, setResult] = useState(loadingState)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()

    getGrandmothers({ signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) {
          setResult({ data, loading: false, error: false })
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ data: [], loading: false, error: true })
        }
      })

    return () => controller.abort()
  }, [enabled, attempt])

  function retry() {
    setResult(loadingState)
    setAttempt(current => current + 1)
  }

  return { ...result, retry }
}