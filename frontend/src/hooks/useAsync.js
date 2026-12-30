import { useCallback, useEffect, useState } from 'react'

// Generic "load this async thing, track loading/error state" hook.
// deps lets a page re-fetch when a filter changes.
export default function useAsync(fn, deps = []) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const reload = useCallback(() => {
    setLoading(true); setError('')
    fn().then(setData).catch((e) => setError(e.response?.data?.message || 'Something went wrong.')).finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => { reload() }, [reload])
  return { data, error, loading, reload, setData }
}
